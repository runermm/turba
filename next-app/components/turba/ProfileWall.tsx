"use client";

import { useEffect, useRef } from "react";
import { useV1Group, useV1GroupPosts } from "@/lib/hooks/useGroupPage";
import { useFollowGroup } from "@/lib/hooks/useFollowGroup";
import { PostCard } from "@/components/PostCard";
import { PostComposer } from "@/components/PostComposer";
import { Loader } from "@/components/ui/Loading";
import { useT } from "@/lib/i18n/client";
import m from "@/lib/i18n/messages/profileWall";

/**
 * TURBA: POSTS ON A PERSON'S OWN PROFILE, outside any group (like Facebook or
 * LinkedIn). Every account has a hidden group of its own
 * (`groups.profile_user_id`, backend drizzle/0205) whose only member is the
 * owner, so the wall is that group's feed and composer, and following the
 * person is following that group: their posts then land in the follower's
 * home feed. The group itself is in no listing (`groupListed`).
 */
export function ProfileWall({
  groupId,
  isOwn,
  name,
}: {
  groupId: number;
  isOwn: boolean;
  name: string;
}) {
  const t = useT(m);
  const ref = String(groupId);
  const { data: group } = useV1Group(ref);
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } = useV1GroupPosts(ref, "newest", {
    enabled: group?.can.readContent === true,
  });

  const observerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = observerRef.current;
    if (!el || !hasNextPage) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) fetchNextPage();
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (!group || !group.can.readContent) return null;
  const posts = data?.pages.flatMap((page) => page.items) ?? [];

  return (
    <section aria-labelledby="profil-innlegg" className="space-y-4">
      <h2 id="profil-innlegg" className="font-semibold text-foreground px-1">
        {t.heading}
      </h2>
      {isOwn && group.can.createPost && (
        <PostComposer groupId={group.id} groupSlug={ref} prompt={t.ownPrompt} placeholder={t.ownPlaceholder} />
      )}
      {isLoading ? (
        <Loader fill={false} className="py-6" />
      ) : posts.length === 0 ? (
        <p className="bg-surface rounded-card border border-border p-5 text-sm text-muted-foreground">
          {isOwn ? t.noPostsOwn : t.noPosts(name)}
        </p>
      ) : (
        posts.map((post) => <PostCard key={post.id} post={post} />)
      )}
      {hasNextPage && <div ref={observerRef} className="h-10" />}
      {isFetchingNextPage && <Loader fill={false} label={t.loadingMore} className="py-4" />}
    </section>
  );
}

/**
 * "Følg" on somebody else's profile: follows their profile group, so their
 * profile posts show in the viewer's home feed. Drawn only once the group is
 * known and the viewer is signed in (`can` says nothing about following, so
 * the group's own `isFollowing` is the state).
 */
export function ProfileFollowButton({ groupId, name }: { groupId: number; name: string }) {
  const t = useT(m);
  const ref = String(groupId);
  const { data: group } = useV1Group(ref);
  const follow = useFollowGroup(ref);
  if (!group || group.viewerMembership?.status === "active") return null;
  const following = !!group.isFollowing;
  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        disabled={follow.isPending}
        aria-pressed={following}
        title={following ? t.unfollowHint : t.followHint(name)}
        onClick={() => follow.mutate(!following)}
        className={
          following
            ? "flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-foreground bg-muted border border-border rounded-xl hover:bg-surface-2 transition-colors"
            : "flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-primary-foreground bg-primary border border-transparent rounded-xl hover:opacity-90 transition-opacity"
        }
      >
        {following ? (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        )}
        {following ? t.unfollow : t.follow}
      </button>
      {follow.isError && <p className="text-xs text-destructive">{t.followFailed}</p>}
    </div>
  );
}
