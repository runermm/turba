import { defineMessages } from "../core";

/**
 * `MitidButton` and `MitidChoice`. BankID is a name, never translated. The two
 * preview names are an example, the same for everyone: the choice is made
 * before BankID has told us anything, so it never shows the member's own.
 */
export default defineMessages({
  da: {
    verify: "Verificér",
    verifyWithName: "Verificér med navn",
    verifyWithoutName: "Bekræft uden navn",
    choiceTitle: "Vælg med eller uden navn",
    choiceIntro: "Begge veje bekræfter, at du er en rigtig person med én konto. Forskellen er dit navn.",
    withNameTitle: "Verificeret navn fra BankID",
    withoutNameTitle: "Bekræftet uden navn",
    previewLabel: "Sådan vises dit navn med verifikation:",
    previewLabelWithoutName: "Sådan vises dit navn uden verifikation:",
    previewWithName: "Anna Holm",
    previewWithoutName: "Anna H.",
    withNameExplain:
      "Du vælger selv, hvilken del af dit navn fra BankID der vises, og andre ser et blåt flueben ved det.",
    withoutNameExplain:
      "Vi bruger ikke dit navn fra BankID. Du skriver selv dit navn og kan slå bekræftet navn til senere.",
    nicknameNote:
      "Har du brug for et andet navn end det i BankID, fx af hensyn til din sikkerhed eller fordi du er i transition? Senere kan du få bekræftet et kaldenavn på en anden måde.",
  },
  en: {
    verify: "Verify",
    verifyWithName: "Verify with name",
    verifyWithoutName: "Confirm without name",
    choiceTitle: "Choose with or without your name",
    choiceIntro: "Both ways confirm that you're a real person with one account. The difference is your name.",
    withNameTitle: "Confirmed name from BankID",
    withoutNameTitle: "Confirmed without name",
    previewLabel: "How your name is shown once verified:",
    previewLabelWithoutName: "How your name is shown without verification:",
    previewWithName: "Anna Holm",
    previewWithoutName: "Anna H.",
    withNameExplain:
      "You choose which part of your name from BankID is shown, and others see a blue check by it.",
    withoutNameExplain:
      "We don't use your name from BankID. You write your own name and can turn on confirmed name later.",
    nicknameNote:
      "Need a name other than the one in BankID, for example for your safety or because you're transitioning? Later you'll be able to get a chosen name confirmed another way.",
  },
  kl: {
    verify: "Uppernarsaagit",
    verifyWithName: "Verificér med navn",
    verifyWithoutName: "Bekræft uden navn",
    choiceTitle: "Vælg med eller uden navn",
    choiceIntro: "Begge veje bekræfter, at du er en rigtig person med én konto. Forskellen er dit navn.",
    withNameTitle: "Verificeret navn fra BankID",
    withoutNameTitle: "Bekræftet uden navn",
    previewLabel: "Sådan vises dit navn med verifikation:",
    previewLabelWithoutName: "Sådan vises dit navn uden verifikation:",
    previewWithName: "Anna Holm",
    previewWithoutName: "Anna H.",
    withNameExplain:
      "Du vælger selv, hvilken del af dit navn fra BankID der vises, og andre ser et blåt flueben ved det.",
    withoutNameExplain:
      "Vi bruger ikke dit navn fra BankID. Du skriver selv dit navn og kan slå bekræftet navn til senere.",
    nicknameNote:
      "Har du brug for et andet navn end det i BankID, fx af hensyn til din sikkerhed eller fordi du er i transition? Senere kan du få bekræftet et kaldenavn på en anden måde.",
  },
  klPending: [
    "choiceTitle",
    "verifyWithName",
    "verifyWithoutName",
    "choiceIntro",
    "withNameTitle",
    "withoutNameTitle",
    "previewLabel",
    "previewLabelWithoutName",
    "withNameExplain",
    "withoutNameExplain",
    "nicknameNote",
  ],
  nb: {
    verify: "Verifiser",
    verifyWithName: "Verifiser med navn",
    verifyWithoutName: "Bekreft uten navn",
    choiceTitle: "Velg med eller uten navn",
    choiceIntro: "Begge veier bekrefter at du er en ekte person med én konto. Forskjellen er navnet ditt.",
    withNameTitle: "Verifisert navn fra BankID",
    withoutNameTitle: "Bekreftet uten navn",
    previewLabel: "Slik vises navnet ditt med verifisering:",
    previewLabelWithoutName: "Slik vises navnet ditt uten verifisering:",
    previewWithName: "Anna Holm",
    previewWithoutName: "Anna H.",
    withNameExplain:
      "Du velger selv hvilken del av navnet ditt fra BankID som vises, og andre ser et blått merke ved det.",
    withoutNameExplain:
      "Vi bruker ikke navnet ditt fra BankID. Du skriver navnet ditt selv og kan slå på bekreftet navn senere.",
    nicknameNote:
      "Trenger du et annet navn enn det i BankID, for eksempel av hensyn til sikkerheten din eller fordi du er i en kjønnsbekreftende prosess? Senere kan du få bekreftet et kallenavn på en annen måte.",
  },
});
