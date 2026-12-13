import { z } from "zod";
import { timestamp } from "./common.ts";
import { PostCardSchema } from "./posts.ts";

/**
 * The home feed, on the wire — spec §2.6 #43.
 *
 * `GET /feed` is one cursor-paged collection: the posts of the groups the
 * viewer is an active member of. `GET /theta/feed` did the same thing with two
 * different pagination schemes bolted together (a `?before=` timestamp for
 * `newest`, an OFFSET for `popular`/`recent_comments`); this is one operation
 * with one cursor.
 *
 * IT WAS A UNION. Until ruling O-23 the feed interleaved a second stream —
 * remote fediverse items — and `FeedEntry` was a union discriminated on
 * `kind`. That feature is removed, there is one stream, and the row is a plain
 * object: a one-armed discriminated union is a `switch` every client has to
 * write and no client can ever take the other branch of.
 */

/**
 * ONE ROW OF THE HOME FEED.
 *
 * `sortedAt` IS THE INSTANT THIS PAGE PUT THE ROW AT, so a list can be
 * rendered and grouped by one field without the client re-deriving the
 * server's ordering rule (and getting it wrong for exactly the rows the viewer
 * has taken part in). Concretely:
 *
 *   sort=newest           the post's `createdAt`, which IS that page's key
 *                         (OSO-1478; it used to be `bumpedAt` for a thread the
 *                         viewer had taken part in)
 *   sort=recent_comments  the post's `bumpedAt`, which IS that page's key
 *   sort=popular          THE ONE EXCEPTION: that page is ordered by a
 *                         dimensionless engagement score, which is not a time
 *                         and cannot be published as one. `sortedAt` falls
 *                         back to the row's own instant (`feedAt`), so it
 *                         remains a true fact about the post — it is simply
 *                         not the ordering there, and a client must not group
 *                         a `popular` list by it.
 *
 * It used to be `feedAt` under every sort, which made a correctly DESCENDING
 * `recent_comments` list carry timestamps that ASCENDED.
 */
/**
 * TURBA: WHY A POST IS IN "FOR DEG" (`sort=for_you` only), for the
 * "Hvorfor ser jeg dette?" line under the card. See `forYouPageQuery`.
 */
export const FeedReasonSchema = z
  .object({
    source: z.enum([
      "own",
      "friend",
      "followed_person",
      "group",
      "followed_group",
      "fof",
      "friends_group",
      "discover",
    ]),
    degree: z.number().int().nullable(),
    byFriend: z.boolean(),
    boosted: z.boolean(),
  })
  .meta({ id: "FeedReason" });

export const FeedEntrySchema = z
  .object({
    sortedAt: timestamp(),
    post: PostCardSchema,
    reason: FeedReasonSchema.optional(),
  })
  .meta({ id: "FeedEntry" });

/** TURBA: "Nytt siden sist" — `GET /feed/summary`. */
export const FeedSummarySchema = z
  .object({
    friends: z.number().int(),
    friendNames: z.array(z.string()),
    groups: z.number().int(),
    events: z.number().int(),
  })
  .meta({ id: "FeedSummary" });

export type FeedEntry = z.infer<typeof FeedEntrySchema>;
