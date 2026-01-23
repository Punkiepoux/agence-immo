export const dynamic = "force-dynamic";

import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  MapPin,
  Bed,
  Home,
  Maximize,
  Building2,
  ArrowLeft,
  Phone,
  Mail,
  ArrowUpDown,
  TreePine,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { AdGallery } from "@/components/ads/AdGallery";
import { DpeDisplay } from "@/components/ads/DpeDisplay";
import { prisma } from "@/lib/prisma";
import {
  formatPrice,
  formatSurface,
  formatRooms,
  formatBedrooms,
} from "@/lib/utils";
import { PROPERTY_TYPE_LABELS, STATUS_LABELS } from "@/types";
import type { Property, Image } from "@prisma/client";
import { siteConfig } from "@/config/site";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://agence-immo.fr";

type PropertyWithImages = Property & { images: Image[] };

function generateJsonLd(property: PropertyWithImages) {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    description: property.description,
    url: `${BASE_URL}/annonces/${property.id}`,
    datePosted: property.createdAt.toISOString(),
    image: property.images.map((img) => img.url),
    offers: {
      "@type": "Offer",
      price: property.price,
      priceCurrency: "EUR",
      availability:
        property.status === "VENDU"
          ? "https://schema.org/SoldOut"
          : "https://schema.org/InStock",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: property.address,
      addressLocality: property.city,
      postalCode: property.zipCode,
      addressCountry: "FR",
    },
    floorSize: {
      "@type": "QuantitativeValue",
      value: property.surface,
      unitCode: "MTK",
    },
    numberOfRooms: property.rooms,
    numberOfBedrooms: property.bedrooms,
  };
}

interface Props {
  params: Promise<{ id: string }>;
}

async function getProperty(id: string) {
  return prisma.property.findUnique({
    where: { id },
    include: { images: true },
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const property = await getProperty(id);

  if (!property) {
    return {
      title: "Annonce non trouvée",
    };
  }

  const priceText =
    property.status === "A_LOUER"
      ? `${formatPrice(property.price)}/mois`
      : formatPrice(property.price);

  return {
    title: property.title,
    description: `${PROPERTY_TYPE_LABELS[property.type]} ${property.status === "A_LOUER" ? "à louer" : "à vendre"} à ${property.city}. ${formatSurface(property.surface)}, ${formatRooms(property.rooms)}. ${priceText}`,
    openGraph: {
      title: property.title,
      description: property.description.slice(0, 200),
      images: property.images.length > 0 ? [property.images[0].url] : [],
      type: "website",
    },
  };
}

export default async function PropertyDetailPage({ params }: Props) {
  const { id } = await params;
  const property = await getProperty(id);

  if (!property) {
    notFound();
  }

  const priceLabel =
    property.status === "A_LOUER"
      ? `${formatPrice(property.price)}/mois`
      : formatPrice(property.price);

  const statusVariant =
    property.status === "VENDU" || property.status === "SOUS_OFFRE"
      ? "secondary"
      : "default";

  const jsonLd = generateJsonLd(property);

  const galleryImages = property.images.map((img) => ({
    id: img.id,
    url: img.url,
    alt: img.alt || property.title,
    isMain: img.isMain,
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container mx-auto px-4 py-8">
        {/* Back button */}
        <Link
          href="/annonces"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6"
        >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Retour aux annonces
      </Link>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Gallery */}
          <AdGallery images={galleryImages} title={property.title} />

          {/* Title and price (mobile) */}
          <div className="lg:hidden">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge variant={statusVariant} className="mb-2">
                  {STATUS_LABELS[property.status]}
                </Badge>
                <h1 className="text-2xl font-bold">{property.title}</h1>
                <div className="mt-2 flex items-center text-muted-foreground">
                  <MapPin className="mr-1 h-4 w-4" />
                  <span>
                    {property.address}, {property.city} {property.zipCode}
                  </span>
                </div>
              </div>
            </div>
            <p className="mt-4 text-3xl font-bold text-primary">{priceLabel}</p>
          </div>

          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground whitespace-pre-line">
                {property.description}
              </p>
            </CardContent>
          </Card>

          {/* Characteristics */}
          <Card>
            <CardHeader>
              <CardTitle>Caractéristiques</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Building2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Type</p>
                    <p className="font-medium">
                      {PROPERTY_TYPE_LABELS[property.type]}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Maximize className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Surface</p>
                    <p className="font-medium">{formatSurface(property.surface)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Home className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Pièces</p>
                    <p className="font-medium">{formatRooms(property.rooms)}</p>
                  </div>
                </div>

                {property.bedrooms && (
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Bed className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Chambres</p>
                      <p className="font-medium">
                        {formatBedrooms(property.bedrooms)}
                      </p>
                    </div>
                  </div>
                )}

                {property.floor !== null && (
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Building2 className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Étage</p>
                      <p className="font-medium">
                        {property.floor === 0
                          ? "Rez-de-chaussée"
                          : `${property.floor}ème`}
                      </p>
                    </div>
                  </div>
                )}

                {property.hasElevator && (
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <ArrowUpDown className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Ascenseur</p>
                      <p className="font-medium">Oui</p>
                    </div>
                  </div>
                )}

                {property.hasGarden && (
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <TreePine className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Jardin</p>
                      <p className="font-medium">Oui</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* DPE */}
          {property.dpe && (
            <Card>
              <CardHeader>
                <CardTitle>Performance énergétique</CardTitle>
              </CardHeader>
              <CardContent>
                <DpeDisplay grade={property.dpe} />
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Price card (desktop) */}
          <Card className="hidden lg:block sticky top-20">
            <CardContent className="pt-6">
              <Badge variant={statusVariant} className="mb-2">
                {STATUS_LABELS[property.status]}
              </Badge>
              <h1 className="text-xl font-bold">{property.title}</h1>
              <div className="mt-2 flex items-center text-sm text-muted-foreground">
                <MapPin className="mr-1 h-4 w-4" />
                <span>
                  {property.city} ({property.zipCode})
                </span>
              </div>

              <Separator className="my-4" />

              <p className="text-3xl font-bold text-primary">{priceLabel}</p>

              <div className="mt-4 flex flex-wrap gap-2 text-sm text-muted-foreground">
                <span className="flex items-center">
                  <Maximize className="mr-1 h-4 w-4" />
                  {formatSurface(property.surface)}
                </span>
                <span className="flex items-center">
                  <Home className="mr-1 h-4 w-4" />
                  {formatRooms(property.rooms)}
                </span>
                {property.bedrooms && (
                  <span className="flex items-center">
                    <Bed className="mr-1 h-4 w-4" />
                    {formatBedrooms(property.bedrooms)}
                  </span>
                )}
              </div>

              <Separator className="my-4" />

              {/* Contact form */}
              <form className="space-y-4">
                <input type="hidden" name="propertyId" value={property.id} />
                <div className="grid gap-4 grid-cols-2">
                  <div>
                    <Label htmlFor="firstName">Prénom</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      placeholder="Prénom"
                      className="mt-1"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Nom</Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      placeholder="Nom"
                      className="mt-1"
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="votre@email.com"
                    className="mt-1"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="06 12 34 56 78"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Je suis intéressé par ce bien..."
                    defaultValue={`Bonjour, je suis intéressé(e) par le bien "${property.title}" à ${property.city}. Merci de me recontacter.`}
                    className="mt-1 flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    required
                  />
                </div>
                <div className="flex items-start space-x-2">
                  <Checkbox id="consent" name="consent" required />
                  <label
                    htmlFor="consent"
                    className="text-xs text-muted-foreground leading-tight"
                  >
                    J&apos;accepte que mes données soient traitées dans le cadre
                    de ma demande de contact.
                  </label>
                </div>
                <Button type="submit" className="w-full">
                  <Mail className="mr-2 h-4 w-4" />
                  Envoyer ma demande
                </Button>
              </form>

              <Separator className="my-4" />

              {/* Quick contact */}
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">
                  Ou contactez-nous directement
                </p>
                <Button variant="outline" className="w-full" asChild>
                  <a href={siteConfig.contact.phoneHref}>
                    <Phone className="mr-2 h-4 w-4" />
                    {siteConfig.contact.phone}
                  </a>
                </Button>
              </div>

              {/* Reference */}
              <p className="mt-4 text-xs text-center text-muted-foreground">
                Réf: {property.id.slice(-8).toUpperCase()}
              </p>
            </CardContent>
          </Card>

          {/* Mobile contact buttons */}
          <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-background border-t z-40">
            <div className="container mx-auto flex gap-2">
              <Button className="flex-1" asChild>
                <a href={siteConfig.contact.phoneHref}>
                  <Phone className="mr-2 h-4 w-4" />
                  Appeler
                </a>
              </Button>
              <Button variant="outline" className="flex-1" asChild>
                <a href={`mailto:${siteConfig.contact.email}?subject=Demande pour ${property.title}`}>
                  <Mail className="mr-2 h-4 w-4" />
                  Email
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>

        {/* Spacer for mobile fixed buttons */}
        <div className="h-20 lg:hidden" />
      </div>
    </>
  );
}
