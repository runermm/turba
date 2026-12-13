import { randomUUID } from "node:crypto";
import type { FastifyInstance } from "fastify";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { buildServer } from "../src/server.ts";
import {
  admin,
  closeFactories,
  createGroup,
  createMembership,
  createPost,
  createUser,
  uniq,
  type SeededGroup,
  type SeededUser,
} from "./factories.ts";
import { signIn } from "./groups-factories.ts";
import { installMailOutbox, restoreMailOutbox, type MailOutbox } from "./mail-helpers.ts";

/**
 * TURBA: A SITE ADMIN REMOVES A POST OR COMMENT STRAIGHT FROM ITS MENU
 * (`POST /admin/posts/{id}/hide|delete`), with no report filed first, and
 * SEARCHES PEOPLE BY NAME OR EMAIL (`GET /admin/users/search`).
 */

let app: FastifyInstance;
let outbox: MailOutbox;
let staff: SeededUser;
let groupModerator: SeededUser;
let author: SeededUser;
let reader: SeededUser;
let group: SeededGroup;
const cookies: Record<number, string> = {};
const CLIENT = { "x-theta-client": "theta-test/1.0" };
const NAME = uniq("Solveig");

beforeAll(async () => {
  app = await buildServer();
  await app.ready();
  outbox = installMailOutbox();
  staff = await createUser({ name: "Staff Sigrid", admin: true });
  groupModerator = await createUser({ name: "Gruppe Moderator" });
  author = await createUser({ name: `${NAME} Forfatter` });
  reader = await createUser({ name: "Leser Lars" });
  group = await createGroup({ privacyLevel: "private_group", slug: uniq("turba"), name: "Turbagruppa" });
  await createMembership(groupModerator.id, group.id, { role: "moderator" });
  for (const u of [author, reader]) await createMembership(u.id, group.id);
  for (const u of [staff, groupModerator, author, reader]) cookies[u.id] = await signIn(u.id);
});

beforeEach(() => outbox.clear());

afterAll(async () => {
  restoreMailOutbox();
  await app.close();
  await closeFactories();
});

function req(method: "GET" | "POST", url: string, who: SeededUser, body?: unknown) {
  return app.inject({
    method,
    url: `/api/v1${url}`,
    headers: { ...CLIENT, cookie: cookies[who.id]!, "idempotency-key": randomUUID() },
    ...(body === undefined ? {} : { payload: body as object }),
  });
}
const dataOf = (res: { body: string }) => JSON.parse(res.body).data;

const removedNotices = (user: SeededUser) =>
  admin<{ data: Record<string, unknown> }[]>`
    SELECT n.data FROM notifications n WHERE n.user_id = ${user.id} AND n.notification_type = 1035
    ORDER BY n.created_at DESC`;
const groupNotices = (user: SeededUser) =>
  admin<{ data: Record<string, unknown> }[]>`
    SELECT n.data FROM notifications n WHERE n.user_id = ${user.id} AND n.notification_type = 1036
    ORDER BY n.created_at DESC`;

describe("POST /admin/posts/{id}/delete", () => {
  it("is refused to anybody but a site admin", async () => {
    const postId = await createPost({ groupId: group.id, authorId: author.id, bodyRaw: "Hei" });
    expect((await req("POST", `/admin/posts/${postId}/delete`, groupModerator, {})).statusCode).toBe(403);
    expect((await req("GET", `/posts/${postId}`, reader)).statusCode).toBe(200);
  });

  it("deletes a post nobody reported, and tells the author and the group it broke Turba's rules", async () => {
    const postId = await createPost({ groupId: group.id, authorId: author.id, bodyRaw: "Kjøp billig nå" });
    const res = await req("POST", `/admin/posts/${postId}/delete`, staff, { note: "Spam" });
    expect(res.statusCode).toBe(200);
    expect(dataOf(res)).toEqual({ postId, removal: "deleted" });
    expect((await req("GET", `/posts/${postId}`, reader)).statusCode).toBe(404);

    const [own] = await removedNotices(author);
    expect(own?.data).toMatchObject({ removal: "deleted", category: "rules", review_note: "Spam" });
    const [mods] = await groupNotices(groupModerator);
    expect(mods?.data).toMatchObject({ category: "rules" });
    // The email says "reported as illegal content": not sent for this one.
    expect(outbox.to(author.email)).toHaveLength(0);

    expect((await req("POST", `/admin/posts/${postId}/delete`, staff, {})).statusCode).toBe(404);
  });

  it("closes a pending report on what it removes", async () => {
    const postId = await createPost({ groupId: group.id, authorId: author.id, bodyRaw: "Noe stygt" });
    const filed = await req("POST", `/posts/${postId}/reports`, reader, { category: "threats", text: null });
    expect(filed.statusCode).toBe(201);
    expect((await req("POST", `/admin/posts/${postId}/hide`, staff, {})).statusCode).toBe(200);
    const [row] = await admin<{ status: string; outcome: string }[]>`
      SELECT status, outcome FROM content_reports WHERE id = ${Number(dataOf(filed).id)}`;
    expect(row).toEqual({ status: "handled", outcome: "hidden" });
  });

  it("hides a comment, which the author still reads", async () => {
    const rootId = await createPost({ groupId: group.id, authorId: reader.id, bodyRaw: "Tråden" });
    const commentId = await createPost({ groupId: group.id, authorId: author.id, bodyRaw: "Svar", parentId: rootId });
    expect((await req("POST", `/admin/posts/${commentId}/hide`, staff, {})).statusCode).toBe(200);
    const [own] = await removedNotices(author);
    expect(own?.data).toMatchObject({ removal: "hidden", is_comment: true, category: "rules" });
    expect((await req("POST", `/admin/posts/${commentId}/hide`, staff, {})).statusCode).toBe(409);
  });
});

describe("GET /admin/users/search", () => {
  it("finds people by part of a name or an email, for a site admin only", async () => {
    const byName = dataOf(await req("GET", `/admin/users/search?q=${encodeURIComponent(NAME.slice(0, -1))}`, staff));
    expect(byName.map((h: { id: number }) => h.id)).toContain(author.id);
    expect(byName[0]).toMatchObject({ id: author.id, name: `${NAME} Forfatter`, active: true });

    const local = author.email.split("@")[0]!;
    const byEmail = dataOf(await req("GET", `/admin/users/search?q=${encodeURIComponent(local)}`, staff));
    expect(byEmail.map((h: { id: number }) => h.id)).toContain(author.id);

    expect((await req("GET", `/admin/users/search?q=${NAME}`, reader)).statusCode).toBe(403);
  });
});
