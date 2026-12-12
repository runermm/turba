"use client";

import Link from "next/link";
import { useState } from "react";
import type { UserSummary } from "@theta/api-client";
import { Avatar } from "@/components/ui/Avatar";
import { useMe } from "@/lib/hooks/useConversations";
import { useFriendRequests, useFriends, useFriendship, useSetFriend } from "@/lib/hooks/useFriends";
import { profileHref } from "@/lib/profileHref";
import { useT } from "@/lib/i18n/client";
import m from "@/lib/i18n/messages/friends";

/**
 * TURBA: FRIENDS, LIKE ON FACEBOOK (backend drizzle/0206). One person asks,
 * the other accepts. Friends are members of each other's profile wall, so a
 * friend's wall posts come into the home feed and a friend may comment and
 * react on them. Følg stays for everybody else: feed only.
 */

const PRIMARY =
  "flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-primary-foreground bg-primary border border-transparent rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50";
const SECONDARY =
  "flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-foreground bg-muted border border-border rounded-xl hover:bg-surface-2 transition-colors disabled:opacity-50";
const SMALL_PRIMARY =
  "px-3 py-1.5 rounded-lg text-xs font-medium text-primary-foreground bg-primary border border-transparent hover:opacity-90 disabled:opacity-50";
const SMALL_SECONDARY =
  "px-3 py-1.5 rounded-lg text-xs font-medium text-foreground bg-muted border border-border hover:bg-surface-2 disabled:opacity-50";

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function Plus() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

/** Legg til venn / Forespørsel sendt / Godta + Avslå / Venner, on somebody else's profile. */
export function FriendButton({ userId, small = false }: { userId: number; small?: boolean }) {
  const t = useT(m);
  const me = useMe();
  const signedIn = !!me.data;
  const { data: state } = useFriendship(userId, { enabled: signedIn && me.data?.id !== userId });
  const set = useSetFriend(userId);
  const [confirmRemove, setConfirmRemove] = useState(false);
  if (!signedIn || me.data?.id === userId || !state) return null;

  const primary = small ? SMALL_PRIMARY : PRIMARY;
  const secondary = small ? SMALL_SECONDARY : SECONDARY;
  const busy = set.isPending;

  let body: React.ReactNode;
  if (state === "none") {
    body = (
      <button type="button" disabled={busy} onClick={() => set.mutate(true)} className={primary}>
        {!small && <Plus />}
        {t.add}
      </button>
    );
  } else if (state === "outgoing") {
    body = (
      <button type="button" disabled={busy} title={t.cancelHint} onClick={() => set.mutate(false)} className={secondary}>
        {!small && <Check />}
        {t.sent}
      </button>
    );
  } else if (state === "incoming") {
    body = (
      <div className="flex gap-2">
        <button type="button" disabled={busy} onClick={() => set.mutate(true)} className={primary}>
          {t.accept}
        </button>
        <button type="button" disabled={busy} onClick={() => set.mutate(false)} className={secondary}>
          {t.decline}
        </button>
      </div>
    );
  } else if (confirmRemove) {
    body = (
      <div className="flex gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={() => set.mutate(false, { onSettled: () => setConfirmRemove(false) })}
          className={`${secondary} text-destructive`}
        >
          {t.remove}
        </button>
        <button type="button" disabled={busy} onClick={() => setConfirmRemove(false)} className={secondary}>
          {t.keep}
        </button>
      </div>
    );
  } else {
    body = (
      <button type="button" aria-expanded={false} onClick={() => setConfirmRemove(true)} className={secondary}>
        {!small && <Check />}
        {t.friends}
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      {body}
      {set.isError && <p className="text-xs text-destructive">{t.failed}</p>}
    </div>
  );
}

function PersonLink({ person, children }: { person: UserSummary; children?: React.ReactNode }) {
  const href = profileHref(person.id) ?? "#";
  return (
    <Link href={href} className="flex min-w-0 items-center gap-2 hover:underline">
      <Avatar url={person.avatar.medium} name={person.name ?? ""} size="sm" />
      <span className="min-w-0 truncate text-sm font-medium text-foreground">{person.name}</span>
      {children}
    </Link>
  );
}

function RequestRow({ person }: { person: UserSummary }) {
  const t = useT(m);
  const set = useSetFriend(person.id);
  return (
    <li className="flex flex-wrap items-center justify-between gap-2 py-2">
      <div className="min-w-0">
        <PersonLink person={person} />
        <p className="ml-10 text-xs text-muted-foreground">{t.wantsToBeFriends}</p>
      </div>
      <div className="flex gap-2">
        <button type="button" disabled={set.isPending} onClick={() => set.mutate(true)} className={SMALL_PRIMARY}>
          {t.accept}
        </button>
        <button type="button" disabled={set.isPending} onClick={() => set.mutate(false)} className={SMALL_SECONDARY}>
          {t.decline}
        </button>
      </div>
      {set.isError && <p className="w-full text-xs text-destructive">{t.failed}</p>}
    </li>
  );
}

/** Asks waiting for the viewer's answer: on the home feed and on the viewer's own profile. Nothing when none. */
export function FriendRequestsCard({ className = "" }: { className?: string }) {
  const t = useT(m);
  const me = useMe();
  const { data: people } = useFriendRequests({ enabled: !!me.data });
  if (!people || people.length === 0) return null;
  return (
    <section aria-labelledby="venneforesporsler" className={`bg-surface rounded-card border border-border p-4 ${className}`}>
      <h2 id="venneforesporsler" className="font-semibold text-foreground">
        {t.requestsHeading} ({people.length})
      </h2>
      <ul className="divide-y divide-border">
        {people.map((p) => (
          <RequestRow key={p.id} person={p} />
        ))}
      </ul>
    </section>
  );
}

/** "Venner (N)" on a profile: faces and names, newest friendship first. */
export function FriendsSection({ userId, isOwn, name }: { userId: number; isOwn: boolean; name: string }) {
  const t = useT(m);
  const me = useMe();
  const { data } = useFriends(userId, { enabled: !!me.data });
  if (!data) return null;
  return (
    <section aria-labelledby="profil-venner" className="bg-surface rounded-card border border-border p-4 space-y-3">
      <h2 id="profil-venner" className="font-semibold text-foreground">
        {t.friendsHeading(data.total)}
      </h2>
      {data.people.length === 0 ? (
        <p className="text-sm text-muted-foreground">{isOwn ? t.noFriendsOwn : t.noFriends(name)}</p>
      ) : (
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {data.people.map((p) => (
            <li key={p.id}>
              <PersonLink person={p} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/**
 * Under a profile post, for somebody who may not comment or react there: the
 * wall's members are its owner's friends, so the way in is a friendship, never
 * "Bli medlem" (the wall is no group anybody joins).
 */
export function ProfilePostFriendPrompt({
  owner,
  onClose,
}: {
  owner: UserSummary | null | undefined;
  onClose?: () => void;
}) {
  const t = useT(m);
  return (
    <div className="mx-gutter mb-3 flex flex-wrap items-center gap-2 rounded-xl border border-border bg-surface-2 px-3 py-2 text-sm text-muted-foreground">
      <p className="min-w-0 flex-1">{owner?.name ? t.friendsOnly(owner.name) : t.friendsOnlyNoName}</p>
      {owner && <FriendButton userId={owner.id} small />}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="shrink-0 rounded-control text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  );
}
