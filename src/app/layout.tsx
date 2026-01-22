import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    default: "Agence Immo - Votre partenaire immobilier à Paris",
    template: "%s | Agence Immo",
  },
  description:
    "Agence immobilière à Paris et en Île-de-France. Achat, vente, location de biens immobiliers. Estimation gratuite et accompagnement personnalisé.",
  keywords: [
    "immobilier",
    "paris",
    "achat",
    "vente",
    "location",
    "appartement",
    "maison",
    "agence immobilière",
  ],
  authors: [{ name: "Agence Immo" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Agence Immo",
    title: "Agence Immo - Votre partenaire immobilier à Paris",
    description:
      "Agence immobilière à Paris et en Île-de-France. Achat, vente, location de biens immobiliers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
