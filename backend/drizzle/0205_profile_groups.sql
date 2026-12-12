ALTER TABLE "notification_preferences" ALTER COLUMN "timezone" SET DEFAULT 'Europe/Oslo';--> statement-breakpoint
ALTER TABLE "groups" ADD COLUMN "profile_user_id" bigint;--> statement-breakpoint
ALTER TABLE "groups" ADD CONSTRAINT "groups_profile_user_id_users_id_fk" FOREIGN KEY ("profile_user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "groups_profile_user_id_key" ON "groups" USING btree ("profile_user_id") WHERE "groups"."profile_user_id" IS NOT NULL;--> statement-breakpoint

-- TURBA: POSTS ON YOUR OWN PROFILE. Every account gets one group of its own,
-- `profile_user_id` = the account, which is where "Skriv på profilen din"
-- posts. It is a public, top-level group whose only member is the owner (as
-- admin), so every existing rule for posts holds: RLS on `group_id`,
-- comments, reactions, the owner moderating their own wall, and the home
-- feed (the groups a viewer is in or follows). Following a person is
-- following this group. `groupListed` keeps it out of every group listing.
--
-- SECURITY DEFINER because the account is inserted by many paths (signup,
-- BankID, invites, the seed) and the connecting role may not insert groups
-- or admin memberships on its own behalf.
CREATE OR REPLACE FUNCTION turba_ensure_profile_group(p_user_id bigint)
RETURNS bigint
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  gid bigint;
BEGIN
  SELECT id INTO gid FROM groups WHERE profile_user_id = p_user_id;
  IF gid IS NOT NULL THEN
    RETURN gid;
  END IF;
  INSERT INTO groups (name, privacy_level, audience, allow_public_posts, profile_user_id)
  VALUES ('Profil', 'public_group', 'open', true, p_user_id)
  ON CONFLICT DO NOTHING
  RETURNING id INTO gid;
  IF gid IS NULL THEN
    SELECT id INTO gid FROM groups WHERE profile_user_id = p_user_id;
    RETURN gid;
  END IF;
  INSERT INTO memberships (user_id, group_id, role, status, joined_at, welcome_dismissed_at)
  VALUES (p_user_id, gid, 'admin', 'active', now(), now())
  ON CONFLICT DO NOTHING;
  RETURN gid;
END $$;
--> statement-breakpoint

CREATE OR REPLACE FUNCTION turba_users_profile_group_trg()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  PERFORM turba_ensure_profile_group(NEW.id);
  RETURN NEW;
END $$;
--> statement-breakpoint

CREATE TRIGGER users_profile_group_trg
  AFTER INSERT ON users
  FOR EACH ROW EXECUTE FUNCTION turba_users_profile_group_trg();
--> statement-breakpoint

SELECT turba_ensure_profile_group(u.id) FROM users u WHERE u.deleted_at IS NULL;
