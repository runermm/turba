import { defineMessages } from "../core";

/**
 * TURBA: posts on a person's own profile (`components/turba/ProfileWall.tsx`),
 * outside any group, like on Facebook or LinkedIn. Bokmål first: Turba's
 * default language; the Danish and English sides exist because every module
 * needs them.
 */
export default defineMessages({
  da: {
    heading: "Opslag",
    ownPrompt: "Skriv et opslag på din profil",
    ownPlaceholder: "Hvad vil du dele med dem, der følger dig?",
    noPostsOwn: "Du har ikke skrevet noget på din profil endnu. Det du skriver her, ses af alle der følger dig.",
    noPosts: (name: string) => `${name} har ikke skrevet noget på sin profil endnu.`,
    follow: "Følg",
    unfollow: "Følger",
    unfollowHint: "Stop med at følge",
    followHint: (name: string) => `Se opslagene til ${name} i dit feed`,
    followFailed: "Det lykkedes ikke. Prøv igen.",
    loadingMore: "Henter flere opslag",
  },
  en: {
    heading: "Posts",
    ownPrompt: "Write a post on your profile",
    ownPlaceholder: "What would you like to share with your followers?",
    noPostsOwn: "You haven't posted on your profile yet. What you write here is seen by everyone who follows you.",
    noPosts: (name) => `${name} hasn't posted on their profile yet.`,
    follow: "Follow",
    unfollow: "Following",
    unfollowHint: "Unfollow",
    followHint: (name) => `See ${name}'s posts in your feed`,
    followFailed: "That didn't work. Please try again.",
    loadingMore: "Loading more posts",
  },
  kl: {
    heading: "Posts",
    ownPrompt: "Write a post on your profile",
    ownPlaceholder: "What would you like to share with your followers?",
    noPostsOwn: "You haven't posted on your profile yet. What you write here is seen by everyone who follows you.",
    noPosts: (name) => `${name} hasn't posted on their profile yet.`,
    follow: "Follow",
    unfollow: "Following",
    unfollowHint: "Unfollow",
    followHint: (name) => `See ${name}'s posts in your feed`,
    followFailed: "That didn't work. Please try again.",
    loadingMore: "Loading more posts",
  },
  klPending: ["heading", "ownPrompt", "ownPlaceholder", "noPostsOwn", "noPosts", "follow", "unfollow", "unfollowHint", "followHint", "followFailed", "loadingMore"],
  nb: {
    heading: "Innlegg",
    ownPrompt: "Skriv et innlegg på profilen din",
    ownPlaceholder: "Hva vil du dele med dem som følger deg?",
    noPostsOwn: "Du har ikke skrevet noe på profilen din ennå. Det du skriver her, ser alle som følger deg.",
    noPosts: (name: string) => `${name} har ikke skrevet noe på profilen sin ennå.`,
    follow: "Følg",
    unfollow: "Følger",
    unfollowHint: "Slutt å følge",
    followHint: (name: string) => `Se innleggene til ${name} i feeden din`,
    followFailed: "Det gikk ikke. Prøv igjen.",
    loadingMore: "Henter flere innlegg",
  },
});
