import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { friendsRepo, usersRepo } from "../../data/index.ts";
import { AUTHENTICATED, defineRoute } from "../../http/define-route.ts";
import { ok } from "../../http/envelope.ts";
import { Problem } from "../../http/problems.ts";
import { t } from "../../lib/i18n.ts";
import friendMessages from "../../messages/friends.ts";
import { UserSummarySchema } from "../../schemas/user.ts";

/**
 * TURBA: FRIENDS, LIKE ON FACEBOOK (drizzle/0206).
 *
 * One person asks, the other accepts; either may end it. Friends are plain
 * members of each other's profile wall, so a friend's wall posts come into
 * the home feed and a friend may comment and react on them. Følg stays for
 * the rest: it brings someone's wall posts into the feed and nothing else.
 */

const UserIdParams = z.object({ id: z.coerce.number().int().positive() });

export const FriendStateSchema = z
  .enum(["none", "outgoing", "incoming", "friends"])
  .meta({
    id: "FriendState",
    description:
      "Where the viewer stands with the person: `outgoing` the viewer asked, " +
      "`incoming` the person asked the viewer, `friends` accepted.",
  });

const FriendshipSchema = z.object({ state: FriendStateSchema }).meta({ id: "Friendship" });

const FriendListSchema = z
  .object({
    /** Newest friendship first, capped at `FRIEND_LIST_LIMIT`. */
    people: z.array(UserSummarySchema),
    total: z.number().int().nonnegative(),
  })
  .meta({ id: "FriendList" });

const FriendRequestsSchema = z
  .object({ people: z.array(UserSummarySchema) })
  .meta({ id: "FriendRequests" });

const FRIEND_LIST_LIMIT = 100;

async function summaries(
  ctx: Parameters<typeof usersRepo.userSummariesByIds>[0],
  ids: number[],
) {
  const found = await usersRepo.userSummariesByIds(ctx, ids);
  return ids.flatMap((id) => {
    const person = found.get(id);
    return person ? [person] : [];
  });
}

export async function friendRoutes(app: FastifyInstance): Promise<void> {
  defineRoute(app, {
    method: "PUT",
    url: "/users/:id/friend",
    visibility: AUTHENTICATED,
    summary: "Send en venneforespørsel, eller godta en.",
    description:
      "TURBA. Idempotent. When the person has already asked the viewer, " +
      "this accepts (`friends`); otherwise it asks (`outgoing`). `422` for " +
      "oneself, a bot, a deleted or inactive account and a block either way.",
    schema: { params: UserIdParams },
    response: { data: FriendshipSchema },
    handler: async (request) => {
      const user = request.optionalUser();
      if (!user) throw new Problem("unauthenticated");
      if (request.params.id === user.id) {
        throw new Problem("validationFailed", { message: t(friendMessages).cannotFriendSelf });
      }
      const state = await request.data((ctx) => friendsRepo.request(ctx, request.params.id));
      if (state === "unavailable") {
        throw new Problem("validationFailed", { message: t(friendMessages).friendUnavailable });
      }
      return ok({ state });
    },
  });

  defineRoute(app, {
    method: "DELETE",
    url: "/users/:id/friend",
    unverified: "allowed",
    visibility: AUTHENTICATED,
    summary: "Trekk en forespørsel, avslå en, eller fjern en venn.",
    description: "TURBA. 204, idempotent.",
    schema: { params: UserIdParams },
    response: { noContent: true },
    handler: async (request) => {
      const user = request.optionalUser();
      if (!user) throw new Problem("unauthenticated");
      await request.data((ctx) => friendsRepo.remove(ctx, request.params.id));
    },
  });

  defineRoute(app, {
    method: "GET",
    url: "/users/:id/friendship",
    visibility: AUTHENTICATED,
    summary: "Hvor jeg står med en person.",
    description: "TURBA. `none` for oneself.",
    schema: { params: UserIdParams },
    response: { data: FriendshipSchema },
    handler: async (request) => {
      const state = await request.data((ctx) => friendsRepo.stateWith(ctx, request.params.id));
      return ok({ state });
    },
  });

  defineRoute(app, {
    method: "GET",
    url: "/users/:id/friends",
    visibility: AUTHENTICATED,
    summary: "En persons venner.",
    description: `TURBA. Newest first, at most ${FRIEND_LIST_LIMIT}; \`total\` counts them all.`,
    schema: { params: UserIdParams },
    response: { data: FriendListSchema },
    handler: async (request) =>
      ok(
        await request.data(async (ctx) => {
          const { ids, total } = await friendsRepo.friendsOf(ctx, request.params.id, FRIEND_LIST_LIMIT);
          return { people: await summaries(ctx, ids), total };
        }),
      ),
  });

  defineRoute(app, {
    method: "GET",
    url: "/me/friend-requests",
    visibility: AUTHENTICATED,
    summary: "Venneforespørsler som venter på mitt svar.",
    description: `TURBA. Newest first, at most ${FRIEND_LIST_LIMIT}.`,
    response: { data: FriendRequestsSchema },
    handler: async (request) =>
      ok(
        await request.data(async (ctx) => ({
          people: await summaries(ctx, await friendsRepo.incomingRequests(ctx, FRIEND_LIST_LIMIT)),
        })),
      ),
  });
}
