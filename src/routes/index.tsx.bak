import { createFileRoute } from "@tanstack/react-router";
import { PublicSite } from "@/components/site/public-site";
import { defaultContent, waDigits } from "@/lib/site/content";

const siteUrl = String(import.meta.env.VITE_SITE_URL ?? "").replace(/\/$/, "");
const ogTitle = "Mitra Pronet Media — Cepat. Stabil. Murah.";
const ogDesc =
  "Internet rumah mulai Rp120.000/bulan, gratis pemasangan untuk pemasangan baru. Pesan paket lewat WhatsApp.";

const jsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "InternetServiceProvider",
  name: defaultContent.brand.name,
  description: ogDesc,
  ...(siteUrl ? { url: siteUrl, logo: `${siteUrl}/logo.png`, image: `${siteUrl}/og.png` } : {}),
  telephone: `+${waDigits(defaultContent.brand.waNumber)}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Cikeusik",
    addressLocality: "Cikeusik",
    addressRegion: "Banten",
    addressSubregion: "Kabupaten Pandeglang",
    addressCountry: "ID",
  },
  areaServed: "Pandeglang, Banten",
  openingHours: "Mo-Su 08:00-21:00",
});

export const Route = createFileRoute("/")({
  head: () => ({
    scripts: [{ type: "application/ld+json", children: jsonLd }],
    meta: [
      { title: "Mitra Pronet Media — Cepat. Stabil. Murah." },
      {
        name: "description",
        content:
          "Mitra Pronet Media, internet rumah yang cepat, stabil, dan murah di Cikeusik, Pandeglang, Banten. Pesan paket lewat WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "id_ID" },
      { property: "og:site_name", content: "Mitra Pronet Media" },
      { property: "og:title", content: ogTitle },
      { property: "og:description", content: ogDesc },
      ...(siteUrl
        ? [
            { property: "og:url", content: siteUrl },
            { property: "og:image", content: `${siteUrl}/og.png` },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { name: "twitter:card", content: "summary_large_image" },
          ]
        : []),
    ],
  }),
  component: Home,
});

function Home() {
  return <PublicSite site={defaultContent} />;
}
