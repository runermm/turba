/**
 * TURBA: ADVERTISING (prototype).
 *
 * Turba, unlike Theta, carries ads. This prototype has no ad server: the slots
 * show house ads from this list, so partners can see where ads go and how they
 * are marked. The real thing would fetch an ad per slot from an ad service
 * (own sales, or a Norwegian network), chosen by place and group topic — never
 * by reading members' posts or messages — and only with consent where the law
 * asks for it.
 */
export type AdPlacement = "aside" | "feed";

export interface Ad {
  id: string;
  advertiser: string;
  headline: string;
  body: string;
  cta: string;
  href: string;
  /** Tailwind classes for the picture area (a gradient stands in for the advertiser's image). */
  art: string;
  emoji: string;
}

export const DEMO_ADS: Record<AdPlacement, Ad[]> = {
  aside: [
    {
      id: "aside-sport",
      advertiser: "Nærbutikken Sport",
      headline: "Klar for vintersesongen?",
      body: "20 % på langrennsski og staver for medlemmer i idrettslag. Vis Turba-gruppen din i kassa.",
      cta: "Se tilbudet",
      href: "https://turba.no/annonser",
      art: "bg-gradient-to-br from-sky-400 to-indigo-600",
      emoji: "⛷️",
    },
  ],
  feed: [
    {
      id: "feed-bakeri",
      advertiser: "Bakeriet på hjørnet",
      headline: "Kaker til dugnad og årsmøte",
      body: "Lag og foreninger får 15 % på bestillinger over 500 kr. Bestill senest dagen før.",
      cta: "Bestill",
      href: "https://turba.no/annonser",
      art: "bg-gradient-to-br from-amber-300 to-rose-500",
      emoji: "🧁",
    },
  ],
};

/** After how many posts the feed shows a sponsored card, and then again every so many. */
export const FEED_AD_EVERY = 4;

export function adFor(placement: AdPlacement, index = 0): Ad | null {
  const list = DEMO_ADS[placement];
  return list.length ? list[index % list.length] : null;
}
