import { defineMessages } from "../core";

/**
 * TURBA: a site admin removes a post or comment straight from its menu
 * (`POST /admin/posts/{id}/hide|delete`), with no report filed first.
 */
const en = {
  menuItem: "Remove as Turba admin",
  title: (isComment: boolean) => (isComment ? "Remove this comment as Turba" : "Remove this post as Turba"),
  intro: (isComment: boolean) =>
    `The ${isComment ? "comment" : "post"} is removed as Turba's: the group's admins can neither read nor restore it. ` +
    "The author and the group's admins are told it broke Turba's rules.",
  noteLabel: "Note to the author and the group's admins (optional)",
  hide: "Hide",
  delete: "Delete",
  working: "Removing…",
  failed: "It wasn't removed. Please try again.",
};

export default defineMessages({
  da: {
    menuItem: "Fjern som Turba-admin",
    title: (isComment: boolean) => (isComment ? "Fjern kommentaren som Turba" : "Fjern opslaget som Turba"),
    intro: (isComment: boolean) =>
      `${isComment ? "Kommentaren" : "Opslaget"} fjernes som Turbas: gruppens administratorer kan hverken læse eller gendanne det. ` +
      "Forfatteren og gruppens administratorer får besked om, at det brød Turbas regler.",
    noteLabel: "Note til forfatteren og gruppens administratorer (valgfri)",
    hide: "Skjul",
    delete: "Slet",
    working: "Fjerner…",
    failed: "Det blev ikke fjernet. Prøv igen.",
  },
  en,
  kl: en,
  klPending: ["menuItem", "title", "intro", "noteLabel", "hide", "delete", "working", "failed"],
  nb: {
    menuItem: "Fjern som Turba-admin",
    title: (isComment: boolean) => (isComment ? "Fjern kommentaren som Turba" : "Fjern innlegget som Turba"),
    intro: (isComment: boolean) =>
      `${isComment ? "Kommentaren" : "Innlegget"} fjernes som Turbas: gruppens administratorer kan verken lese eller gjenopprette det. ` +
      "Forfatteren og gruppens administratorer får beskjed om at det brøt Turbas regler.",
    noteLabel: "Merknad til forfatteren og gruppens administratorer (valgfritt)",
    hide: "Skjul",
    delete: "Slett",
    working: "Fjerner…",
    failed: "Det ble ikke fjernet. Prøv igjen.",
  },
});
