import { defineMessages, klCase } from "../core";

/**
 * `/forbind/[uid]`: a connected app asks to sign the reader in with Turba
 * (contracts §3). What each scope lets the app see is worded by the backend
 * (`backend/src/messages/interop.ts`), which knows the scopes; the page owns
 * the rest.
 */
export default defineMessages({
  da: {
    title: "Forbind app",
    wantsTo: (app: string) => `${app} vil gerne:`,
    allow: "Tillad",
    deny: "Afvis",
    signedInAs: (name: string) => `Logget ind som ${name}`,
    returnAfter: (app: string) => `Bagefter sendes du tilbage til ${app}.`,
    wait: "Et øjeblik …",
    expiredHeading: "Forespørgslen er udløbet",
    expired: "Gå tilbage til appen, og log ind derfra igen.",
    failed: "Noget gik galt. Prøv igen.",
    signInHeading: "Log ind med Turba",
    onTheWayTo: "Du er på vej til",
    whySignIn: (app: string) =>
      `${app} bruger din Turba-konto til at logge dig ind. Log ind her, så sendes du videre til ${app}. Første gang bliver du spurgt, hvad ${app} må se.`,
  },
  en: {
    title: "Connect app",
    wantsTo: (app) => `${app} would like to:`,
    allow: "Allow",
    deny: "Deny",
    signedInAs: (name) => `Signed in as ${name}`,
    returnAfter: (app) => `Afterwards you are sent back to ${app}.`,
    wait: "One moment …",
    expiredHeading: "The request has expired",
    expired: "Go back to the app and sign in from there again.",
    failed: "Something went wrong. Please try again.",
    signInHeading: "Sign in with Turba",
    onTheWayTo: "You are on your way to",
    whySignIn: (app) =>
      `${app} uses your Turba account to sign you in. Sign in here and you are sent on to ${app}. The first time, you are asked what ${app} may see.`,
  },
  kl: {
    title: "App atassuteruk",
    wantsTo: (app) => `${app} kissaavoq:`,
    allow: "Akuersigit",
    deny: "Itigartiguk",
    signedInAs: (name) => `${klCase(name, "-tut", "-itut")} iserfigisimavutit`,
    returnAfter: (app) => `Kingorna ${klCase(app, "-mut", "-imut")} uterteqqinneqassaatit.`,
    wait: "Utaqqigit …",
    expiredHeading: "Qinnuteqaat atorunnaarpoq",
    expired: "App-imut uterit, tassanngaanniillu iseqqigit.",
    failed: "Ajutoorpoq. Misileeqqigit.",
    signInHeading: "Turba atorlugu iserit",
    onTheWayTo: "Uunga ingerlavutit:",
    whySignIn: (app) =>
      `${app} Turba-mi kontot atorlugu iserteqqissaatit. Maani iserit, taava ${klCase(app, "-mut", "-imut")} ingerlaqqissaatit. Siullermeerluni aperineqassaatit ${app} suut takusinnaanerai.`,
  },
  // Greenlandic not yet reviewed: shown in Danish (OSO-1646).
  klPending: [
    "allow", "expired", "expiredHeading", "onTheWayTo", "returnAfter", "signInHeading",
    "signedInAs", "title", "wait", "wantsTo", "whySignIn",
  ],
  nb: {
    title: "Koble til app",
    wantsTo: (app: string) => `${app} vil gjerne:`,
    allow: "Tillat",
    deny: "Avvis",
    signedInAs: (name: string) => `Logget inn som ${name}`,
    returnAfter: (app: string) => `Etterpå sendes du tilbake til ${app}.`,
    wait: "Et øyeblikk …",
    expiredHeading: "Forespørselen er utløpt",
    expired: "Gå tilbake til appen og logg inn derfra igjen.",
    failed: "Noe gikk galt. Prøv igjen.",
    signInHeading: "Logg inn med Turba",
    onTheWayTo: "Du er på vei til",
    whySignIn: (app: string) =>
      `${app} bruker Turba-kontoen din til å logge deg inn. Logg inn her, så sendes du videre til ${app}. Første gang blir du spurt hva ${app} får se.`,
  },
});
