import { MapPin, Search } from "lucide-react";
import { waHref, type SiteContent } from "@/lib/site/content";

const dots = [
  { cx: 300, cy: 128, r: 5 },
  { cx: 214, cy: 196, r: 5 },
  { cx: 372, cy: 214, r: 5 },
  { cx: 150, cy: 262, r: 4 },
  { cx: 450, cy: 270, r: 4 },
  { cx: 300, cy: 300, r: 6 },
];

function Radar() {
  return (
    <svg
      viewBox="0 0 600 340"
      className="h-full w-full"
      role="img"
      aria-label="Ilustrasi radar jangkauan jaringan"
    >
      <defs>
        <radialGradient id="radar-fill" cx="50%" cy="100%" r="80%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="radar-sweep" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.5" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
        <clipPath id="radar-clip">
          <rect x="0" y="0" width="600" height="340" />
        </clipPath>
      </defs>
      <g clipPath="url(#radar-clip)" className="text-signal">
        <circle cx="300" cy="340" r="300" fill="url(#radar-fill)" />
        <g fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx="300" cy="340" r="300" opacity="0.35" />
          <circle cx="300" cy="340" r="235" opacity="0.5" strokeWidth="5" />
          <circle cx="300" cy="340" r="170" opacity="0.3" />
          <circle cx="300" cy="340" r="105" opacity="0.5" strokeWidth="2.5" />
          <circle cx="300" cy="340" r="45" opacity="0.7" strokeWidth="2.5" />
        </g>
        <g className="radar-sweep">
          <path d="M300 340 L300 40 A300 300 0 0 1 468 91 Z" fill="url(#radar-sweep)" />
        </g>
        <g fill="currentColor">
          {dots.map((dot, index) => (
            <circle
              key={`${dot.cx}-${dot.cy}`}
              cx={dot.cx}
              cy={dot.cy}
              r={dot.r}
              className="radar-dot"
              style={{ animationDelay: `${index * 0.45}s` }}
            />
          ))}
        </g>
      </g>
    </svg>
  );
}

export function CoverageSection({ site }: { site: SiteContent }) {
  const { coverage } = site;
  const href = waHref(site.brand.waNumber, coverage.waMessage);

  return (
    <section id="wilayah" className="scroll-mt-24 relative overflow-hidden bg-[#eaf2ff]">
      <div className="radar-grid pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-signal uppercase">
            <span className="grid size-5 place-items-center rounded-full bg-signal/20" aria-hidden>
              <span className="size-2.5 rounded-full bg-signal" />
            </span>
            {coverage.eyebrow}
          </p>
          <h2 className="mt-5 font-display text-4xl leading-[1.15] tracking-tight md:text-5xl">
            {coverage.title}
          </h2>
          <p className="mt-5 max-w-xl text-lg text-mist">{coverage.subtitle}</p>
          {href ? (
            <a
              className="btn btn-signal mt-8 h-14 w-full text-base shadow-[0_0_40px_-8px_var(--color-signal)] sm:w-auto sm:px-8"
              href={href}
              target="_blank"
              rel="noreferrer"
            >
              <Search className="size-5" aria-hidden />
              {coverage.buttonLabel}
            </a>
          ) : (
            <p className="mt-8 text-sand">Nomor WhatsApp belum diisi.</p>
          )}
          <p className="mt-6 flex max-w-md items-start gap-3 text-mist">
            <MapPin className="mt-1 size-5 shrink-0 text-signal" aria-hidden />
            <span>{coverage.hint}</span>
          </p>
        </div>
        <div className="mx-auto aspect-[600/340] w-full max-w-xl">
          <Radar />
        </div>
      </div>
    </section>
  );
}
