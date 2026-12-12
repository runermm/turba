import { defineMessages } from "../core";

/**
 * WHY WE ASK, AND WHAT WE KEEP (OSO-1577): the two boxes at the foot of
 * Indstillinger → Verificering, on the web and in the app (which imports this
 * file), in plain words.
 *
 * EVERY SENTENCE HERE IS A PROMISE ABOUT THE CODE. Before rewording one, read
 * what it describes:
 *  - BankID: `routes/v1/registrations.ts` asks for scope `openid`, takes the
 *    token's `sub` and stores only an HMAC of it (`mitid_cpr_hash`; the name
 *    is older than the facts, it never held a CPR number).
 *  - The meeting: `routes/v1/identity-verification.ts` stores an HMAC of the
 *    CPR number, never the number; the request keeps its reason and when the
 *    consent was given.
 *  - Removing: `clearMitidVerification` and the grant's revoke erase the code.
 *
 * The mail that announces the rule says the same, shorter
 * (`backend/src/messages/mail.ts`, `verificationAnnouncement*`).
 *
 * Greenlandic is English until its review round, as in `verificationGate.ts`.
 */
const en = {
  whyHeading: "Why verify at all?",
  whyIntro:
    "Turba should be a place where there is a fellow citizen at the other end. So we ask everyone to show that they are a real person before they write, react or join a group.",
  why1Title: "Fewer fake profiles",
  why1Body:
    "On other platforms a large share of the profiles are fake. They are used to sow division, push extreme content, commit fraud and influence elections. That is much harder when every account belongs to one real person.",
  why2Title: "One person, one account",
  why2Body:
    "Someone who is removed for breaking the rules can't simply make a new account and carry on.",
  why3Title: "Safety without surveillance",
  why3Body:
    "The alternative to verifying people is to screen far more of what is written in the communities. We would rather not.",
  why4Title: "We don't know who you are",
  why4Body:
    "Verifying doesn't mean we know who you are. We only know that you are somebody, and that you have one verified account. That holds unless you turn on Confirmed name yourself.",
  dataHeading: "What do we do with your information?",
  data1Title: "When you use BankID",
  data1Body:
    "You sign in at BankID through our supplier Idura. We don't get your CPR number or your address. We get a random number that belongs to your BankID, your date of birth and your name. The number could look like this: 59fe44f8-cfb7-4b8c-a335-e9dd4e08122e. We don't keep it. We turn it into a one-way code and keep only the code. We use your date of birth only to check that you are 18 or older, and we don't keep it. We keep your name only if you turn on Confirmed name yourself, and only while it is on.",
  data2Title: "What is a one-way code?",
  data2Body:
    "A one-way code (also called one-way encryption, or hashing) is a calculation that turns a number into a long row of characters. The same number always gives the same code, but nobody can work backwards from the code to the number. It is a little like a fingerprint: you can see whether two prints match, but you can't tell from the print whose it is.",
  data3Title: "What do we use the code for?",
  data3Body:
    "One thing only. If somebody tries to verify another account with the same BankID, we can see that the code is already there and say no. That happens without us knowing who either person is.",
  data4Title: "If you are verified in a video meeting",
  data4Body:
    "In the meeting a member of Turba's staff sees the CPR number on your passport or driving licence. The number is turned into a one-way code straight away, and we keep only the code. The number itself is not kept, and you don't send us a picture of your ID. We also keep your reason for not using BankID and the time you gave your consent.",
  data5Title: "What can other people see?",
  data5Body:
    "A badge on your profile showing that you are verified. If you turn on Confirmed name, others also see a blue badge by your name. Only you see your full name.",
  data6Title: "If you change your mind",
  data6Body:
    "Your BankID belongs to the account you verified, and doesn't move to another account by itself. If it needs to move, write to support@turba.no. If you delete your account, we keep the code for 30 days, so it can't be used on a new account straight away, and then we delete it. If a verification from Turba is withdrawn, we delete that code at once.",
};

export default defineMessages({
  da: {
    whyHeading: "Hvorfor skal man overhovedet verificere sig?",
    whyIntro:
      "Turba skal være et sted, hvor der sidder en medborger i den anden ende. Derfor beder vi alle om at vise, at de er et rigtigt menneske, før de skriver, reagerer eller bliver medlem af en gruppe.",
    why1Title: "Færre falske profiler",
    why1Body:
      "På andre platforme er en stor del af profilerne falske. De bliver brugt til at så splid, sprede ekstremt indhold, svindle og påvirke valg. Det er meget sværere, når hver konto hører til ét rigtigt menneske.",
    why2Title: "Én person, én konto",
    why2Body:
      "Bliver nogen udelukket for at bryde reglerne, kan de ikke bare oprette en ny konto og fortsætte.",
    why3Title: "Tryghed uden overvågning",
    why3Body:
      "Alternativet til at verificere brugerne er at gennemse langt mere af det, der bliver skrevet i fællesskaberne. Det vil vi helst undgå.",
    why4Title: "Vi ved ikke, hvem du er",
    why4Body:
      "Verificering betyder ikke, at vi ved, hvem du er. Vi ved bare, at du er nogen, og at du har én verificeret konto. Det gælder, medmindre du selv slår Bekræftet navn til.",
    dataHeading: "Hvad gør vi med dine oplysninger?",
    data1Title: "Når du bruger BankID",
    data1Body:
      "Du logger ind hos BankID gennem vores leverandør Idura. Vi får ikke dit CPR-nummer eller din adresse. Vi får et tilfældigt nummer, der hører til dit BankID, din fødselsdato og dit navn. Nummeret kunne se sådan ud: 59fe44f8-cfb7-4b8c-a335-e9dd4e08122e. Det gemmer vi ikke. Vi laver det om til en envejskode og gemmer kun koden. Fødselsdatoen bruger vi kun til at se, at du er fyldt 18 år, og den gemmer vi ikke. Dit navn gemmer vi kun, hvis du selv slår Bekræftet navn til, og kun så længe det er slået til.",
    data2Title: "Hvad er en envejskode?",
    data2Body:
      "En envejskode (også kaldet envejskryptering eller hashing) er en regnemetode, der laver et nummer om til en lang række tegn. Det samme nummer giver altid den samme kode, men man kan ikke regne baglæns fra koden til nummeret. Det minder om et fingeraftryk: Man kan se, om to aftryk er ens, men man kan ikke se på aftrykket, hvem det tilhører.",
    data3Title: "Hvad bruger vi koden til?",
    data3Body:
      "Kun til én ting. Prøver nogen at verificere en konto mere med det samme BankID, kan vi se, at koden findes i forvejen, og sige nej. Det sker, uden at vi ved, hvem nogen af personerne er.",
    data4Title: "Hvis du bliver verificeret i et videomøde",
    data4Body:
      "I mødet ser en medarbejder hos Turba CPR-nummeret på dit pas eller kørekort. Nummeret bliver lavet om til en envejskode med det samme, og vi gemmer kun koden. Selve nummeret bliver ikke gemt, og du sender os ikke et billede af din legitimation. Vi gemmer også din begrundelse for ikke at bruge BankID og tidspunktet for dit samtykke.",
    data5Title: "Hvad kan andre se?",
    data5Body:
      "Et mærke på din profil, der viser, at du er verificeret. Slår du Bekræftet navn til, ser andre også et blåt mærke ved dit navn. Dit fulde navn ser kun du.",
    data6Title: "Hvis du fortryder",
    data6Body:
      "Dit BankID hører til den konto, du verificerede, og kan ikke flyttes til en anden konto af sig selv. Skal det flyttes, så skriv til support@turba.no. Sletter du din konto, gemmer vi koden i 30 dage, så den ikke kan bruges på en ny konto med det samme, og derefter sletter vi den. Bliver en verificering fra Turba trukket tilbage, sletter vi den kode med det samme.",
  },
  en,
  // A first draft (2026-11-30) for the translator; Danish to readers until she has reviewed it.
  kl: {
    whyHeading: "Sooq kinaassuseq uppernarsarneqartariaqarpa?",
    whyIntro: "Turba tassaassaaq innuttaasup naatsorsuutigisinnaasaa. Taamaattumik kikkut tamaasa qinnuigisarpagut kinaanertik uppernarsassagaat, allatsigatik, qisuariartigatik imaluunniit eqimattami ilaasortanngortigatik.",
    why1Title: "Profilit salloqittaatit ikinnerusut",
    why1Body: "Platformini allani profilit ilarpassui salloqittaataapput. Aaqqiagiinnginnermik pilersitsiniutitut, imarisanik ingasattajaartorujussuarnik siaruarterinissamut, peqquserlunnermut toqqaanissamillu sunniiniarnermut atorneqartarput. Tamakku ajornakusoornerulissapput konto tamarmik inuttaveqarunik.",
    why2Title: "Inuk ataaseq, konto ataaseq",
    why2Body: "Malittarisassanik unioqqutitsineq pissutigalugu mattussisoqarpat, kontomik nutaamik pilersitsiinnarluni ingerlaqqittoqarsinnaanngilaq.",
    why3Title: "Toqqissisimaneq nakkutiginninnertaqanngitsoq",
    why3Body: "Atuisut uppernarsanngikkutsigit, peqatigiinnerni allanneqartut annertunerujussuarmik misissortariaqassavavut. Tamanna pinaveersaarusupparput.",
    why4Title: "Kinaanerit ilisimanngilarput",
    why4Body: "Verificering betyder ikke, at vi ved, hvem du er. Vi ved bare, at du er nogen, og at du har én verificeret konto. Det gælder, medmindre du selv slår Bekræftet navn til.",
    dataHeading: "Paasissutissat ilinnut tunngasut susarpagut?",
    data1Title: "BankID atorukku",
    data1Body: "Pilersuisorput Idura aqqutigalugu BankID-mut isertarputit. Atit, najukkat inuup-normualuunniit pissanngilagut. Normu nalaatsortoq BankID-nut atasoq pissavarput. Soorlu imatut isikkoqarsinnaavoq: 59fe44f8-cfb7-4b8c-a335-e9dd4e08122e. Normu taanna toqqussanngilarput. Kodimut utertinneqarsinnaanngitsumut allanngortissavarput kodilu kisiat toqqorlugu.",
    data2Title: "Kodi utertinneqarsinnaanngitsoq suua?",
    data2Body: "Kodi utertinneqarsinnaanngitsoq (aamma paasiuminaallisakkamik hashingimilluunniit taaneqartartoq) kisitsinermi periaasaavoq, naqinnerpassuit atorlugit normuliuutaasoq. Normu taannaaguni kodilimik assinganik pilersitsiuaannarpoq, utimullu kodimiit normumut kisinneqarsinnaanani. Inussat ipaasaanut assinguvoq: ipaasat marluk assigiinnersut takuneqarsinnaapput ipaasamili takuneqarsinnaanngilaq kiap piginerai.",
    data3Title: "Kodi sumut atortarparput?",
    data3Body: "Ataasiinnaq. BankID taanna atorlugu kontomik allamik uppernarsaaniartoqarpat, takusinnaavarput kodi atuutereernersoq itigartillugulu. Tamanna pissaaq kina taamaaliornersoq takusinnaanatigu.",
    data4Title: "Videokkut ataatsimiinnermi uppernarsarneqaruit",
    data4Body: "Sulisup Thetameersup naapinnerani taassuma passinniittoq biilernermulluunniit allagartanniittoq inuup normua takussavaa. Normu ingerlaannaq kodimut utertinneqarsinnaanngitsumut allanngortinneqassaaq, kodilu kisiat toqqussavarput. Normutaa toqqorneqassanngilaq aamma kinaassutsimut ilisarnaatinni asseq nassiutissanngilat. Aamma sooq BankID-mik atuinnginninnut peqqutit toqqussavarput akuersissuteqarnerpillu ullua.",
    data5Title: "Allat suna takusinnaavaat?",
    data5Body: "Et mærke på din profil, der viser, at du er verificeret. Slår du Bekræftet navn til, ser andre også et blåt mærke ved dit navn. Dit fulde navn ser kun du.",
    data6Title: "Peqqissimiguit",
    data6Body: "Dit BankID hører til den konto, du verificerede, og kan ikke flyttes til en anden konto af sig selv. Skal det flyttes, så skriv til support@turba.no. Sletter du din konto, gemmer vi koden i 30 dage, så den ikke kan bruges på en ny konto med det samme, og derefter sletter vi den. Bliver en verificering fra Turba trukket tilbage, sletter vi den kode med det samme.",
  },
  klPending: [
    "why4Body",
    "data5Body",
    "data6Body",
    "data2Title",
    "data2Body",
    "data4Body",
    "data1Body",
  ],
  nb: {
    whyHeading: "Hvorfor må man i det hele tatt verifisere seg?",
    whyIntro:
      "Turba skal være et sted der det sitter en medborger i den andre enden. Derfor ber vi alle vise at de er et ekte menneske før de skriver, reagerer eller blir medlem av en gruppe.",
    why1Title: "Færre falske profiler",
    why1Body:
      "På andre plattformer er en stor del av profilene falske. De brukes til å så splid, spre ekstremt innhold, svindle og påvirke valg. Det er mye vanskeligere når hver konto hører til ett ekte menneske.",
    why2Title: "Én person, én konto",
    why2Body:
      "Blir noen utestengt for å bryte reglene, kan de ikke bare opprette en ny konto og fortsette.",
    why3Title: "Trygghet uten overvåking",
    why3Body:
      "Alternativet til å verifisere brukerne er å gå gjennom langt mer av det som skrives i fellesskapene. Det vil vi helst unngå.",
    why4Title: "Vi vet ikke hvem du er",
    why4Body:
      "Verifisering betyr ikke at vi vet hvem du er. Vi vet bare at du er noen, og at du har én verifisert konto. Det gjelder med mindre du selv slår på Bekreftet navn.",
    dataHeading: "Hva gjør vi med opplysningene dine?",
    data1Title: "Når du bruker BankID",
    data1Body:
      "Du logger inn med BankID gjennom leverandøren vår Idura. Vi får ikke fødselsnummeret eller adressen din. Vi får et tilfeldig nummer som hører til BankID-en din, fødselsdatoen din og navnet ditt. Nummeret kan se slik ut: 59fe44f8-cfb7-4b8c-a335-e9dd4e08122e. Det lagrer vi ikke. Vi gjør det om til en enveiskode og lagrer bare koden. Fødselsdatoen bruker vi bare til å se at du har fylt 18 år, og den lagrer vi ikke. Navnet ditt lagrer vi bare hvis du selv slår på Bekreftet navn, og bare så lenge det er slått på.",
    data2Title: "Hva er en enveiskode?",
    data2Body:
      "En enveiskode (også kalt hashing) er en regnemetode som gjør et nummer om til en lang rekke tegn. Det samme nummeret gir alltid den samme koden, men man kan ikke regne baklengs fra koden til nummeret. Det ligner et fingeravtrykk: Man kan se om to avtrykk er like, men man kan ikke se på avtrykket hvem det tilhører.",
    data3Title: "Hva bruker vi koden til?",
    data3Body:
      "Bare til én ting. Prøver noen å verifisere en konto til med den samme BankID-en, kan vi se at koden finnes fra før, og si nei. Det skjer uten at vi vet hvem noen av personene er.",
    data4Title: "Hvis du blir verifisert i et videomøte",
    data4Body:
      "I møtet ser en medarbeider hos Turba fødselsnummeret i passet eller førerkortet ditt. Nummeret gjøres om til en enveiskode med en gang, og vi lagrer bare koden. Selve nummeret lagres ikke, og du sender oss ikke et bilde av legitimasjonen din. Vi lagrer også begrunnelsen din for ikke å bruke BankID og tidspunktet for samtykket ditt.",
    data5Title: "Hva kan andre se?",
    data5Body:
      "Et merke på profilen din som viser at du er verifisert. Slår du på Bekreftet navn, ser andre også et blått merke ved navnet ditt. Det fulle navnet ditt ser bare du.",
    data6Title: "Hvis du angrer",
    data6Body:
      "BankID-en din hører til kontoen du verifiserte, og kan ikke flyttes til en annen konto av seg selv. Skal den flyttes, skriv til support@turba.no. Sletter du kontoen din, lagrer vi koden i 30 dager, så den ikke kan brukes på en ny konto med en gang, og deretter sletter vi den. Blir en verifisering fra Turba trukket tilbake, sletter vi koden med en gang.",
  },
});
