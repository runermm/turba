import { defineMessages } from "../core";

/** `/kort/naal`, the app's pin picker. */
export default defineMessages({
  da: {
    /** The page's heading, for a screen reader only (OSO-1339). */
    heading: "Vælg placering",
    use: "Brug",
    onlyInApp: "Nålen kan kun vælges herfra i Turba-appen.",
  },
  en: {
    heading: "Choose a location",
    use: "Use",
    onlyInApp: "The pin can only be chosen from here in the Turba app.",
  },
  kl: {
    // Unreviewed Greenlandic (OSO-1339): glossary *sumiiffik* (place), *Toqqaruk* (choose).
    heading: "Sumiiffik toqqaruk",
    use: "Atoruk",
    onlyInApp: "Nalunaarut tassaniit Turba-app-imi kisimi toqqarneqarsinnaavoq.",
  },
  // Greenlandic not yet reviewed: shown in Danish (OSO-1646).
  klPending: [
    "heading", "onlyInApp", "use",
  ],
  nb: {
    heading: "Velg plassering",
    use: "Bruk",
    onlyInApp: "Nålen kan bare velges herfra i Turba-appen.",
  },
});
