import { defineMessages } from "../core";
import type { GroupReportReason } from "@/lib/api/groupReports";

const REASON_DA: Record<GroupReportReason, string> = {
  spam: "Spam eller svindel",
  hateful: "Hadefuldt eller ulovligt indhold",
  impersonation: "Udgiver sig for at være en anden",
  other: "Andet",
};
const REASON_NB: Record<GroupReportReason, string> = {
  spam: "Spam eller svindel",
  hateful: "Hatefullt eller ulovlig innhold",
  impersonation: "Utgir seg for å være noen andre",
  other: "Annet",
};
const REASON_EN: Record<GroupReportReason, string> = {
  spam: "Spam or scam",
  hateful: "Hateful or illegal content",
  impersonation: "Pretending to be someone else",
  other: "Something else",
};
// Unreviewed Greenlandic (OSO-1527)
const REASON_KL: Record<GroupReportReason, string> = {
  spam: "Spam imaluunniit peqquserlunneq",
  hateful: "Uumissuineq imaluunniit inatsisinik unioqqutitsineq",
  impersonation: "Inuk allaanerarpoq",
  other: "Allat",
};

/**
 * ANMELD GRUPPE (OSO-1527): the "⋯" menu beside Bliv medlem, the form, its
 * receipt, and the reported groups on the site admin's `/admin/reports`.
 */
export default defineMessages({
  da: {
    reportGroup: "Anmeld gruppe",
    shareGroup: "Del gruppe",
    /** The "⋯" beside Bliv medlem. */
    moreFor: (group: string) => `Flere muligheder for ${group}`,
    intro: "Din anmeldelse går til Turbas eget team. Gruppens administratorer får det ikke at vide.",
    why: "Hvorfor anmelder du gruppen?",
    reason: (reason: GroupReportReason) => REASON_DA[reason],
    more: "Fortæl gerne mere (valgfrit)",
    send: "Send anmeldelse",
    sending: "Sender…",
    failed: "Anmeldelsen blev ikke sendt. Prøv igen.",
    already: "Du har allerede anmeldt gruppen. Turbas team kigger på det.",
    thanks: "Tak for din anmeldelse",
    receipt: "Turbas team kigger på den. Du får besked i klokken, når den er behandlet.",
    // `/admin/reports`
    messagesHeading: "Beskeder",
    groupsHeading: "Grupper",
    groupsIntro: "Grupper anmeldt til Turbas team. Gruppens administratorer får det ikke at vide.",
    noGroupReports: "Ingen anmeldte grupper endnu",
    reported: (reporter: string, group: string) => `${reporter} anmeldte ${group}`,
    deletedGroup: "en slettet gruppe",
  },
  en: {
    reportGroup: "Report group",
    shareGroup: "Share group",
    moreFor: (group) => `More options for ${group}`,
    intro: "Your report goes to Turba's own team. The group's admins won't be told.",
    why: "Why are you reporting the group?",
    reason: (reason) => REASON_EN[reason],
    more: "Tell us more (optional)",
    send: "Send report",
    sending: "Sending…",
    failed: "The report wasn't sent. Please try again.",
    already: "You've already reported this group. Turba's team is looking at it.",
    thanks: "Thanks for your report",
    receipt: "Turba's team will look at it. You'll get a notification when it has been handled.",
    messagesHeading: "Messages",
    groupsHeading: "Groups",
    groupsIntro: "Groups reported to Turba's team. The group's admins aren't told.",
    noGroupReports: "No reported groups yet",
    reported: (reporter, group) => `${reporter} reported ${group}`,
    deletedGroup: "a deleted group",
  },
  kl: {
    reportGroup: "Eqimattaq nalunaarutigiuk",
    shareGroup: "Eqimattaq siammaruk",
    moreFor: (group) => `${group}: periarfissat allat`,
    intro: "Nalunaarutiginninnerit Turba-p nammineq sulisuinut ingerlassaaq. Eqimattap aqutsisui ilisimatinneqassanngillat.",
    why: "Sooq eqimattaq nalunaarutigiviuk?",
    reason: (reason) => REASON_KL[reason],
    more: "Annertunerusumik oqaluttuarit (pisariaqanngitsoq)",
    send: "Nalunaarutiginninneq nassiuguk",
    sending: "Nassiunneqarpoq…",
    failed: "Nalunaarutiginninneq nassiunneqanngilaq. Misileeqqigit.",
    already: "Eqimattaq nalunaarutigereerpat. Turba-p sulisui misissuipput.",
    thanks: "Nalunaarutiginninnernut qujanaq",
    receipt: "Turba-p sulisui misissuissapput. Suliarineqareerpat nalunaarfigineqassaatit.",
    messagesHeading: "Oqariartuutit",
    groupsHeading: "Eqimattat",
    groupsIntro: "Eqimattat Turba-p sulisuinut nalunaarutigineqartut. Eqimattap aqutsisui ilisimatinneqanngillat.",
    noGroupReports: "Suli eqimattanik nalunaarutiginnittoqanngilaq",
    reported: (reporter, group) => `${reporter}: ${group} nalunaarutigaa`,
    deletedGroup: "eqimattaq peerneqarsimasoq",
  },
  // Greenlandic not yet reviewed: shown in Danish (OSO-1646).
  klPending: [
    "reason",
  ],
  nb: {
    reportGroup: "Rapporter gruppe",
    shareGroup: "Del gruppe",
    moreFor: (group: string) => `Flere valg for ${group}`,
    intro: "Rapporten din går til Turbas eget team. Gruppens administratorer får ikke vite det.",
    why: "Hvorfor rapporterer du gruppen?",
    reason: (reason: GroupReportReason) => REASON_NB[reason],
    more: "Fortell gjerne mer (valgfritt)",
    send: "Send rapport",
    sending: "Sender…",
    failed: "Rapporten ble ikke sendt. Prøv igjen.",
    already: "Du har allerede rapportert gruppen. Turbas team ser på det.",
    thanks: "Takk for rapporten din",
    receipt: "Turbas team ser på den. Du får beskjed i klokken når den er behandlet.",
    messagesHeading: "Meldinger",
    groupsHeading: "Grupper",
    groupsIntro: "Grupper rapportert til Turbas team. Gruppens administratorer får ikke vite det.",
    noGroupReports: "Ingen rapporterte grupper ennå",
    reported: (reporter: string, group: string) => `${reporter} rapporterte ${group}`,
    deletedGroup: "en slettet gruppe",
  },
});
