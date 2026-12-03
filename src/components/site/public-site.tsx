import { useState } from "react";
import {
  BadgeCheck,
  BadgeDollarSign,
  Clock,
  GraduationCap,
  House,
  Laptop,
  MapPin,
  Menu,
  MessageCircle,
  Network,
  Tv,
  Wrench,
  X,
} from "lucide-react";
import { CoverageSection } from "@/components/site/coverage-section";
import { FiberField } from "@/components/site/fiber-field";
import { IntroSplash } from "@/components/site/intro-splash";
import { Mark } from "@/components/site/mark";
import { Reveal } from "@/components/site/reveal";
import {
  formatRp,
  mapsHref,
  mbpsOf,
  orderMessage,
  waHref,
  type PackageItem,
  type SiteContent,
} from "@/lib/site/content";
import { cn } from "@/lib/utils";

const serviceIcons = [House, Laptop, Tv, GraduationCap];
const advantageIcons = [BadgeDollarSign, Wrench, MessageCircle, Network];
const partners = [
  { name: "LNS.NET, PT Lintas Network Solusi", src: "/partners/lns-net.png", width: 346, height: 106 },
  { name: "APJII, Asosiasi Penyelenggara Jasa Internet Indonesia", src: "/partners/apjii.png", width: 600, height: 200 },
];
const nav = [
  { href: "#paket", label: "Paket" },
  { href: "#wilayah", label: "Wilayah" },
  { href: "#layanan", label: "Layanan" },
  { href: "#tentang", label: "Tentang" },
  { href: "#faq", label: "FAQ" },
  { href: "#kontak", label: "Kontak" },
];

export function PublicSite({ site }: { site: SiteContent }) {
  const [open, setOpen] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(true);
  const cs = waHref(site.brand.waNumber, site.brand.waGreeting);
  const maxSpeed = Math.max(...site.packages.map((item) => mbpsOf(item.speed)), 1);

  return (
    <div className="relative">
      <IntroSplash name={site.brand.name} />
      {site.announcement && bannerOpen ? (
        <div className="flex items-center gap-2 bg-signal px-4 py-2 text-sm font-semibold text-ink">
          <p className="flex-1 text-center">{site.announcement}</p>
          <button
            type="button"
            className="focus-ring grid size-7 shrink-0 place-items-center rounded-full hover:bg-ink/10"
            aria-label="Tutup pengumuman"
            onClick={() => setBannerOpen(false)}
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>
      ) : null}
      <header className="sticky top-0 z-40 border-b border-foam/10 bg-ink/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-5 py-3 md:px-8">
          <a href="#beranda" className="focus-ring flex min-w-0 items-center gap-3 rounded-full">
            <BrandLockup site={site} />
          </a>
          <nav className="ml-auto hidden items-center gap-6 lg:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="focus-ring rounded-full text-sm text-mist hover:text-foam">
                {item.label}
              </a>
            ))}
          </nav>
          {cs ? (
            <a className="btn btn-signal focus-ring ml-auto hidden sm:inline-flex lg:ml-4" href={cs} target="_blank" rel="noreferrer">
              <MessageCircle className="size-4" aria-hidden />
              Chat CS
            </a>
          ) : null}
          <button
            type="button"
            className="btn btn-ghost focus-ring ml-auto size-11 px-0 sm:ml-2 lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open ? (
          <nav className="grid gap-1 border-t border-foam/10 px-5 py-3 lg:hidden">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="focus-ring rounded-2xl px-3 py-3 text-base hover:bg-foam/5"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            {cs ? (
              <a className="btn btn-signal mt-2" href={cs} target="_blank" rel="noreferrer">
                <MessageCircle className="size-4" aria-hidden />
                Chat CS
              </a>
            ) : null}
          </nav>
        ) : null}
      </header>

      <main id="beranda">
        <section className="relative overflow-hidden bg-gradient-to-b from-signal/10 to-transparent">
          <FiberField />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="rise text-sm font-medium text-signal">{site.hero.eyebrow}</p>
              <h1 className="rise rise-2 mt-4 font-display text-4xl leading-[1.12] tracking-tight md:text-6xl">
                {site.hero.title}
              </h1>
              <p className="rise rise-3 mt-5 max-w-xl text-lg text-mist">{site.hero.subtitle}</p>
              <p className="rise rise-4 mt-5 inline-flex items-center gap-2 rounded-full border border-signal/30 bg-signal/10 px-3 py-1.5 text-sm font-medium text-signal">
                <BadgeCheck className="size-4" aria-hidden />
                Gratis pemasangan untuk pemasangan baru
              </p>
              <div className="rise rise-4 mt-6 flex flex-col gap-3 sm:flex-row">
                <a className="btn btn-signal" href="#paket">
                  Lihat paket
                </a>
                <a className="btn btn-ghost" href="#wilayah">
                  <MapPin className="size-4" aria-hidden />
                  Cek wilayah
                </a>
              </div>
            </div>
            {site.packages.length > 0 ? (
              <aside className="card rise rise-3 p-5 md:p-6">
                <p className="text-sm text-mist">Kecepatan yang tersedia</p>
                <p className="mt-1 font-display text-2xl tracking-tight">{site.brand.tagline}</p>
                <ul className="mt-6 grid gap-4">
                  {site.packages.map((item) => {
                    const width = Math.max(16, Math.round((mbpsOf(item.speed) / maxSpeed) * 100));
                    return (
                      <li key={item.id}>
                        <div className="mb-2 flex items-baseline justify-between gap-3">
                          <span className="font-medium">{item.name}</span>
                          <span className="font-sans text-lg font-bold text-signal tabular-nums">{item.speed}</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-foam/10">
                          <div
                            className={cn("bar-fill h-full rounded-full bg-signal", item.highlight && "sheen")}
                            style={{ width: `${width}%` }}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </aside>
            ) : null}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal>
            <div className="grid gap-px overflow-hidden rounded-3xl border border-foam/10 bg-foam/10 sm:grid-cols-3 reveal-stagger">
              {site.hero.highlights.map((item, index) => (
                <article key={`${item.value}-${index}`} className="bg-ink px-6 py-7">
                  <p className="font-display text-3xl tracking-tight text-signal">{item.value}</p>
                  <p className="mt-2 text-mist">{item.label}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="paket" className="scroll-mt-24 mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <Reveal>
            <SectionTitle
              kicker="Katalog"
              title="Paket internet rumah"
              text="Gratis pemasangan untuk pemasangan baru. Harga di bawah ini yang dikirim ke WhatsApp, CS Mitra Pronet Media yang membalas."
            />
          </Reveal>
          {site.packages.length === 0 ? (
            <Reveal delay={80}>
              <p className="card mt-8 p-6 text-mist">Paket belum diisi.</p>
            </Reveal>
          ) : (
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {site.packages.map((item, i) => (
                <Reveal key={item.id} delay={i * 90}>
                  <PackageCard site={site} item={item} />
                </Reveal>
              ))}
            </ul>
          )}
        </section>

        <section id="layanan" className="scroll-mt-24 mx-auto max-w-6xl px-5 pb-16 md:px-8 md:pb-24">
          <Reveal>
            <SectionTitle kicker="Pemakaian" title="Dipakai untuk hari-hari biasa" />
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {site.services.map((item, index) => {
              const Icon = serviceIcons[index % serviceIcons.length];
              return (
                <Reveal key={item.id} delay={index * 80}>
                  <li className="card flex gap-4 p-5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-signal/15 text-signal">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display text-xl tracking-tight">{item.title}</h3>
                      <p className="mt-1 text-mist">{item.description}</p>
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </section>

        <section id="tentang" className="scroll-mt-24 border-y border-foam/10">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:px-8 md:py-20">
            <Reveal>
              <div>
                <p className="text-sm font-medium text-signal">Tentang</p>
                <h2 className="mt-2 font-display text-3xl tracking-tight md:text-4xl">{site.brand.name}</h2>
                <p className="mt-4 text-mist">{site.brand.about}</p>
              </div>
            </Reveal>
            <ul className="grid gap-4 sm:grid-cols-2">
              {site.advantages.map((item, index) => {
                const Icon = advantageIcons[index % advantageIcons.length];
                return (
                  <Reveal key={item.id} delay={index * 90}>
                    <li className="card p-5">
                      <Icon className="size-5 text-signal" aria-hidden />
                      <h3 className="mt-4 font-display text-xl tracking-tight">{item.title}</h3>
                      <p className="mt-2 text-sm text-mist">{item.description}</p>
                    </li>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        <Reveal>
          <CoverageSection site={site} />
        </Reveal>

        <section className="mx-auto max-w-6xl px-5 pb-16 md:px-8">
          <Reveal>
            <SectionTitle kicker="Langganan" title="Empat langkah, lalu internet nyala" />
          </Reveal>
          <ol className="mt-8 grid gap-4 md:grid-cols-4">
            {site.steps.map((step, index) => (
              <Reveal key={step.id} delay={index * 90}>
                <li className="card p-5">
                  <span className="font-sans text-3xl font-bold text-sand tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-xl tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-sm text-mist">{step.description}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </section>

        <section id="faq" className="scroll-mt-24 mx-auto max-w-3xl px-5 py-8 md:px-8 md:py-12">
          <Reveal>
            <SectionTitle kicker="FAQ" title="Yang sering ditanyakan" />
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-6 divide-y divide-foam/10 border-y border-foam/10">
              {site.faqs.map((item) => (
                <details key={item.id} className="group py-1">
                  <summary className="focus-ring flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-xl py-3 font-medium">
                    {item.q}
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-foam/15 text-signal transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="pb-4 text-mist">{item.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="kontak" className="scroll-mt-24 px-5 py-16 md:px-8">
          <Reveal>
            <div className="card mx-auto grid max-w-6xl gap-6 px-6 py-10 md:grid-cols-[1.3fr_0.7fr] md:px-10">
              <div>
                <p className="text-sm font-medium text-signal">Customer service</p>
                <h2 className="mt-2 font-display text-4xl tracking-tight">Langsung ke WhatsApp.</h2>
                <p className="mt-3 max-w-xl text-mist">
                  Pesan paket, cek wilayah, atau laporkan gangguan. Tidak perlu aplikasi lain.
                </p>
                {cs ? (
                  <a className="btn btn-signal mt-6" href={cs} target="_blank" rel="noreferrer">
                    <MessageCircle className="size-4" aria-hidden />
                    Chat {site.brand.name}
                  </a>
                ) : (
                  <p className="mt-6 text-sand">Nomor WhatsApp belum diisi.</p>
                )}
              </div>
              <dl className="grid content-start gap-4 text-sm">
                <div>
                  <dt className="text-mist">Jam CS</dt>
                  <dd className="mt-1 text-base">{site.brand.hours}</dd>
                </div>
                {site.brand.address ? (
                  <div>
                    <dt className="text-mist">Alamat</dt>
                    <dd className="mt-1 text-base">
                      {site.brand.address}
                      <a
                        className="focus-ring mt-1 flex w-fit items-center gap-1.5 rounded-full text-sm font-medium text-signal hover:underline"
                        href={mapsHref(site.brand.address)}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <MapPin className="size-4" aria-hidden />
                        Buka di Google Maps
                      </a>
                    </dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-mist">WhatsApp</dt>
                  <dd className="mt-1 text-base tabular-nums">{site.brand.waNumber || "—"}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-foam/10 pb-24">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 text-sm text-mist md:grid-cols-[1.3fr_0.7fr_1.2fr] md:px-8">
          <div>
            <p className="font-display text-lg text-foam">{site.brand.name}</p>
            <p className="mt-1">{site.brand.tagline}</p>
            <p className="mt-3 max-w-xs">Penyedia internet rumah untuk wilayah Pandeglang, Banten.</p>
          </div>
          <nav aria-label="Menu footer">
            <p className="font-medium text-foam">Menu</p>
            <ul className="mt-3 grid gap-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="focus-ring rounded hover:text-foam">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-medium text-foam">Hubungi kami</p>
            <ul className="mt-3 grid gap-3">
              {site.brand.address ? (
                <li className="flex gap-2">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden />
                  <a href={mapsHref(site.brand.address)} target="_blank" rel="noreferrer" className="hover:text-foam">
                    {site.brand.address}
                  </a>
                </li>
              ) : null}
              {cs ? (
                <li className="flex gap-2">
                  <MessageCircle className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden />
                  <a href={cs} target="_blank" rel="noreferrer" className="tabular-nums hover:text-foam">
                    WhatsApp {site.brand.waNumber}
                  </a>
                </li>
              ) : null}
              <li className="flex gap-2">
                <Clock className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden />
                <span>Jam CS: {site.brand.hours}</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mx-auto max-w-6xl border-t border-foam/10 px-5 py-6 md:px-8">
          <p className="text-sm text-mist">Didukung oleh</p>
          <ul className="mt-3 flex flex-wrap items-center gap-3">
            {partners.map((partner) => (
              <li key={partner.src} className="grid h-16 place-items-center rounded-2xl border border-foam/10 bg-white px-4">
                <img
                  src={partner.src}
                  alt={partner.name}
                  width={partner.width}
                  height={partner.height}
                  loading="lazy"
                  className="h-10 w-auto max-w-[11rem] object-contain"
                />
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto max-w-6xl border-t border-foam/10 px-5 pt-6 text-sm text-mist md:px-8">
          © {new Date().getFullYear()} {site.brand.name}. Seluruh hak cipta dilindungi.
        </div>
      </footer>

      {cs ? (
        <a
          href={cs}
          target="_blank"
          rel="noreferrer"
          className="btn btn-signal fixed right-4 bottom-4 z-30 shadow-lg"
        >
          <MessageCircle className="size-4" aria-hidden />
          WhatsApp
        </a>
      ) : null}
    </div>
  );
}

function BrandLockup({ site }: { site: SiteContent }) {
  return (
    <>
      {site.brand.logo ? (
        <img
          src={site.brand.logo}
          alt=""
          width={40}
          height={40}
          className="size-10 shrink-0 rounded-full object-cover"
        />
      ) : (
        <Mark className="size-10 shrink-0" />
      )}
      <span className="min-w-0">
        <span className="block truncate pb-0.5 font-display text-base leading-tight tracking-tight sm:text-lg">{site.brand.name}</span>
        <span className="mt-1 block truncate text-xs text-mist">{site.brand.tagline}</span>
      </span>
    </>
  );
}

function PackageCard({ site, item }: { site: SiteContent; item: PackageItem }) {
  const href = waHref(site.brand.waNumber, orderMessage(site, item));
  return (
    <li className={cn("card flex flex-col p-5", item.highlight && "border-signal/45 bg-signal/8")}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-2xl tracking-tight">{item.name}</h3>
        {item.highlight ? (
          <span className="rounded-full bg-signal px-2.5 py-1 text-xs font-semibold text-ink">Unggulan</span>
        ) : null}
      </div>
      <p className="mt-3 font-sans text-3xl font-bold text-signal tabular-nums">{item.speed}</p>
      <p className="mt-2 font-sans text-2xl font-bold text-sand tabular-nums">
        {formatRp(item.price)}
        <span className="ml-1 font-sans text-sm font-medium text-mist">{item.period}</span>
      </p>
      <ul className="mt-4 grid flex-1 gap-2 text-sm text-mist">
        {item.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      {href ? (
        <a className="btn btn-signal mt-6 w-full" href={href} target="_blank" rel="noreferrer">
          <MessageCircle className="size-4" aria-hidden />
          Pesan via WhatsApp
        </a>
      ) : (
        <p className="mt-6 text-sm text-sand">Nomor WhatsApp belum diisi.</p>
      )}
    </li>
  );
}

function SectionTitle({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-medium text-signal">{kicker}</p>
      <h2 className="mt-2 font-display text-3xl tracking-tight md:text-4xl">{title}</h2>
      {text ? <p className="mt-3 text-mist">{text}</p> : null}
    </div>
  );
}
