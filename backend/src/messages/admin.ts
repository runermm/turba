import { defineMessages } from "../lib/i18n.ts";

/** Feedback and the platform admin's tools. */
export default defineMessages({
  da: {
    siteAdminsOnly: "Kun platformadministratorer har adgang til dette.",
    linearNotConfigured: "Linear er ikke sat op i dette miljø.",
    transcriptionNotConfigured: "Transskribering er ikke sat op i dette miljø.",
    voiceMemoUnreadable: "Stemmebeskeden kunne ikke hentes fra fillageret.",
    voiceMemoTooLong: "Stemmebeskeden er for lang til at blive skrevet ud automatisk.",
    unknownExperiment: (known: string) => `Ukendt eksperiment. Kendte: ${known}.`,
    reviewAccountCannotInvite: "App-review-kontoen kan ikke invitere. Slå App-review-konto fra først.",
    /**
     * The "it's fixed" reply an admin starts from in "Fikset – mangler svar".
     * Only the BODY of the mail: the template already greets the person,
     * names the admin and quotes what they wrote.
     */
    fixReplySubject: "Vi har rettet det, du skrev om",
    fixReplyBody:
      "Tak fordi du sagde til. Det, du skrev om, er nu rettet i Turba.\n\n" +
      "Skriv endelig igen, hvis du støder på noget andet.",
    linearIssueNotFound: "Linear har ingen sag med det nummer.",
    linearIssueAlreadyLinked: "Feedbacken er allerede knyttet til en anden Linear-sag.",
    verificationCprNotConfigured:
      "CPR-verificering er ikke sat op i dette miljø. Giv verificeringen med en note i stedet.",
    verificationCprInvalid: "Det ligner ikke et CPR-nummer. Skriv de ti cifre, med eller uden bindestreg.",
    verificationNoteRequired: "Skriv en note, når der ikke er et CPR-nummer.",
    verificationUnderage: "Personen er ikke fyldt 18 år ifølge CPR-nummeret. Turba er kun for voksne.",
    verificationConfirmAdult: "Bekræft, at du har set dokumentation for, at personen er fyldt 18 år.",
    mitidNothingToRelease: "Kontoen har intet BankID at frigive.",
    mitidReleaseBanned: "Dette BankID er spærret, fordi Turba har suspenderet eller slettet personen. Det kan ikke frigives.",
    verificationNoteHasCpr: "Noten må ikke indeholde et CPR-nummer. Skriv nummeret i CPR-feltet, hvor det ikke bliver gemt.",
    verificationAlreadyGranted: "Brugeren er allerede verificeret af Turba.",
    verificationCprTaken: (who: string) => `CPR-nummeret er allerede brugt til at verificere ${who}.`,
    verificationNoDate: "Der er ikke sat en dato for obligatorisk verificering.",
    verificationAlreadyAnnounced: "Varslingsmailen er allerede sendt for denne dato.",
    staffCannotSuspendSiteAdmin: "En platformadministrator kan ikke suspenderes. Fjern administratorrettighederne først.",
    staffCannotSuspendSelf: "Du kan ikke suspendere dig selv.",
    staffCannotDeleteSiteAdmin: "En platformadministrators konto kan ikke slettes herfra. Fjern administratorrettighederne først.",
    staffCannotDeleteSelf: "Din egen konto sletter du under Indstillinger.",
    staffSoleGroupAdmin: (names: string) =>
      `Personen er den eneste administrator af ${names}. Gør en anden til administrator, før kontoen slettes.`,
    verificationCprBanned: "Personen med dette CPR-nummer er udelukket fra Turba.",
  },
  en: {
    siteAdminsOnly: "Only platform admins have access to this.",
    linearNotConfigured: "Linear isn't set up in this environment.",
    transcriptionNotConfigured: "Transcription isn't set up in this environment.",
    voiceMemoUnreadable: "The voice message couldn't be fetched from file storage.",
    voiceMemoTooLong: "The voice message is too long to be transcribed automatically.",
    unknownExperiment: (known) => `Unknown experiment. Known: ${known}.`,
    reviewAccountCannotInvite: "The app review account cannot invite. Turn App review account off first.",
    fixReplySubject: "We've fixed what you wrote to us about",
    fixReplyBody:
      "Thanks for letting us know. What you wrote about is now fixed in Turba.\n\n" +
      "Do write again if you run into anything else.",
    linearIssueNotFound: "Linear has no issue with that number.",
    linearIssueAlreadyLinked: "This feedback is already linked to another Linear issue.",
    verificationCprNotConfigured:
      "CPR verification isn't set up in this environment. Grant the verification with a note instead.",
    verificationCprInvalid: "That doesn't look like a CPR number. Enter the ten digits, with or without the dash.",
    verificationNoteRequired: "Write a note when there is no CPR number.",
    verificationUnderage: "According to the CPR number, this person is under 18. Turba is for adults only.",
    verificationConfirmAdult: "Confirm that you have seen proof that the person is 18 or older.",
    mitidNothingToRelease: "The account has no BankID to release.",
    mitidReleaseBanned: "This BankID is barred because Turba suspended or deleted the person. It cannot be released.",
    verificationNoteHasCpr: "The note must not contain a CPR number. Enter the number in the CPR field, where it is not stored.",
    verificationAlreadyGranted: "The user is already verified by Turba.",
    verificationCprTaken: (who) => `The CPR number has already been used to verify ${who}.`,
    verificationNoDate: "No date has been set for mandatory verification.",
    verificationAlreadyAnnounced: "The announcement email has already been sent for this date.",
    staffCannotSuspendSiteAdmin: "A platform admin cannot be suspended. Remove their admin rights first.",
    staffCannotSuspendSelf: "You can't suspend yourself.",
    staffCannotDeleteSiteAdmin: "A platform admin's account cannot be deleted from here. Remove their admin rights first.",
    staffCannotDeleteSelf: "You delete your own account under Settings.",
    staffSoleGroupAdmin: (names) =>
      `This person is the only admin of ${names}. Make someone else an admin before the account is deleted.`,
    verificationCprBanned: "The person with this CPR number is barred from Turba.",
  },
  kl: {
    siteAdminsOnly: "Turba-p aqutsisui kisimik uunga isersinnaatitaapput.",
    linearNotConfigured: "Linear uani aaqqissuunneqarsimanngilaq.",
    transcriptionNotConfigured: "Allagaanngortitsineq uani aaqqissuunneqarsimanngilaq.",
    voiceMemoUnreadable: "Nipikkut oqariartuut toqqorsivimmit aaneqarsinnaanngilaq.",
    voiceMemoTooLong: "Nipikkut oqariartuut nammineerluni allagaanngortinneqarnissaminut sivisuallaarpoq.",
    unknownExperiment: (known) => `Misiliut ilisimaneqanngitsoq. Ilisimaneqartut: ${known}.`,
    reviewAccountCannotInvite: "App-review-kontoq qaaqqusisinnaanngilaq. App-review-kontoq siullermik qamikkiuk.",
    // Danish ON PURPOSE: a draft the admin edits before sending, and a
    // guessed Greenlandic sentence would be worse than a Danish one.
    fixReplySubject: "Vi har rettet det, du skrev om",
    fixReplyBody:
      "Tak fordi du sagde til. Det, du skrev om, er nu rettet i Turba.\n\n" +
      "Skriv endelig igen, hvis du støder på noget andet.",
    // English until translated: no guessed Greenlandic.
    linearIssueNotFound: "Linear has no issue with that number.",
    linearIssueAlreadyLinked: "This feedback is already linked to another Linear issue.",
    // English until translated: no guessed Greenlandic.
    verificationCprNotConfigured:
      "CPR verification isn't set up in this environment. Grant the verification with a note instead.",
    verificationCprInvalid: "That doesn't look like a CPR number. Enter the ten digits, with or without the dash.",
    verificationNoteRequired: "Write a note when there is no CPR number.",
    verificationUnderage: "According to the CPR number, this person is under 18. Turba is for adults only.",
    verificationConfirmAdult: "Confirm that you have seen proof that the person is 18 or older.",
    mitidNothingToRelease: "The account has no BankID to release.",
    mitidReleaseBanned: "This BankID is barred because Turba suspended or deleted the person. It cannot be released.",
    verificationNoteHasCpr: "The note must not contain a CPR number. Enter the number in the CPR field, where it is not stored.",
    verificationAlreadyGranted: "The user is already verified by Turba.",
    verificationCprTaken: (who) => `The CPR number has already been used to verify ${who}.`,
    verificationNoDate: "No date has been set for mandatory verification.",
    verificationAlreadyAnnounced: "The announcement email has already been sent for this date.",
    // Not yet translated: shown in Danish (klPending).
    staffCannotSuspendSiteAdmin: "En platformadministrator kan ikke suspenderes. Fjern administratorrettighederne først.",
    staffCannotSuspendSelf: "Du kan ikke suspendere dig selv.",
    staffCannotDeleteSiteAdmin: "En platformadministrators konto kan ikke slettes herfra. Fjern administratorrettighederne først.",
    staffCannotDeleteSelf: "Din egen konto sletter du under Indstillinger.",
    staffSoleGroupAdmin: (names) =>
      `Personen er den eneste administrator af ${names}. Gør en anden til administrator, før kontoen slettes.`,
    verificationCprBanned: "Personen med dette CPR-nummer er udelukket fra Turba.",
  },
  klPending: [
    "staffCannotSuspendSiteAdmin", "staffCannotSuspendSelf", "staffCannotDeleteSiteAdmin",
    "staffCannotDeleteSelf", "staffSoleGroupAdmin", "verificationCprBanned",
  ],
  nb: {
    siteAdminsOnly: "Bare plattformadministratorer har tilgang til dette.",
    linearNotConfigured: "Linear er ikke satt opp i dette miljøet.",
    transcriptionNotConfigured: "Transkribering er ikke satt opp i dette miljøet.",
    voiceMemoUnreadable: "Talemeldingen kunne ikke hentes fra fillageret.",
    voiceMemoTooLong: "Talemeldingen er for lang til å bli skrevet ut automatisk.",
    unknownExperiment: (known: string) => `Ukjent eksperiment. Kjente: ${known}.`,
    reviewAccountCannotInvite: "Kontoen for app-gjennomgang kan ikke invitere. Slå den av først.",
    fixReplySubject: "Vi har rettet det du skrev om",
    fixReplyBody:
      "Takk for at du sa fra. Det du skrev om, er nå rettet i Turba.\n\n" +
      "Skriv gjerne igjen hvis du støter på noe annet.",
    linearIssueNotFound: "Linear har ingen sak med det nummeret.",
    linearIssueAlreadyLinked: "Tilbakemeldingen er allerede knyttet til en annen Linear-sak.",
    verificationCprNotConfigured:
      "Verifisering med fødselsnummer er ikke satt opp i dette miljøet. Gi verifiseringen med en merknad i stedet.",
    verificationCprInvalid: "Det ser ikke ut som et fødselsnummer. Skriv sifrene, med eller uten bindestrek.",
    verificationNoteRequired: "Skriv en merknad når det ikke er et fødselsnummer.",
    verificationUnderage: "Personen har ikke fylt 18 år ifølge fødselsnummeret. Turba er bare for voksne.",
    verificationConfirmAdult: "Bekreft at du har sett dokumentasjon på at personen har fylt 18 år.",
    mitidNothingToRelease: "Kontoen har ingen BankID å frigi.",
    mitidReleaseBanned: "Denne BankID-en er sperret fordi Turba har utestengt eller slettet personen. Den kan ikke frigis.",
    verificationNoteHasCpr: "Merknaden kan ikke inneholde et fødselsnummer. Skriv nummeret i feltet for fødselsnummer, der det ikke blir lagret.",
    verificationAlreadyGranted: "Brukeren er allerede verifisert av Turba.",
    verificationCprTaken: (who: string) => `Fødselsnummeret er allerede brukt til å verifisere ${who}.`,
    verificationNoDate: "Det er ikke satt en dato for obligatorisk verifisering.",
    verificationAlreadyAnnounced: "Varslingseposten er allerede sendt for denne datoen.",
    staffCannotSuspendSiteAdmin: "En plattformadministrator kan ikke suspenderes. Fjern administratorrettighetene først.",
    staffCannotSuspendSelf: "Du kan ikke suspendere deg selv.",
    staffCannotDeleteSiteAdmin: "Kontoen til en plattformadministrator kan ikke slettes herfra. Fjern administratorrettighetene først.",
    staffCannotDeleteSelf: "Din egen konto sletter du under Innstillinger.",
    staffSoleGroupAdmin: (names: string) =>
      `Personen er eneste administrator av ${names}. Gjør noen andre til administrator før kontoen slettes.`,
    verificationCprBanned: "Personen med dette fødselsnummeret er utestengt fra Turba.",
  },
});
