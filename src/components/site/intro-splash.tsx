import { useEffect, useState, type CSSProperties } from "react";

const HUB = { x: 200, y: 150 };
const nodes = [
  { x: 72, y: 62 },
  { x: 332, y: 58 },
  { x: 358, y: 170 },
  { x: 298, y: 256 },
  { x: 100, y: 250 },
  { x: 42, y: 166 },
];

const idx = (i: number) => ({ "--i": i }) as CSSProperties;

export function IntroSplash({ name }: { name: string }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    try {
      sessionStorage.setItem("mpn-intro", "1");
    } catch {
      /* penyimpanan tidak tersedia, intro tampil lagi saat dimuat ulang */
    }
    const timer = window.setTimeout(() => setDone(true), 3400);
    return () => window.clearTimeout(timer);
  }, []);

  if (done) return null;

  return (
    <div className="intro text-signal" role="presentation" onClick={() => setDone(true)}>
      <div className="flex w-full max-w-sm flex-col items-center px-6">
        <svg viewBox="0 0 400 300" className="w-full" aria-hidden>
          <g fill="none" stroke="currentColor" strokeLinecap="round">
            {nodes.map((n, i) => {
              const next = nodes[(i + 1) % nodes.length];
              return (
                <path
                  key={`m${i}`}
                  className="intro-mesh"
                  style={idx(i)}
                  pathLength={1}
                  d={`M${n.x} ${n.y} L${next.x} ${next.y}`}
                  strokeWidth="1"
                  opacity="0.3"
                />
              );
            })}
            {nodes.map((n, i) => (
              <path
                key={`l${i}`}
                className="intro-line"
                style={idx(i)}
                pathLength={1}
                d={`M${HUB.x} ${HUB.y} L${n.x} ${n.y}`}
                strokeWidth="1.6"
              />
            ))}
          </g>

          {nodes.map((n, i) => (
            <circle
              key={`p${i}`}
              className="intro-packet"
              style={{ ...idx(i), offsetPath: `path("M${HUB.x} ${HUB.y} L${n.x} ${n.y}")` }}
              r="3"
              fill="var(--color-sand)"
            />
          ))}

          {nodes.map((n, i) => (
            <g key={`n${i}`} className="intro-node" style={idx(i)}>
              <circle cx={n.x} cy={n.y} r="10" fill="currentColor" opacity="0.15" />
              <circle cx={n.x} cy={n.y} r="4.5" fill="currentColor" />
            </g>
          ))}

          <circle className="intro-ring" cx={HUB.x} cy={HUB.y} r="34" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle
            className="intro-ring"
            style={{ animationDelay: "0.9s" }}
            cx={HUB.x}
            cy={HUB.y}
            r="34"
            fill="none"
            stroke="var(--color-sand)"
            strokeWidth="1"
          />
          <g className="intro-hub">
            <clipPath id="intro-logo-clip">
              <circle cx={HUB.x} cy={HUB.y} r="32" />
            </clipPath>
            <image
              href="/logo.png"
              x={HUB.x - 32}
              y={HUB.y - 32}
              width="64"
              height="64"
              clipPath="url(#intro-logo-clip)"
            />
          </g>
        </svg>

        <p className="rise mt-2 text-center font-display text-2xl tracking-tight text-foam sm:text-3xl" style={{ animationDelay: "1.1s" }}>
          {name}
        </p>
        <p className="rise mt-1 text-sm text-mist" style={{ animationDelay: "1.3s" }}>
          Menghubungkan ke jaringan
        </p>
        <div className="intro-bar mt-5 h-0.5 w-40 overflow-hidden rounded-full bg-foam/10" aria-hidden>
          <span />
        </div>
      </div>
    </div>
  );
}
