import { prisma } from "@/lib/prisma";
import { PropertyForm } from "@/components/admin";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
}

async function getProperty(id: string) {
  const property = await prisma.property.findUnique({
    where: { id },
    include: { images: true },
  });

  return property;
}

export default async function EditPropertyPage({ params }: PageProps) {
  const { id } = await params;
  const property = await getProperty(id);

  if (!property) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/properties"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-[#02325e] mb-2"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Retour aux annonces
        </Link>
        <h1 className="text-2xl font-bold text-[#02325e]">Modifier l&apos;annonce</h1>
        <p className="text-muted-foreground">{property.title}</p>
      </div>

      <PropertyForm property={property} />
    </div>
  );
}
