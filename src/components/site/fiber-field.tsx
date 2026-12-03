import type { CSSProperties } from "react";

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

/** Latar hero: jaringan hub-and-spoke seperti animasi loading awal, tapi berulang terus. */
export function FiberField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute -left-1/4 top-0 h-[70%] w-[60%] rounded-full bg-signal/10 blur-[100px]" />
      <div className="absolute -right-1/4 bottom-0 h-[50%] w-[50%] rounded-full bg-sand/8 blur-[90px]" />

      <div className="absolute left-1/2 top-1/2 w-[135%] -translate-x-1/2 -translate-y-1/2 text-signal opacity-45 lg:left-auto lg:right-[-2%] lg:w-[54%] lg:translate-x-0 lg:opacity-90">
        <svg viewBox="0 0 400 300" className="w-full">
          <g fill="none" stroke="currentColor" strokeLinecap="round">
            {nodes.map((n, i) => {
              const next = nodes[(i + 1) % nodes.length];
              return (
                <path
                  key={`m${i}`}
                  className="net-line net-mesh"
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
                className="net-line"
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
              className="net-packet"
              style={{ ...idx(i), offsetPath: `path("M${HUB.x} ${HUB.y} L${n.x} ${n.y}")` }}
              r="3"
              fill="var(--color-sand)"
            />
          ))}

          {nodes.map((n, i) => (
            <g key={`n${i}`} className="net-node" style={idx(i)}>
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
          <clipPath id="net-logo-clip">
            <circle cx={HUB.x} cy={HUB.y} r="32" />
          </clipPath>
          <image
            href="/logo.png"
            x={HUB.x - 32}
            y={HUB.y - 32}
            width="64"
            height="64"
            clipPath="url(#net-logo-clip)"
          />
        </svg>
      </div>
    </div>
  );
}
