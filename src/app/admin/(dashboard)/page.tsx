export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import { StatCard } from "@/components/admin";
import { Building2, Star, MessageSquare, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPrice, formatSurface } from "@/lib/utils";
import { STATUS_LABELS, PROPERTY_TYPE_LABELS } from "@/types";
import Link from "next/link";

async function getStats() {
  const [
    totalProperties,
    propertiesForSale,
    propertiesForRent,
    totalReviews,
    unprocessedLeads,
    recentProperties,
    recentLeads,
  ] = await Promise.all([
    prisma.property.count(),
    prisma.property.count({ where: { status: "A_VENDRE" } }),
    prisma.property.count({ where: { status: "A_LOUER" } }),
    prisma.review.count({ where: { isVisible: true } }),
    prisma.lead.count({ where: { isProcessed: false } }),
    prisma.property.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { images: { where: { isMain: true }, take: 1 } },
    }),
    prisma.lead.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { property: { select: { title: true } } },
    }),
  ]);

  return {
    totalProperties,
    propertiesForSale,
    propertiesForRent,
    totalReviews,
    unprocessedLeads,
    recentProperties,
    recentLeads,
  };
}

export default async function AdminDashboard() {
  const stats = await getStats();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#02325e]">Tableau de bord</h1>
        <p className="text-muted-foreground">
          Bienvenue dans votre espace d&apos;administration
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Annonces actives"
          value={stats.totalProperties}
          description={`${stats.propertiesForSale} à vendre, ${stats.propertiesForRent} à louer`}
          icon={Building2}
        />
        <StatCard
          title="Avis clients"
          value={stats.totalReviews}
          description="Avis visibles sur le site"
          icon={Star}
        />
        <StatCard
          title="Contacts non traités"
          value={stats.unprocessedLeads}
          description="En attente de réponse"
          icon={MessageSquare}
        />
        <StatCard
          title="Taux de conversion"
          value="--"
          description="Bientôt disponible"
          icon={TrendingUp}
        />
      </div>

      {/* Recent Data */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Properties */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Dernières annonces</CardTitle>
              <CardDescription>
                Les 5 dernières annonces ajoutées
              </CardDescription>
            </div>
            <Link
              href="/admin/properties"
              className="text-sm text-[#02325e] hover:underline"
            >
              Voir tout
            </Link>
          </CardHeader>
          <CardContent>
            {stats.recentProperties.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                Aucune annonce pour le moment
              </p>
            ) : (
              <div className="space-y-4">
                {stats.recentProperties.map((property) => (
                  <div
                    key={property.id}
                    className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{property.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {property.city} · {formatSurface(property.surface)} ·{" "}
                        {PROPERTY_TYPE_LABELS[property.type]}
                      </p>
                    </div>
                    <div className="text-right ml-4">
                      <p className="font-semibold text-[#02325e]">
                        {formatPrice(property.price)}
                      </p>
                      <Badge
                        variant={
                          property.status === "A_VENDRE" ||
                          property.status === "A_LOUER"
                            ? "default"
                            : "secondary"
                        }
                        className="text-xs"
                      >
                        {STATUS_LABELS[property.status]}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Leads */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Derniers contacts</CardTitle>
              <CardDescription>
                Les 5 dernières demandes reçues
              </CardDescription>
            </div>
            <Link
              href="/admin/leads"
              className="text-sm text-[#02325e] hover:underline"
            >
              Voir tout
            </Link>
          </CardHeader>
          <CardContent>
            {stats.recentLeads.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                Aucun contact pour le moment
              </p>
            ) : (
              <div className="space-y-4">
                {stats.recentLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium">
                        {lead.firstName} {lead.lastName}
                      </p>
                      <p className="text-sm text-muted-foreground truncate">
                        {lead.property?.title || "Contact général"}
                      </p>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-sm text-muted-foreground">
                        {new Date(lead.createdAt).toLocaleDateString("fr-FR")}
                      </p>
                      <Badge
                        variant={lead.isProcessed ? "secondary" : "default"}
                        className="text-xs"
                      >
                        {lead.isProcessed ? "Traité" : "Nouveau"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
