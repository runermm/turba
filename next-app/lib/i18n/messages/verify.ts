import { defineMessages } from "../core";

/** `/verificer`: the BankID round trip. */
export default defineMessages({
  da: {
    title: "Verificering",
    verified: "Identitet verificeret",
    verifiedIntro: "Din identitet er nu bekræftet med BankID.",
    continue: "Fortsæt",
    cprAlreadyBound:
      "Dit BankID er allerede knyttet til en anden konto på Turba. Log ind på den konto i stedet. Har du brug for at flytte det, så skriv til support@turba.no.",
    notConfirmed: "BankID-svaret kunne ikke bekræftes. Prøv igen.",
    signInFirst: "Du skal være logget ind for at verificere din identitet.",
    rateLimited: "For mange forsøg. Vent et øjeblik og prøv igen.",
    aborted: "Du afbrød verificeringen.",
    mitidUnavailable: "BankID kunne ikke indlæses. Vent et øjeblik og prøv igen.",
    unexpected: "Der opstod en uventet fejl. Prøv igen eller kontakt support.",
    failed: "Verificering mislykkedes",
    tryAgain: "Prøv igen",
    abort: "Afbryd",
    redirecting: "Viderestiller til BankID...",
  },
  en: {
    title: "Verification",
    verified: "Identity verified",
    verifiedIntro: "Your identity is now confirmed with BankID.",
    continue: "Continue",
    cprAlreadyBound:
      "Your BankID is already linked to another account on Turba. Sign in to that account instead. If you need to move it, write to support@turba.no.",
    notConfirmed: "The answer from BankID couldn't be confirmed. Please try again.",
    signInFirst: "You need to sign in to verify your identity.",
    rateLimited: "Too many attempts. Wait a moment and try again.",
    aborted: "You cancelled the verification.",
    mitidUnavailable: "BankID couldn't be loaded. Wait a moment and try again.",
    unexpected: "An unexpected error occurred. Try again or contact support.",
    failed: "Verification failed",
    tryAgain: "Try again",
    abort: "Cancel",
    redirecting: "Redirecting to BankID…",
  },
  kl: {
    title: "Uppernarsaaneq",
    verified: "Kinaassuseq uppernarsarneqarpoq",
    verifiedIntro: "Kinaassutsit maanna BankID atorlugu uppernarsarneqarpoq.",
    continue: "Nangiguk",
    cprAlreadyBound:
      "Dit BankID er allerede knyttet til en anden konto på Turba. Log ind på den konto i stedet. Har du brug for at flytte det, så skriv til support@turba.no.",
    notConfirmed: "BankID-imit akissut uppernarsarneqarsinnaanngilaq. Misileeqqigit.",
    signInFirst: "Kinaassutsit uppernarsarniarlugu isersimassaatit.",
    rateLimited: "Misileraanerit amerlavallaarput. Sivikitsumik utaqqigit misileeqqillutillu.",
    aborted: "Uppernarsaaneq unitsippat.",
    mitidUnavailable: "BankID ammarneqarsinnaanngilaq. Sivikitsumik utaqqigit misileeqqillutillu.",
    unexpected: "Kukkuneq ilimaginngisaq pivoq. Misileeqqigit imaluunniit ikiuummut saaffiginnigit.",
    failed: "Uppernarsaaneq iluatsinngilaq",
    tryAgain: "Misileeqqigit",
    abort: "Unitsiguk",
    redirecting: "BankID-imut ingerlateqqinneqarputit...",
  },
  // Greenlandic not yet reviewed: shown in Danish (OSO-1646).
  klPending: ["cprAlreadyBound"],
});
