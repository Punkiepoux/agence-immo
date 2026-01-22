import type { PropertyType, Status } from "@prisma/client";

export interface MockProperty {
  id: string;
  title: string;
  description: string;
  type: PropertyType;
  status: Status;
  address: string;
  city: string;
  zipCode: string;
  lat: number | null;
  lng: number | null;
  price: number;
  surface: number;
  rooms: number;
  bedrooms: number | null;
  floor: number | null;
  hasElevator: boolean;
  hasGarden: boolean;
  dpe: string | null;
  images: { id: string; url: string; alt: string | null; isMain: boolean }[];
  source: string;
  createdAt: Date;
}

export const mockProperties: MockProperty[] = [
  {
    id: "clx1a2b3c4d5e6f7g8h9i0j1",
    title: "Appartement lumineux avec balcon - Bastille",
    description:
      "Magnifique appartement de 75m² situé au 4ème étage avec ascenseur, à deux pas de la Place de la Bastille. Lumineux et traversant, il comprend un séjour de 30m², une cuisine équipée, 2 chambres, une salle de bain et un WC séparé. Balcon de 8m² exposé sud. Cave incluse. Copropriété bien entretenue avec gardien.",
    type: "APPARTEMENT",
    status: "A_VENDRE",
    address: "25 Rue de la Roquette",
    city: "Paris 11e",
    zipCode: "75011",
    lat: 48.8534,
    lng: 2.3716,
    price: 595000,
    surface: 75,
    rooms: 3,
    bedrooms: 2,
    floor: 4,
    hasElevator: true,
    hasGarden: false,
    dpe: "C",
    images: [
      {
        id: "img1",
        url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
        alt: "Séjour lumineux",
        isMain: true,
      },
      {
        id: "img2",
        url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
        alt: "Cuisine équipée",
        isMain: false,
      },
      {
        id: "img3",
        url: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800",
        alt: "Chambre principale",
        isMain: false,
      },
    ],
    source: "INTERNE",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "clx2b3c4d5e6f7g8h9i0j1k2",
    title: "Maison familiale avec jardin - Vincennes",
    description:
      "Belle maison de ville de 150m² sur 3 niveaux avec jardin de 80m². Au RDC : entrée, salon-séjour de 40m² avec cheminée, cuisine aménagée ouverte. À l'étage : 3 chambres dont une suite parentale avec salle d'eau. Au 2ème : grande chambre sous combles aménagée, salle de bain. Sous-sol complet avec garage, buanderie et cave. Proche métro et commerces.",
    type: "MAISON",
    status: "A_VENDRE",
    address: "12 Avenue de Paris",
    city: "Vincennes",
    zipCode: "94300",
    lat: 48.8474,
    lng: 2.4393,
    price: 890000,
    surface: 150,
    rooms: 6,
    bedrooms: 4,
    floor: null,
    hasElevator: false,
    hasGarden: true,
    dpe: "D",
    images: [
      {
        id: "img4",
        url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
        alt: "Façade maison",
        isMain: true,
      },
      {
        id: "img5",
        url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
        alt: "Jardin",
        isMain: false,
      },
    ],
    source: "INTERNE",
    createdAt: new Date("2024-01-10"),
  },
  {
    id: "clx3c4d5e6f7g8h9i0j1k2l3",
    title: "Studio rénové proche métro - Oberkampf",
    description:
      "Charmant studio entièrement rénové de 28m² au 3ème étage sans ascenseur. Pièce principale lumineuse avec coin cuisine équipée (plaques, frigo, micro-ondes), salle d'eau avec douche italienne et WC. Idéal premier achat ou investissement locatif. Quartier très vivant, à 5 min du métro Oberkampf.",
    type: "APPARTEMENT",
    status: "A_LOUER",
    address: "45 Rue Oberkampf",
    city: "Paris 11e",
    zipCode: "75011",
    lat: 48.8649,
    lng: 2.3786,
    price: 950,
    surface: 28,
    rooms: 1,
    bedrooms: null,
    floor: 3,
    hasElevator: false,
    hasGarden: false,
    dpe: "B",
    images: [
      {
        id: "img6",
        url: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800",
        alt: "Studio vue générale",
        isMain: true,
      },
    ],
    source: "INTERNE",
    createdAt: new Date("2024-01-18"),
  },
  {
    id: "clx4d5e6f7g8h9i0j1k2l3m4",
    title: "Loft atypique - Canal Saint-Martin",
    description:
      "Superbe loft de 120m² dans un ancien atelier d'artiste. Grands volumes avec hauteur sous plafond de 4m, verrière d'atelier donnant sur cour arborée. Espace jour de 80m² avec cuisine américaine, 2 chambres en mezzanine, grande salle de bain. Beaucoup de charme et de cachet. Idéal pour profession libérale.",
    type: "APPARTEMENT",
    status: "A_VENDRE",
    address: "8 Quai de Jemmapes",
    city: "Paris 10e",
    zipCode: "75010",
    lat: 48.8716,
    lng: 2.3656,
    price: 1150000,
    surface: 120,
    rooms: 4,
    bedrooms: 2,
    floor: 1,
    hasElevator: false,
    hasGarden: false,
    dpe: "E",
    images: [
      {
        id: "img7",
        url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
        alt: "Loft espace principal",
        isMain: true,
      },
      {
        id: "img8",
        url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800",
        alt: "Verrière",
        isMain: false,
      },
    ],
    source: "INTERNE",
    createdAt: new Date("2024-01-12"),
  },
  {
    id: "clx5e6f7g8h9i0j1k2l3m4n5",
    title: "T3 avec terrasse - Montreuil",
    description:
      "Bel appartement 3 pièces de 65m² au dernier étage avec grande terrasse de 25m². Séjour lumineux, cuisine séparée équipée, 2 chambres, salle de bain. Exposition sud-ouest, très belle vue dégagée. Place de parking en sous-sol incluse. Proche métro Croix de Chavaux.",
    type: "APPARTEMENT",
    status: "A_VENDRE",
    address: "15 Rue de Paris",
    city: "Montreuil",
    zipCode: "93100",
    lat: 48.8628,
    lng: 2.4423,
    price: 420000,
    surface: 65,
    rooms: 3,
    bedrooms: 2,
    floor: 5,
    hasElevator: true,
    hasGarden: false,
    dpe: "C",
    images: [
      {
        id: "img9",
        url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800",
        alt: "Terrasse avec vue",
        isMain: true,
      },
    ],
    source: "INTERNE",
    createdAt: new Date("2024-01-20"),
  },
  {
    id: "clx6f7g8h9i0j1k2l3m4n5o6",
    title: "Local commercial - Marais",
    description:
      "Local commercial de 85m² idéalement situé dans le Marais, rue très passante. Grande vitrine de 6m linéaires, arrière-boutique, sanitaires. Idéal pour boutique, galerie ou showroom. Bail tous commerces. Loyer mensuel charges comprises.",
    type: "COMMERCE",
    status: "A_LOUER",
    address: "28 Rue des Francs-Bourgeois",
    city: "Paris 4e",
    zipCode: "75004",
    lat: 48.8573,
    lng: 2.3603,
    price: 4500,
    surface: 85,
    rooms: 2,
    bedrooms: null,
    floor: 0,
    hasElevator: false,
    hasGarden: false,
    dpe: null,
    images: [
      {
        id: "img10",
        url: "https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=800",
        alt: "Vitrine commerciale",
        isMain: true,
      },
    ],
    source: "INTERNE",
    createdAt: new Date("2024-01-08"),
  },
  {
    id: "clx7g8h9i0j1k2l3m4n5o6p7",
    title: "Appartement Haussmannien - Saint-Germain",
    description:
      "Somptueux appartement haussmannien de 180m² au 2ème étage avec ascenseur. Parquets point de Hongrie, moulures, cheminées en marbre. Double séjour de 50m², salle à manger, cuisine équipée, 3 chambres, 2 salles de bain, bureau. Cave et chambre de service.",
    type: "APPARTEMENT",
    status: "SOUS_OFFRE",
    address: "5 Boulevard Saint-Germain",
    city: "Paris 6e",
    zipCode: "75006",
    lat: 48.8531,
    lng: 2.3459,
    price: 2850000,
    surface: 180,
    rooms: 7,
    bedrooms: 3,
    floor: 2,
    hasElevator: true,
    hasGarden: false,
    dpe: "D",
    images: [
      {
        id: "img11",
        url: "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800",
        alt: "Salon haussmannien",
        isMain: true,
      },
    ],
    source: "INTERNE",
    createdAt: new Date("2024-01-05"),
  },
  {
    id: "clx8h9i0j1k2l3m4n5o6p7q8",
    title: "Terrain constructible - Fontainebleau",
    description:
      "Beau terrain constructible de 800m² dans quartier résidentiel calme, à proximité de la forêt de Fontainebleau. Viabilisé (eau, électricité, tout-à-l'égout). COS permettant construction jusqu'à 200m² habitables. Exposition sud, légèrement en pente.",
    type: "TERRAIN",
    status: "A_VENDRE",
    address: "Chemin des Chênes",
    city: "Fontainebleau",
    zipCode: "77300",
    lat: 48.4047,
    lng: 2.7016,
    price: 195000,
    surface: 800,
    rooms: 0,
    bedrooms: null,
    floor: null,
    hasElevator: false,
    hasGarden: false,
    dpe: null,
    images: [
      {
        id: "img12",
        url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
        alt: "Terrain",
        isMain: true,
      },
    ],
    source: "INTERNE",
    createdAt: new Date("2024-01-14"),
  },
  {
    id: "clx9i0j1k2l3m4n5o6p7q8r9",
    title: "T2 meublé - Nation",
    description:
      "Appartement 2 pièces meublé de 42m² au 5ème étage avec ascenseur. Séjour avec canapé-lit, cuisine équipée, chambre séparée, salle d'eau. Entièrement meublé et équipé, prêt à vivre. Quartier calme, proche place de la Nation et tous commerces.",
    type: "APPARTEMENT",
    status: "A_LOUER",
    address: "78 Avenue de Bouvines",
    city: "Paris 11e",
    zipCode: "75011",
    lat: 48.8483,
    lng: 2.3956,
    price: 1350,
    surface: 42,
    rooms: 2,
    bedrooms: 1,
    floor: 5,
    hasElevator: true,
    hasGarden: false,
    dpe: "C",
    images: [
      {
        id: "img13",
        url: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800",
        alt: "Séjour meublé",
        isMain: true,
      },
    ],
    source: "INTERNE",
    createdAt: new Date("2024-01-19"),
  },
];

// Helper function to filter properties
export function filterProperties(
  properties: MockProperty[],
  filters: {
    type?: string;
    status?: string;
    city?: string;
    price?: string;
    surface?: string;
    rooms?: string;
    q?: string;
  }
): MockProperty[] {
  return properties.filter((property) => {
    // Type filter
    if (filters.type && property.type !== filters.type) {
      return false;
    }

    // Status filter
    if (filters.status && property.status !== filters.status) {
      return false;
    }

    // City filter
    if (filters.city && property.city !== filters.city) {
      return false;
    }

    // Price filter
    if (filters.price) {
      const [min, max] = filters.price.split("-").map(Number);
      if (min && property.price < min) return false;
      if (max && property.price > max) return false;
    }

    // Surface filter
    if (filters.surface) {
      const [min, max] = filters.surface.split("-").map(Number);
      if (min && property.surface < min) return false;
      if (max && property.surface > max) return false;
    }

    // Rooms filter
    if (filters.rooms) {
      const minRooms = Number(filters.rooms);
      if (minRooms === 5) {
        if (property.rooms < 5) return false;
      } else {
        if (property.rooms !== minRooms) return false;
      }
    }

    // Search query
    if (filters.q) {
      const query = filters.q.toLowerCase();
      const searchable = `${property.title} ${property.city} ${property.address} ${property.description}`.toLowerCase();
      if (!searchable.includes(query)) return false;
    }

    return true;
  });
}

// Get unique cities
export function getUniqueCities(properties: MockProperty[]): string[] {
  const cities = new Set(properties.map((p) => p.city));
  return Array.from(cities).sort();
}
