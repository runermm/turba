import { defineMessages, klCase, klNum } from "../lib/i18n.ts";

/**
 * The transactional mails (src/modules/mail/templates.ts). They are rendered
 * in the RECIPIENT's language: a mail built inside a request for somebody
 * else is wrapped in `withLocale(recipient.locale, …)` at the call site.
 *
 * A message that names a group takes the name already rendered, so the same
 * sentence serves the plain-text part (the raw name) and the HTML part
 * (`strong(name)`, escaped).
 */
/** "A og B", "A, B og C": a list of names in running text. */
const listIn = (word: string) => (names: readonly string[]) =>
  names.length <= 1 ? (names[0] ?? "") : `${names.slice(0, -1).join(", ")} ${word} ${names[names.length - 1]}`;

export default defineMessages({
  da: {
    htmlLang: "da",
    sentFromTheta: "Denne e-mail blev sendt fra Turba",
    changeEmailSettings: "Skift dine e-mailindstillinger",
    changeEmailSettingsText: (url: string) => `Skift dine e-mailindstillinger: ${url}`,
    buttonNotWorking: "Virker knappen ikke? Kopier dette link:",

    inviteSubject: (group: string) => `Du er inviteret til ${group}`,
    inviteHeading: "Du er inviteret!",
    inviteBody: (group: string) =>
      `Du er blevet inviteret til gruppen ${group}. Opret en konto for at blive medlem.`,
    inviteCta: "Opret konto",
    inviteExistingBody: (group: string) =>
      `Du er blevet inviteret til gruppen ${group}. Du har allerede en bruger på Turba med denne e-mailadresse, så du skal ikke oprette en ny — log ind som du plejer, og accepter eller afvis invitationen.`,
    inviteExistingCta: "Se invitation",
    /** OSO-1495: the parents accepting also joins. */
    inviteAlsoJoins: (groups: readonly string[]) => `Du bliver også medlem af ${listIn("og")(groups)}.`,

    linkActivationSubject: (group: string) => `Vælg en adgangskode og bliv medlem af ${group}`,
    linkActivationHeading: "Du mangler kun en adgangskode",
    linkActivationBody: (group: string) =>
      `Du er ved at blive medlem af gruppen ${group} på Turba. Vælg en adgangskode, så er du inde.`,
    linkActivationCta: "Vælg adgangskode",
    linkActivationFine: (hours: number) =>
      `Linket virker i ${hours} timer. Har du ikke selv oprettet en konto, kan du roligt ignorere denne e-mail.`,

    linkExistingSubject: (group: string) => `Bliv medlem af ${group}`,
    linkExistingHeading: "Du har allerede en konto",
    linkExistingBody: (group: string) =>
      `Nogen har brugt din e-mailadresse til at oprette en konto på Turba, men du har allerede en. Log ind og følg linket herunder for at blive medlem af ${group}.`,
    linkExistingCta: "Bliv medlem",
    linkExistingFine: "Var det ikke dig, behøver du ikke gøre noget — din konto er uændret.",

    /**
     * A group conversation's invite link (OSO-1713). `name` is `null` for a
     * conversation nobody has named; a set one arrives already rendered.
     */
    conversationLinkActivationSubject: (name: string | null) =>
      `Vælg en adgangskode og kom med i ${name ?? "en gruppesamtale"}`,
    conversationLinkActivationBody: (name: string | null) =>
      `Du er inviteret med i ${name === null ? "en gruppesamtale" : `samtalen ${name}`} på Turba. Vælg en adgangskode for at oprette din konto.`,
    conversationLinkExistingSubject: (name: string | null) => `Kom med i ${name ?? "en gruppesamtale"}`,
    conversationLinkExistingBody: (name: string | null) =>
      `Nogen har brugt din e-mailadresse til at oprette en konto på Turba, men du har allerede en. Log ind og følg linket herunder for at komme med i ${name === null ? "en gruppesamtale" : `samtalen ${name}`}.`,
    conversationLinkExistingCta: "Gå med i samtalen",
    conversationLinkExistingFine: "Var det ikke dig, behøver du ikke gøre noget. Din konto er uændret.",

    /** A member's personal invitation link (OSO-454): the inviter, not a group. */
    personalLinkActivationSubject: (inviter: string) => `${inviter} har inviteret dig til Turba`,
    personalLinkActivationBody: (inviter: string) =>
      `${inviter} har inviteret dig til Turba. Vælg en adgangskode, så er du inde.`,
    personalLinkExistingSubject: (inviter: string) => `${inviter} har inviteret dig til Turba`,
    personalLinkExistingBody: (inviter: string) =>
      `Nogen har brugt din e-mailadresse til at oprette en konto på Turba via en invitation fra ${inviter}, men du har allerede en. Log ind og følg linket herunder for at se de grupper, ${inviter} anbefaler.`,
    personalLinkExistingCta: "Se invitationen",
    /** The resend to an unfinished link signup: names no link, see `signUpThroughLink`. */
    linkResumeBody: "Du er ved at oprette en konto på Turba. Vælg en adgangskode, så er du inde.",

    activationSubject: "Aktivér din Turba-konto",
    activationHeading: "Aktivér din konto",
    activationBody: "Velkommen til Turba. Bekræft din e-mailadresse for at aktivere din konto.",
    activationCta: "Aktivér konto",

    resetSubject: "Nulstil din adgangskode",
    resetHeading: "Nulstil din adgangskode",
    resetBody: (hours: number) =>
      "Vi har modtaget en anmodning om at nulstille adgangskoden til din Turba-konto. " +
      `Linket virker i ${hours} timer og kan kun bruges én gang.`,
    resetCta: "Vælg ny adgangskode",
    resetFine:
      "Har du ikke bedt om det, kan du roligt ignorere denne e-mail. Din adgangskode er uændret.",

    loginSubject: "Log ind på Turba",
    loginHeading: "Log ind på Turba",
    loginBody: "Skriv koden på siden, hvor du logger ind:",
    loginLifetime: (minutes: number) => `Koden virker i ${minutes} minutter og kan kun bruges én gang.`,
    loginFine:
      "Har du ikke bedt om at logge ind, kan du roligt ignorere denne e-mail. Ingen kommer ind uden koden.",

    // Open sign-up (2026-11-27): the code that makes the account. The same
    // mail whether or not the address has one — there, the code signs it in.
    // The send time in the subject (2026-12-08): each mail its own, so a mail
    // client does not thread "Send igen"'s mails into one.
    signupCodeSubject: (hour: string, minute: string) => `Bekræft din e-mail til Turba (kl. ${hour}.${minute})`,
    signupCodeHeading: "Bekræft din e-mail",
    signupCodeBody: "Skriv koden i Turba, på siden hvor du opretter din konto:",
    // OSO-1741: people answered the mail with the code, thinking that confirmed it.
    signupCodeNoReply: "Du skal ikke svare på denne e-mail: skriv koden i Turba.",
    signupCodeLifetime: (minutes: number) => `Koden virker i ${minutes} minutter og kan kun bruges én gang.`,
    // 2026-12-08: what to do when it does not work, and where to get help.
    signupCodeTrouble:
      "Virker koden ikke? Gå tilbage til Turba, og tryk 'Send igen'. Har du fået flere mails, så brug koden fra den nyeste.",
    /** `address`: the support address, as text or as a link. */
    signupCodeHelp: (address: string) => `Brug for hjælp? Skriv til ${address}.`,
    signupCodeFine:
      "Har du ikke selv oprettet en konto på Turba, kan du roligt ignorere denne e-mail. Der bliver ikke oprettet nogen konto uden koden.",

    // An event sign-up from the anonymous form (OSO-785): a new account, or a
    // login link for an existing one. Only the reader of the inbox sees which.
    eventSignupSubject: (event: string) => `Bekræft din tilmelding til ${event}`,
    eventSignupHeading: "Bekræft din tilmelding",
    eventSignupNewBody: (event: string) =>
      `Tryk på knappen for at bekræfte din tilmelding til ${event}. Så opretter vi samtidig din konto på Turba, og du bliver logget ind.`,
    eventSignupExistingBody: (event: string) =>
      `Tryk på knappen for at bekræfte din tilmelding til ${event}. Du bliver logget ind på din Turba-konto.`,
    eventSignupCta: "Bekræft tilmelding",
    eventSignupNewFine: (hours: number) =>
      `Linket virker i ${hours} timer. Har du ikke selv tilmeldt dig, kan du roligt ignorere denne e-mail. Så sker der ingenting.`,
    eventSignupExistingFine: (minutes: number) =>
      `Linket virker i ${minutes} minutter og kan kun bruges én gang. Har du ikke selv tilmeldt dig, kan du roligt ignorere denne e-mail.`,

    // The launch page (OSO-1499, OSO-1554): the creator's code, typed back into
    // the page, and the link for another device. The same mail whether the
    // address has an account: only the code or the click decides.
    groupCreationSubject: (group: string) => `Bekræft din nye gruppe ${group}`,
    groupCreationHeading: "Bekræft din nye gruppe",
    groupCreationBody: (group: string) =>
      `Skriv koden på siden for at oprette ${group} på Turba. Du bliver logget ind, og har du ikke en konto i forvejen, opretter vi den samtidig.`,
    groupCreationCodeLifetime: (minutes: number) => `Koden virker i ${minutes} minutter.`,
    groupCreationOrLink: "Er du på en anden enhed? Så tryk på knappen i stedet.",
    /** The plain-text part has no button: the link stands where it would. */
    groupCreationOrLinkText: "Er du på en anden enhed? Så tryk på linket i stedet:",
    groupCreationCta: "Opret gruppen",
    groupCreationFine: (days: number) =>
      `Linket virker i ${days} dage. Koden og linket kan kun bruges én gang. Har du ikke selv udfyldt formularen, kan du roligt ignorere denne e-mail. Så sker der ingenting.`,

    emailChangeSubject: "Bekræft din nye e-mailadresse",
    emailChangeHeading: "Din bekræftelseskode",
    emailChangeBody: (minutes: number) =>
      "Skriv koden i Turba for at skifte din e-mailadresse til denne. " +
      `Den virker i ${minutes} minutter og kan kun bruges én gang.`,
    emailChangeFine:
      "Har du ikke bedt om det, kan du roligt ignorere denne e-mail. Intet ændres uden koden.",

    contentRemovedSubject: (isComment: boolean): string =>
      isComment ? "Turba har fjernet din kommentar" : "Turba har fjernet dit opslag",
    contentRemovedHeading: (isComment: boolean, removal: string) =>
      `${isComment ? "Din kommentar" : "Dit opslag"} er ${removal === "deleted" ? "slettet" : "skjult"}`,
    contentRemovedBody: (isComment: boolean, removal: string, group: string | null) =>
      `${isComment ? "En kommentar" : "Et opslag"}, du har skrevet${group ? ` i ${group}` : ""}, er blevet ` +
      `anmeldt til Turba som ulovligt indhold. Turbas team har set på det og har ` +
      `${removal === "deleted" ? "slettet" : "skjult"} det, så andre ikke kan se det.`,
    contentRemovedCategory: (category: string) => `Årsag: ${category}`,
    contentRemovedNote: (note: string) => `Note fra Turba: ${note}`,
    contentRemovedExcerpt: "Det fjernede indhold:",
    contentRemovedCta: "Se afgørelsen",
    contentRemovedReply:
      "Er det en fejl, så svar på denne mail. Vi fortæller aldrig, hvem der har anmeldt.",

    emailChangedSubject: "Din e-mailadresse på Turba er ændret",
    emailChangedHeading: "Din e-mailadresse er ændret",
    emailChangedBody:
      "Din Turba-konto bruger ikke længere denne e-mailadresse. Mails fra Turba går nu " +
      "til den nye adresse.",
    emailChangedNotYou: "Var det ikke dig, der skiftede adressen, så skriv til support@turba.no.",

    /** A name change's mail, with its "Fortryd" link (drizzle/0200). Names arrive rendered. */
    nameChangedSubject: "Dit navn på Turba er ændret",
    nameChangedHeading: "Dit navn er ændret",
    nameChangedBody: (from: string, to: string) => `Dit navn på Turba er ændret fra ${from} til ${to}.`,
    nameChangedVerifiedOffBody: (to: string) => `Bekræftet navn er slået fra, og dit navn er nu ${to}.`,
    nameChangedNotYou:
      "Var det ikke dig? Så kan du fortryde ændringen. Så får du også dit navneskift tilbage.",
    nameChangedNotYouOff: "Var det ikke dig? Så kan du fortryde ændringen.",
    nameChangedCta: "Fortryd ændringen",
    nameChangedFine: "Linket virker i 30 dage, eller indtil du skifter navn igen.",

    staffDmReportSubject: "Ny anmeldelse af en besked til Turba",
    staffDmReportHeading: "En anmeldelse venter",
    staffDmReportBody:
      "Et medlem har anmeldt en besked fra en person, de ikke deler en gruppe med. Den slags anmeldelser kommer til Turba i stedet for til en gruppes administratorer.",
    staffDmReportCta: "Åbn anmeldelserne",
    staffDmReportFine: "Du får denne e-mail, fordi du er administrator på Turba.",

    verificationAnnouncementSubject: (date: string) =>
      `Fra ${date} skal du være verificeret for at deltage på Turba`,
    verificationAnnouncementHeading: "Verificering bliver et krav",
    verificationAnnouncementBody: (date: string) =>
      `Fra ${date} skal alle på Turba have bekræftet, hvem de er, for at kunne skrive opslag, ` +
      "kommentere, reagere, sende beskeder og blive medlem af grupper. Du kan stadig læse med uden.",
    // Once the date has passed (OSO-1577): the same mail, saying it is so now.
    verificationAnnouncementPassedSubject: "Nu skal du være verificeret for at deltage på Turba",
    verificationAnnouncementPassedHeading: "Verificering er nu et krav",
    verificationAnnouncementPassedBody: (date: string) =>
      `Siden ${date} skal alle på Turba have bekræftet, hvem de er, for at kunne skrive opslag, ` +
      "kommentere, reagere, sende beskeder og blive medlem af grupper. Du kan stadig læse med.",
    verificationAnnouncementPassedAdmins:
      "Administrerer du en gruppe? Indtil du er verificeret, kan du ikke godkende medlemmer, fjerne " +
      "indhold eller ændre gruppens indstillinger.",
    verificationAnnouncementHow: "Det tager under et minut med BankID.",
    verificationAnnouncementCta: "Verificer din bruger",
    verificationAnnouncementFallback:
      "Har du ikke BankID? Så kan du samme sted bede om et kort videomøde med os, hvor du viser " +
      "billedlegitimation med dit CPR-nummer. Også der gemmer vi kun en envejskode af nummeret, ikke " +
      "selve nummeret.",
    verificationAnnouncementAdmins: (date: string) =>
      `Administrerer du en gruppe? Fra ${date} kan du heller ikke godkende medlemmer, fjerne ` +
      "indhold eller ændre gruppens indstillinger, før du er verificeret.",
    verificationAnnouncementWhyTitle: "Hvorfor skal man verificere sig?",
    verificationAnnouncementWhy:
      "Turba skal være et sted, hvor der sidder en medborger i den anden ende. På andre platforme " +
      "er en stor del af profilerne falske, og de bliver brugt til at så splid, svindle og sprede " +
      "ekstremt indhold. Når hver konto hører til ét rigtigt menneske, bliver det meget sværere, og " +
      "den, der bliver udelukket, kan ikke bare oprette en ny konto.",
    verificationAnnouncementDataTitle: "Hvad gør vi med dine oplysninger?",
    verificationAnnouncementData:
      "Verificering betyder ikke, at vi ved, hvem du er. Vi ved bare, at du er nogen. Når du bruger " +
      "BankID, får vi ikke dit navn, din adresse eller dit CPR-nummer. Vi får kun et tilfældigt nummer, " +
      "der hører til dit BankID. Det nummer gemmer vi ikke. Vi laver det om til en envejskode og gemmer " +
      "kun koden.",
    verificationAnnouncementHash:
      "En envejskode (også kaldet envejskryptering eller hashing) er en regnemetode, der laver et " +
      "nummer om til en lang række tegn. Det samme nummer giver altid den samme kode, men man kan " +
      "ikke regne baglæns fra koden til nummeret. Vi bruger kun koden til én ting: Prøver nogen at " +
      "verificere en konto mere med det samme BankID, kan vi se, at koden findes i forvejen, og sige nej.",
    verificationAnnouncementMore: "Du kan læse det hele samme sted, som du verificerer dig.",
    verificationAnnouncementFine:
      "Du får denne e-mail, fordi din konto på Turba ikke er verificeret endnu.",

    thetaVerifiedSubject: "Du er nu verificeret af Turba",
    thetaVerifiedHeading: "Du er verificeret",
    thetaVerifiedBody:
      "Vi har bekræftet, hvem du er. Du kan nu skrive opslag, kommentere, reagere, sende beskeder " +
      "og blive medlem af grupper.",
    thetaVerifiedJoined: (groups: string) => `Du er nu medlem af: ${groups}.`,
    thetaVerifiedRequested: (groups: string) =>
      `Din anmodning om medlemskab er sendt til: ${groups}.`,
    thetaVerifiedCreated: (groups: string) => `Dit fællesskab er oprettet: ${groups}.`,
    thetaVerifiedCta: "Åbn Turba",

    accountCodeSubject: "Din kode fra Turba",
    accountCodeHeading: "Din kode fra Turba",
    accountCodeBody: "Brug koden for at bekræfte, at det er dig:",
    accountCodeLifetime: (minutes: number) =>
      `Koden virker i ${minutes} minutter og kan kun bruges én gang.`,
    accountCodeFine: "Har du ikke selv bedt om koden, så ignorer denne mail.",

    deletedSubject: "Din Turba-konto er slettet",
    deletedHeading: "Din konto er slettet",
    deletedBody:
      "Din Turba-konto er slettet. Dine opslag, kommentarer og beskeder er " +
      "erstattet af \"slettet\", og dine dokumenter, begivenheder og filer er " +
      "fjernet. Du kan ikke logge ind med kontoen igen.",
    deletedNotYou: "Var det ikke dig, der slettede kontoen, så skriv til support@turba.no.",

    exportSubject: "Dine data er klar til download",
    exportHeading: "Dine data er klar",
    exportBody: (until: string) =>
      "Din eksport af dine data fra Turba er klar. Du henter den som en zip-fil " +
      `under Indstillinger → Privatliv, hvor du skal være logget ind. Den kan hentes indtil ${until}.`,
    exportCta: "Hent dine data",
    exportNotYou: "Har du ikke bestilt en eksport, så skriv til support@turba.no.",

    replyIntro: (recipient: string, admin: string) =>
      `Hej ${recipient}, ${admin} har svaret på den feedback du sendte til Turba.`,
    replyNote: (address: string) =>
      `Du kan svare direkte på denne e-mail. Dit svar går til ${address}.`,
    replyOriginal: "Din oprindelige besked:",
    replyHeading: "Svar på din feedback",
    /** "Hej der": the greeting when the submitter gave no name. */
    replyNoName: "der",
  },
  en: {
    htmlLang: "en",
    sentFromTheta: "This email was sent from Turba",
    changeEmailSettings: "Change your email settings",
    changeEmailSettingsText: (url) => `Change your email settings: ${url}`,
    buttonNotWorking: "Button not working? Copy this link:",

    inviteSubject: (group) => `You're invited to ${group}`,
    inviteHeading: "You're invited!",
    inviteBody: (group) =>
      `You've been invited to the group ${group}. Create an account to join.`,
    inviteCta: "Create account",
    inviteExistingBody: (group) =>
      `You've been invited to the group ${group}. You already have a Turba account with this email address, so there is no need to create a new one — log in as usual and accept or decline the invitation.`,
    inviteAlsoJoins: (groups) => `You will also become a member of ${listIn("and")(groups)}.`,
    inviteExistingCta: "View invitation",

    linkActivationSubject: (group) => `Choose a password and join ${group}`,
    linkActivationHeading: "All you need is a password",
    linkActivationBody: (group) =>
      `You're about to join the group ${group} on Turba. Choose a password and you're in.`,
    linkActivationCta: "Choose password",
    linkActivationFine: (hours) =>
      `The link works for ${hours} hours. If you didn't create an account yourself, you can safely ignore this email.`,

    linkExistingSubject: (group) => `Join ${group}`,
    linkExistingHeading: "You already have an account",
    linkExistingBody: (group) =>
      `Someone used your email address to create an account on Turba, but you already have one. Sign in and follow the link below to join ${group}.`,
    linkExistingCta: "Join",
    linkExistingFine: "If it wasn't you, you don't need to do anything — your account is unchanged.",

    conversationLinkActivationSubject: (name) =>
      `Choose a password and join ${name ?? "a group conversation"}`,
    conversationLinkActivationBody: (name) =>
      `You have been invited to join ${name === null ? "a group conversation" : `the conversation ${name}`} on Turba. Choose a password to create your account.`,
    conversationLinkExistingSubject: (name) => `Join ${name ?? "a group conversation"}`,
    conversationLinkExistingBody: (name) =>
      `Someone used your email address to create an account on Turba, but you already have one. Sign in and follow the link below to join ${name === null ? "a group conversation" : `the conversation ${name}`}.`,
    conversationLinkExistingCta: "Join the conversation",
    conversationLinkExistingFine: "If it wasn't you, you don't need to do anything. Your account is unchanged.",

    personalLinkActivationSubject: (inviter) => `${inviter} has invited you to Turba`,
    personalLinkActivationBody: (inviter) =>
      `${inviter} has invited you to Turba. Choose a password and you're in.`,
    personalLinkExistingSubject: (inviter) => `${inviter} has invited you to Turba`,
    personalLinkExistingBody: (inviter) =>
      `Someone used your email address to create an account on Turba through an invitation from ${inviter}, but you already have one. Sign in and follow the link below to see the groups ${inviter} recommends.`,
    personalLinkExistingCta: "See the invitation",
    linkResumeBody: "You're creating an account on Turba. Choose a password and you're in.",

    activationSubject: "Activate your Turba account",
    activationHeading: "Activate your account",
    activationBody: "Welcome to Turba. Confirm your email address to activate your account.",
    activationCta: "Activate account",

    resetSubject: "Reset your password",
    resetHeading: "Reset your password",
    resetBody: (hours) =>
      "We've received a request to reset the password for your Turba account. " +
      `The link works for ${hours} hours and can only be used once.`,
    resetCta: "Choose a new password",
    resetFine:
      "If you didn't ask for this, you can safely ignore this email. Your password is unchanged.",

    loginSubject: "Sign in to Turba",
    loginHeading: "Sign in to Turba",
    loginBody: "Enter the code on the page where you're signing in:",
    loginLifetime: (minutes) => `The code works for ${minutes} minutes and can only be used once.`,
    loginFine:
      "If you didn't ask to sign in, you can safely ignore this email. Nobody gets in without the code.",

    signupCodeSubject: (hour, minute) => `Confirm your email for Turba (at ${hour}:${minute})`,
    signupCodeHeading: "Confirm your email",
    signupCodeBody: "Enter the code in Turba, on the page where you're creating your account:",
    signupCodeNoReply: "There's no need to reply to this email: enter the code in Turba.",
    signupCodeLifetime: (minutes) => `The code works for ${minutes} minutes and can only be used once.`,
    signupCodeTrouble:
      "Code not working? Go back to Turba and tap 'Send again'. If you got more than one email, use the code from the newest.",
    signupCodeHelp: (address) => `Need help? Write to ${address}.`,
    signupCodeFine:
      "If you didn't create an account on Turba yourself, you can safely ignore this email. No account is created without the code.",

    eventSignupSubject: (event) => `Confirm your sign-up for ${event}`,
    eventSignupHeading: "Confirm your sign-up",
    eventSignupNewBody: (event) =>
      `Press the button to confirm your sign-up for ${event}. We'll create your Turba account at the same time and sign you in.`,
    eventSignupExistingBody: (event) =>
      `Press the button to confirm your sign-up for ${event}. You'll be signed in to your Turba account.`,
    eventSignupCta: "Confirm sign-up",
    eventSignupNewFine: (hours) =>
      `The link works for ${hours} hours. If you didn't sign up yourself, you can safely ignore this email. Nothing will happen.`,
    eventSignupExistingFine: (minutes) =>
      `The link works for ${minutes} minutes and can only be used once. If you didn't sign up yourself, you can safely ignore this email.`,

    groupCreationSubject: (group) => `Confirm your new group ${group}`,
    groupCreationHeading: "Confirm your new group",
    groupCreationBody: (group) =>
      `Enter the code on the page to create ${group} on Turba. You will be signed in, and if you do not have an account yet, we create it at the same time.`,
    groupCreationCodeLifetime: (minutes) => `The code works for ${minutes} minutes.`,
    groupCreationOrLink: "On another device? Press the button instead.",
    groupCreationOrLinkText: "On another device? Open the link instead:",
    groupCreationCta: "Create the group",
    groupCreationFine: (days) =>
      `The link works for ${days} days. The code and the link can be used once. If you did not fill in the form yourself, you can safely ignore this email. Nothing will happen.`,

    emailChangeSubject: "Confirm your new email address",
    emailChangeHeading: "Your confirmation code",
    emailChangeBody: (minutes) =>
      "Enter this code in Turba to change your email address to this one. " +
      `It works for ${minutes} minutes and can only be used once.`,
    emailChangeFine:
      "If you didn't ask for this, you can safely ignore this email. Nothing changes without the code.",

    contentRemovedSubject: (isComment) => (isComment ? "Turba has removed your comment" : "Turba has removed your post"),
    contentRemovedHeading: (isComment, removal) =>
      `${isComment ? "Your comment" : "Your post"} has been ${removal === "deleted" ? "deleted" : "hidden"}`,
    contentRemovedBody: (isComment, removal, group) =>
      `${isComment ? "A comment" : "A post"} you wrote${group ? ` in ${group}` : ""} was reported to Turba ` +
      `as illegal content. Turba's team has looked at it and has ${removal === "deleted" ? "deleted" : "hidden"} ` +
      `it, so others can't see it.`,
    contentRemovedCategory: (category) => `Reason: ${category}`,
    contentRemovedNote: (note) => `Note from Turba: ${note}`,
    contentRemovedExcerpt: "What was removed:",
    contentRemovedCta: "See the decision",
    contentRemovedReply: "If this is a mistake, reply to this email. We never say who reported it.",

    emailChangedSubject: "Your email address on Turba has changed",
    emailChangedHeading: "Your email address has changed",
    emailChangedBody:
      "Your Turba account no longer uses this email address. Email from Turba now goes " +
      "to the new address.",
    emailChangedNotYou: "If you didn't change the address, write to support@turba.no.",

    nameChangedSubject: "Your name on Turba has changed",
    nameChangedHeading: "Your name has changed",
    nameChangedBody: (from, to) => `Your name on Turba has been changed from ${from} to ${to}.`,
    nameChangedVerifiedOffBody: (to) => `Confirmed name has been turned off, and your name is now ${to}.`,
    nameChangedNotYou:
      "Wasn't it you? Then you can undo the change. You also get your name change back.",
    nameChangedNotYouOff: "Wasn't it you? Then you can undo the change.",
    nameChangedCta: "Undo the change",
    nameChangedFine: "The link works for 30 days, or until you change your name again.",

    staffDmReportSubject: "New message report to Turba",
    staffDmReportHeading: "A report is waiting",
    staffDmReportBody:
      "A member has reported a message from someone they share no group with. Such reports come to Turba instead of to a group's admins.",
    staffDmReportCta: "Open the reports",
    staffDmReportFine: "You're getting this email because you're an administrator on Turba.",

    verificationAnnouncementSubject: (date) =>
      `From ${date} you need to be verified to take part on Turba`,
    verificationAnnouncementHeading: "Verification becomes a requirement",
    verificationAnnouncementBody: (date) =>
      `From ${date}, everyone on Turba needs to have confirmed who they are in order to post, ` +
      "comment, react, send messages and join groups. You can still read without it.",
    verificationAnnouncementPassedSubject: "You now need to be verified to take part on Turba",
    verificationAnnouncementPassedHeading: "Verification is now a requirement",
    verificationAnnouncementPassedBody: (date) =>
      `Since ${date}, everyone on Turba needs to have confirmed who they are in order to post, ` +
      "comment, react, send messages and join groups. You can still read along.",
    verificationAnnouncementPassedAdmins:
      "Do you administer a group? Until you are verified, you can't approve members, remove " +
      "content or change the group's settings.",
    verificationAnnouncementHow: "It takes less than a minute with BankID.",
    verificationAnnouncementCta: "Verify your account",
    verificationAnnouncementFallback:
      "Don't have BankID? Then, in the same place, you can ask for a short video meeting with us, where " +
      "you show photo ID carrying your CPR number. There too we keep only a one-way code of the " +
      "number, not the number itself.",
    verificationAnnouncementAdmins: (date) =>
      `Do you administer a group? From ${date} you also can't approve members, remove content ` +
      "or change the group's settings until you are verified.",
    verificationAnnouncementWhyTitle: "Why verify?",
    verificationAnnouncementWhy:
      "Turba should be a place where there is a fellow citizen at the other end. On other platforms " +
      "a large share of the profiles are fake, and they are used to sow division, commit fraud and " +
      "push extreme content. That is much harder when every account belongs to one real person, and " +
      "someone who is removed can't simply make a new account.",
    verificationAnnouncementDataTitle: "What do we do with your information?",
    verificationAnnouncementData:
      "Verifying doesn't mean we know who you are. We only know that you are somebody. When you use " +
      "BankID we don't get your name, your address or your CPR number. We only get a random number " +
      "that belongs to your BankID. We don't keep that number. We turn it into a one-way code and keep " +
      "only the code.",
    verificationAnnouncementHash:
      "A one-way code (also called one-way encryption, or hashing) is a calculation that turns a " +
      "number into a long row of characters. The same number always gives the same code, but nobody " +
      "can work backwards from the code to the number. We use the code for one thing only: if " +
      "somebody tries to verify another account with the same BankID, we can see that the code is " +
      "already there and say no.",
    verificationAnnouncementMore: "You can read all of it in the same place you verify.",
    verificationAnnouncementFine:
      "You're getting this email because your account on Turba isn't verified yet.",

    thetaVerifiedSubject: "You're now verified by Turba",
    thetaVerifiedHeading: "You're verified",
    thetaVerifiedBody:
      "We've confirmed who you are. You can now post, comment, react, send messages and join groups.",
    thetaVerifiedJoined: (groups) => `You're now a member of: ${groups}.`,
    thetaVerifiedRequested: (groups) => `Your request to join has been sent to: ${groups}.`,
    thetaVerifiedCreated: (groups) => `Your community has been created: ${groups}.`,
    thetaVerifiedCta: "Open Turba",

    accountCodeSubject: "Your code from Turba",
    accountCodeHeading: "Your code from Turba",
    accountCodeBody: "Use the code to confirm that it's you:",
    accountCodeLifetime: (minutes) =>
      `The code works for ${minutes} minutes and can only be used once.`,
    accountCodeFine: "If you didn't ask for the code yourself, ignore this email.",

    deletedSubject: "Your Turba account has been deleted",
    deletedHeading: "Your account has been deleted",
    deletedBody:
      "Your Turba account has been deleted. Your posts, comments and messages " +
      "have been replaced with \"deleted\", and your documents, events and files " +
      "have been removed. You can't sign in with the account again.",
    deletedNotYou: "If you didn't delete your account, write to support@turba.no.",

    exportSubject: "Your data is ready to download",
    exportHeading: "Your data is ready",
    exportBody: (until) =>
      "Your data export from Turba is ready. Download it as a zip file from " +
      `Settings → Privacy (you'll need to be signed in). It's available until ${until}.`,
    exportCta: "Download your data",
    exportNotYou: "If you didn't request an export, write to support@turba.no.",

    replyIntro: (recipient, admin) =>
      `Hi ${recipient}, ${admin} has replied to the feedback you sent to Turba.`,
    replyNote: (address) =>
      `You can reply directly to this email. Your reply goes to ${address}.`,
    replyOriginal: "Your original message:",
    replyHeading: "Reply to your feedback",
    replyNoName: "there",
  },
  kl: {
    htmlLang: "kl",
    sentFromTheta: "E-mail una Turba-mit nassiunneqarpoq",
    changeEmailSettings: "E-mailinut inissiiffitit allanngortikkit",
    changeEmailSettingsText: (url) => `E-mailinut inissiiffitit allanngortikkit: ${url}`,
    buttonNotWorking: "Attataasaq atorsinnaanngila? Linki una assiliguk:",

    inviteSubject: (group) => `Uunga qaaqqusaavutit: ${group}`,
    inviteHeading: "Qaaqqusaavutit!",
    inviteBody: (group) =>
      `Eqimattamut uunga qaaqqusaavutit: ${group}. Ilaasortanngorniarlutit kontomik pilersitsigit.`,
    inviteCta: "Kontomik pilersitsigit",
    inviteExistingBody: (group) =>
      `${klCase(group, "-mi", "-imi")} eqimattamut qaaqqusaavutit. Thetami atuisoqareerpoq uuminnga e-mailimik atuisumik, taamaammat nutaamik pilersitsissanngilatit - pisarnittut iserit qaaqqusissullu akueralugu itigartilluguluunniit.`,
    inviteAlsoJoins: (groups) => `Aamma ${klCase(listIn("aamma")(groups), "-mut", "-imut")} ilaasortanngussaatit.`,
    inviteExistingCta: "Qaaqqusissut takuuk",

    linkActivationSubject: (group) => `Isissutissamik toqqaagit ilaasortanngorlutillu ${klCase(group, "-mi", "-imi")}`,
    linkActivationHeading: "Isissutissaq kisiat amigaataagaat",
    linkActivationBody: (group) =>
      `Turba-mi eqimattamut uunga ilaasortanngulerputit: ${group}. Isissutissamik toqqaagit, taava isissaatit.`,
    linkActivationCta: "Isissutissamik toqqaagit",
    linkActivationFine: (hours) =>
      `Linki nalunaaquttap akunnerini ${hours} atorsinnaavoq. Kontomik nammineq pilersitsisimanngikkuit e-mail una soqutigissanngilat.`,

    linkExistingSubject: (group) => `Ilaasortanngorit: ${group}`,
    linkExistingHeading: "Kontoqareerputit",
    linkExistingBody: (group) =>
      `Arlaata e-mailit atorlugu Turba-mi kontomik pilersitsiniarsimavoq, kontoqareerputilli. Iserlutit linki ataaniittoq maliguk ${klCase(group, "-milu", "-imilu")} ilaasortanngorlutit.`,
    linkExistingCta: "Ilaasortanngorit",
    linkExistingFine: "Illiunngiuguit iliuuseqartariaqanngilatit. Kontot allannguuteqanngilaq.",

    // Unreviewed Greenlandic drafts (OSO-1713, round 4): klPending, so readers get the Danish.
    // The name stays uninflected: the body receives it wrapped in <strong>.
    conversationLinkActivationSubject: (name) =>
      `Isissutissamik toqqaagit peqataalerlutillu: ${name ?? "eqimattami oqaloqatigiinneq"}`,
    conversationLinkActivationBody: (name) =>
      `Turba-mi ${name === null ? "eqimattami oqaloqatigiinnermut qaaqqusaavutit" : `oqaloqatigiinnermut uunga qaaqqusaavutit: ${name}`}. Kontot pilersinniarlugu isissutissamik toqqaagit.`,
    conversationLinkExistingSubject: (name) => `Peqataalerit: ${name ?? "eqimattami oqaloqatigiinneq"}`,
    conversationLinkExistingBody: (name) =>
      `Arlaata e-mailit atorlugu Turba-mi kontomik pilersitsiniarsimavoq, kontoqareerputilli. Iserlutit linki ataaniittoq maliguk ${name === null ? "eqimattami oqaloqatigiinnermut peqataalerniarlutit" : `oqaloqatigiinnermut uunga peqataalerniarlutit: ${name}`}.`,
    conversationLinkExistingCta: "Oqaloqatigiinnermut peqataagit",
    conversationLinkExistingFine: "Illiunngiuguit iliuuseqartariaqanngilatit. Kontot allannguuteqanngilaq.",

    // The name goes into a case ending only in the subject: the body receives
    // it wrapped in <strong>, where `klCase` would read the tag, not the name.
    personalLinkActivationSubject: (inviter) => `${klCase(inviter, "-p", "-ip")} Turba-mut qaaqquvaatit`,
    personalLinkActivationBody: () => "Turba-mut qaaqqusaavutit. Isissutissamik toqqaagit, taava isissaatit.",
    personalLinkExistingSubject: (inviter) => `${klCase(inviter, "-p", "-ip")} Turba-mut qaaqquvaatit`,
    personalLinkExistingBody: () =>
      "Arlaata e-mailit atorlugu Turba-mi kontomik pilersitsiniarsimavoq, kontoqareerputilli. Iserlutit linki ataaniittoq maliguk.",
    personalLinkExistingCta: "Qaaqqusissut takuuk",
    linkResumeBody: "Turba-mi kontomik pilersitsilerputit. Isissutissamik toqqaagit, taava isissaatit.",

    activationSubject: "Turba-mi kontot aallartiguk",
    activationHeading: "Kontot aallartiguk",
    activationBody: "Turba-mut tikilluarit. Kontot aallartinniarlugu e-mailit uppernarsaruk.",
    activationCta: "Konto aallartiguk",

    resetSubject: "Isissutissat atorunnaarsiguk",
    resetHeading: "Isissutissat atorunnaarsiguk",
    resetBody: (hours) =>
      "Turba-mi kontonnut isissutissap nutaanngortinnissaanik qinnuteqaammik pivugut. " +
      `Linki nalunaaquttap akunnerini ${hours}-ni atorsinnaavoq, ataasiaannarluni atugassaq.`,
    resetCta: "Isissutissamik nutaamik toqqaagit",
    resetFine:
      "Qinnuteqarsimanngikkuit e-mail una soqutigissanngilat. Isissutissat allanngunngilaq.",

    deletedSubject: "Turba-mi kontot peerneqarpoq",
    deletedHeading: "Kontot peerneqarpoq",
    deletedBody:
      "Turba-mi kontot peerneqarpoq. Allagarsiussatit, oqaaseqaatitit oqariartuutitillu " +
      "\"slettet\"-imik taarserneqarput, allagaatitit, pisussatullu nalunaarsukkatit filiutitillu " +
      "peerneqarput. Konto atorlugu iseqqissinnaanngilatit.",
    deletedNotYou: "Konto illit peersimanngikkukku support@turba.no-mut allagit.",

    exportSubject: "Paasissutissaatitit aasinnaanngorpatit",
    exportHeading: "Paasissutissatitit piareerput",
    exportBody: (until) =>
      "Illit pillutit paasissutissat Thetamut nassiussatit piareerput. Zip-filitut Inissiiffiit → Namminermut paasissutissat " +
      `ataanni aassavatit, tassanilu isersimassaatit. ${until} tikillugu aallertoqarsinnaavoq.`,
    exportCta: "Paasissutissatitit aakkit",
    exportNotYou: "Paasissutissaatitit piniarsimanngikkukkit support@turba.no-mut allagit.",

    replyIntro: (recipient, admin) =>
      `Aluu ${recipient}, ${klCase(admin, "-p", "-ip")} Thetamut isummersuutit akivaa.`,
    replyNote: (address) =>
      `E-mail una toqqaannartumik akisinnaavat. Akissutit ${klCase(address, "-mut", "-imut")} nassiunneqassaaq.`,
    replyOriginal: "Oqariartuutit siulleq:",
    replyHeading: "Isummersuutinnut akissut",
    replyNoName: "illit",
    loginSubject: "Turba-mut iserit",
    loginHeading: "Turba-mut iserit",
    // Unreviewed Greenlandic (2026-12-01, code-only login mail): built from the sign-up mail's lines.
    loginBody: "Iserfissanni quppernermi kodi allaguk:",
    loginLifetime: (minutes) => `Kodi ${klNum(minutes, "-mi", "-imi")} minuttini atuussinnaavoq ataasiaannartagaallunilu.`,
    loginFine:
      "Isernissamut qinnuteqarsimanngikkuit e-mail una soqutiginngiinnarsinnaavat. Kodeqanngitsut isersinnaanngillat.",

    // Unreviewed Greenlandic draft (2026-12-08): klPending shows the Danish.
    signupCodeSubject: (hour, minute) => `Turba-mut e-mailit uppernarsaruk (nal. ${hour}.${minute})`,
    signupCodeHeading: "E-mailit uppernarsaruk",
    signupCodeBody: "Turba-mi kontomik pilersitsiffinni quppernermi kodi allaguk:",
    // Unreviewed Greenlandic draft (OSO-1741, round 4): klPending shows the Danish.
    signupCodeNoReply: "E-mail una akissanngilat: kodi Turba-mi allaguk.",
    signupCodeLifetime: (minutes) => `Kodi ${klNum(minutes, "-mi", "-imi")} minuttini atuussinnaavoq ataasiaannartagaallunilu.`,
    // Unreviewed Greenlandic drafts (2026-12-08): klPending shows the Danish.
    signupCodeTrouble:
      "Kodi atorsinnaanngila? Turba-mut uterit 'Nassiuteqqiguk'-lu tooruk. E-mailinik arlalinnik tigusaqarsimaguit kodi e-mailimi nutaanerpaamiittoq atoruk.",
    signupCodeHelp: (address) => `Ikiorteqarusuppit? ${address}-mut allagit.`,
    signupCodeFine:
      "Turba-mi kontomik nammineq pilersitsisimanngikkuit e-mail una soqutiginngiinnarsinnaavat. Kodeqanngitsumik kontomik pilersitsisoqarsinnaanngilaq.",

    eventSignupSubject: (event) => `Nalunaarnerit ${klCase(event, "-mi", "-imi")} uppernarsaruk`,
    eventSignupHeading: "Nalunaarnerit uppernarsaruk",
    eventSignupNewBody: (event) =>
      `Pisussamut nalunaarnerit uppernarsarniarlugu ${klCase(event, "-mi", "-imi")} attataasaq tooruk. Taava Turba-mi kontot pilersinneqassaaq isertinneqassaatillu.`,
    eventSignupExistingBody: (event) =>
      `Pisussamut nalunaarnerit uppernarsarniarlugu attataasaq ${klCase(event, "-moortoq", "-imoortoq")} toorlugu uppernarsaagit. Thetami kontonnut isertitaassaatit.`,
    eventSignupCta: "Nalunaarneq uppernarsaruk",
    eventSignupNewFine: (hours) =>
      `Linki ${klNum(hours, "-mi", "-imi")} nalunaaquttap akunnerini atuutissaaq. Nammineq nalunaarsimanngikkuit e-maili unitsiinnassavat. Susoqarnavianngilaq.`,
    eventSignupExistingFine: (minutes) =>
      `Linki ${klNum(minutes, "-mi", "-imi")} minuttini atuuttarpoq ataasiaannartagaallunilu. Nammineerlutit nalunaarsimanngikkuit e-maili una unitsiinnariuk.`,

    // OSO-1499, drafted 2026-11-12, code lines OSO-1554; owed a review round.
    groupCreationSubject: (group) => `${klCase(group, "-mik", "-imik")} eqimattamik nutaamik pilersitsinerit uppernarsaruk`,
    groupCreationHeading: "Eqimattat nutaaq uppernarsaruk",
    groupCreationBody: (group) =>
      `Thetami eqimattamik uuminnga pilersitsiniarlutit kodi quppernermi allaguk: ${group}. Isissaatit kontoqanngikkuillu ilutigisaanik pilersitsissutissavatsigit.`,
    groupCreationCodeLifetime: (minutes) => `Kodi ${klNum(minutes, "-mi", "-imi")} minuttini atuuttarpoq.`,
    groupCreationOrLink: "Attaveqaat alla atorpiuk? Taava taarsiullugu attataasaq tooruk.",
    groupCreationOrLinkText: "Attaveqaat alla atorpiuk? Taava taarsiullugu linki tooruk:",
    groupCreationCta: "Eqimattaq pilersiguk",
    groupCreationFine: (days) =>
      `Linki ulluni ${days}-ni atorsinnaavoq. Kodi linkilu ataasiaannarlutik atugassaapput. Nammineq immersuisimanngikkuit e-mail una soqutiginngiinnarsinnaavat. Taava susoqassanngilaq.`,

    emailChangeSubject: "E-mailit nutaaq uppernarsaruk.",
    emailChangeHeading: "Kodit uppernarsaasussaq",
    emailChangeBody: (minutes) =>
      "E-mail-najukkat uunga taarserniarlugu kodi Turba-mi allaguk. " +
      `Minutsini ${minutes}-ni atorsinnaavoq, ataasiarlunilu kisimi atorneqarsinnaalluni.`,
    emailChangeFine:
      "Qinnuteqarsimanngikkuit e-mail una soqutiginnginnarsinnaavat. Kodi atorneqanngippat allannguuteqassanngilaq.",

    contentRemovedSubject: (isComment) => (isComment ? "Turba-p oqaaseqaatit peerpaa" : "Turba-p allagarsiussat peerpaa"),
    contentRemovedHeading: (isComment, removal) =>
      `${isComment ? "Oqaaseqaatit" : "Allagarsiussat"} ${removal === "deleted" ? "peerneqarpoq" : "isertorneqarpoq"}`,
    contentRemovedBody: (isComment, removal, group) =>
      `${isComment ? "Oqaaseqaat" : "Allagarsiussaq"} ${group ? `${klCase(group, "-mi", "-imi")} ` : ""}allassimasat imarisami inatsisinik ` +
      `unioqqutitsinertut Turba-mut nalunaarutigineqarpoq. Turba-p sulisuisa misissoreerpaat ` +
      `${removal === "deleted" ? "peerlugulu" : "isertorlugulu"}, allanit takuneqarsinnaajunnaarlugu.`,
    contentRemovedCategory: (category) => `Peqqutaa: ${category}`,
    contentRemovedNote: (note) => `Turba-p oqaaseqaataa: ${note}`,
    contentRemovedExcerpt: "Peerneqartoq:",
    contentRemovedCta: "Aalajangiineq takuuk",
    contentRemovedReply: "Kukkunerusimappat e-mail una akiuk. Kia nalunaarutiginnissimanersoq oqaatigisanngisaannarparput.",

    emailChangedSubject: "E-mailit Thetap allanngortippaa.",
    emailChangedHeading: "E-mailit taarserneqarpoq.",
    emailChangedBody:
      "Thetami kontoppit emaili una atorunnaarpaa. Thetamit e-mailisiat " +
      "e-mailinnut nutaamut nassiunneqassapput.",
    emailChangedNotYou: "E-mailit illit allanngortissimanngikkukku support@turba.no-mut allagit.",

    // Danish until the translator has a draft (klPending).
    nameChangedSubject: "Dit navn på Turba er ændret",
    nameChangedHeading: "Dit navn er ændret",
    nameChangedBody: (from, to) => `Dit navn på Turba er ændret fra ${from} til ${to}.`,
    nameChangedVerifiedOffBody: (to) => `Bekræftet navn er slået fra, og dit navn er nu ${to}.`,
    nameChangedNotYou:
      "Var det ikke dig? Så kan du fortryde ændringen. Så får du også dit navneskift tilbage.",
    nameChangedNotYouOff: "Var det ikke dig? Så kan du fortryde ændringen.",
    nameChangedCta: "Fortryd ændringen",
    nameChangedFine: "Linket virker i 30 dage, eller indtil du skifter navn igen.",

    staffDmReportSubject: "Turba-mut oqariartuummik nalunaarutiginninneq nutaaq",
    staffDmReportHeading: "Nalunaarutiginninneq utaqqivoq",
    staffDmReportBody: "Ilaasortamit nalunaarutigineqarpoq oqariartuut, inummit eqimattami peqatiginngisaanit nassiunneqarsimasoq. Nalunaarutiginninnerit taamaattut Thetamukartarput eqimattap aqutsisui taarserlugit.",
    staffDmReportCta: "Nalunaarutiginninnerit ammakkit",
    staffDmReportFine: "E-mail una pivat Turba-mi aqutsisuugavit.",

    // A first draft (2026-11-30) for the translator; Danish to readers until reviewed (klPending).
    verificationAnnouncementSubject: (date) =>
      `${klCase(date, "-mit", "-imit")} uppernarsarneqarsimasussaavutit Thetami peqataaniaruit`,
    verificationAnnouncementHeading: "Uppernarsaaneq piumasaqaataalissaaq",
    verificationAnnouncementBody: (date) =>
      `${klCase(date, "-mit", "-imit")} Thetami kinaaneri uppernarsarsimasussaapput tamarmik ilanngussamik, ` +
      "oqaaseqaammik, qisuariaammik oqariartuummillu allassagunik eqimattamilu ilaasortanngorlutik. Uppernarsarneqanngikkaluarlutit suli atuarsinnaavutit.",
    // Placeholders for the translator (OSO-1577): klPending, so readers get the Danish.
    verificationAnnouncementPassedSubject: "Turba-mi peqataaniaruit maanna uppernarsarneqarsimasariaqarputit",
    verificationAnnouncementPassedHeading: "Uppernarsaaneq maanna piumasaqaataavoq",
    verificationAnnouncementPassedBody: (date) =>
      `Ulloq ${date} aallarnerfigalugu Turba-mi kikkut tamarmik allagarsiussanik allanniarunik, oqaaseqarniarunik, ` +
      "qisuariarniarunik, oqariartuutinik nassiussiniarunik eqimattanulluunniit ilaasortanngorniarunik kinaassutsiminnik uppernarsaasimasariaqarput. Suli atuarsinnaavutit.",
    verificationAnnouncementPassedAdmins:
      "Eqimattamik aqutsisuuvit? Uppernarsarneqarnissavit tungaanut ilaasortanik akuersisinnaanngilatit, " +
      "imarisat peersinnaanngilatit eqimattallu inissiiffiinik allanngortitsisinnaanngilatit.",
    verificationAnnouncementHow: "BankID atorlugu minutti ataallugu sivisussuseqarpoq.",
    verificationAnnouncementCta: "Kinaassutsit BankID atorlugu uppernarsaruk",
    verificationAnnouncementFallback:
      "BankID-qanngilatit? Sumiiffinniit videokkut sivikitsumik naapikkumasinnaavatsigut takutillugulu " +
      "kinaassutsippit uppernarsaataa inuttut normortalik. Tassani aamma normup kodia utertinneqarsinnaanngitsoq kisiat toqqortarparput, " +
      "normutaviaanngitsoq.",
    verificationAnnouncementAdmins: (date) =>
      `Eqimattamik aqutsisuuvit? ${klCase(date, "-mit", "-imit")} ilaasortanik akuersisinnaanngilatit, peersisinnaanngilatit ` +
      "uppernarsarneqartinnallu imarisami eqimattamilu inissiiffissanik allanngortitsisinnaanak.",
    verificationAnnouncementWhyTitle: "Sooq uppernarsaaneq pisariaqarpa?",
    verificationAnnouncementWhy:
      "Turba tassaassaaq illuatungaani innuttaaqammik naapitsiffiusartussaq. Platformini allani " +
      "profilerpassuit salloqittaataapput, avissaartuutsitsiniarnermut, peqquserlunnermut imarisanillu ingasattajaartunik " +
      "siaruarterinermut atorneqartartut. Konto inuttaminut piviusumut ataatsimut atagaangat taamaaliornissaq ajornarnerujussuanngortarpoq " +
      "mattussaasorlu kontomik nutaamik pilersitsiinnarsinnaanngilaq.",
    verificationAnnouncementDataTitle: "Paasissutissat ilinnut tunngasut qanoq atortarpavut?",
    verificationAnnouncementData:
      "Uppernarsarneqarsimaneq isumaqanngilaq kinaanerit ilisimagipput. Nalunngiinnarparput peqataasutit. Atuiguit " +
      "BankID-mik atit, najukkat imaluunniit inuttut normut pissarsiarineq ajorparput. Normu nalaatsornikkut takkuttoq pisarparput " +
      "BankID-mut atasoq. Normu taanna toqqorneq ajorparput. Kodimut utertinneqarsinnaanngitsumut allanngortittarparput toqqorlugulu " +
      "kodi kisiat.",
    verificationAnnouncementHash:
      "Kodi utertinneqarsinnaanngitsoq (ilisarnarunnaarsagaq iml. hashing) kisitseriaasiuvoq " +
      "naqinnerit arlalippassuit atorlugit normumik allanngortitsisartoq. Normup taassuma kodi taanna tamatigut pilersittarpaa, " +
      "utimulli kodimit normumut kisinneqarsinnaanngitsoq. Kodi taamaallaat uunga atortarparput: BankID taannarpiaq atorlugu " +
      "konto uppernarsartinniarneqarpat takusinnaavarput kodi pigineqareersuusoq itigartitsillutalu.",
    verificationAnnouncementMore: "Tamaasa uppernarsaaffimmi atuarsinnaavatit.",
    verificationAnnouncementFine:
      "Emailimik pissarsivutit kontot Thetamit suli uppernarsarneqarsimanngimmat.",

    // A first draft (2026-11-30) for the translator; Danish to readers until reviewed (klPending).
    thetaVerifiedSubject: "Maanna Turba-mit uppernarsarneqarputit",
    thetaVerifiedHeading: "Uppernarsarneqarputit",
    thetaVerifiedBody:
      "Kinaanerit uppernarsarparput. Ilanngussassamik, oqaaseqaammik, qisuariaammik oqariartuutinillu maanna allassinnaavutit eqimattamut aamma ilaasortanngorsinnaavutit.",
    thetaVerifiedJoined: (groups) => `Maanna ukunani ilaasortaavutit: ${groups}.`,
    thetaVerifiedRequested: (groups) => `Ilaasortanngornissamut qinnuteqaatit uunga nassiunneqarpoq: ${groups}.`,
    thetaVerifiedCreated: (groups) => `${klCase(groups, "-mi", "-imi")} peqatigiinnerit pilersinneqarpoq.`,
    thetaVerifiedCta: "Turba ammaruk",

    accountCodeSubject: "Turba-mit kodit",
    accountCodeHeading: "Turba-mit kodit",
    accountCodeBody: "Kodi atorlugu illiunerit uppernarsaruk:",
    accountCodeLifetime: (minutes) =>
      `Kodi ${klNum(minutes, "-mi", "-imi")} minuttinik atuuttarpoq ataasiaannarlunilu atortagaalluni.`,
    accountCodeFine:
      "Nammineq kodimik qinnuteqarsimanngikkuit e-mail una soqutiginngiinnarsinnaavat.",
  },
  // Greenlandic not yet reviewed: shown in Danish (OSO-1646).
  klPending: [
    "conversationLinkActivationBody", "conversationLinkActivationSubject",
    "contentRemovedBody", "contentRemovedCategory", "contentRemovedCta", "contentRemovedExcerpt", "contentRemovedHeading", "contentRemovedNote", "contentRemovedReply", "contentRemovedSubject",
    "conversationLinkExistingBody", "conversationLinkExistingCta", "conversationLinkExistingFine",
    "conversationLinkExistingSubject", "loginBody", "loginFine",
    "verificationAnnouncementPassedAdmins", "verificationAnnouncementPassedBody",
    "verificationAnnouncementPassedHeading", "verificationAnnouncementPassedSubject",
    "staffDmReportBody",
    "verificationAnnouncementHash",
    "verificationAnnouncementData",
    "verificationAnnouncementFallback",
    "groupCreationSubject",
    "groupCreationBody",
    "signupCodeNoReply",
    "signupCodeBody",
    "signupCodeSubject", "signupCodeTrouble", "signupCodeHelp",
    "nameChangedSubject", "nameChangedHeading", "nameChangedBody", "nameChangedVerifiedOffBody",
    "nameChangedNotYou", "nameChangedNotYouOff", "nameChangedCta", "nameChangedFine",
  ],
  nb: {
    htmlLang: "nb",
    sentFromTheta: "Denne e-posten ble sendt fra Turba",
    changeEmailSettings: "Endre e-postinnstillingene dine",
    changeEmailSettingsText: (url: string) => `Endre e-postinnstillingene dine: ${url}`,
    buttonNotWorking: "Virker ikke knappen? Kopier denne lenken:",
    inviteSubject: (group: string) => `Du er invitert til ${group}`,
    inviteHeading: "Du er invitert!",
    inviteBody: (group: string) =>
      `Du har blitt invitert til gruppen ${group}. Opprett en konto for å bli medlem.`,
    inviteCta: "Opprett konto",
    inviteExistingBody: (group: string) =>
      `Du har blitt invitert til gruppen ${group}. Du har allerede en bruker på Turba med denne e-postadressen, så du skal ikke opprette en ny. Logg inn som vanlig, og godta eller avslå invitasjonen.`,
    inviteExistingCta: "Se invitasjonen",
    inviteAlsoJoins: (groups: readonly string[]) => `Du blir også medlem av ${listIn("og")(groups)}.`,
    linkActivationSubject: (group: string) => `Velg et passord og bli medlem av ${group}`,
    linkActivationHeading: "Du mangler bare et passord",
    linkActivationBody: (group: string) =>
      `Du er i ferd med å bli medlem av gruppen ${group} på Turba. Velg et passord, så er du inne.`,
    linkActivationCta: "Velg passord",
    linkActivationFine: (hours: number) =>
      `Lenken virker i ${hours} timer. Har du ikke selv opprettet en konto, kan du trygt se bort fra denne e-posten.`,
    linkExistingSubject: (group: string) => `Bli medlem av ${group}`,
    linkExistingHeading: "Du har allerede en konto",
    linkExistingBody: (group: string) =>
      `Noen har brukt e-postadressen din til å opprette en konto på Turba, men du har allerede en. Logg inn og følg lenken nedenfor for å bli medlem av ${group}.`,
    linkExistingCta: "Bli medlem",
    linkExistingFine: "Var det ikke deg, trenger du ikke gjøre noe. Kontoen din er uendret.",
    conversationLinkActivationSubject: (name: string | null) =>
      `Velg et passord og bli med i ${name ?? "en gruppesamtale"}`,
    conversationLinkActivationBody: (name: string | null) =>
      `Du er invitert med i ${name === null ? "en gruppesamtale" : `samtalen ${name}`} på Turba. Velg et passord for å opprette kontoen din.`,
    conversationLinkExistingSubject: (name: string | null) => `Bli med i ${name ?? "en gruppesamtale"}`,
    conversationLinkExistingBody: (name: string | null) =>
      `Noen har brukt e-postadressen din til å opprette en konto på Turba, men du har allerede en. Logg inn og følg lenken nedenfor for å bli med i ${name === null ? "en gruppesamtale" : `samtalen ${name}`}.`,
    conversationLinkExistingCta: "Bli med i samtalen",
    conversationLinkExistingFine: "Var det ikke deg, trenger du ikke gjøre noe. Kontoen din er uendret.",
    personalLinkActivationSubject: (inviter: string) => `${inviter} har invitert deg til Turba`,
    personalLinkActivationBody: (inviter: string) =>
      `${inviter} har invitert deg til Turba. Velg et passord, så er du inne.`,
    personalLinkExistingSubject: (inviter: string) => `${inviter} har invitert deg til Turba`,
    personalLinkExistingBody: (inviter: string) =>
      `Noen har brukt e-postadressen din til å opprette en konto på Turba via en invitasjon fra ${inviter}, men du har allerede en. Logg inn og følg lenken nedenfor for å se gruppene ${inviter} anbefaler.`,
    personalLinkExistingCta: "Se invitasjonen",
    linkResumeBody: "Du er i ferd med å opprette en konto på Turba. Velg et passord, så er du inne.",
    activationSubject: "Aktiver Turba-kontoen din",
    activationHeading: "Aktiver kontoen din",
    activationBody: "Velkommen til Turba. Bekreft e-postadressen din for å aktivere kontoen.",
    activationCta: "Aktiver konto",
    resetSubject: "Tilbakestill passordet ditt",
    resetHeading: "Tilbakestill passordet ditt",
    resetBody: (hours: number) =>
      "Vi har fått en forespørsel om å tilbakestille passordet til Turba-kontoen din. " +
      `Lenken virker i ${hours} timer og kan bare brukes én gang.`,
    resetCta: "Velg nytt passord",
    resetFine:
      "Har du ikke bedt om dette, kan du trygt se bort fra denne e-posten. Passordet ditt er uendret.",
    loginSubject: "Logg inn på Turba",
    loginHeading: "Logg inn på Turba",
    loginBody: "Skriv inn koden på siden der du logger inn:",
    loginLifetime: (minutes: number) => `Koden virker i ${minutes} minutter og kan bare brukes én gang.`,
    loginFine:
      "Har du ikke bedt om å logge inn, kan du trygt se bort fra denne e-posten. Ingen kommer inn uten koden.",
    signupCodeSubject: (hour: string, minute: string) => `Bekreft e-posten din til Turba (kl. ${hour}.${minute})`,
    signupCodeHeading: "Bekreft e-posten din",
    signupCodeBody: "Skriv inn koden i Turba, på siden der du oppretter kontoen din:",
    signupCodeNoReply: "Du skal ikke svare på denne e-posten: skriv inn koden i Turba.",
    signupCodeLifetime: (minutes: number) => `Koden virker i ${minutes} minutter og kan bare brukes én gang.`,
    signupCodeTrouble:
      "Virker ikke koden? Gå tilbake til Turba og trykk «Send igjen». Har du fått flere e-poster, bruk koden fra den nyeste.",
    signupCodeHelp: (address: string) => `Trenger du hjelp? Skriv til ${address}.`,
    signupCodeFine:
      "Har du ikke selv opprettet en konto på Turba, kan du trygt se bort fra denne e-posten. Det blir ikke opprettet noen konto uten koden.",
    eventSignupSubject: (event: string) => `Bekreft påmeldingen din til ${event}`,
    eventSignupHeading: "Bekreft påmeldingen din",
    eventSignupNewBody: (event: string) =>
      `Trykk på knappen for å bekrefte påmeldingen din til ${event}. Da oppretter vi samtidig kontoen din på Turba, og du blir logget inn.`,
    eventSignupExistingBody: (event: string) =>
      `Trykk på knappen for å bekrefte påmeldingen din til ${event}. Du blir logget inn på Turba-kontoen din.`,
    eventSignupCta: "Bekreft påmelding",
    eventSignupNewFine: (hours: number) =>
      `Lenken virker i ${hours} timer. Har du ikke meldt deg på selv, kan du trygt se bort fra denne e-posten. Da skjer det ingenting.`,
    eventSignupExistingFine: (minutes: number) =>
      `Lenken virker i ${minutes} minutter og kan bare brukes én gang. Har du ikke meldt deg på selv, kan du trygt se bort fra denne e-posten.`,
    groupCreationSubject: (group: string) => `Bekreft den nye gruppen din ${group}`,
    groupCreationHeading: "Bekreft den nye gruppen din",
    groupCreationBody: (group: string) =>
      `Skriv inn koden på siden for å opprette ${group} på Turba. Du blir logget inn, og har du ikke en konto fra før, oppretter vi den samtidig.`,
    groupCreationCodeLifetime: (minutes: number) => `Koden virker i ${minutes} minutter.`,
    groupCreationOrLink: "Er du på en annen enhet? Trykk på knappen i stedet.",
    groupCreationOrLinkText: "Er du på en annen enhet? Trykk på lenken i stedet:",
    groupCreationCta: "Opprett gruppen",
    groupCreationFine: (days: number) =>
      `Lenken virker i ${days} dager. Koden og lenken kan bare brukes én gang. Har du ikke fylt ut skjemaet selv, kan du trygt se bort fra denne e-posten. Da skjer det ingenting.`,
    emailChangeSubject: "Bekreft den nye e-postadressen din",
    emailChangeHeading: "Bekreftelseskoden din",
    emailChangeBody: (minutes: number) =>
      "Skriv inn koden i Turba for å bytte e-postadressen din til denne. " +
      `Den virker i ${minutes} minutter og kan bare brukes én gang.`,
    emailChangeFine:
      "Har du ikke bedt om dette, kan du trygt se bort fra denne e-posten. Ingenting endres uten koden.",
    contentRemovedSubject: (isComment: boolean): string =>
      isComment ? "Turba har fjernet kommentaren din" : "Turba har fjernet innlegget ditt",
    contentRemovedHeading: (isComment: boolean, removal: string) =>
      `${isComment ? "Kommentaren din" : "Innlegget ditt"} er ${removal === "deleted" ? "slettet" : "skjult"}`,
    contentRemovedBody: (isComment: boolean, removal: string, group: string | null) =>
      `${isComment ? "En kommentar" : "Et innlegg"} du har skrevet${group ? ` i ${group}` : ""}, har blitt ` +
      `rapportert til Turba som ulovlig innhold. Turbas team har sett på det og har ` +
      `${removal === "deleted" ? "slettet" : "skjult"} det, så andre ikke kan se det.`,
    contentRemovedCategory: (category: string) => `Årsak: ${category}`,
    contentRemovedNote: (note: string) => `Merknad fra Turba: ${note}`,
    contentRemovedExcerpt: "Det fjernede innholdet:",
    contentRemovedCta: "Se avgjørelsen",
    contentRemovedReply:
      "Er det en feil, svar på denne e-posten. Vi forteller aldri hvem som har rapportert.",
    emailChangedSubject: "E-postadressen din på Turba er endret",
    emailChangedHeading: "E-postadressen din er endret",
    emailChangedBody:
      "Turba-kontoen din bruker ikke lenger denne e-postadressen. E-post fra Turba går nå " +
      "til den nye adressen.",
    emailChangedNotYou: "Var det ikke du som byttet adresse, skriv til support@turba.no.",
    nameChangedSubject: "Navnet ditt på Turba er endret",
    nameChangedHeading: "Navnet ditt er endret",
    nameChangedBody: (from: string, to: string) => `Navnet ditt på Turba er endret fra ${from} til ${to}.`,
    nameChangedVerifiedOffBody: (to: string) => `Bekreftet navn er slått av, og navnet ditt er nå ${to}.`,
    nameChangedNotYou:
      "Var det ikke deg? Da kan du angre endringen. Da får du også navnebyttet ditt tilbake.",
    nameChangedNotYouOff: "Var det ikke deg? Da kan du angre endringen.",
    nameChangedCta: "Angre endringen",
    nameChangedFine: "Lenken virker i 30 dager, eller til du bytter navn igjen.",
    staffDmReportSubject: "Ny rapport om en melding til Turba",
    staffDmReportHeading: "En rapport venter",
    staffDmReportBody:
      "Et medlem har rapportert en melding fra en person de ikke deler en gruppe med. Slike rapporter går til Turba i stedet for til en gruppes administratorer.",
    staffDmReportCta: "Åpne rapportene",
    staffDmReportFine: "Du får denne e-posten fordi du er administrator på Turba.",
    verificationAnnouncementSubject: (date: string) =>
      `Fra ${date} må du være verifisert for å delta på Turba`,
    verificationAnnouncementHeading: "Verifisering blir et krav",
    verificationAnnouncementBody: (date: string) =>
      `Fra ${date} må alle på Turba ha bekreftet hvem de er, for å kunne skrive innlegg, ` +
      "kommentere, reagere, sende meldinger og bli medlem av grupper. Du kan fortsatt lese uten.",
    verificationAnnouncementPassedSubject: "Nå må du være verifisert for å delta på Turba",
    verificationAnnouncementPassedHeading: "Verifisering er nå et krav",
    verificationAnnouncementPassedBody: (date: string) =>
      `Siden ${date} må alle på Turba ha bekreftet hvem de er, for å kunne skrive innlegg, ` +
      "kommentere, reagere, sende meldinger og bli medlem av grupper. Du kan fortsatt lese.",
    verificationAnnouncementPassedAdmins:
      "Administrerer du en gruppe? Til du er verifisert, kan du ikke godkjenne medlemmer, fjerne " +
      "innhold eller endre gruppens innstillinger.",
    verificationAnnouncementHow: "Det tar under ett minutt med BankID.",
    verificationAnnouncementCta: "Verifiser brukeren din",
    verificationAnnouncementFallback:
      "Har du ikke BankID? Da kan du samme sted be om et kort videomøte med oss, der du viser " +
      "bildelegitimasjon med fødselsnummeret ditt. Også der lagrer vi bare en enveiskode av nummeret, ikke " +
      "selve nummeret.",
    verificationAnnouncementAdmins: (date: string) =>
      `Administrerer du en gruppe? Fra ${date} kan du heller ikke godkjenne medlemmer, fjerne ` +
      "innhold eller endre gruppens innstillinger før du er verifisert.",
    verificationAnnouncementWhyTitle: "Hvorfor må man verifisere seg?",
    verificationAnnouncementWhy:
      "Turba skal være et sted der det sitter en medborger i den andre enden. På andre plattformer " +
      "er en stor del av profilene falske, og de brukes til å så splid, svindle og spre " +
      "ekstremt innhold. Når hver konto hører til ett ekte menneske, blir det mye vanskeligere, og " +
      "den som blir utestengt, kan ikke bare opprette en ny konto.",
    verificationAnnouncementDataTitle: "Hva gjør vi med opplysningene dine?",
    verificationAnnouncementData:
      "Verifisering betyr ikke at vi vet hvem du er. Vi vet bare at du er noen. Når du bruker " +
      "BankID, får vi ikke navnet, adressen eller fødselsnummeret ditt. Vi får bare et tilfeldig nummer " +
      "som hører til BankID-en din. Det nummeret lagrer vi ikke. Vi gjør det om til en enveiskode og lagrer " +
      "bare koden.",
    verificationAnnouncementHash:
      "En enveiskode (også kalt hashing) er en regnemetode som gjør et " +
      "nummer om til en lang rekke tegn. Det samme nummeret gir alltid den samme koden, men man kan " +
      "ikke regne baklengs fra koden til nummeret. Vi bruker bare koden til én ting: Prøver noen å " +
      "verifisere en konto til med den samme BankID-en, kan vi se at koden finnes fra før, og si nei.",
    verificationAnnouncementMore: "Du kan lese alt samme sted som du verifiserer deg.",
    verificationAnnouncementFine:
      "Du får denne e-posten fordi kontoen din på Turba ikke er verifisert ennå.",
    thetaVerifiedSubject: "Du er nå verifisert av Turba",
    thetaVerifiedHeading: "Du er verifisert",
    thetaVerifiedBody:
      "Vi har bekreftet hvem du er. Du kan nå skrive innlegg, kommentere, reagere, sende meldinger " +
      "og bli medlem av grupper.",
    thetaVerifiedJoined: (groups: string) => `Du er nå medlem av: ${groups}.`,
    thetaVerifiedRequested: (groups: string) =>
      `Forespørselen din om medlemskap er sendt til: ${groups}.`,
    thetaVerifiedCreated: (groups: string) => `Fellesskapet ditt er opprettet: ${groups}.`,
    thetaVerifiedCta: "Åpne Turba",
    accountCodeSubject: "Koden din fra Turba",
    accountCodeHeading: "Koden din fra Turba",
    accountCodeBody: "Bruk koden for å bekrefte at det er deg:",
    accountCodeLifetime: (minutes: number) =>
      `Koden virker i ${minutes} minutter og kan bare brukes én gang.`,
    accountCodeFine: "Har du ikke bedt om koden selv, se bort fra denne e-posten.",
    deletedSubject: "Turba-kontoen din er slettet",
    deletedHeading: "Kontoen din er slettet",
    deletedBody:
      "Turba-kontoen din er slettet. Innleggene, kommentarene og meldingene dine er " +
      "erstattet av «slettet», og dokumentene, arrangementene og filene dine er " +
      "fjernet. Du kan ikke logge inn med kontoen igjen.",
    deletedNotYou: "Var det ikke du som slettet kontoen, skriv til support@turba.no.",
    exportSubject: "Dataene dine er klare til nedlasting",
    exportHeading: "Dataene dine er klare",
    exportBody: (until: string) =>
      "Eksporten av dataene dine fra Turba er klar. Du henter den som en zip-fil " +
      `under Innstillinger → Personvern, der du må være logget inn. Den kan hentes til ${until}.`,
    exportCta: "Last ned dataene dine",
    exportNotYou: "Har du ikke bestilt en eksport, skriv til support@turba.no.",
    replyIntro: (recipient: string, admin: string) =>
      `Hei ${recipient}, ${admin} har svart på tilbakemeldingen du sendte til Turba.`,
    replyNote: (address: string) =>
      `Du kan svare direkte på denne e-posten. Svaret ditt går til ${address}.`,
    replyOriginal: "Den opprinnelige meldingen din:",
    replyHeading: "Svar på tilbakemeldingen din",
    replyNoName: "der",
  },
});
