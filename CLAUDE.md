# 🏗️ Spécifications Techniques : Agence Immo Web 2026

Ce document sert de guide de référence pour le développement du site vitrine. Il définit les choix technologiques, l'architecture des données et la stratégie de synchronisation.

---

## 🛠️ Stack Technologique

| Couche | Technologie | Note |
| :--- | :--- | :--- |
| **Framework** | Next.js 15+ (App Router) | Pour le SEO et le rendu hybride (SSR/ISR). |
| **Langage** | TypeScript | Sécurité des données (biens, prix, surfaces). |
| **Style** | Tailwind CSS | Flexibilité totale et performance (pas de CSS inutilisé). |
| **UI Library** | Shadcn/UI | Composants accessibles et design premium. |
| **Base de données** | Supabase (PostgreSQL) | Gestion des annonces, utilisateurs et stockage images. |
| **ORM** | Prisma ou Drizzle | Pour faciliter les requêtes et migrations DB. |

---

## 📂 Architecture des Fichiers

```text
.
├── app/
│   ├── (public)/              # Pages accessibles sans login
│   │   ├── page.tsx           # Landing page + Avis
│   │   ├── annonces/          # /annonces (Liste)
│   │   │   └── [id]/          # /annonces/ref-123 (Détail)
│   │   └── contact/           # Formulaire de contact
│   ├── admin/                 # Dashboard de gestion des biens
│   └── api/
│       ├── sync/              # Webhooks pour Leboncoin/SeLoger
│       └── reviews/           # Proxy pour API Google/Trustpilot
├── components/
│   ├── ads/                   # AdCard, AdGallery, AdFilters
│   ├── reviews/               # ReviewCarousel, StarRating
│   ├── shared/                # Navbar, Footer, CookieBanner
│   └── ui/                    # Boutons, Inputs, Dialogs (Shadcn)
├── lib/
│   ├── supabase/              # Config client Supabase
│   ├── scraping/              # Logique d'extraction (si besoin)
│   └── utils/                 # Formatteurs (ex: formatPrice, m²)
├── types/                     # Interfaces TS (Property, Review)
└── public/                    # Assets, Logos, Fonts
```

---

## 📊 Stratégie de Données

### 1. Centralisation des Biens (Annonces)
* **Source de Vérité :** Base de données PostgreSQL (Supabase). Toutes les annonces (internes ou externes) sont normalisées dans une table `properties`.
* **Pipeline d'Importation :**
    * **Flux XML/JSON :** Un service planifié (Cron Job) interroge les passerelles immobilières (Ubiflow, Hektor, etc.).
    * **Mapping :** Conversion des données hétérogènes vers notre schéma TypeScript `Property`.
    * **Mise à jour (Upsert) :** Les annonces existantes sont mises à jour, les nouvelles insérées, et celles absentes du flux sont marquées comme "Vendu" ou archivées.
* **Média :** Les photos sont optimisées à la volée via le composant `next/image` pour servir du WebP/AVIF.

### 2. Agrégation de la Preuve Sociale (Avis)
* **Google Business API :** Récupération des 5 derniers avis avec note de 4+.
* **Trustpilot Widget :** Intégration iframe ou API selon le niveau de licence.
* **Cache :** Les avis sont stockés en base de données pour garantir un affichage instantané sans dépendre du temps de réponse des APIs tierces.

---

## 🚀 Priorisation & Roadmap (Sprints)

### Sprint 1 : Fondations & Design (P0)
- [ ] Setup projet (Next.js, Tailwind, Shadcn/UI).
- [ ] Création du schéma de base de données (Properties, Agents, Reviews).
- [ ] Intégration de la Landing Page (Hero, Valeurs de l'agence).
- [ ] Déploiement sur Vercel (CI/CD).

### Sprint 2 : Cœur de Métier (P1)
- [ ] Page Liste : Grille d'annonces avec filtres dynamiques (Prix, Ville, Type).
- [ ] Page Détail : Galerie photo, fiche technique (DPE, surface), formulaire de contact.
- [ ] SEO : Génération dynamique des meta-données et du sitemap.

### Sprint 3 : Automatisation & Flux (P1)
- [ ] Développement du script de synchronisation (Ingestion de flux externes).
- [ ] Mise en place du tableau de bord Admin (CRUD pour annonces en propre).
- [ ] Intégration du module d'avis clients.

### Sprint 4 : Expérience Utilisateur (P2)
- [ ] Recherche par carte (Mapbox ou Leaflet).
- [ ] Système de favoris (LocalStorage ou Auth).
- [ ] Optimisation des performances (Score Lighthouse > 90).

---

## 📝 Règles de Code & Standards

### 1. Composants (Atomic Design simplifié)
* **Server Components par défaut :** Toutes les pages et composants de données doivent être des `Server Components` pour maximiser le SEO.
* **Client Components :** Uniquement pour l'interactivité (modales, filtres, carrousels). Marquer avec `"use client"`.

### 2. Typage (TypeScript)
* Aucun usage de `any`.
* Interfaces strictes pour les objets `Property` (ex: `price` est toujours un `number`, `status` est une `enum`).

### 3. Performance & SEO
* **LCP (Largest Contentful Paint) :** Priorité sur l'image de la bannière et la première photo d'annonce.
* **Alt Text :** Obligatoire sur toutes les images de biens immobiliers pour l'accessibilité et Google Images.
* **JSON-LD :** Implémenter le schéma `RealEstateListing` sur chaque page d'annonce.

### 4. Git Flow
* `main` : Code de production stable.
* `develop` : Branche d'intégration.
* `feat/nom-feature` : Branches de travail isolées.

---

## Schéma base de données

### Modèle principal pour les annonces

```text

model Property {
  id          String   @id @default(cuid())
  title       String
  description String   @db.Text
  type        PropertyType // ENUM: APPARTEMENT, MAISON, TERRAIN, COMMERCE
  status      Status       // ENUM: A_VENDRE, A_LOUER, VENDU, SOUS_OFFRE
  
  // Localisation
  address     String
  city        String
  zipCode     String
  lat         Float?
  lng         Float?

  // Caractéristiques
  price       Float
  surface     Float
  rooms       Int
  bedrooms    Int?
  floor       Int?
  hasElevator Boolean  @default(false)
  hasGarden   Boolean  @default(false)
  dpe         String?  // Classe Énergétique (A à G)

  // Médias & Flux
  images      Image[]
  source      String   @default("INTERNE") // ex: "LEBONCOIN", "SELOGER"
  externalRef String?  @unique             // ID de l'annonce sur le site tiers

  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Image {
  id         String   @id @default(cuid())
  url        String
  isMain     Boolean  @default(false)
  propertyId String
  property   Property @relation(fields: [propertyId], references: [id], onDelete: Cascade)
}

enum PropertyType {
  APPARTEMENT
  MAISON
  TERRAIN
  COMMERCE
}

enum Status {
  A_VENDRE
  A_LOUER
  SOUS_OFFRE
  VENDU
}
```

---

## 🔒 Sécurité & Conformité RGPD

### 1. Protection des Données (RGPD)
* **Collecte de Plomb (Leads) :**
    * Tout formulaire (Contact, Demande de visite) doit inclure une case à cocher de consentement explicite.
    * Les données personnelles (Nom, Email, Tel) sont stockées en base uniquement pour la durée nécessaire au traitement (max 2 ans sans interaction).
* **Droit des utilisateurs :** Mise en place d'un endpoint `GET /api/user/export` et `DELETE /api/user/purge` pour respecter le droit à l'oubli.
* **Cookies :** Utilisation d'un bandeau de consentement pour les scripts tiers (Google Analytics, Widgets d'avis).

### 2. Sécurité Applicative
* **Authentification :** Accès à l'interface `/admin` via **Supabase Auth** avec authentification à deux facteurs (2FA) recommandée pour les agents.
* **Validation des données :** Utilisation de la bibliothèque **Zod** pour valider tous les champs des formulaires côté client et côté serveur.
* **Rate Limiting :** * Limitation du nombre d'envois de formulaires par IP (ex: max 3 messages par heure) pour éviter le spam.
    * Protection des routes API via `Upstash` ou middleware Next.js.
* **Sécurité des Images :** Validation des types MIME et scan anti-virus simplifié lors de l'upload de photos de biens immobiliers via le dashboard.

### 3. Protection du Contenu (Anti-Scraping)
* **Obfuscation :** Masquage partiel des numéros de téléphone sur les annonces (nécessite un clic pour afficher).
* **Honey Pot :** Ajout de champs invisibles dans les formulaires de contact pour piéger et bloquer automatiquement les bots de spam.

---

## Informations utiles
**Informations sur l'agence :** Home Provence Sanary, 9 rue Guy Moquet, Sanary sur mer, homeprovencesanary@gmail.com, 04 98 18 17 76
**Couleurs de l'agence :** #02325e, #f5eae4
**Horaires de l'agence :** 
* jeudi	09:00–12:00, 14:00–18:00
* vendredi	09:00–12:00, 14:00–18:00
* samedi	Fermé
* dimanche	Fermé
* lundi	09:00–12:00, 14:00–18:00
* mardi	09:00–12:00, 14:00–18:00
* mercredi	09:00–12:00, 14:00–18:00