import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/turba/PlaceholderPage";

/** Turba: placeholder until Turba's own terms exist (see PlaceholderPage). */
export const metadata: Metadata = {
  title: "Vilkår for bruk",
  description: "Vilkårene for å bruke Turba.",
};

export default function VilkaarPage() {
  return (
    <PlaceholderPage title="Vilkår for bruk">
      <p>
        Turba er en prototype, og vilkårene for bruk er ikke ferdige ennå. De skrives av stiftelsen som
        skal eie Turba, før tjenesten åpner for ekte brukere.
      </p>
      <p>
        Grunnreglene blir de samme som i et godt lokalsamfunn: vær deg selv (bekreftet med BankID), vis
        respekt, og ikke del ulovlig innhold.
      </p>
    </PlaceholderPage>
  );
}
