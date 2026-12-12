import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/turba/PlaceholderPage";

/** Turba: placeholder until Turba's own privacy policy exists (see PlaceholderPage). */
export const metadata: Metadata = {
  title: "Personvernerklæring",
  description: "Hvordan Turba behandler personopplysningene dine.",
};

export default function PrivatlivspolitikPage() {
  return (
    <PlaceholderPage title="Personvernerklæring">
      <p>
        Turba er en prototype. Personvernerklæringen skrives før tjenesten åpner for ekte brukere, og vil
        følge personopplysningsloven og GDPR.
      </p>
      <p>
        Prinsippene er klare allerede: data lagres i Europa, vi selger ikke personopplysninger, annonser
        velges ut fra sted og grupper og ikke ut fra det du skriver, og du kan når som helst laste ned
        eller slette alt vi har om deg.
      </p>
      <p>Spørsmål kan sendes til personvern@turba.no.</p>
    </PlaceholderPage>
  );
}
