import { Metadata } from "next";
import { Suspense } from "react";
import { Building } from "lucide-react";
import { AdCard, AdCardSkeleton, AdFilters } from "@/components/ads";
import {
  mockProperties,
  filterProperties,
  getUniqueCities,
} from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Nos biens immobiliers",
  description:
    "Découvrez tous nos biens immobiliers à vendre et à louer à Paris et en Île-de-France. Appartements, maisons, terrains et commerces.",
};

interface PageProps {
  searchParams: Promise<{
    type?: string;
    status?: string;
    city?: string;
    price?: string;
    surface?: string;
    rooms?: string;
    q?: string;
  }>;
}

function PropertyGrid({
  type,
  status,
  city,
  price,
  surface,
  rooms,
  q,
}: {
  type?: string;
  status?: string;
  city?: string;
  price?: string;
  surface?: string;
  rooms?: string;
  q?: string;
}) {
  const filteredProperties = filterProperties(mockProperties, {
    type,
    status,
    city,
    price,
    surface,
    rooms,
    q,
  });

  if (filteredProperties.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <Building className="h-16 w-16 text-muted-foreground/50" />
        <h3 className="mt-4 text-lg font-semibold">Aucun bien trouvé</h3>
        <p className="mt-2 text-muted-foreground">
          Essayez de modifier vos critères de recherche
        </p>
      </div>
    );
  }

  return (
    <>
      <p className="mb-6 text-muted-foreground">
        {filteredProperties.length} bien{filteredProperties.length > 1 ? "s" : ""}{" "}
        trouvé{filteredProperties.length > 1 ? "s" : ""}
      </p>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {filteredProperties.map((property) => (
          <AdCard
            key={property.id}
            id={property.id}
            title={property.title}
            price={property.price}
            city={property.city}
            surface={property.surface}
            rooms={property.rooms}
            bedrooms={property.bedrooms}
            type={property.type}
            status={property.status}
            imageUrl={property.images.find((img) => img.isMain)?.url}
            dpe={property.dpe}
          />
        ))}
      </div>
    </>
  );
}

function PropertyGridSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <AdCardSkeleton key={i} />
      ))}
    </div>
  );
}

export default async function AnnoncesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const cities = getUniqueCities(mockProperties);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold md:text-4xl">Nos biens immobiliers</h1>
        <p className="mt-2 text-muted-foreground">
          Découvrez notre sélection de biens à vendre et à louer
        </p>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Sidebar filters (desktop) */}
        <aside className="lg:w-72 lg:flex-shrink-0">
          <div className="sticky top-20">
            <Suspense fallback={<div className="h-96 animate-pulse bg-muted rounded-lg" />}>
              <AdFilters cities={cities} />
            </Suspense>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1">
          <Suspense fallback={<PropertyGridSkeleton />}>
            <PropertyGrid
              type={params.type}
              status={params.status}
              city={params.city}
              price={params.price}
              surface={params.surface}
              rooms={params.rooms}
              q={params.q}
            />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
