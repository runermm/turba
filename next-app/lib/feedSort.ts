/**
 * A FEED'S ORDER — a group's and the home feed's take the same three — and
 * its name, for the web's sort menu (`FeedSortMenu`) and Native's
 * (`SortButton` on the feed and a group's posts), so the two cannot drift.
 * Pure: no React, no web-only imports.
 */
export type FeedSort = "newest" | "recent_comments" | "popular";

/**
 * The orders a reader can pick. `popular` is left out (OSO-1478: unused and
 * never checked); the server still answers it, so an installed app that asks
 * for it keeps working.
 */
export const FEED_SORTS: readonly FeedSort[] = ["newest", "recent_comments"];

/** An order by name, from the groups messages (`sortNewest` and its two siblings). */
export function feedSortLabel(t: { sortNewest: string; sortRecentComments: string; sortPopular: string }, sort: FeedSort): string {
  return { newest: t.sortNewest, recent_comments: t.sortRecentComments, popular: t.sortPopular }[sort];
}

/**
 * TURBA: THE HOME FEED'S ORDERS. "For deg" (`for_you`, the ranked feed) comes
 * first and is the default; the time orders stay as alternatives. A group's
 * feed keeps `FEED_SORTS`.
 */
export type HomeFeedSort = FeedSort | "for_you";
export const HOME_FEED_SORTS: readonly HomeFeedSort[] = ["for_you", "newest", "recent_comments"];

export function homeFeedSortLabel(
  t: { sortNewest: string; sortRecentComments: string; sortPopular: string },
  forYou: string,
  sort: HomeFeedSort,
): string {
  return sort === "for_you" ? forYou : feedSortLabel(t, sort);
}
