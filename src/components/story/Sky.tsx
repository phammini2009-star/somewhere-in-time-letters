import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

/** Deterministic pseudo-random numbers, so the server and the browser draw the same sky. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function makeStars(count: number, seed: number) {
  const rand = seeded(seed);
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: rand() * 104 - 2,
    y: rand() * 104 - 2,
    size: rand() < 0.86 ? 1 + rand() * 1.2 : 2.2 + rand() * 1.4,
    opacity: 0.35 + rand() * 0.6,
    delay: rand() * -8,
    duration: 5 + rand() * 6,
    twinkles: rand() < 0.45,
  }));
}

const farStars = makeStars(90, 7);
const nearStars = makeStars(36, 23);

function StarLayer({ stars, className }: { stars: typeof farStars; className?: string }) {
  return (
    <div className={cn("absolute -inset-[4%]", className)}>
      {stars.map((s) => (
        <span
          key={s.id}
          className={cn("absolute rounded-full bg-starlight", s.twinkles && "animate-twinkle")}
          style={
            {
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.size,
              height: s.size,
              opacity: s.opacity,
              "--o": s.opacity,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
              boxShadow: s.size > 2.2 ? "0 0 8px 1px var(--starlight)" : undefined,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

/** A slow, cinematic night sky. Purely decorative. */
export function Starfield({ shootingStar = false }: { shootingStar?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,oklch(0.42_0.045_245/0.55),transparent_60%),radial-gradient(90%_70%_at_50%_110%,oklch(0.24_0.035_250/0.9),transparent_70%)]" />
      <StarLayer stars={farStars} className="animate-drift" />
      <StarLayer stars={nearStars} className="animate-drift [animation-duration:170s]" />
      {shootingStar && (
        <span className="absolute left-[78%] top-[14%] h-px w-28 animate-shoot bg-linear-to-l from-transparent via-starlight to-cream opacity-0 [animation-delay:5s]" />
      )}
    </div>
  );
}

export function Moon({
  phase = "full",
  className,
}: {
  phase?: "full" | "crescent";
  className?: string;
}) {
  return (
    <div aria-hidden className={cn("relative aspect-square", className)}>
      <div className="absolute -inset-[45%] animate-glow rounded-full bg-[radial-gradient(circle,oklch(0.841_0.045_83.9/0.34),transparent_62%)]" />
      <svg viewBox="0 0 100 100" className="relative size-full">
        <defs>
          <radialGradient id={`moon-${phase}`} cx="38%" cy="34%" r="75%">
            <stop offset="0" stopColor="oklch(0.96 0.02 86)" />
            <stop offset="0.6" stopColor="oklch(0.86 0.04 84)" />
            <stop offset="1" stopColor="oklch(0.72 0.04 80)" />
          </radialGradient>
          <mask id={`mask-${phase}`}>
            <rect width="100" height="100" fill="white" />
            {phase === "crescent" && <circle cx="64" cy="42" r="42" fill="black" />}
          </mask>
        </defs>
        <g mask={`url(#mask-${phase})`}>
          <circle cx="50" cy="50" r="46" fill={`url(#moon-${phase})`} />
          <g fill="oklch(0.6 0.04 78)" opacity="0.28">
            <circle cx="34" cy="38" r="8" />
            <circle cx="60" cy="62" r="11" />
            <circle cx="66" cy="30" r="5" />
            <circle cx="30" cy="66" r="4.5" />
            <circle cx="47" cy="22" r="3" />
            <circle cx="76" cy="50" r="3.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

/** Four-point star used as a small ornament. Inherits the text colour. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={cn("size-3 fill-current", className)}>
      <path d="M12 0c.7 6.6 4.4 10.300 12 12-7.600 1.700-11.300 5.400-12 12-.7-6.600-4.400-10.300-12-12 7.600-1.700 11.300-5.400 12-12z" />
    </svg>
  );
}

const shapes = {
  /** A loose, invented constellation: memories joined by a thin line. */
  wander: {
    viewBox: "0 0 320 120",
    points: [
      [10, 86],
      [62, 52],
      [118, 70],
      [170, 28],
      [226, 46],
      [268, 18],
      [310, 60],
    ],
  },
  dipper: {
    viewBox: "0 0 320 160",
    points: [
      [14, 34],
      [70, 50],
      [120, 44],
      [172, 70],
      [186, 126],
      [262, 132],
      [286, 74],
      [172, 70],
    ],
  },
  orbit: {
    viewBox: "0 0 240 240",
    points: [
      [34, 170],
      [78, 96],
      [140, 120],
      [196, 52],
      [214, 150],
      [140, 120],
    ],
  },
} as const;

export function Constellation({
  shape = "wander",
  className,
}: {
  shape?: keyof typeof shapes;
  className?: string;
}) {
  const { viewBox, points } = shapes[shape];
  return (
    <svg aria-hidden viewBox={viewBox} className={cn("overflow-visible text-starlight", className)} fill="none">
      {shape === "orbit" && (
        <g stroke="currentColor" strokeWidth="0.6" opacity="0.5">
          <ellipse cx="120" cy="120" rx="112" ry="46" transform="rotate(-24 120 120)" strokeDasharray="2 5" />
          <ellipse cx="120" cy="120" rx="78" ry="78" strokeDasharray="1 6" />
        </g>
      )}
      <polyline
        points={points.map((p) => p.join(",")).join(" ")}
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.7"
      />
      {points.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i % 3 === 0 ? 3 : 2} fill="currentColor" />
          <circle cx={x} cy={y} r={i % 3 === 0 ? 7 : 5} fill="currentColor" opacity="0.18" />
        </g>
      ))}
    </svg>
  );
}
