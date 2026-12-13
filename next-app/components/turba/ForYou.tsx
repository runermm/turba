"use client";

import type { FeedReason, FeedSummary } from "@theta/api-client";
import { Card } from "@/components/ui/Card";
import { useT } from "@/lib/i18n/client";
import m from "@/lib/i18n/messages/forYou";

/**
 * TURBA: THE PARTS OF "FOR DEG", the ranked home feed (backend
 * `forYouPageQuery` in src/data/content.ts, which says how it ranks).
 *
 *  - `FeedSummaryCard`: "Nytt siden sist" on top, what was waiting.
 *  - `FeedReasonRow`: above a card, a label for the posts from outside the
 *    reader's own circle, and "Hvorfor ser jeg dette?".
 *  - `CaughtUpCard`: the end. The feed is finite on purpose.
 */

type ForYouT = (typeof m)["da"];

export function FeedSummaryCard({ summary }: { summary: FeedSummary }) {
  const t = useT(m);
  const parts: string[] = [];
  if (summary.friends > 0) parts.push(t.summaryFriends(summary.friends, summary.friendNames.join(", ")));
  if (summary.groups > 0) parts.push(t.summaryGroups(summary.groups));
  if (summary.events > 0) parts.push(t.summaryEvents(summary.events));
  return (
    <Card className="p-4">
      <h2 className="text-sm font-semibold text-foreground">{t.summaryHeading}</h2>
      {parts.length === 0 ? (
        <p className="text-sm text-muted-foreground mt-1">{t.summaryNothing}</p>
      ) : (
        <ul className="mt-1 text-sm text-muted-foreground list-disc pl-5 space-y-0.5">
          {parts.map((part) => (
            <li key={part}>{part}</li>
          ))}
        </ul>
      )}
    </Card>
  );
}

function reasonText(t: ForYouT, reason: FeedReason): string {
  switch (reason.source) {
    case "own":
      return t.whyOwn;
    case "friend":
      return t.whyFriend;
    case "followed_person":
      return t.whyFollowedPerson;
    case "group":
      return reason.byFriend ? t.whyGroupByFriend : t.whyGroup;
    case "followed_group":
      return t.whyFollowedGroup;
    case "fof":
      return reason.degree === 2 ? t.whyFof2 : t.whyFof3;
    case "friends_group":
      return t.whyFriendsGroup(reason.degree ?? 1);
    case "discover":
    default:
      return t.whyDiscover;
  }
}

function reasonLabel(t: ForYouT, reason: FeedReason): string | null {
  switch (reason.source) {
    case "fof":
      return reason.degree === 2 ? t.labelFof : t.labelFof3;
    case "friends_group":
      return t.labelFriendsGroup;
    case "discover":
      return t.labelDiscover;
    default:
      return null;
  }
}

export function FeedReasonRow({ reason }: { reason: FeedReason }) {
  const t = useT(m);
  const label = reasonLabel(t, reason);
  return (
    <div className="flex items-start justify-between gap-3 px-1 mb-1 text-xs text-muted-foreground">
      <span className="font-medium">{label}</span>
      <details className="text-right max-w-[75%]">
        <summary className="cursor-pointer hover:text-foreground hover:underline">{t.why}</summary>
        <p className="mt-1 text-left text-foreground">
          {reasonText(t, reason)}
          {reason.boosted && reason.source !== "own" ? ` ${t.whyBoosted}` : ""}
        </p>
      </details>
    </div>
  );
}

export function CaughtUpCard({ onOlder }: { onOlder: () => void }) {
  const t = useT(m);
  return (
    <Card className="p-6 text-center">
      <p className="text-base font-semibold text-foreground">{t.caughtUpHeading}</p>
      <p className="text-sm text-muted-foreground mt-1">{t.caughtUpText}</p>
      <button type="button" onClick={onOlder} className="mt-3 text-sm text-primary hover:underline">
        {t.caughtUpOlder}
      </button>
    </Card>
  );
}
