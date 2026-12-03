import { createFileRoute } from "@tanstack/react-router";
import { PublicSite } from "@/components/site/public-site";
import { defaultContent } from "@/lib/site/content";

const siteUrl = String(import.meta.env.VITE_SITE_URL ?? "").replace(/\/$/, "");
const ogTitle = "Mitra Pronet Media — Cepat. Stabil. Murah.";
const ogDesc =
  "Internet rumah mulai Rp120.000/bulan, gratis pemasangan untuk pemasangan baru. Pesan paket lewat WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mitra Pronet Media — Cepat. Stabil. Murah." },
      {
        name: "description",
        content:
          "Mitra Pronet Media, internet rumah yang cepat, stabil, dan murah. Pesan paket lewat WhatsApp.",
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
