import { defineMessages } from "../core";

/**
 * "Fortryd navneskift" (`/navn/fortryd/<token>`): the page a name change's
 * mail links to, whose button puts the previous name back and gives the free
 * name change back (backend drizzle/0200, 0201). "For mange forsøg" and "Noget gik galt" are
 * `auth`'s.
 */
export default defineMessages({
  da: {
    title: "Fortryd navneskift",
    intro:
      "Var det ikke dig, der skiftede dit navn? Så kan du sætte det gamle navn tilbage her. Så får du også dit navneskift tilbage.",
    undo: "Fortryd ændringen",
    undoing: "Fortryder …",
    doneHeading: "Dit navn er sat tilbage",
    doneName: (name: string) => `Dit navn er nu ${name}.`,
    signedOut: "Du er logget ud på alle enheder for en sikkerheds skyld.",
    verifiedNameOff:
      "Det blå flueben kan slås til igen med BankID under Indstillinger › Verificering. Det tæller ikke som et navneskift.",
    linkGone: "Linket er brugt eller udløbet.",
    logIn: "Log ind",
  },
  en: {
    title: "Undo name change",
    intro:
      "Wasn't it you who changed your name? Then you can put the old name back here. You also get your name change back.",
    undo: "Undo the change",
    undoing: "Undoing …",
    doneHeading: "Your name has been put back",
    doneName: (name) => `Your name is now ${name}.`,
    signedOut: "You have been signed out on all devices, to be safe.",
    verifiedNameOff:
      "The blue check can be turned on again with BankID under Settings › Verification. It doesn't count as a name change.",
    linkGone: "The link has been used or has expired.",
    logIn: "Log in",
  },
  kl: {
    // Danish until the translator has a draft (klPending).
    title: "Fortryd navneskift",
    intro:
      "Var det ikke dig, der skiftede dit navn? Så kan du sætte det gamle navn tilbage her. Så får du også dit navneskift tilbage.",
    undo: "Fortryd ændringen",
    undoing: "Fortryder …",
    doneHeading: "Dit navn er sat tilbage",
    doneName: (name) => `Dit navn er nu ${name}.`,
    signedOut: "Du er logget ud på alle enheder for en sikkerheds skyld.",
    verifiedNameOff:
      "Det blå flueben kan slås til igen med BankID under Indstillinger › Verificering. Det tæller ikke som et navneskift.",
    linkGone: "Linket er brugt eller udløbet.",
    logIn: "Log ind",
  },
  klPending: [
    "title", "intro", "undo", "undoing", "doneHeading", "doneName", "signedOut", "verifiedNameOff", "linkGone", "logIn",
  ],
  nb: {
    title: "Angre navnebytte",
    intro:
      "Var det ikke du som byttet navnet ditt? Da kan du sette tilbake det gamle navnet her. Da får du også navnebyttet ditt tilbake.",
    undo: "Angre endringen",
    undoing: "Angrer …",
    doneHeading: "Navnet ditt er satt tilbake",
    doneName: (name: string) => `Navnet ditt er nå ${name}.`,
    signedOut: "Du er logget ut på alle enheter for sikkerhets skyld.",
    verifiedNameOff:
      "Det blå merket kan slås på igjen med BankID under Innstillinger › Verifisering. Det teller ikke som et navnebytte.",
    linkGone: "Lenken er brukt eller utløpt.",
    logIn: "Logg inn",
  },
});
