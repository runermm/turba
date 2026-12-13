import type { FastifyInstance } from "fastify";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { buildServer } from "../src/server.ts";
import { closeFactories, createGroup, createMembership, createPost, createUser, type SeededUser } from "./factories.ts";
import { signIn } from "./groups-factories.ts";

/**
 * TURBA: "For deg" (`sort=for_you`, drizzle/0208, `forYouPageQuery`).
 * Ingrid — Kari — Lars — Ole is a chain of friendships, so for Ingrid Kari is
 * a friend, Lars a friend's friend and Ole one step further.
 */

let app: FastifyInstance;
let ingrid: SeededUser;
let kari: SeededUser;
let lars: SeededUser;
let ole: SeededUser;
const cookies: Record<number, string> = {};
const CLIENT = { "x-theta-client": "theta-test/1.0" };
const posts: Record<string, number> = {};

function req(method: "GET" | "POST" | "PUT", url: string, who: SeededUser, body?: unknown) {
  return app.inject({
    method,
    url: `/api/v1${url}`,
    headers: {
      ...CLIENT,
      cookie: cookies[who.id]!,
      ...(method === "POST" ? { "idempotency-key": `fy-${Math.random().toString(36).slice(2)}` } : {}),
    },
    ...(body === undefined ? {} : { payload: body as object }),
  });
}

const dataOf = (res: { body: string }) => JSON.parse(res.body).data;

async function wallOf(who: SeededUser): Promise<number> {
  return dataOf(await req("GET", `/users/${who.id}`, who)).profileGroupId;
}

async function befriend(a: SeededUser, b: SeededUser) {
  await req("PUT", `/users/${b.id}/friend`, a);
  expect(dataOf(await req("PUT", `/users/${a.id}/friend`, b)).state).toBe("friends");
}

async function postOnWall(who: SeededUser, text: string): Promise<number> {
  const res = await req("POST", `/groups/${await wallOf(who)}/posts`, who, { bodyMarkdown: text });
  expect(res.statusCode).toBe(201);
  return dataOf(res).id;
}

type Entry = { post: { id: number }; reason?: { source: string; degree: number | null; boosted: boolean } };

async function forYou(who: SeededUser): Promise<Entry[]> {
  const res = await req("GET", "/feed?sort=for_you&limit=50", who);
  expect(res.statusCode).toBe(200);
  return dataOf(res);
}

beforeAll(async () => {
  app = await buildServer();
  await app.ready();
  ingrid = await createUser({ name: "Ingrid Rang" });
  kari = await createUser({ name: "Kari Rang" });
  lars = await createUser({ name: "Lars Rang" });
  ole = await createUser({ name: "Ole Rang" });
  for (const u of [ingrid, kari, lars, ole]) cookies[u.id] = await signIn(u.id);
  await befriend(ingrid, kari);
  await befriend(kari, lars);
  await befriend(lars, ole);
  posts.ole = await postOnWall(ole, "Ole, tre ledd ut");
  posts.lars = await postOnWall(lars, "Lars, venn av en venn");
  posts.kari = await postOnWall(kari, "Kari, en venn");
});

afterAll(async () => {
  await app.close();
  await closeFactories();
});

describe("For deg", () => {
  it("ranks a friend above a friend's friend above one step further, and says why", async () => {
    const feed = await forYou(ingrid);
    const at = (id: number) => feed.findIndex((e) => e.post.id === id);
    expect(at(posts.kari!)).toBeGreaterThanOrEqual(0);
    expect(at(posts.kari!)).toBeLessThan(at(posts.lars!));
    expect(at(posts.lars!)).toBeLessThan(at(posts.ole!));
    expect(feed[at(posts.kari!)]!.reason).toMatchObject({ source: "friend", degree: 1 });
    expect(feed[at(posts.lars!)]!.reason).toMatchObject({ source: "fof", degree: 2 });
    expect(feed[at(posts.ole!)]!.reason).toMatchObject({ source: "fof", degree: 3 });
  });

  it("lets a reaction lift an author, but not above a friend", async () => {
    // Ingrid cannot react on Lars's wall (friends only), so she reacts to him
    // in a group they share.
    const group = await createGroup({ name: "Felles klubb" });
    await createMembership(ingrid.id, group.id);
    await createMembership(lars.id, group.id);
    const inGroup = await createPost({ groupId: group.id, authorId: lars.id, bodyRaw: "Lars i klubben" });
    const reacted = await req("PUT", `/posts/${inGroup}/reaction`, ingrid, { emoji: "👍" });
    expect(reacted.statusCode).toBeLessThan(300);
    const feed = await forYou(ingrid);
    const larsWall = feed.find((e) => e.post.id === posts.lars);
    expect(larsWall?.reason?.boosted).toBe(true);
    const at = (id: number) => feed.findIndex((e) => e.post.id === id);
    expect(at(posts.kari!)).toBeLessThan(at(posts.lars!));
  });

  it("the time-ordered feed does not reach friends' friends", async () => {
    const res = await req("GET", "/feed?sort=newest&limit=50", ingrid);
    const ids = dataOf(res).map((e: Entry) => e.post.id);
    expect(ids).toContain(posts.kari);
    expect(ids).not.toContain(posts.lars);
  });

  it("summarises what is new since last time", async () => {
    const res = await req("GET", "/feed/summary", ingrid);
    expect(res.statusCode).toBe(200);
    const summary = dataOf(res);
    expect(summary.friends).toBeGreaterThanOrEqual(1);
    expect(summary.friendNames).toContain("Kari Rang");
  });
});
