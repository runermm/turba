import { defineMessages, klCase } from "../core";

/**
 * OSO-1341: messages between people who share no group — the setting "Hvem kan
 * skrive til dig", the disabled "Send besked" it causes, and the request card
 * that says who a stranger is. One module for the web AND the app
 * (mobile/src imports it), so the two clients say the same thing.
 */
export default defineMessages({
  da: {
    whoCanMessageHeading: "Hvem kan skrive til dig",
    whoCanMessageEveryone: "Alle",
    whoCanMessageSharedGroups: "Kun folk jeg deler en gruppe med",
    whoCanMessageHelp:
      "Den første besked fra en, du ikke har skrevet med før, lander som en anmodning, som du kan acceptere eller afvise, uden at afsenderen får at vide, hvad du vælger. Vælger du „Kun folk jeg deler en gruppe med“, kan folk, du ikke deler en gruppe med, hverken starte en samtale med dig eller finde dig i søgningen.",
    /** Under a disabled "Send besked", and on "Ny besked" when that is why it cannot be sent. */
    onlySharedGroups: (name: string) => `${name} modtager kun beskeder fra folk i fælles grupper.`,
    // The request card, for a request from somebody you share no group with.
    mitIdVerified: "BankID-verificeret",
    notMitIdVerified: "Ikke BankID-verificeret",
    noGroupsInCommon: "I deler ingen grupper",
    organizerOf: (title: string) => `Arrangør af ${title}`,
    askedToJoin: (title: string) => `Har anmodet om at deltage i ${title}`,
  },
  en: {
    whoCanMessageHeading: "Who can message you",
    whoCanMessageEveryone: "Everyone",
    whoCanMessageSharedGroups: "Only people I share a group with",
    whoCanMessageHelp:
      "A first message from someone you haven't written with before arrives as a request you can accept or decline, without them being told which you chose. Choose “Only people I share a group with”, and people you share no group with can neither start a conversation with you nor find you in search.",
    onlySharedGroups: (name) => `${name} only takes messages from people in a shared group.`,
    mitIdVerified: "BankID verified",
    notMitIdVerified: "Not BankID verified",
    noGroupsInCommon: "You share no groups",
    organizerOf: (title) => `Organizer of ${title}`,
    askedToJoin: (title) => `Has asked to join ${title}`,
  },
  kl: {
    whoCanMessageHeading: "Kia allaffigisinnaavaatit",
    whoCanMessageEveryone: "Tamarmik",
    whoCanMessageSharedGroups: "Taamaallaat eqimattami peqatigisakka",
    whoCanMessageHelp: "Inuup siornatigut allaqatigisimanngisavit oqariartuutaa siulleq qinnuteqaatitut takkuttarpoq. Akuerisinnaavat itigartissinnaavalluunniit, nassiussisorlu sumik toqqaasimanerit nalunaarfigineqassanngilaq. „Taamaallaat eqimattami peqatigisakka“ toqqarukku, inuit eqimattamik avitseqatiginngisavit oqaloqatigiinneq ilinnut aallartissinnaanngilaat ujaasinermilu nassaarisinnaanngilaatsit.",
    onlySharedGroups: (name) => `${klCase(name, "-mi", "-imi")} taamaallaat tiguneqartarput eqimattanut ataatsimoorfiusunut ilaasut oqariartuutaat.`,
    mitIdVerified: "BankID-ikkut uppernarsagaq",
    notMitIdVerified: "BankID-ikkut uppernarsarneqanngitsoq",
    noGroupsInCommon: "Eqimattanik avitseqateqanngilasi",
    organizerOf: (title) => `${klCase(title, "-mik", "-imik")} aaqqissuussisoq`,
    askedToJoin: (title) => `${klCase(title, "-mi", "-imi")} peqataaniarluni qinnuteqarsimavoq`,
  },
  // Greenlandic not yet reviewed: shown in Danish (OSO-1646).
  klPending: ["whoCanMessageHelp"],
  nb: {
    whoCanMessageHeading: "Hvem kan skrive til deg",
    whoCanMessageEveryone: "Alle",
    whoCanMessageSharedGroups: "Bare folk jeg deler en gruppe med",
    whoCanMessageHelp:
      "Den første meldingen fra noen du ikke har skrevet med før, kommer som en forespørsel som du kan godta eller avslå, uten at avsenderen får vite hva du velger. Velger du «Bare folk jeg deler en gruppe med», kan folk du ikke deler en gruppe med, verken starte en samtale med deg eller finne deg i søket.",
    onlySharedGroups: (name: string) => `${name} tar bare imot meldinger fra folk i felles grupper.`,
    mitIdVerified: "BankID-verifisert",
    notMitIdVerified: "Ikke BankID-verifisert",
    noGroupsInCommon: "Dere har ingen felles grupper",
    organizerOf: (title: string) => `Arrangør av ${title}`,
    askedToJoin: (title: string) => `Har bedt om å bli med i ${title}`,
  },
});
