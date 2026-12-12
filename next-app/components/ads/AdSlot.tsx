"use client";

import { useState } from "react";
import { adFor, type AdPlacement } from "@/lib/ads";
import { useT } from "@/lib/i18n/client";
import m from "@/lib/i18n/messages/ads";
import { cn } from "@/components/ui/cn";

/**
 * TURBA: ONE AD SLOT (prototype; see lib/ads.ts). Always labelled
 * "Annonse"/"Sponset" at the top, as Norwegian marketing law asks, with a
 * short answer to "why am I seeing this?". The ad itself is a house ad.
 */
export function AdSlot({ placement, index = 0, className }: { placement: AdPlacement; index?: number; className?: string }) {
  const t = useT(m);
  const [why, setWhy] = useState(false);
  const ad = adFor(placement, index);
  if (!ad) return null;
  const compact = placement === "aside";

  return (
    <aside aria-label={t.label} className={cn("bg-surface rounded-card border border-border overflow-hidden", className)}>
      <div className="flex items-center justify-between px-4 pt-3 pb-2">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          {compact ? t.label : t.sponsored} · {ad.advertiser}
        </span>
        <button
          type="button"
          aria-expanded={why}
          onClick={() => setWhy((v) => !v)}
          className="text-[11px] font-medium text-primary hover:underline"
        >
          {t.why}
        </button>
      </div>
      {why && <p className="px-4 pb-2 text-xs leading-relaxed text-muted-foreground">{t.whyBody}</p>}
      <a href={ad.href} rel="sponsored noopener" target="_blank" className="block no-underline group">
        <div
          aria-hidden="true"
          className={cn("flex items-center justify-center text-white", ad.art, compact ? "h-28 text-4xl" : "h-40 text-5xl")}
        >
          {ad.emoji}
        </div>
        <div className="p-4">
          <p className="text-sm font-semibold text-foreground group-hover:underline">{ad.headline}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{ad.body}</p>
          <span className="mt-3 inline-block rounded-full bg-primary-muted px-3 py-1 text-xs font-semibold text-primary">
            {ad.cta}
          </span>
        </div>
      </a>
    </aside>
  );
}
