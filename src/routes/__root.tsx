import { createRootRoute, HeadContent, Link, Outlet, Scripts } from "@tanstack/react-router";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "MitraProNet" },
      { name: "theme-color", content: "#08141c" },
    ],
    scripts: [
      {
        children:
          "document.documentElement.classList.add('js');try{if(sessionStorage.getItem('mpn-intro'))document.documentElement.classList.add('intro-seen')}catch(e){}",
      },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Syne:wght@600;700;800&display=swap",
      },
    ],
  }),
  notFoundComponent: NotFound,
  component: () => (
    <html lang="id" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-ink font-sans text-foam antialiased">
        <Outlet />
        <Scripts />
      </body>
    </html>
  ),
});

function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="font-display text-6xl text-signal">404</p>
        <h1 className="mt-3 font-display text-2xl tracking-tight">Halaman tidak ditemukan</h1>
        <p className="mt-2 text-mist">Alamat yang Anda buka tidak ada atau sudah dipindah.</p>
        <Link to="/" className="btn btn-signal mt-6">
          Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}
