import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/turba/PlaceholderPage";

/** Turba: placeholder until Turba's own child-safety standards exist (see PlaceholderPage). */
export const metadata: Metadata = {
  title: "Barns sikkerhet",
  description: "Turbas standarder mot seksuelt misbruk og utnyttelse av barn.",
};

export default function BoernesikkerhedPage() {
  return (
    <PlaceholderPage title="Barns sikkerhet">
      <p>
        Turba har nulltoleranse for seksuelt misbruk og utnyttelse av barn. Man må være 18 år for å ha
        en konto, og alderen bekreftes med BankID.
      </p>
      <p>
        De fullstendige standardene skrives før tjenesten åpner for ekte brukere. Bekymringer kan sendes
        til sikkerhet@turba.no.
      </p>
    </PlaceholderPage>
  );
}
