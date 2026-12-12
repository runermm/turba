import { defineMessages } from "../core";
import type { IllegalContentCategory } from "@/lib/api/contentReports";

const CATEGORY_DA: Record<IllegalContentCategory, string> = {
  threats: "Trusler eller vold",
  hate_speech: "Hadtale",
  child_sexual_material: "Seksuelt materiale med børn",
  intimate_images: "Deling af intime billeder uden samtykke",
  fraud: "Svindel",
  other: "Andet ulovligt",
};
const CATEGORY_NB: Record<IllegalContentCategory, string> = {
  threats: "Trusler eller vold",
  hate_speech: "Hatefulle ytringer",
  child_sexual_material: "Seksuelt materiale med barn",
  intimate_images: "Deling av intime bilder uten samtykke",
  fraud: "Svindel",
  other: "Annet ulovlig",
};
const CATEGORY_EN: Record<IllegalContentCategory, string> = {
  threats: "Threats or violence",
  hate_speech: "Hate speech",
  child_sexual_material: "Sexual material involving children",
  intimate_images: "Sharing intimate images without consent",
  fraud: "Fraud",
  other: "Other illegal content",
};

const en = {
  routeLegend: "What is the report about?",
  routeRules: "Breaks the group's rules",
  routeRulesHint: "Goes to the group's admins.",
  routeRulesHintDm: "Goes to the admins of a group you share.",
  routeIllegal: "Illegal content",
  routeIllegalHint: "Goes to Turba. The group's admins won't be told.",
  categoryLegend: "What kind of illegal content?",
  category: (category: IllegalContentCategory) => CATEGORY_EN[category],
  more: "Tell us more (optional)",
  moreRequired: "Say briefly what is illegal",
  thanks: "Thanks for your report",
  receipt: "Turba's team will look at it. The group's admins won't be told.",
  already: "You've already reported this to Turba. The team is looking at it.",
  failed: "The report wasn't sent. Please try again.",
  onlyIllegal: "The report goes to Turba, as illegal content. The group's admins won't be told.",
  dmReportedAdmins: "You've already reported this person to a group's admins. You can still report illegal content to Turba.",
  dmReportedStaff: "You've already reported this person to Turba. You can still report illegal content.",
  dmReportedIllegal: "You've already reported illegal content from this person to Turba.",
  contentHeading: "Illegal content in posts and comments",
  contentIntro:
    "Posts and comments reported to Turba as illegal content. Hide, delete or dismiss each one. The author is told, and so are the group's admins once Turba removes something; nobody is told who reported. A report stays on the list after its post or group is deleted.",
  noContentReports: "No reports of illegal content yet",
  reportedPost: (reporter: string, group: string) => `${reporter} reported a post in ${group}`,
  reportedComment: (reporter: string, group: string) => `${reporter} reported a comment in ${group}`,
  openPost: "Open the post",
  openComment: "Open the comment",
  illegalLabel: (category: string) => `Illegal content: ${category}`,
};

/**
 * "ULOVLIGT INDHOLD" (OSO-1594): the Anmeld form's first choice, between the
 * group's admins and Turba, the six categories, the receipt, and the reports
 * on the site admin's `/admin/reports`.
 */
export default defineMessages({
  da: {
    routeLegend: "Hvad handler anmeldelsen om?",
    routeRules: "Bryder gruppens regler",
    routeRulesHint: "Går til gruppens administratorer.",
    routeRulesHintDm: "Går til administratorerne i en gruppe, I deler.",
    routeIllegal: "Ulovligt indhold",
    routeIllegalHint: "Går til Turba. Gruppens administratorer får det ikke at vide.",
    categoryLegend: "Hvilken slags ulovligt indhold?",
    category: (category: IllegalContentCategory) => CATEGORY_DA[category],
    more: "Fortæl gerne mere (valgfrit)",
    /** The text field's label under "Andet ulovligt", where it must be filled in. */
    moreRequired: "Skriv kort, hvad der er ulovligt",
    thanks: "Tak for din anmeldelse",
    receipt: "Turbas team kigger på den. Gruppens administratorer får det ikke at vide.",
    already: "Du har allerede anmeldt det her til Turba. Teamet kigger på det.",
    failed: "Anmeldelsen blev ikke sendt. Prøv igen.",
    /** Over the categories when Turba's is the only route open: a moderator, a non-member, a rule report already filed. */
    onlyIllegal: "Anmeldelsen går til Turba som ulovligt indhold. Gruppens administratorer får det ikke at vide.",
    /** A person in a conversation: one of the two reports is filed, and the other is the form. */
    dmReportedAdmins: "Du har allerede anmeldt personen til en gruppes administratorer. Du kan stadig anmelde ulovligt indhold til Turba.",
    dmReportedStaff: "Du har allerede anmeldt personen til Turba. Du kan stadig anmelde ulovligt indhold.",
    dmReportedIllegal: "Du har allerede anmeldt ulovligt indhold fra personen til Turba.",
    // `/admin/reports`
    contentHeading: "Ulovligt indhold i opslag og kommentarer",
    contentIntro:
      "Opslag og kommentarer anmeldt til Turba som ulovligt indhold. Skjul, slet eller afvis hver enkelt. Forfatteren får besked, og gruppens administratorer får besked, når Turba fjerner noget; ingen får at vide, hvem der anmeldte. En anmeldelse bliver stående, selvom opslaget eller gruppen slettes.",
    noContentReports: "Ingen anmeldelser af ulovligt indhold endnu",
    reportedPost: (reporter: string, group: string) => `${reporter} anmeldte et opslag i ${group}`,
    reportedComment: (reporter: string, group: string) => `${reporter} anmeldte en kommentar i ${group}`,
    openPost: "Åbn opslaget",
    openComment: "Åbn kommentaren",
    illegalLabel: (category: string) => `Ulovligt indhold: ${category}`,
  },
  en,
  // A first draft (2026-11-30) for the translator; Danish to readers until she has reviewed it.
  kl: {
    routeLegend: "Nalunaarutiginninneq sumut tunngava?",
    routeRules: "Eqimattap malittarisassaanik unioqqutitsivoq",
    routeRulesHint: "Eqimattap aqutsisuinut ingerlavoq.",
    routeRulesHintDm: "Eqimattami avitseqatigisartakkassinni aqutsisunut ingerlavoq.",
    routeIllegal: "Imarisap inatsisinik unioqqutitsinertaa",
    routeIllegalHint: "Turba-mut ingerlavoq. Eqimattap aqutsisui ilisimatinneqassanngillat.",
    categoryLegend: "Imarisami inatsisinik unioqqutitsineq sumut tunngasoq?",
    category: (category: IllegalContentCategory) =>
      ({
        threats: "Sioorasaarineq iml. nakuuserneq",
        hate_speech: "Uumissuilluni oqalunneq",
        child_sexual_material: "Meeqqanik kinguaassiutitigut kannguttaatsuliornermut tunngasut",
        intimate_images: "Akuerineqarnani assinik qaninngoornermut tunngasunik siammarterineq",
        fraud: "Peqquserlunneq",
        other: "Inerteqqutaasut allat",
      })[category],
    more: "Annertunerusumik oqaluttuarit (piumagaanni)",
    moreRequired: "Suna inerteqqutaanersoq pillugu naatsumik allagit",
    thanks: "Nalunaarutiginninninnut qujanaq",
    receipt: "Turba-p sulisuisa misissussavaat. Eqimattap aqutsisui ilisimatinneqassanngillat.",
    already: "Una Turba-mut nalunaarutigereerpat. Sulisut misissorpaat.",
    failed: "Nalunaarutiginninneq nassiunneqanngilaq. Misileeqqigit.",
    onlyIllegal: "Imarisap inatsisinik unioqqutitsisuunera pillugu nalunaarutiginninneq Thetamut ingerlassaaq. Eqimattap aqutsisui ilisimatinneqassanngillat.",
    dmReportedAdmins: "Inuttaa eqimattami aqutsisunut nalunaarutigereerpat. Imarisanik inatsisinik unioqqutitsisunik Thetamut suli nalunaarutiginnissinnaavutit.",
    dmReportedStaff: "Inuk taanna Thetamut nalunaarutigereerpat. Suli imarisami inatsisinik unioqqutitsineq nalunaarutigisinnaavat.",
    dmReportedIllegal: "Inuup taassuma imarisani inatsisinik unioqqutitsinera Thetamut nalunaarutigereerpat.",
    contentHeading: "Allagarsiussat oqaaseqaatillu imarisaanni inatsisinik unioqqutitsinerit",
    contentIntro: "Allagarsiussani oqaaseqaatinilu inatsisinik unioqqutitsinernik imallit Thetamut nalunaarutigineqarput. Ataasiakkaarlugit isertuukkit, peekkit imaluunniit itigartikkit. Allattoq nalunaarfigineqassaaq, eqimattallu aqutsisui nalunaarfigineqassapput Thetap arlaat peeraangagu; kina nalunaarutiginnissimanersoq kimulluunniit oqaatigineqassanngilaq. Nalunaarutiginninneq peerneqarnavianngilaq, allagarsiussaq imaluunniit eqimattaq peerneqaraluarpataluunniit.",
    noContentReports: "Imarisaq inatsisinik unioqqutitsinerusoq pillugu suli nalunaarutiginnittoqanngilaq.",
    reportedPost: (reporter: string, group: string) => `${reporter}: allagarsiussaq nalunaarutigaa (${group})`,
    reportedComment: (reporter: string, group: string) => `${reporter}: oqaaseqaat nalunaarutigaa (${group})`,
    openPost: "Allagarsiussaq ammaruk",
    openComment: "Oqaaseqaat ammaruk",
    illegalLabel: (category: string) => `Imarisaq inatsisinik unioqqutitsisoq: ${category}`,
  },
  // Greenlandic not yet reviewed: shown in Danish (OSO-1646).
  klPending: ["contentIntro"],
  nb: {
    routeLegend: "Hva gjelder rapporten?",
    routeRules: "Bryter gruppens regler",
    routeRulesHint: "Går til gruppens administratorer.",
    routeRulesHintDm: "Går til administratorene i en gruppe dere deler.",
    routeIllegal: "Ulovlig innhold",
    routeIllegalHint: "Går til Turba. Gruppens administratorer får ikke vite det.",
    categoryLegend: "Hva slags ulovlig innhold?",
    category: (category: IllegalContentCategory) => CATEGORY_NB[category],
    more: "Fortell gjerne mer (valgfritt)",
    moreRequired: "Skriv kort hva som er ulovlig",
    thanks: "Takk for rapporten din",
    receipt: "Turbas team ser på den. Gruppens administratorer får ikke vite det.",
    already: "Du har allerede rapportert dette til Turba. Teamet ser på det.",
    failed: "Rapporten ble ikke sendt. Prøv igjen.",
    onlyIllegal: "Rapporten går til Turba som ulovlig innhold. Gruppens administratorer får ikke vite det.",
    dmReportedAdmins: "Du har allerede rapportert personen til administratorene i en gruppe. Du kan fortsatt rapportere ulovlig innhold til Turba.",
    dmReportedStaff: "Du har allerede rapportert personen til Turba. Du kan fortsatt rapportere ulovlig innhold.",
    dmReportedIllegal: "Du har allerede rapportert ulovlig innhold fra personen til Turba.",
    contentHeading: "Ulovlig innhold i innlegg og kommentarer",
    contentIntro:
      "Innlegg og kommentarer rapportert til Turba som ulovlig innhold. Skjul, slett eller avvis hver enkelt. Forfatteren får beskjed, og gruppens administratorer får beskjed når Turba fjerner noe; ingen får vite hvem som rapporterte. En rapport blir stående selv om innlegget eller gruppen slettes.",
    noContentReports: "Ingen rapporter om ulovlig innhold ennå",
    reportedPost: (reporter: string, group: string) => `${reporter} rapporterte et innlegg i ${group}`,
    reportedComment: (reporter: string, group: string) => `${reporter} rapporterte en kommentar i ${group}`,
    openPost: "Åpne innlegget",
    openComment: "Åpne kommentaren",
    illegalLabel: (category: string) => `Ulovlig innhold: ${category}`,
  },
});
