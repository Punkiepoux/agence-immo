import { Metadata } from "next";
import { Building } from "lucide-react";

export const metadata: Metadata = {
  title: "Nos biens immobiliers",
  description:
    "Découvrez tous nos biens immobiliers à vendre et à louer à Paris et en Île-de-France.",
};

export default function AnnoncesPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center">
        <Building className="mx-auto h-16 w-16 text-muted-foreground" />
        <h1 className="mt-6 text-3xl font-bold">Nos biens immobiliers</h1>
        <p className="mt-4 text-muted-foreground">
          La liste des annonces avec filtres sera disponible dans le prochain sprint.
        </p>
      </div>
    </div>
  );
}
