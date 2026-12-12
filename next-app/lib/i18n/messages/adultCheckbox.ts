import { defineMessages } from "../core";

/**
 * "Jeg er fyldt 18 år" on every form that makes an account: Turba is for
 * adults (vilkår for brug). BankID's birthdate is the proof, at verification;
 * this is the person's own word at the door. The app says the same.
 */
export default defineMessages({
  da: {
    label: "Jeg er fyldt 18 år",
    help: "Turba er for nuværende kun for voksne. Vi arbejder på en god måde at lade børn og unge under 18 deltage på en måde der passer til dem.",
    missing: "Sæt kryds, hvis du er fyldt 18 år.",
  },
  en: {
    label: "I am 18 or older",
    help: "For now, Turba is for adults only. We are working on a good way for children and young people under 18 to take part, in a way that suits them.",
    missing: "Tick the box if you are 18 or older.",
  },
  kl: {
    label: "Jeg er fyldt 18 år",
    help: "Turba er for nuværende kun for voksne. Vi arbejder på en god måde at lade børn og unge under 18 deltage på en måde der passer til dem.",
    missing: "Sæt kryds, hvis du er fyldt 18 år.",
  },
  // Greenlandic not yet reviewed: shown in Danish (OSO-1646).
  klPending: ["label", "help", "missing"],
  nb: {
    label: "Jeg har fylt 18 år",
    help: "Turba er foreløpig bare for voksne. Vi jobber med en god måte å la barn og unge under 18 være med på, tilpasset dem.",
    missing: "Kryss av hvis du har fylt 18 år.",
  },
});
