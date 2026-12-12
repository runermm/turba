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
  -- A bot (a group's assistant account) posts in its group, never on a wall.
  IF NOT NEW.is_bot THEN
    PERFORM turba_ensure_profile_group(NEW.id);
  END IF;
  RETURN NEW;
END $$;
--> statement-breakpoint

CREATE TRIGGER users_profile_group_trg
  AFTER INSERT ON users
  FOR EACH ROW EXECUTE FUNCTION turba_users_profile_group_trg();
--> statement-breakpoint

SELECT turba_ensure_profile_group(u.id) FROM users u WHERE u.deleted_at IS NULL AND NOT u.is_bot;
--> statement-breakpoint

-- The platform's own counts leave the profile walls out, as 0178 left the
-- event host group out: they are not groups anybody made, and every account
-- has one. Unchanged otherwise (copied from 0178 and 0195).
CREATE OR REPLACE FUNCTION app_admin_stat_totals()
  RETURNS TABLE (
    user_count bigint,
    group_count bigint,
    post_count bigint,
    comment_count bigint,
    event_count bigint,
    membership_count bigint
  )
  LANGUAGE plpgsql STABLE SECURITY DEFINER
  SET search_path = public, pg_temp
AS $$
BEGIN
  PERFORM app_assert_platform_admin();

  RETURN QUERY
  SELECT
    (SELECT count(*)::bigint FROM users WHERE deleted_at IS NULL AND NOT is_bot),
    (SELECT count(*)::bigint FROM groups WHERE deleted_at IS NULL AND system_role IS NULL AND profile_user_id IS NULL),
    (SELECT count(*)::bigint FROM posts p
      WHERE p.deleted_at IS NULL AND p.parent_id IS NULL
        AND NOT EXISTS (SELECT 1 FROM users b WHERE b.id = p.author_id AND b.is_bot)),
    (SELECT count(*)::bigint FROM posts p
      WHERE p.deleted_at IS NULL AND p.parent_id IS NOT NULL
        AND NOT EXISTS (SELECT 1 FROM users b WHERE b.id = p.author_id AND b.is_bot)),
    (SELECT count(*)::bigint FROM events),
    (SELECT count(*)::bigint FROM memberships m JOIN users u ON u.id = m.user_id
      WHERE m.status = 'active' AND NOT u.is_bot
        AND NOT EXISTS (SELECT 1 FROM groups pg WHERE pg.id = m.group_id AND pg.profile_user_id IS NOT NULL));
END
$$;
--> statement-breakpoint

CREATE OR REPLACE FUNCTION app_admin_stat_top_groups(p_days integer, p_limit integer)
  RETURNS TABLE (
    id bigint,
    name text,
    slug text,
    member_count bigint,
    post_count bigint
  )
  LANGUAGE plpgsql STABLE SECURITY DEFINER
  SET search_path = public, pg_temp
AS $$
BEGIN
  PERFORM app_assert_platform_admin();

  RETURN QUERY
  SELECT g.id, g.name, g.id::text,
         (SELECT count(*)::bigint FROM memberships m JOIN users u ON u.id = m.user_id
           WHERE m.group_id = g.id AND m.status = 'active' AND NOT u.is_bot),
         count(p.id)::bigint AS n
    FROM posts p
    JOIN groups g ON g.id = p.group_id AND g.deleted_at IS NULL AND g.system_role IS NULL AND g.profile_user_id IS NULL
   WHERE p.deleted_at IS NULL
     AND p.parent_id IS NULL
     AND p.created_at >= now() - make_interval(days => p_days)
     AND NOT EXISTS (SELECT 1 FROM users b WHERE b.id = p.author_id AND b.is_bot)
   GROUP BY g.id, g.name
   ORDER BY n DESC, g.id
   LIMIT p_limit;
END
$$;
--> statement-breakpoint

CREATE OR REPLACE FUNCTION app_admin_stat_activity_totals(p_days integer)
  RETURNS TABLE (
    day date,
    user_count bigint,
    group_count bigint,
    post_count bigint,
    comment_count bigint,
    event_count bigint,
    dm_message_count bigint,
    user_total bigint,
    group_total bigint,
    post_total bigint,
    comment_total bigint,
    event_total bigint,
    dm_message_total bigint
  )
  LANGUAGE plpgsql STABLE SECURITY DEFINER
  SET search_path = public, pg_temp
AS $$
DECLARE
  first_day date;
BEGIN
  PERFORM app_assert_platform_admin();
  first_day := (now() - make_interval(days => p_days))::date;

  RETURN QUERY
  WITH created AS (
    SELECT 'user'::text AS kind, u.created_at::date AS d
      FROM users u
     WHERE u.deleted_at IS NULL AND NOT u.is_bot
    UNION ALL
    SELECT 'group', g.created_at::date
      FROM groups g
     WHERE g.deleted_at IS NULL AND g.system_role IS NULL AND g.profile_user_id IS NULL
    UNION ALL
    SELECT CASE WHEN p.parent_id IS NULL THEN 'post' ELSE 'comment' END,
           p.created_at::date
      FROM posts p
     WHERE p.deleted_at IS NULL
       AND NOT EXISTS (SELECT 1 FROM users b WHERE b.id = p.author_id AND b.is_bot)
    UNION ALL
    SELECT 'event', e.created_at::date
      FROM events e
    UNION ALL
    SELECT 'dm', m.published_at::date
      FROM messages m
      JOIN conversations c ON c.id = m.conversation_id
     WHERE c.group_id IS NULL
       AND m.kind = 'regular'
       AND m.import_id IS NULL
       AND m.deleted_at IS NULL
       AND m.published_at IS NOT NULL
       AND NOT EXISTS (SELECT 1 FROM users b WHERE b.id = m.author_id AND b.is_bot)
  ),
  -- Everything before the window collapses onto the day before it, so the
  -- running sum starts from the right total.
  bucketed AS (
    SELECT kind, GREATEST(d, first_day - 1) AS d, count(*)::bigint AS n
      FROM created
     WHERE d <= current_date
     GROUP BY 1, 2
  ),
  days AS (
    SELECT s.d::date AS d
      FROM generate_series(first_day - 1, current_date, interval '1 day') AS s(d)
  ),
  per_day AS (
    SELECT days.d,
           coalesce(sum(b.n) FILTER (WHERE b.kind = 'user'), 0)::bigint    AS users,
           coalesce(sum(b.n) FILTER (WHERE b.kind = 'group'), 0)::bigint   AS groups_,
           coalesce(sum(b.n) FILTER (WHERE b.kind = 'post'), 0)::bigint    AS posts,
           coalesce(sum(b.n) FILTER (WHERE b.kind = 'comment'), 0)::bigint AS comments,
           coalesce(sum(b.n) FILTER (WHERE b.kind = 'event'), 0)::bigint   AS events,
           coalesce(sum(b.n) FILTER (WHERE b.kind = 'dm'), 0)::bigint      AS dms
      FROM days
      LEFT JOIN bucketed b ON b.d = days.d
     GROUP BY days.d
  ),
  running AS (
    SELECT per_day.*,
           sum(users)    OVER w AS users_total,
           sum(groups_)  OVER w AS groups_total,
           sum(posts)    OVER w AS posts_total,
           sum(comments) OVER w AS comments_total,
           sum(events)   OVER w AS events_total,
           sum(dms)      OVER w AS dms_total
      FROM per_day
    WINDOW w AS (ORDER BY d)
  )
  SELECT r.d, r.users, r.groups_, r.posts, r.comments, r.events, r.dms,
         r.users_total::bigint, r.groups_total::bigint, r.posts_total::bigint,
         r.comments_total::bigint, r.events_total::bigint, r.dms_total::bigint
    FROM running r
   WHERE r.d >= first_day
   ORDER BY r.d;
END
$$;
--> statement-breakpoint

CREATE OR REPLACE FUNCTION app_snapshot_daily_stats(p_day date, p_with_actives boolean)
  RETURNS void
  LANGUAGE sql
  SET search_path = public, pg_temp
  -- Days are Copenhagen days whatever the session's zone: prod's cluster is
  -- set to it, but a test database or another install may well be UTC.
  SET timezone = 'Europe/Copenhagen'
AS $$
  WITH humans AS (
    SELECT id, created_at, last_seen_at FROM users
     WHERE deleted_at IS NULL AND NOT is_bot AND NOT review_account
       -- Load-test accounts (theta-internal loadtest: delivered+lt…@resend.dev,
       -- Resend's test sink, which no member can receive mail at). 0173.
       AND lower(email) NOT LIKE '%@resend.dev'
  ),
  -- The end of p_day, as an instant. "Active in 7 days" is measured back
  -- from here, not from when the job happens to run. `last_seen_at` is read
  -- NOW, so somebody seen yesterday and again today still counts; somebody who
  -- only signed up after p_day ended does not (`created_at < day_end`), or a
  -- late run would report more active users than users.
  bounds AS (SELECT (p_day + 1)::timestamptz AS day_end),
  content AS (
    SELECT p.parent_id IS NULL AS is_post
      FROM posts p
     WHERE p.deleted_at IS NULL
       AND p.created_at::date = p_day
       AND EXISTS (SELECT 1 FROM humans h WHERE h.id = p.author_id)
  )
  INSERT INTO stats.daily_stats (day, users_total, active_7d, active_30d, active_90d,
                           signups, posts, comments, events, groups_total, groups_new,
                           captured_at)
  SELECT
    p_day,
    (SELECT count(*) FROM humans WHERE created_at::date <= p_day),
    CASE WHEN p_with_actives THEN (SELECT count(*) FROM humans, bounds
      WHERE created_at < day_end AND last_seen_at > day_end - interval '7 days') END,
    CASE WHEN p_with_actives THEN (SELECT count(*) FROM humans, bounds
      WHERE created_at < day_end AND last_seen_at > day_end - interval '30 days') END,
    CASE WHEN p_with_actives THEN (SELECT count(*) FROM humans, bounds
      WHERE created_at < day_end AND last_seen_at > day_end - interval '90 days') END,
    (SELECT count(*) FROM humans WHERE created_at::date = p_day),
    (SELECT count(*) FROM content WHERE is_post),
    (SELECT count(*) FROM content WHERE NOT is_post),
    (SELECT count(*) FROM events e
      WHERE e.deleted_at IS NULL AND e.created_at::date = p_day
        AND NOT EXISTS (SELECT 1 FROM users b
                         WHERE b.id = e.author_id
                           AND (b.is_bot OR b.review_account OR lower(b.email) LIKE '%@resend.dev'))),
    -- The load test's groups are named "[loadtest] Gruppe N" (seed.ts). 0173.
    (SELECT count(*) FROM groups WHERE deleted_at IS NULL AND created_at::date <= p_day
       AND name NOT LIKE '[loadtest]%' AND system_role IS NULL AND profile_user_id IS NULL),
    (SELECT count(*) FROM groups WHERE deleted_at IS NULL AND created_at::date = p_day
       AND name NOT LIKE '[loadtest]%' AND system_role IS NULL AND profile_user_id IS NULL),
    now()
  ON CONFLICT (day) DO UPDATE SET
    users_total = EXCLUDED.users_total,
    -- A re-run without actives (a backfill) never erases a real count.
    active_7d = COALESCE(EXCLUDED.active_7d, stats.daily_stats.active_7d),
    active_30d = COALESCE(EXCLUDED.active_30d, stats.daily_stats.active_30d),
    active_90d = COALESCE(EXCLUDED.active_90d, stats.daily_stats.active_90d),
    signups = EXCLUDED.signups,
    posts = EXCLUDED.posts,
    comments = EXCLUDED.comments,
    events = EXCLUDED.events,
    groups_total = EXCLUDED.groups_total,
    groups_new = EXCLUDED.groups_new,
    captured_at = EXCLUDED.captured_at;
$$;
