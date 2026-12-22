import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter-tight/index.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/jetbrains-mono/index.css";
import "./globals.css";
import { contact, fr } from "@/data/cv";

export const metadata: Metadata = {
  metadataBase: new URL("https://yasserm.vercel.app"),
  title: fr.metaTitle,
  description: fr.metaDescription,
  openGraph: {
    title: fr.metaTitle,
    description: fr.metaDescription,
    url: "https://yasserm.vercel.app",
    type: "profile",
    locale: "fr_FR",
    images: ["/og.png"],
  },
  twitter: { card: "summary_large_image" },
  alternates: {
    canonical: "/",
    languages: { fr: "/", en: "/en/" },
  },
};

export const viewport: Viewport = {
  themeColor: "#04060c",
  colorScheme: "dark",
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: contact.name,
  url: `${contact.site}/`,
  jobTitle: "Développeur web full-stack",
  sameAs: [contact.github, contact.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        {children}
      </body>
    </html>
  );
}
