-- TURBA: THE "FOR DEG" HOME FEED (src/data/feed-for-you.ts).
--
-- Which groups a viewer's "For deg" feed draws from, and why. One row per
-- group, with the reason the feed gives for it:
--
--   own              the viewer's own profile wall
--   friend           a friend's wall (degree 1)
--   followed_person  the wall of somebody the viewer follows
--   group            a group the viewer is an active member of
--   followed_group   a public group the viewer follows
--   fof              the wall of a friend's friend (degree 2) or of a friend
--                    of theirs (degree 3); `degree` says which
--   friends_group    a public group some of the viewer's friends are in and
--                    the viewer is not; `degree` is how many friends
--   discover         serendipity: a few public groups the viewer has no tie
--                    to, picked anew every day, different for every viewer
--
-- `members` is the group's active member count (small groups weigh more).
--
-- SECURITY DEFINER because `friendships` and other people's memberships are
-- not readable to the app role (drizzle/0206). It answers for
-- app_current_user_id() only and returns group ids, never who is friends with
-- whom; the posts themselves are still read through RLS by the caller. Walls
-- (profile groups) are public groups (drizzle/0205), so a friend's friend's
-- wall is readable already; this only points the feed at it.
CREATE OR REPLACE FUNCTION turba_feed_sources()
RETURNS TABLE(group_id bigint, source text, degree int, members int)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  WITH me AS (
    SELECT app_current_user_id() AS id
  ),
  edges AS (
    SELECT f.requester_id AS a, f.addressee_id AS b FROM friendships f WHERE f.status = 'accepted'
    UNION ALL
    SELECT f.addressee_id, f.requester_id FROM friendships f WHERE f.status = 'accepted'
  ),
  blocked AS (
    SELECT b.blocked_user_id AS uid FROM dm_blocks b, me WHERE b.user_id = me.id
    UNION
    SELECT b.user_id FROM dm_blocks b, me WHERE b.blocked_user_id = me.id
  ),
  d1 AS (
    SELECT DISTINCT e.b AS uid FROM edges e, me WHERE e.a = me.id
  ),
  d2 AS (
    SELECT DISTINCT e.b AS uid
      FROM edges e JOIN d1 ON e.a = d1.uid, me
     WHERE e.b <> me.id
       AND e.b NOT IN (SELECT uid FROM d1)
       AND e.b NOT IN (SELECT uid FROM blocked)
     LIMIT 1000
  ),
  d3 AS (
    SELECT DISTINCT e.b AS uid
      FROM edges e JOIN d2 ON e.a = d2.uid, me
     WHERE e.b <> me.id
       AND e.b NOT IN (SELECT uid FROM d1)
       AND e.b NOT IN (SELECT uid FROM d2)
       AND e.b NOT IN (SELECT uid FROM blocked)
     LIMIT 1000
  ),
  mine AS (
    SELECT DISTINCT ON (x.group_id) x.group_id, x.how
      FROM (
        SELECT m.group_id, 'member' AS how, 0 AS rank
          FROM memberships m, me
         WHERE m.user_id = me.id AND m.status = 'active'
        UNION ALL
        SELECT f.group_id, 'follow', 1
          FROM group_follows f
          JOIN groups g ON g.id = f.group_id, me
         WHERE f.user_id = me.id
           AND g.deleted_at IS NULL
           AND g.privacy_level = 'public_group'
           AND (g.parent_id IS NULL OR g.audience = 'open')
      ) x
     ORDER BY x.group_id, x.rank
  ),
  -- A public, top-level-or-open group that is not a wall: one a stranger may
  -- read and follow (src/db/follow-rule.ts, `followableGroup`).
  open_groups AS (
    SELECT g.id
      FROM groups g
     WHERE g.deleted_at IS NULL
       AND g.profile_user_id IS NULL
       AND g.privacy_level = 'public_group'
       AND (g.parent_id IS NULL OR g.audience = 'open')
       AND g.id NOT IN (SELECT group_id FROM mine)
  ),
  friends_groups AS (
    SELECT m.group_id, count(*)::int AS friends
      FROM memberships m
      JOIN d1 ON d1.uid = m.user_id
     WHERE m.status = 'active'
       AND m.group_id IN (SELECT id FROM open_groups)
     GROUP BY m.group_id
     ORDER BY count(*) DESC, m.group_id
     LIMIT 5
  ),
  discover AS (
    SELECT o.id
      FROM open_groups o, me
     WHERE o.id NOT IN (SELECT group_id FROM friends_groups)
       AND EXISTS (SELECT 1 FROM posts p
                    WHERE p.group_id = o.id
                      AND p.parent_id IS NULL
                      AND p.deleted_at IS NULL
                      AND p.created_at > now() - interval '7 days')
     ORDER BY md5(o.id::text || ':' || me.id::text || ':' || current_date::text)
     LIMIT 3
  ),
  rows AS (
    SELECT mine.group_id,
           CASE
             WHEN g.profile_user_id = me.id THEN 'own'
             WHEN g.profile_user_id IS NOT NULL AND g.profile_user_id IN (SELECT uid FROM d1) THEN 'friend'
             WHEN g.profile_user_id IS NOT NULL THEN 'followed_person'
             WHEN mine.how = 'member' THEN 'group'
             ELSE 'followed_group'
           END AS source,
           CASE WHEN g.profile_user_id IN (SELECT uid FROM d1) THEN 1 END AS degree
      FROM mine JOIN groups g ON g.id = mine.group_id, me
     WHERE g.deleted_at IS NULL
    UNION ALL
    SELECT g.id, 'fof', 2
      FROM groups g JOIN d2 ON g.profile_user_id = d2.uid
     WHERE g.deleted_at IS NULL AND g.id NOT IN (SELECT group_id FROM mine)
    UNION ALL
    SELECT g.id, 'fof', 3
      FROM groups g JOIN d3 ON g.profile_user_id = d3.uid
     WHERE g.deleted_at IS NULL AND g.id NOT IN (SELECT group_id FROM mine)
    UNION ALL
    SELECT fg.group_id, 'friends_group', fg.friends FROM friends_groups fg
    UNION ALL
    SELECT d.id, 'discover', NULL FROM discover d
  )
  SELECT r.group_id, r.source, r.degree,
         (SELECT count(*)::int FROM memberships mm
           WHERE mm.group_id = r.group_id AND mm.status = 'active') AS members
    FROM rows r
$$;
--> statement-breakpoint

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'theta_app') THEN
    EXECUTE 'GRANT EXECUTE ON FUNCTION turba_feed_sources() TO theta_app';
  END IF;
END $$;
