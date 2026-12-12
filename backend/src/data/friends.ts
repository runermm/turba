import { sql } from "drizzle-orm";
import type { DataContext } from "./context.ts";

/**
 * TURBA: FRIENDS (drizzle/0206). Every write is one of the SECURITY DEFINER
 * functions there, acting for the signed-in viewer only; reads go through RLS,
 * which shows a person the rows they are in and nobody else's.
 */

export type FriendState = "none" | "outgoing" | "incoming" | "friends";

/** Ask, or accept the other person's ask. `unavailable`: no such person, a bot, or a block. */
export async function request(
  ctx: DataContext,
  otherId: number,
): Promise<"friends" | "outgoing" | "unavailable"> {
  const [row] = (await ctx.tx.execute(
    sql`SELECT turba_friend_request(${otherId}::bigint) AS state`,
  )) as unknown as { state: "friends" | "outgoing" | "unavailable" }[];
  return row!.state;
}

/** Cancel an ask, decline one, or unfriend. Idempotent. */
export async function remove(ctx: DataContext, otherId: number): Promise<void> {
  await ctx.tx.execute(sql`SELECT turba_friend_remove(${otherId}::bigint)`);
}

/** Where the viewer stands with `otherId`. */
export async function stateWith(ctx: DataContext, otherId: number): Promise<FriendState> {
  const me = ctx.viewer.id;
  if (me == null || me === otherId) return "none";
  const [row] = (await ctx.tx.execute(sql`
    SELECT f.status, f.requester_id = ${me} AS mine
      FROM friendships f
     WHERE (f.requester_id = ${me} AND f.addressee_id = ${otherId})
        OR (f.requester_id = ${otherId} AND f.addressee_id = ${me})`)) as unknown as {
    status: "pending" | "accepted";
    mine: boolean;
  }[];
  if (!row) return "none";
  if (row.status === "accepted") return "friends";
  return row.mine ? "outgoing" : "incoming";
}

/** A person's friends, newest first, capped; and how many they have. */
export async function friendsOf(
  ctx: DataContext,
  userId: number,
  limit: number,
): Promise<{ ids: number[]; total: number }> {
  const rows = (await ctx.tx.execute(
    sql`SELECT id FROM turba_friend_ids(${userId}::bigint) AS id`,
  )) as unknown as { id: string | number }[];
  const ids = rows.map((r) => Number(r.id));
  return { ids: ids.slice(0, limit), total: ids.length };
}

/** Asks waiting for the viewer's answer, newest first. */
export async function incomingRequests(ctx: DataContext, limit: number): Promise<number[]> {
  const me = ctx.viewer.id;
  if (me == null) return [];
  const rows = (await ctx.tx.execute(sql`
    SELECT f.requester_id AS id
      FROM friendships f
      JOIN users u ON u.id = f.requester_id AND u.deleted_at IS NULL
     WHERE f.addressee_id = ${me} AND f.status = 'pending'
     ORDER BY f.created_at DESC
     LIMIT ${limit}`)) as unknown as { id: string | number }[];
  return rows.map((r) => Number(r.id));
}
