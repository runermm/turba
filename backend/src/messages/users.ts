import { defineMessages } from "../lib/i18n.ts";

/** People, profiles, blocks, account deletion, data exports, notification settings and search. */
export default defineMessages({
  da: {
    inGroupOrMessageable: "Angiv enten inGroup eller messageableBy.",
    cannotBlockSelf: "Du kan ikke blokere dig selv.",
    soleGroupAdmin: (names: string) =>
      `Du er den eneste administrator af ${names}. Gør en anden til ` +
      "administrator, eller bekræft, at grupperne skal slettes sammen med din konto.",
    soleAdminGroupHasSubGroups: (names: string) =>
      `Undergrupperne af ${names} bliver ikke slettet med din konto. Slet eller flyt ` +
      "dem, eller gør en anden til administrator, før du sletter din konto.",
    lastSiteAdmin:
      "Du er den sidste administrator af Turba. Gør en anden til " +
      "administrator, før du sletter din konto.",
    invalidLocation: "Ugyldig stedangivelse.",
    invalidLink: "Skriv en webadresse, fx eksempel.dk.",
    linkTooLong: (n: number) => `Adressen er for lang (højst ${n} tegn).`,
    tooManyLinks: (n: number) => `Du kan højst have ${n} links.`,

    exportAlreadyOrdered: "Du har allerede bestilt en eksport. Du får en mail, når den er klar.",
    exportNotStarted: "Eksporten kunne ikke startes. Prøv igen om lidt.",
    exportGone: "Eksporten er ikke længere tilgængelig. Bestil en ny.",

    unknownTimezone: "Ukendt tidszone.",
    timezoneHint: "Brug et IANA-tidszonenavn serveren kender, fx Europe/Oslo.",
    notGroupMember: "Du er ikke medlem af gruppen.",

    searchTypesEmpty: "Angiv mindst én type, eller udelad parameteren.",
    searchUnknownType: (type: string) => `Ukendt type: ${type}.`,
    searchPerTypeNoCursor: "perType giver én side og kan ikke bladres med cursor.",
    nameChangeUsed:
      "Du har brugt dit gratis navneskift. Skriv til support@turba.no, hvis du har brug for at skifte navn igen.",
    nameIsVerified:
      "Dit navn er bekræftet. Du skifter det ved at vælge andre dele af dit navn under Indstillinger › Verificering, eller ved at slå Bekræftet navn fra.",
    verifiedNameNotOn: "Bekræftet navn er ikke slået til.",
    verifiedNameBadPick: "Behold mindst to ord af dit navn, i den rækkefølge de står.",
    verifiedNameOneWord: "Dit navn har kun ét ord. Der skal være mindst to at vælge imellem.",
    verifiedNameExpired: "Det tog for lang tid. Bekræft med BankID igen.",
    verifiedNameOtherMitid: "Brug den BankID, din konto er verificeret med.",
    verifiedNameNotMitidVerified: "Din konto skal være verificeret med BankID først.",
    verifiedNameNoName: "BankID sendte ikke dit navn. Prøv igen om lidt.",
    verifiedNameNotThetaVerified: "Kontoen er ikke verificeret af Turba. Et navn fra BankID slår personen selv til.",
    verifiedNameLegalNameInvalid: "Skriv det fulde navn, som det står på legitimationen, med mindst to ord.",
    nameUndoGone: "Linket er brugt eller udløbet.",
    nameUndoNotConfirmedWords:
      "Dit gamle navn kan ikke sættes tilbage, mens Bekræftet navn er slået til, for det er ikke en del af dit bekræftede navn. Du kan vælge andre dele af dit navn under Indstillinger › Verificering.",
  },
  en: {
    inGroupOrMessageable: "Provide either inGroup or messageableBy.",
    cannotBlockSelf: "You can't block yourself.",
    soleGroupAdmin: (names) =>
      `You're the only admin of ${names}. Make someone else an ` +
      "admin, or confirm that the groups should be deleted along with your account.",
    soleAdminGroupHasSubGroups: (names) =>
      `The subgroups of ${names} aren't deleted with your account. Delete or move ` +
      "them, or make someone else an admin, before you delete your account.",
    lastSiteAdmin:
      "You're the last admin of Turba. Make someone else an " +
      "admin before you delete your account.",
    invalidLocation: "Invalid location.",
    invalidLink: "Enter a web address, e.g. example.com.",
    linkTooLong: (n) => `The address is too long (at most ${n} characters).`,
    tooManyLinks: (n) => `You can have at most ${n} links.`,

    exportAlreadyOrdered: "You've already requested an export. You'll get an email when it's ready.",
    exportNotStarted: "The export couldn't be started. Try again in a moment.",
    exportGone: "The export is no longer available. Request a new one.",

    unknownTimezone: "Unknown time zone.",
    timezoneHint: "Use an IANA time zone name the server knows, e.g. Europe/Oslo.",
    notGroupMember: "You're not a member of the group.",

    searchTypesEmpty: "Provide at least one type, or leave the parameter out.",
    searchUnknownType: (type) => `Unknown type: ${type}.`,
    searchPerTypeNoCursor: "perType returns a single page and cannot be paged with a cursor.",
    nameChangeUsed:
      "You have used your free name change. Write to support@turba.no if you need to change your name again.",
    nameIsVerified:
      "Your name is confirmed. You change it by picking other parts of your name under Settings › Verification, or by turning Confirmed name off.",
    verifiedNameNotOn: "Confirmed name is not turned on.",
    verifiedNameBadPick: "Keep at least two words of your name, in their order.",
    verifiedNameOneWord: "Your name has only one word. There must be at least two to pick from.",
    verifiedNameExpired: "That took too long. Confirm with BankID again.",
    verifiedNameOtherMitid: "Use the BankID your account is verified with.",
    verifiedNameNotMitidVerified: "Your account must be verified with BankID first.",
    verifiedNameNoName: "BankID did not send your name. Try again in a moment.",
    verifiedNameNotThetaVerified: "The account is not verified by Turba. A name from BankID is turned on by the person themself.",
    verifiedNameLegalNameInvalid: "Enter the full name as it is on the ID, with at least two words.",
    nameUndoGone: "The link has been used or has expired.",
    nameUndoNotConfirmedWords:
      "Your old name can't be put back while Confirmed name is on, because it is not part of your confirmed name. You can pick other parts of your name under Settings › Verification.",
  },
  kl: {
    inGroupOrMessageable: "inGroup imaluunniit messageableBy taaguk.",
    cannotBlockSelf: "Imminut assersorsinnaanngilatit.",
    soleGroupAdmin: (names) =>
      `Uani aqutsisuuvutit kisivit: ${names}. Alla aqutsisunngortiguk, ` +
      "imaluunniit eqimattat kontutit peerneqarneranut ilanngullugit peerneqassasut uppernarsaruk.",
    soleAdminGroupHasSubGroups: (names) =>
      `Eqimattat ${names} ataaniittut kontutit peerneqarneranut ilanngullugit ` +
      "peerneqassanngillat. Kontot peertinnagu piikkit nuutikkilluunniit, imaluunniit alla aqutsisunngortiguk.",
    lastSiteAdmin:
      "Turba-mi aqutsisuuvutit kingulleq. Kontot peertinnagu alla " +
      "aqutsisunngortiguk.",
    invalidLocation: "Inissiiffik atorsinnaanngitsoq.",
    invalidLink: "Nittartakkap sumiiffia allaguk, assersuutigalugu assersuut.dk.",
    linkTooLong: (n) => `Sumiiffia takivallaarpoq (naqinnerit ${n} amerlanerpaamik).`,
    tooManyLinks: (n) => `Linkit ${n} sinnerlugit pisinnaanngilatit.`,

    exportAlreadyOrdered: "Zip-filimik qinnuteqareerputit. Piareerpat e-mailimik pissaatit.",
    exportNotStarted: "Zip-fili piniarneqarsinnaanngilaq. Erniinnaq misileeqqikkina.",
    exportGone: "Zip-fili atorsinnaajunnaarpoq. Nutaamik piniarit.",

    unknownTimezone: "Nalunaaqutaqatigiissut ilisimaneqanngitsoq.",
    timezoneHint: "Nalunaaqutaqatigiissutsip atia IANA-mit serverip ilisimasaa atoruk, ass. Europe/Oslo.",
    notGroupMember: "Eqimattami ilaasortaanngilatit.",

    searchTypesEmpty: "Suussuseq minnerpaamik ataaseq taaguk, imaluunniit uuttuut ilanngunnagu.",
    searchUnknownType: (type) => `Suussuseq ilisimaneqanngitsoq: ${type}.`,
    searchPerTypeNoCursor: "perType quppernermik ataatsimik tunniussivoq, cursor atorlugu qupperneqarsinnaanngilaq.",
    nameChangeUsed:
      "Du har brugt dit gratis navneskift. Skriv til support@turba.no, hvis du har brug for at skifte navn igen.",
    nameIsVerified:
      "Dit navn er bekræftet. Du skifter det ved at vælge andre dele af dit navn under Indstillinger › Verificering, eller ved at slå Bekræftet navn fra.",
    verifiedNameNotOn: "Bekræftet navn er ikke slået til.",
    verifiedNameBadPick: "Behold mindst to ord af dit navn, i den rækkefølge de står.",
    verifiedNameOneWord: "Dit navn har kun ét ord. Der skal være mindst to at vælge imellem.",
    verifiedNameExpired: "Det tog for lang tid. Bekræft med BankID igen.",
    verifiedNameOtherMitid: "Brug den BankID, din konto er verificeret med.",
    verifiedNameNotMitidVerified: "Din konto skal være verificeret med BankID først.",
    verifiedNameNoName: "BankID sendte ikke dit navn. Prøv igen om lidt.",
    verifiedNameNotThetaVerified: "Kontoen er ikke verificeret af Turba. Et navn fra BankID slår personen selv til.",
    verifiedNameLegalNameInvalid: "Skriv det fulde navn, som det står på legitimationen, med mindst to ord.",
    nameUndoGone: "Linket er brugt eller udløbet.",
    nameUndoNotConfirmedWords:
      "Dit gamle navn kan ikke sættes tilbage, mens Bekræftet navn er slået til, for det er ikke en del af dit bekræftede navn. Du kan vælge andre dele af dit navn under Indstillinger › Verificering.",
  },
  // Greenlandic not yet reviewed: shown in Danish.
  klPending: [
    "nameIsVerified", "verifiedNameNotOn", "verifiedNameBadPick", "verifiedNameOneWord", "verifiedNameExpired", "verifiedNameOtherMitid", "verifiedNameNotMitidVerified", "verifiedNameNoName", "verifiedNameNotThetaVerified", "verifiedNameLegalNameInvalid",
    "nameChangeUsed", "soleGroupAdmin", "soleAdminGroupHasSubGroups", "nameUndoGone", "nameUndoNotConfirmedWords"],
  nb: {
    inGroupOrMessageable: "Oppgi enten inGroup eller messageableBy.",
    cannotBlockSelf: "Du kan ikke blokkere deg selv.",
    soleGroupAdmin: (names: string) =>
      `Du er eneste administrator av ${names}. Gjør noen andre til ` +
      "administrator, eller bekreft at gruppene skal slettes sammen med kontoen din.",
    soleAdminGroupHasSubGroups: (names: string) =>
      `Undergruppene av ${names} blir ikke slettet med kontoen din. Slett eller flytt ` +
      "dem, eller gjør noen andre til administrator, før du sletter kontoen din.",
    lastSiteAdmin:
      "Du er den siste administratoren av Turba. Gjør noen andre til " +
      "administrator før du sletter kontoen din.",
    invalidLocation: "Ugyldig stedsangivelse.",
    invalidLink: "Skriv en nettadresse, f.eks. eksempel.no.",
    linkTooLong: (n: number) => `Adressen er for lang (høyst ${n} tegn).`,
    tooManyLinks: (n: number) => `Du kan ha høyst ${n} lenker.`,
    exportAlreadyOrdered: "Du har allerede bestilt en eksport. Du får en e-post når den er klar.",
    exportNotStarted: "Eksporten kunne ikke startes. Prøv igjen om litt.",
    exportGone: "Eksporten er ikke lenger tilgjengelig. Bestill en ny.",
    unknownTimezone: "Ukjent tidssone.",
    timezoneHint: "Bruk et IANA-tidssonenavn serveren kjenner, f.eks. Europe/Oslo.",
    notGroupMember: "Du er ikke medlem av gruppen.",
    searchTypesEmpty: "Oppgi minst én type, eller utelat parameteren.",
    searchUnknownType: (type: string) => `Ukjent type: ${type}.`,
    searchPerTypeNoCursor: "perType gir én side og kan ikke blas med cursor.",
    nameChangeUsed:
      "Du har brukt det gratis navnebyttet ditt. Skriv til support@turba.no hvis du trenger å bytte navn igjen.",
    nameIsVerified:
      "Navnet ditt er bekreftet. Du endrer det ved å velge andre deler av navnet ditt under Innstillinger › Verifisering, eller ved å slå av Bekreftet navn.",
    verifiedNameNotOn: "Bekreftet navn er ikke slått på.",
    verifiedNameBadPick: "Behold minst to ord av navnet ditt, i den rekkefølgen de står.",
    verifiedNameOneWord: "Navnet ditt har bare ett ord. Det må være minst to å velge mellom.",
    verifiedNameExpired: "Det tok for lang tid. Bekreft med BankID igjen.",
    verifiedNameOtherMitid: "Bruk den BankID-en kontoen din er verifisert med.",
    verifiedNameNotMitidVerified: "Kontoen din må være verifisert med BankID først.",
    verifiedNameNoName: "BankID sendte ikke navnet ditt. Prøv igjen om litt.",
    verifiedNameNotThetaVerified: "Kontoen er ikke verifisert av Turba. Et navn fra BankID slår personen på selv.",
    verifiedNameLegalNameInvalid: "Skriv det fulle navnet slik det står i legitimasjonen, med minst to ord.",
    nameUndoGone: "Lenken er brukt eller utløpt.",
    nameUndoNotConfirmedWords:
      "Det gamle navnet ditt kan ikke settes tilbake mens Bekreftet navn er slått på, for det er ikke en del av det bekreftede navnet ditt. Du kan velge andre deler av navnet ditt under Innstillinger › Verifisering.",
  },
});
