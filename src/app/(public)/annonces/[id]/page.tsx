import { Metadata } from "next";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Annonce ${id}`,
    description: "Détails de l'annonce immobilière",
  };
}

export default async function AnnonceDetailPage({ params }: Props) {
  const { id } = await params;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center">
        <Home className="mx-auto h-16 w-16 text-muted-foreground" />
        <h1 className="mt-6 text-3xl font-bold">Annonce {id}</h1>
        <p className="mt-4 text-muted-foreground">
          La page de détail des annonces sera disponible dans le prochain sprint.
        </p>
        <Button asChild className="mt-6">
          <Link href="/annonces">Retour aux annonces</Link>
        </Button>
      </div>
    </div>
  );
}
