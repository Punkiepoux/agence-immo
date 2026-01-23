import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create sample reviews
  const reviews = await prisma.review.createMany({
    data: [
      {
        authorName: "Marie D.",
        rating: 5,
        content:
          "Excellente agence ! L'équipe a été très professionnelle et à l'écoute tout au long de notre recherche. Nous avons trouvé notre appartement idéal en quelques semaines.",
        source: "GOOGLE",
        isVisible: true,
      },
      {
        authorName: "Thomas L.",
        rating: 5,
        content:
          "Je recommande vivement cette agence. Ils ont su nous accompagner dans la vente de notre maison avec efficacité et transparence.",
        source: "GOOGLE",
        isVisible: true,
      },
      {
        authorName: "Sophie M.",
        rating: 4,
        content:
          "Très bonne expérience. Les agents sont réactifs et connaissent parfaitement le marché local. Merci pour votre aide !",
        source: "GOOGLE",
        isVisible: true,
      },
    ],
  });

  console.log(`Created ${reviews.count} reviews`);

  // Create sample properties
  const property1 = await prisma.property.create({
    data: {
      title: "Villa provençale avec piscine",
      description: `Magnifique villa de plain-pied située dans un quartier calme et résidentiel de Sanary-sur-Mer.

Cette propriété d'exception offre:
- Un grand séjour lumineux de 45m² avec cheminée
- Une cuisine américaine entièrement équipée
- 3 chambres spacieuses dont une suite parentale
- 2 salles de bains
- Une piscine chauffée de 10x5m
- Un jardin paysagé de 800m²
- Un garage double

Proche de toutes commodités, à 5 minutes du port et des plages.`,
      type: "MAISON",
      status: "A_VENDRE",
      address: "Chemin des Oliviers",
      city: "Sanary-sur-Mer",
      zipCode: "83110",
      price: 895000,
      surface: 160,
      rooms: 5,
      bedrooms: 3,
      hasGarden: true,
      dpe: "C",
      images: {
        create: [
          {
            url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
            alt: "Villa provençale avec piscine - Vue extérieure",
            isMain: true,
          },
          {
            url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
            alt: "Villa provençale avec piscine - Piscine",
            isMain: false,
          },
        ],
      },
    },
  });

  const property2 = await prisma.property.create({
    data: {
      title: "Appartement T3 vue mer",
      description: `Superbe appartement T3 traversant avec une vue imprenable sur la mer.

Situé au 3ème étage d'une résidence sécurisée avec ascenseur, cet appartement offre:
- Un séjour de 25m² avec terrasse vue mer
- Une cuisine équipée indépendante
- 2 chambres avec placards
- Une salle de bains avec baignoire
- Un WC séparé
- Une cave et un parking en sous-sol

Copropriété bien entretenue, faibles charges.`,
      type: "APPARTEMENT",
      status: "A_VENDRE",
      address: "Boulevard du Front de Mer",
      city: "Sanary-sur-Mer",
      zipCode: "83110",
      price: 425000,
      surface: 72,
      rooms: 3,
      bedrooms: 2,
      floor: 3,
      hasElevator: true,
      dpe: "D",
      images: {
        create: [
          {
            url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800",
            alt: "Appartement T3 vue mer - Séjour",
            isMain: true,
          },
        ],
      },
    },
  });

  const property3 = await prisma.property.create({
    data: {
      title: "Studio meublé centre-ville",
      description: `Charmant studio entièrement rénové et meublé, idéal pour investissement locatif ou pied-à-terre.

- Pièce principale de 22m² avec coin cuisine équipée
- Salle d'eau avec douche à l'italienne
- Climatisation réversible
- Double vitrage

Emplacement parfait à deux pas du marché et des commerces.`,
      type: "APPARTEMENT",
      status: "A_LOUER",
      address: "Rue Victor Hugo",
      city: "Sanary-sur-Mer",
      zipCode: "83110",
      price: 650,
      surface: 25,
      rooms: 1,
      bedrooms: 0,
      floor: 1,
      dpe: "E",
      images: {
        create: [
          {
            url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
            alt: "Studio meublé centre-ville",
            isMain: true,
          },
        ],
      },
    },
  });

  console.log(`Created 3 properties`);
  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
