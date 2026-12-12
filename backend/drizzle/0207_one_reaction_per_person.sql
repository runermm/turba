-- TURBA: one reaction per person on a post or comment, as on Facebook and
-- LinkedIn (src/data/reactions.ts `setReaction`). Theta allowed several
-- (OSO-1242); keep each person's newest and drop the rest.
DELETE FROM reactions r
 USING reactions newer
 WHERE newer.post_id = r.post_id
   AND newer.user_id = r.user_id
   AND (newer.created_at, newer.id) > (r.created_at, r.id);
