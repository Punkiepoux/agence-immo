export const dynamic = "force-dynamic";

import Link from "next/link";
import {
  Search,
  Shield,
  Users,
  TrendingUp,
  ArrowRight,
  Home,
  Building2,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { AdCard } from "@/components/ads";
import { ReviewCard } from "@/components/reviews";
import { prisma } from "@/lib/prisma";
import { siteConfig } from "@/config/site";

async function getRecentListings() {
  const properties = await prisma.property.findMany({
    where: {
      status: { in: ["A_VENDRE", "A_LOUER"] },
    },
    include: { images: true },
    orderBy: { createdAt: "desc" },
    take: 3,
  });

  return properties.map((property) => ({
    id: property.id,
    title: property.title,
    price: property.price,
    city: property.city,
    surface: property.surface,
    rooms: property.rooms,
    bedrooms: property.bedrooms,
    type: property.type,
    status: property.status,
    dpe: property.dpe,
    imageUrl: property.images.find((img) => img.isMain)?.url || property.images[0]?.url,
  }));
}

async function getReviews() {
  const reviews = await prisma.review.findMany({
    where: {
      isVisible: true,
      rating: { gte: 4 },
    },
    orderBy: { createdAt: "desc" },
    take: 3,
  });

  return reviews.map((review) => ({
    authorName: review.authorName,
    rating: review.rating,
    content: review.content,
    source: review.source,
  }));
}

const values = [
  {
    icon: Shield,
    title: "Confiance",
    description:
      "Une expertise reconnue dans l'immobilier provençal avec de nombreux clients satisfaits.",
  },
  {
    icon: Users,
    title: "Accompagnement",
    description:
      "Un conseiller dédié vous accompagne de A à Z dans votre projet immobilier.",
  },
  {
    icon: TrendingUp,
    title: "Expertise locale",
    description:
      "Une connaissance approfondie du marché varois pour des estimations justes et des négociations efficaces.",
  },
];

export default async function HomePage() {
  const [recentListings, reviews] = await Promise.all([
    getRecentListings(),
    getReviews(),
  ]);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-background py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              Trouvez le bien immobilier
              <span className="text-primary"> de vos rêves</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground md:text-xl">
              Que vous cherchiez à acheter, vendre ou louer, notre équipe
              d&apos;experts vous accompagne dans tous vos projets immobiliers à{" "}
              {siteConfig.address.city} et dans le Var.
            </p>

            {/* Quick Search */}
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <div className="relative flex-1 sm:max-w-md">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Rechercher par ville, quartier..."
                  className="pl-10 h-12"
                />
              </div>
              <Button size="lg" asChild>
                <Link href="/annonces">
                  <Search className="mr-2 h-5 w-5" />
                  Rechercher
                </Link>
              </Button>
            </div>

            {/* Quick Links */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/annonces?status=A_VENDRE"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Home className="h-4 w-4" />
                Acheter
              </Link>
              <span className="text-muted-foreground">•</span>
              <Link
                href="/annonces?status=A_LOUER"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Building2 className="h-4 w-4" />
                Louer
              </Link>
              <span className="text-muted-foreground">•</span>
              <Link
                href="/contact"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <MapPin className="h-4 w-4" />
                Estimer mon bien
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              Pourquoi nous choisir ?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Des valeurs qui font la différence dans votre projet immobilier
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <Card key={value.title} className="text-center">
                  <CardContent className="pt-8 pb-6">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="mt-6 text-xl font-semibold">{value.title}</h3>
                    <p className="mt-3 text-muted-foreground">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Listings */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold md:text-4xl">
                Dernières annonces
              </h2>
              <p className="mt-2 text-muted-foreground">
                Découvrez nos biens les plus récents
              </p>
            </div>
            <Button variant="outline" asChild className="hidden md:flex">
              <Link href="/annonces">
                Voir toutes les annonces
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {recentListings.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {recentListings.map((listing) => (
                <AdCard key={listing.id} {...listing} />
              ))}
            </div>
          ) : (
            <div className="mt-10 text-center py-12 text-muted-foreground">
              Aucune annonce pour le moment
            </div>
          )}

          <div className="mt-8 text-center md:hidden">
            <Button asChild>
              <Link href="/annonces">
                Voir toutes les annonces
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              Ce que disent nos clients
            </h2>
            <p className="mt-4 text-muted-foreground">
              La satisfaction de nos clients est notre priorité
            </p>
          </div>

          {reviews.length > 0 ? (
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {reviews.map((review, index) => (
                <ReviewCard key={index} {...review} />
              ))}
            </div>
          ) : (
            <div className="mt-12 text-center py-8 text-muted-foreground">
              Aucun avis pour le moment
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            Vous avez un projet immobilier ?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/80">
            Que vous souhaitiez acheter, vendre ou louer, nos conseillers sont à
            votre disposition pour vous accompagner dans votre projet.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">
                Nous contacter
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              asChild
            >
              <Link href="/annonces">Voir nos biens</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
