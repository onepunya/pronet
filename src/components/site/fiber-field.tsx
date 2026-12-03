import type { CSSProperties } from "react";

export function FiberField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* Soft radial glows like ISP hero backgrounds */}
      <div className="absolute -left-1/4 top-0 h-[70%] w-[60%] rounded-full bg-signal/10 blur-[100px]" />
      <div className="absolute -right-1/4 bottom-0 h-[50%] w-[50%] rounded-full bg-sand/8 blur-[90px]" />
      <div className="absolute left-1/2 top-1/3 h-40 w-40 -translate-x-1/2 rounded-full bg-signal/15 blur-[60px] fiber-pulse" />

      {/* Grid overlay */}
      <div className="fiber-grid absolute inset-0 opacity-[0.35]" />

      <svg
        className="fiber-mask absolute inset-0 h-full w-full text-signal"
        viewBox="0 0 800 480"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="fiber-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
            <stop offset="40%" stopColor="currentColor" stopOpacity="0.9" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.15" />
          </linearGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Network mesh lines */}
        <g fill="none" stroke="url(#fiber-grad)" strokeWidth="1.2" strokeLinecap="round">
          <path className="fiber-dash" d="M-40 380 C 140 30, 420 10, 860 260" />
          <path className="fiber-dash fiber-dash-slow" d="M-30 440 C 200 100, 500 70, 880 320" opacity="0.55" />
          <path className="fiber-dash fiber-dash-mid" d="M40 300 C 180 220, 320 280, 480 200" opacity="0.5" />
          <path className="fiber-dash" d="M480 200 C 600 160, 700 220, 860 140" opacity="0.4" />
          <path className="fiber-dash fiber-dash-slow" d="M100 120 C 250 180, 400 80, 550 150" opacity="0.35" />
          <path className="fiber-dash fiber-dash-mid" d="M200 400 C 350 340, 500 380, 700 300" opacity="0.3" />
          <path d="M60 250 L 180 180 L 280 240 L 400 160 L 520 230 L 640 170 L 780 210" opacity="0.22" strokeWidth="1" />
        </g>

        {/* Connection nodes */}
        <g filter="url(#glow)">
          <circle className="fiber-node" cx="180" cy="180" r="4" fill="currentColor" />
          <circle className="fiber-node fiber-node-delay" cx="280" cy="240" r="3.2" fill="currentColor" opacity="0.85" />
          <circle className="fiber-node" cx="400" cy="160" r="5" fill="currentColor" />
          <circle className="fiber-node fiber-node-delay" cx="520" cy="230" r="3.5" fill="currentColor" opacity="0.75" />
          <circle className="fiber-node" cx="640" cy="170" r="4" fill="currentColor" opacity="0.9" />
          <circle className="fiber-node fiber-node-delay" cx="470" cy="214" r="6.5" fill="var(--color-sand)" />
          <circle className="fiber-node" cx="210" cy="168" r="3" fill="currentColor" opacity="0.7" />
          <circle className="fiber-node fiber-node-delay" cx="610" cy="206" r="3.5" fill="currentColor" opacity="0.65" />
        </g>

        {/* Outer rings on main hub */}
        <circle cx="470" cy="214" r="14" fill="none" stroke="var(--color-sand)" strokeWidth="1" opacity="0.35" className="fiber-ring" />
        <circle cx="470" cy="214" r="24" fill="none" stroke="var(--color-signal)" strokeWidth="0.8" opacity="0.2" className="fiber-ring fiber-ring-slow" />
      </svg>

      {/* Floating particles */}
      <div className="fiber-particles absolute inset-0">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="fiber-particle absolute rounded-full bg-signal"
            style={
              {
                "--x": `${8 + ((i * 17) % 84)}%`,
                "--y": `${12 + ((i * 23) % 70)}%`,
                "--s": `${1.5 + (i % 3)}px`,
                "--d": `${4 + (i % 7) * 1.2}s`,
                "--delay": `${(i * 0.4) % 5}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
