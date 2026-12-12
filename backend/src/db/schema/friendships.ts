import { sql } from "drizzle-orm";
import { bigint, check, index, pgTable, primaryKey, text, uniqueIndex } from "drizzle-orm/pg-core";
import { ts } from "./_shared.ts";
import { users } from "./users.ts";

/**
 * TURBA: FRIENDS, LIKE ON FACEBOOK (drizzle/0206).
 *
 * One row per pair of people: `requester` asked `addressee`. `pending` until
 * the addressee accepts it (`accepted`); declining, cancelling and unfriending
 * all delete the row. One row per PAIR whichever way it was asked
 * (`friendships_pair_key`), so two people asking each other at once meet in
 * the same row: the second ask accepts the first (`turba_friend_request`).
 *
 * Accepting makes each a plain member of the other's profile wall
 * (`groups.profile_user_id`, drizzle/0205), which is what puts a friend's
 * profile posts in the home feed and lets them comment and react there;
 * unfriending takes both memberships away.
 *
 * Every write goes through the SECURITY DEFINER functions of drizzle/0206,
 * which act for `app_current_user_id()` only. RLS lets a person read the rows
 * they are in, and nobody else's.
 */
export const friendships = pgTable(
  "friendships",
  {
    requesterId: bigint({ mode: "number" })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    addresseeId: bigint({ mode: "number" })
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    status: text().notNull().default("pending"),
    createdAt: ts().notNull().default(sql`now()`),
    acceptedAt: ts(),
  },
  (t) => [
    primaryKey({ columns: [t.requesterId, t.addresseeId], name: "friendships_pkey" }),
    uniqueIndex("friendships_pair_key").on(
      sql`LEAST(${t.requesterId}, ${t.addresseeId})`,
      sql`GREATEST(${t.requesterId}, ${t.addresseeId})`,
    ),
    index("friendships_addressee_idx").on(t.addresseeId, t.status),
    check("friendships_not_self", sql`${t.requesterId} <> ${t.addresseeId}`),
    check("friendships_status", sql`${t.status} IN ('pending', 'accepted')`),
  ],
);

export type Friendship = typeof friendships.$inferSelect;
