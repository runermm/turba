CREATE TABLE "friendships" (
	"requester_id" bigint NOT NULL,
	"addressee_id" bigint NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"accepted_at" timestamp with time zone,
	CONSTRAINT "friendships_pkey" PRIMARY KEY("requester_id","addressee_id"),
	CONSTRAINT "friendships_not_self" CHECK ("friendships"."requester_id" <> "friendships"."addressee_id"),
	CONSTRAINT "friendships_status" CHECK ("friendships"."status" IN ('pending', 'accepted'))
);
--> statement-breakpoint
ALTER TABLE "friendships" ADD CONSTRAINT "friendships_requester_id_users_id_fk" FOREIGN KEY ("requester_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "friendships" ADD CONSTRAINT "friendships_addressee_id_users_id_fk" FOREIGN KEY ("addressee_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "friendships_pair_key" ON "friendships" USING btree (LEAST("requester_id", "addressee_id"),GREATEST("requester_id", "addressee_id"));--> statement-breakpoint
CREATE INDEX "friendships_addressee_idx" ON "friendships" USING btree ("addressee_id","status");--> statement-breakpoint

-- TURBA: FRIENDS (see src/db/schema/friendships.ts). A row is readable by the
-- two people in it. Every write goes through the definer functions below,
-- which act for app_current_user_id() only, so the app role gets SELECT alone.
ALTER TABLE friendships ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE friendships FORCE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY friendships_own ON friendships FOR SELECT
  USING (requester_id = app_current_user_id() OR addressee_id = app_current_user_id());
--> statement-breakpoint
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'theta_app') THEN
    EXECUTE 'GRANT SELECT ON friendships TO theta_app';
  END IF;
END $$;
--> statement-breakpoint

-- Friends are MEMBERS of each other's profile wall (drizzle/0205): that is
-- what puts a friend's wall posts in the home feed and lets a friend comment,
-- react and vote, through the same rules as any group. The wall's owner is its
-- only admin; a friend is a plain member. Nobody joins a wall any other way
-- (PUT /groups/:ref/membership refuses it), so these rows ARE the friendships.
CREATE OR REPLACE FUNCTION turba_join_walls(p_a bigint, p_b bigint)
RETURNS void
LANGUAGE sql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  INSERT INTO memberships (user_id, group_id, role, status, joined_at, welcome_dismissed_at)
  SELECT x.friend, g.id, 'member', 'active', now(), now()
    FROM (VALUES (p_a, p_b), (p_b, p_a)) AS x(friend, owner)
    JOIN groups g ON g.profile_user_id = x.owner AND g.deleted_at IS NULL
  ON CONFLICT DO NOTHING;
$$;
--> statement-breakpoint

CREATE OR REPLACE FUNCTION turba_leave_walls(p_a bigint, p_b bigint)
RETURNS void
LANGUAGE sql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  DELETE FROM memberships m
   USING groups g
   WHERE g.id = m.group_id
     AND m.role = 'member'
     AND ((m.user_id = p_a AND g.profile_user_id = p_b)
       OR (m.user_id = p_b AND g.profile_user_id = p_a));
$$;
--> statement-breakpoint

-- Before this migration a wall was an open group, and anyone could press
-- "Bli medlem" under a wall post. Those memberships were never friendships.
DELETE FROM memberships m
 USING groups g
 WHERE g.id = m.group_id
   AND g.profile_user_id IS NOT NULL
   AND m.user_id <> g.profile_user_id;
--> statement-breakpoint

-- Ask `p_other` to be friends, or accept their ask. Answers the state after:
-- 'friends' or 'outgoing'; 'unavailable' for nobody, a bot, a deleted
-- account or a block either way.
CREATE OR REPLACE FUNCTION turba_friend_request(p_other bigint)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  me bigint := app_current_user_id();
  row friendships%ROWTYPE;
BEGIN
  IF me IS NULL THEN RAISE EXCEPTION 'not signed in' USING ERRCODE = '42501'; END IF;
  IF p_other = me THEN RETURN 'unavailable'; END IF;
  IF NOT EXISTS (SELECT 1 FROM users u WHERE u.id = p_other AND u.deleted_at IS NULL AND NOT u.is_bot AND u.active)
     OR EXISTS (SELECT 1 FROM dm_blocks b
                 WHERE (b.user_id = me AND b.blocked_user_id = p_other)
                    OR (b.user_id = p_other AND b.blocked_user_id = me)) THEN
    RETURN 'unavailable';
  END IF;

  SELECT * INTO row FROM friendships f
   WHERE (f.requester_id = me AND f.addressee_id = p_other)
      OR (f.requester_id = p_other AND f.addressee_id = me)
   FOR UPDATE;

  IF FOUND THEN
    IF row.status = 'accepted' THEN RETURN 'friends'; END IF;
    IF row.requester_id = me THEN RETURN 'outgoing'; END IF;
    -- They asked first: this is the answer.
    UPDATE friendships SET status = 'accepted', accepted_at = now()
     WHERE requester_id = p_other AND addressee_id = me;
    PERFORM turba_join_walls(me, p_other);
    RETURN 'friends';
  END IF;

  INSERT INTO friendships (requester_id, addressee_id) VALUES (me, p_other)
  ON CONFLICT DO NOTHING;
  -- A crossing ask landed between the read and the insert: accept it.
  IF NOT FOUND THEN
    RETURN turba_friend_request(p_other);
  END IF;
  RETURN 'outgoing';
END $$;
--> statement-breakpoint

-- Cancel an ask, decline one, or unfriend: the row goes either way, and with
-- a friendship the two memberships of each other's wall go too.
CREATE OR REPLACE FUNCTION turba_friend_remove(p_other bigint)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  me bigint := app_current_user_id();
  was text;
BEGIN
  IF me IS NULL THEN RAISE EXCEPTION 'not signed in' USING ERRCODE = '42501'; END IF;
  DELETE FROM friendships f
   WHERE (f.requester_id = me AND f.addressee_id = p_other)
      OR (f.requester_id = p_other AND f.addressee_id = me)
  RETURNING f.status INTO was;
  IF was = 'accepted' THEN
    PERFORM turba_leave_walls(me, p_other);
  END IF;
END $$;
--> statement-breakpoint

-- A person's friends, for anybody signed in to see on their profile.
CREATE OR REPLACE FUNCTION turba_friend_ids(p_user bigint)
RETURNS SETOF bigint
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT CASE WHEN f.requester_id = p_user THEN f.addressee_id ELSE f.requester_id END
    FROM friendships f
    JOIN users u ON u.id = CASE WHEN f.requester_id = p_user THEN f.addressee_id ELSE f.requester_id END
   WHERE (f.requester_id = p_user OR f.addressee_id = p_user)
     AND f.status = 'accepted'
     AND u.deleted_at IS NULL
     AND app_current_user_id() IS NOT NULL
   ORDER BY f.accepted_at DESC;
$$;
