import { createFileRoute } from "@tanstack/react-router";
import { PublicSite } from "@/components/site/public-site";
import { getSite } from "@/lib/site/functions";

const siteUrl = String(import.meta.env.VITE_SITE_URL ?? "").replace(/\/$/, "");
const ogTitle = "MitraProNet — Cepat. Stabil. Murah.";
const ogDesc =
  "Internet rumah mulai Rp120.000/bulan, gratis pemasangan untuk pemasangan baru. Pesan paket lewat WhatsApp.";

export const Route = createFileRoute("/")({
  loader: () => getSite(),
  head: () => ({
    meta: [
      { title: "MitraProNet — Cepat. Stabil. Murah." },
      {
        name: "description",
        content:
          "MitraProNet, internet rumah yang cepat, stabil, dan murah. Pesan paket lewat WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "id_ID" },
      { property: "og:site_name", content: "MitraProNet" },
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
  pendingComponent: Pending,
  pendingMs: 400,
});

function Home() {
  const data = Route.useLoaderData();
  return <PublicSite site={data.content} />;
}

function Pending() {
  return (
    <div className="grid min-h-screen place-items-center">
      <p className="font-display text-2xl tracking-tight">MitraProNet</p>
    </div>
  );
}
