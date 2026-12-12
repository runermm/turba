import { defineMessages, klCase } from "../core";

/**
 * External verification (contracts §6): a group that requires a membership
 * of an organisation, the badge beside a verified person's name, the notice
 * after coming back from the provider, and Indstillinger → Medlemskaber.
 *
 * Nothing here names an organisation: the provider's name, short name and
 * its two button labels come from the API (`VerificationProviderRef`), so the
 * same words serve whichever provider the instance is configured with.
 */
export default defineMessages({
  da: {
    /** `shortName`: the provider's short name, e.g. "DN". */
    requiresTitle: (shortName: string) => `Denne gruppe kræver ${shortName}-medlemskab`,
    requiresBody: (provider: string) =>
      `Bekræft dit medlemskab hos ${provider}, så bliver du meldt ind med det samme. Er du ikke medlem endnu, kan du melde dig ind undervejs.`,
    verifiedAs: (shortName: string) => `Du er nu verificeret som ${shortName}-medlem`,
    andJoined: (groups: string) => ` og meldt ind i ${groups}`,
    and: "og",
    failedCancelled: "Du afbrød bekræftelsen. Du kan prøve igen, når du vil.",
    failedTaken: "Medlemskabet er allerede knyttet til en anden Turba-konto.",
    failedOther: "Bekræftelsen lykkedes ikke. Prøv igen om lidt.",
    dismiss: "Luk besked",
    badgeTitle: (shortName: string) => `Bekræftet af ${shortName}`,
    sectionHeading: "Medlemskaber",
    sectionIntro:
      "Bekræft dit medlemskab af en forening. Så kan du blive meldt ind i foreningens grupper, og andre kan se dit medlemskab ved dit navn.",
    verifiedOn: (date: string) => `Bekræftet ${date}`,
    memberOf: (groups: string) => `Medlem af ${groups} via medlemskabet`,
    remove: "Fjern",
    removing: "Fjerner …",
    removeConfirmTitle: (provider: string) => `Fjern medlemskab af ${provider}?`,
    removeConfirmBody:
      "Bekræftelsen fjernes fra din profil, og du meldes ud af de grupper, du blev meldt ind i via medlemskabet. Grupper, du selv har meldt dig ind i, beholder du.",
    removeFailed: "Medlemskabet kunne ikke fjernes. Prøv igen.",
    loadFailed: "Medlemskaberne kunne ikke hentes.",
  },
  en: {
    requiresTitle: (shortName) => `This group requires a ${shortName} membership`,
    requiresBody: (provider) =>
      `Confirm your membership with ${provider} and you are added straight away. Not a member yet? You can join along the way.`,
    verifiedAs: (shortName) => `You are now verified as a ${shortName} member`,
    andJoined: (groups) => ` and have joined ${groups}`,
    and: "and",
    failedCancelled: "You cancelled the confirmation. You can try again whenever you like.",
    failedTaken: "The membership is already linked to another Turba account.",
    failedOther: "The confirmation did not work. Please try again shortly.",
    dismiss: "Close message",
    badgeTitle: (shortName) => `Confirmed by ${shortName}`,
    sectionHeading: "Memberships",
    sectionIntro:
      "Confirm your membership of an association. You can then be added to its groups, and others can see your membership next to your name.",
    verifiedOn: (date) => `Confirmed ${date}`,
    memberOf: (groups) => `Member of ${groups} through the membership`,
    remove: "Remove",
    removing: "Removing …",
    removeConfirmTitle: (provider) => `Remove membership of ${provider}?`,
    removeConfirmBody:
      "The confirmation is removed from your profile, and you leave the groups the membership added you to. Groups you joined yourself are kept.",
    removeFailed: "The membership could not be removed. Please try again.",
    loadFailed: "The memberships could not be loaded.",
  },
  kl: {
    requiresTitle: (shortName) => `Eqimattami uani ${shortName}-mi ilaasortaaneq piumasaqaataavoq`,
    requiresBody: (provider) =>
      `${klCase(provider, "-mi", "-imi")} ilaasortaanerit uppernarsaruk, taava erniinnaq ilanngunneqassaatit. Suli ilaasortaanngikkuit ingerlanerani ilaasortanngorsinnaavutit.`,
    verifiedAs: (shortName) => `Maanna ${shortName}-mi ilaasortatut uppernarsarneqarputit`,
    andJoined: (groups) => ` ${klCase(groups, "-mullu", "-imullu")} ilanngunneqarlutit`,
    and: "aamma",
    failedCancelled: "Uppernarsaaneq unitsippat. Kissaatigigukku misileeqqissinnaavutit.",
    failedTaken: "Ilaasortaaneq Turba-mi kontomut allamut atareerpoq.",
    failedOther: "Uppernarsaaneq iluatsinngilaq. Sivikitsumik utaqqigit misileeqqillutillu.",
    dismiss: "Nalunaarut matuguk",
    badgeTitle: (shortName) => `${klCase(shortName, "-mit", "-imit")} uppernarsarneqarpoq`,
    sectionHeading: "Ilaasortaaffiit",
    sectionIntro:
      "Peqatigiiffimmi ilaasortaanerit uppernarsaruk. Taava peqatigiiffimmi eqimattanut ilanngunneqarsinnaalissaatit allallu atit aqqutigalugu ilaasortaanerit takusinnaanngussavaat.",
    verifiedOn: (date) => `Uppernarsarneqarpoq ${date}`,
    memberOf: (groups) => `Ilaasortaaneq aqqutigalugu ${klCase(groups, "-mi", "-imi")} ilaasortaavutit`,
    remove: "Peeruk",
    removing: "Peerneqarpoq …",
    removeConfirmTitle: (provider) => `${klCase(provider, "-mi", "-imi")} ilaasortaaneq peerniarpiuk?`,
    removeConfirmBody: "Uppernarsaaneq profilinnit peerneqassaaq, eqimattanillu ilaasortaaneq aqqutigalugu ilanngunneqarfigisannit anisinneqassaatit. Eqimattat nammineq ilaasortanngorfigisatit pigiinnassavatit.",
    removeFailed: "Ilaasortaaneq peerneqarsinnaanngilaq. Misileeqqigit.",
    loadFailed: "Ilaasortaaffiit aaneqarsinnaanngillat.",
  },
  // Greenlandic not yet reviewed: shown in Danish (OSO-1646).
  klPending: ["removeConfirmBody", "failedOther"],
  nb: {
    requiresTitle: (shortName: string) => `Denne gruppen krever medlemskap i ${shortName}`,
    requiresBody: (provider: string) =>
      `Bekreft medlemskapet ditt i ${provider}, så blir du meldt inn med en gang. Er du ikke medlem ennå, kan du melde deg inn underveis.`,
    verifiedAs: (shortName: string) => `Du er nå verifisert som medlem av ${shortName}`,
    andJoined: (groups: string) => ` og meldt inn i ${groups}`,
    and: "og",
    failedCancelled: "Du avbrøt bekreftelsen. Du kan prøve igjen når du vil.",
    failedTaken: "Medlemskapet er allerede knyttet til en annen Turba-konto.",
    failedOther: "Bekreftelsen gikk ikke. Prøv igjen om litt.",
    dismiss: "Lukk melding",
    badgeTitle: (shortName: string) => `Bekreftet av ${shortName}`,
    sectionHeading: "Medlemskap",
    sectionIntro:
      "Bekreft medlemskapet ditt i en forening. Da kan du bli meldt inn i foreningens grupper, og andre kan se medlemskapet ved navnet ditt.",
    verifiedOn: (date: string) => `Bekreftet ${date}`,
    memberOf: (groups: string) => `Medlem av ${groups} via medlemskapet`,
    remove: "Fjern",
    removing: "Fjerner …",
    removeConfirmTitle: (provider: string) => `Fjerne medlemskapet i ${provider}?`,
    removeConfirmBody:
      "Bekreftelsen fjernes fra profilen din, og du meldes ut av gruppene du ble meldt inn i via medlemskapet. Grupper du har meldt deg inn i selv, beholder du.",
    removeFailed: "Medlemskapet kunne ikke fjernes. Prøv igjen.",
    loadFailed: "Medlemskapene kunne ikke hentes.",
  },
});
