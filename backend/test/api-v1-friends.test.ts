import type { FastifyInstance } from "fastify";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { buildServer } from "../src/server.ts";
import { closeFactories, createUser, type SeededUser } from "./factories.ts";
import { signIn } from "./groups-factories.ts";

/**
 * TURBA: friends (drizzle/0206). Ask, accept, and the two are members of each
 * other's profile wall: wall posts in the home feed, comments allowed.
 */

let app: FastifyInstance;
let ingrid: SeededUser;
let kari: SeededUser;
let lars: SeededUser;
const cookies: Record<number, string> = {};
const CLIENT = { "x-theta-client": "theta-test/1.0" };

beforeAll(async () => {
  app = await buildServer();
  await app.ready();
  ingrid = await createUser({ name: "Ingrid Venn" });
  kari = await createUser({ name: "Kari Venn" });
  lars = await createUser({ name: "Lars Fremmed" });
  for (const u of [ingrid, kari, lars]) cookies[u.id] = await signIn(u.id);
});

afterAll(async () => {
  await app.close();
  await closeFactories();
});

function req(method: "GET" | "POST" | "PUT" | "DELETE", url: string, who: SeededUser | null, body?: unknown) {
  return app.inject({
    method,
    url: `/api/v1${url}`,
    headers: {
      ...CLIENT,
      ...(who ? { cookie: cookies[who.id]! } : {}),
      ...(method === "POST" ? { "idempotency-key": `venn-${Math.random().toString(36).slice(2)}` } : {}),
    },
    ...(body === undefined ? {} : { payload: body as object }),
  });
}

const dataOf = (res: { body: string }) => JSON.parse(res.body).data;
const stateOf = async (who: SeededUser, other: SeededUser) =>
  dataOf(await req("GET", `/users/${other.id}/friendship`, who)).state;

async function wallOf(who: SeededUser): Promise<number> {
  const res = await req("GET", `/users/${who.id}`, who);
  expect(res.statusCode).toBe(200);
  return dataOf(res).profileGroupId;
}

async function feedIds(who: SeededUser): Promise<number[]> {
  const res = await req("GET", "/feed?limit=50", who);
  expect(res.statusCode).toBe(200);
  return dataOf(res).map((e: { post: { id: number } }) => e.post.id);
}

describe("friends", () => {
  it("asks, accepts, and shares wall posts with comments", async () => {
    const wall = await wallOf(ingrid);
    const posted = await req("POST", `/groups/${wall}/posts`, ingrid, { bodyMarkdown: "Hei fra profilen min" });
    expect(posted.statusCode).toBe(201);
    const postId = dataOf(posted).id;

    expect(await stateOf(kari, ingrid)).toBe("none");
    // A stranger cannot join a wall to get in.
    expect((await req("PUT", `/groups/${wall}/membership`, kari, {})).statusCode).toBe(403);

    const asked = await req("PUT", `/users/${ingrid.id}/friend`, kari);
    expect(asked.statusCode).toBe(200);
    expect(dataOf(asked).state).toBe("outgoing");
    expect(await stateOf(ingrid, kari)).toBe("incoming");
    const waiting = dataOf(await req("GET", "/me/friend-requests", ingrid)).people;
    expect(waiting.map((p: { id: number }) => p.id)).toEqual([kari.id]);
    expect(await feedIds(kari)).not.toContain(postId);

    const accepted = await req("PUT", `/users/${kari.id}/friend`, ingrid);
    expect(dataOf(accepted).state).toBe("friends");
    expect(await stateOf(kari, ingrid)).toBe("friends");
    expect(dataOf(await req("GET", "/me/friend-requests", ingrid)).people).toEqual([]);

    const friends = dataOf(await req("GET", `/users/${ingrid.id}/friends`, lars));
    expect(friends.total).toBe(1);
    expect(friends.people[0].id).toBe(kari.id);

    expect(await feedIds(kari)).toContain(postId);
    const post = dataOf(await req("GET", `/posts/${postId}`, kari));
    expect(post.can.comment).toBe(true);
    const comment = await req("POST", `/posts/${postId}/comments`, kari, { bodyMarkdown: "Så fint!" });
    expect(comment.statusCode).toBe(201);

    // A stranger reads the public wall post but may not comment.
    const seen = dataOf(await req("GET", `/posts/${postId}`, lars));
    expect(seen.can.comment).toBe(false);

    // The wall is nobody's group: not in Kari's own profile group list.
    const profile = dataOf(await req("GET", `/users/${kari.id}`, kari));
    expect(profile.groups.map((g: { id: number }) => g.id)).not.toContain(wall);

    expect((await req("DELETE", `/users/${ingrid.id}/friend`, kari)).statusCode).toBe(204);
    expect(await stateOf(ingrid, kari)).toBe("none");
    expect(await feedIds(kari)).not.toContain(postId);
    expect(dataOf(await req("GET", `/posts/${postId}`, kari)).can.comment).toBe(false);
  });

  it("refuses oneself, and a block ends it", async () => {
    expect((await req("PUT", `/users/${lars.id}/friend`, lars)).statusCode).toBe(422);
    await req("PUT", `/users/${lars.id}/friend`, ingrid);
    expect(await stateOf(lars, ingrid)).toBe("incoming");
    expect((await req("PUT", `/me/blocks/${ingrid.id}`, lars)).statusCode).toBeLessThan(300);
    expect(await stateOf(lars, ingrid)).toBe("none");
    expect((await req("PUT", `/users/${lars.id}/friend`, ingrid)).statusCode).toBe(422);
  });

  it("two asks at once meet as friends", async () => {
    const a = await createUser({ name: "Ole A" });
    const b = await createUser({ name: "Marit B" });
    cookies[a.id] = await signIn(a.id);
    cookies[b.id] = await signIn(b.id);
    await req("PUT", `/users/${b.id}/friend`, a);
    expect(dataOf(await req("PUT", `/users/${a.id}/friend`, b)).state).toBe("friends");
  });
});
