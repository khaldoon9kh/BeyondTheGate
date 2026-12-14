import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Inline SVG illustrations in the same style as GateMark: single-weight
 * outline strokes in currentColor, with the dashed gold thread and gold dot
 * as the only accent. No images are downloaded.
 */

const GOLD = "var(--color-accent)";

function Icon({ className, label, children, viewBox = "0 0 64 64" }) {
  return (
    <svg
      viewBox={viewBox}
      className={cn("h-auto shrink-0", className)}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

/** Gold dashed thread, icon scale. */
function Thread({ d, width = 3 }) {
  return <path d={d} stroke={GOLD} strokeWidth={width} strokeDasharray="4 3.5" fill="none" />;
}
function Dot({ cx, cy, r = 3.5 }) {
  return <circle cx={cx} cy={cy} r={r} fill={GOLD} stroke="none" />;
}

/* ---------- How it works ---------- */

export function GateBubbleIcon(p) {
  return (
    <Icon {...p}>
      <path d="M10 58 V30 M42 58 V30 M6 30 H14 M38 30 H46" />
      <path d="M10 33 L20 38 V60 L10 56 M42 33 L32 38 V60 L42 56" />
      <path d="M40 6 H56 a4 4 0 0 1 4 4 V18 a4 4 0 0 1 -4 4 H50 l-5 5 V22 H40 a4 4 0 0 1 -4 -4 V10 a4 4 0 0 1 4 -4 Z" />
      <Thread d="M26 62 C26 54 24 50 26 44" />
      <Dot cx={26} cy={40} />
    </Icon>
  );
}

export function PhoneTickIcon(p) {
  return (
    <Icon {...p}>
      <rect x="18" y="4" width="28" height="56" rx="5" />
      <path d="M28 52 H36" />
      <path d="M24 28 L30 35 L41 20" stroke={GOLD} strokeDasharray="4 3" />
      <Dot cx={32} cy={10} r={2} />
    </Icon>
  );
}

export function SignpostIcon(p) {
  return (
    <Icon {...p}>
      <path d="M32 60 V6" />
      <path d="M32 12 H14 L9 17 L14 22 H32" />
      <path d="M32 26 H50 L55 31 L50 36 H32" />
      <path d="M32 40 H16 L11 45 L16 50 H32" />
      <Thread d="M35 31 H49" />
      <Dot cx={60} cy={31} r={3} />
    </Icon>
  );
}

export function KnotIcon(p) {
  return (
    <Icon {...p}>
      <path d="M4 46 C16 46 24 44 29 38 A12 12 0 1 1 35 38 C40 44 48 46 60 46" />
      <path d="M29 38 L35 42 M35 38 L29 42" stroke={GOLD} />
      <Dot cx={32} cy={40} r={4} />
    </Icon>
  );
}

/* ---------- Figures ---------- */

export function DoorwayIcon(p) {
  return (
    <Icon {...p}>
      <path d="M14 58 V26 a18 18 0 0 1 36 0 V58 M8 58 H56" />
      <Thread d="M32 58 C32 50 30 46 32 40" />
      <Dot cx={32} cy={35} />
    </Icon>
  );
}

export function DocumentIcon(p) {
  return (
    <Icon {...p}>
      <path d="M14 6 H38 L50 18 V58 H14 Z M38 6 V18 H50" />
      <path d="M21 30 H43 M21 38 H43" />
      <Thread d="M21 47 H36" />
      <Dot cx={42} cy={47} r={3} />
    </Icon>
  );
}

export function ShirtIcon(p) {
  return (
    <Icon {...p}>
      <path d="M22 8 L8 16 L12 29 L18 27 V58 H46 V27 L52 29 L56 16 L42 8 C40 15 24 15 22 8 Z" />
      <Thread d="M32 20 V54" />
      <Dot cx={32} cy={15} r={3} />
    </Icon>
  );
}

export function ScalesIcon(p) {
  return (
    <Icon {...p}>
      <path d="M32 14 V56 M20 56 H44" />
      <path d="M12 18 L6 36 M12 18 L18 36 M5 36 H19 a7 6 0 0 1 -14 0 Z" />
      <path d="M52 18 L46 36 M52 18 L58 36 M45 36 H59 a7 6 0 0 1 -14 0 Z" />
      <Thread d="M12 18 H52" />
      <Dot cx={32} cy={10} />
    </Icon>
  );
}

/* ---------- Brands ---------- */

/** Section illustration: a magnifying glass over woven fabric, one gold thread pulled loose. */
export function MagnifierWeave(p) {
  const id = useId().replace(/:/g, "");
  const grid = (step, from, to) => {
    const out = [];
    for (let v = from; v <= to; v += step) out.push(`M${v} ${from} V${to} M${from} ${v} H${to}`);
    return out.join(" ");
  };
  return (
    <Icon {...p} viewBox="0 0 240 240">
      <defs>
        <mask id={`out-${id}`}>
          <rect width="240" height="240" fill="white" />
          <circle cx="140" cy="110" r="58" fill="black" />
        </mask>
        <clipPath id={`in-${id}`}>
          <circle cx="140" cy="110" r="54" />
        </clipPath>
      </defs>
      <g strokeWidth={2} opacity={0.55} mask={`url(#out-${id})`}>
        <path d={grid(16, 28, 188)} />
      </g>
      <rect x="28" y="28" width="160" height="160" rx="4" strokeWidth={4} />
      <g strokeWidth={4} clipPath={`url(#in-${id})`} opacity={0.75}>
        <path d={grid(32, 12, 252)} />
      </g>
      <circle cx="140" cy="110" r="58" strokeWidth={4} />
      <path d="M182 152 L214 184" strokeWidth={10} />
      <path
        d="M108 108 C124 86 150 140 162 112 S150 78 172 82"
        stroke={GOLD}
        strokeWidth={6}
        strokeDasharray="10 8"
      />
      <circle cx="178" cy="82" r="8" fill={GOLD} stroke="none" />
    </Icon>
  );
}

/** Section illustration: round table from above, seats as dots, gold thread looping between them. */
export function Roundtable(p) {
  const seats = 8;
  const c = 120;
  const pt = (deg, r) => {
    const a = (deg * Math.PI) / 180;
    return [c + r * Math.cos(a), c + r * Math.sin(a)].map((n) => n.toFixed(1)).join(" ");
  };
  let d = `M${pt(-22.5, 78)}`;
  for (let i = 0; i < seats; i++) {
    const seat = i * 45;
    d += ` Q${pt(seat, 112)} ${pt(seat + 22.5, 78)}`;
  }
  return (
    <Icon {...p} viewBox="0 0 240 240">
      <circle cx={c} cy={c} r={56} strokeWidth={4} />
      {Array.from({ length: seats }, (_, i) => {
        const [x, y] = pt(i * 45, 94)
          .split(" ")
          .map(Number);
        return <circle key={i} cx={x} cy={y} r={9} strokeWidth={4} />;
      })}
      <path d={d} stroke={GOLD} strokeWidth={6} strokeDasharray="10 8" />
      <circle cx={c} cy={c} r={8} fill={GOLD} stroke="none" />
    </Icon>
  );
}

export function PadlockIcon(p) {
  return (
    <Icon {...p}>
      <rect x="12" y="28" width="40" height="30" rx="5" />
      <path d="M20 28 V19 a12 12 0 0 1 24 0 V28" stroke={GOLD} strokeDasharray="4 3.5" />
      <Dot cx={32} cy={40} r={3.5} />
      <path d="M32 44 V50" />
    </Icon>
  );
}

export function SpoolIcon(p) {
  return (
    <Icon {...p}>
      <rect x="8" y="6" width="38" height="7" rx="3.5" />
      <rect x="8" y="47" width="38" height="7" rx="3.5" />
      <path d="M15 13 V47 M39 13 V47" />
      <path d="M15 20 L39 24 M15 27 L39 31 M15 34 L39 38" strokeWidth={2} />
      <Thread d="M39 38 C50 38 56 44 52 54" />
      <path d="M44 58 H54" stroke={GOLD} />
      <Dot cx={58} cy={58} r={3} />
    </Icon>
  );
}

/* ---------- Workers ---------- */

export function BookletIcon(p) {
  return (
    <Icon {...p}>
      <path d="M32 18 C24 12 13 12 6 14 V52 C13 50 24 50 32 56 C40 50 51 50 58 52 V14 C51 12 40 12 32 18 Z M32 18 V56" />
      <Thread d="M46 6 V30" />
      <Dot cx={46} cy={34} r={3} />
    </Icon>
  );
}

/* ---------- Coming soon ---------- */

export function NeedleIcon(p) {
  return (
    <Icon {...p}>
      <path d="M8 58 L46 16 a5 5 0 0 1 7 7 Z" />
      <path d="M45 21 L49 18" strokeWidth={2} />
      <Thread d="M4 14 C16 8 30 10 40 18" />
      <Dot cx={46} cy={20} r={2.5} />
    </Icon>
  );
}

/* ---------- Connectors ---------- */

/** Thread stitched from one country card into the next, ending in a needle. */
export function CardThread({ className }) {
  return (
    <div className={cn("flex items-center justify-center", className)} aria-hidden>
      <svg
        viewBox="0 0 72 24"
        className="hidden w-20 md:block"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M0 12 H44" stroke={GOLD} strokeWidth={3} strokeDasharray="5 4" />
        <path
          d="M42 9 H66 L72 12 L66 15 H42 a3 3 0 0 1 0 -6 Z"
          stroke="currentColor"
          strokeWidth={2.5}
        />
        <path d="M44 12 H49" stroke="currentColor" strokeWidth={1.5} />
      </svg>
      <svg
        viewBox="0 0 24 72"
        className="h-14 md:hidden"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 0 V44" stroke={GOLD} strokeWidth={3} strokeDasharray="5 4" />
        <path
          d="M9 42 V66 L12 72 L15 66 V42 a3 3 0 0 0 -6 0 Z"
          stroke="currentColor"
          strokeWidth={2.5}
        />
        <path d="M12 44 V49" stroke="currentColor" strokeWidth={1.5} />
      </svg>
    </div>
  );
}

/** Short centred running-stitch divider between homepage sections. */
export function StitchDivider({ className }) {
  return (
    <div className={cn("flex justify-center", className)} aria-hidden>
      <svg viewBox="0 0 120 8" className="w-[120px]" fill="none">
        <path
          d="M2 4 H118"
          stroke={GOLD}
          strokeWidth={3}
          strokeDasharray="10 8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/** Simplified country outlines (from Natural Earth, 100x100 box). Line only, no fill, no flags. */
const COUNTRY_PATHS = {
  pakistan:
    "M81.5 7.6 L85.5 10.5 L87.1 15.4 L96.0 17.9 L90.8 23.2 L84.7 24.2 L76.5 22.6 L73.8 25.3 L75.8 30.9 L77.6 35.1 L82.0 38.3 L77.4 41.9 L77.5 46.4 L72.2 52.8 L68.8 59.2 L63.1 65.8 L56.8 65.3 L50.9 71.9 L54.4 74.8 L55.0 79.6 L58.1 82.8 L59.2 88.2 L47.2 88.2 L43.6 92.4 L39.6 90.8 L38.0 86.3 L33.8 81.5 L23.8 82.7 L15.0 82.8 L7.4 83.7 L9.4 76.3 L17.2 73.1 L16.8 70.2 L14.2 69.2 L14.1 63.6 L8.9 60.8 L6.7 57.0 L4.0 53.7 L13.1 56.9 L18.5 56.0 L21.8 56.8 L22.9 55.4 L26.6 55.9 L33.7 53.3 L33.9 47.9 L36.9 44.4 L40.9 44.4 L41.5 42.6 L45.7 41.8 L47.7 42.4 L49.8 40.6 L49.5 36.8 L51.8 33.0 L55.2 31.4 L53.1 27.2 L58.3 27.4 L59.8 25.1 L59.5 22.7 L62.2 20.1 L61.6 16.9 L60.3 14.2 L63.5 11.5 L69.3 10.2 L75.6 9.4 L78.3 8.3 Z",
  cambodia:
    "M24.1 83.9 L17.0 74.6 L8.1 56.1 L4.0 34.5 L15.2 19.6 L37.8 16.2 L54.1 18.8 L68.6 25.8 L76.5 13.5 L92.0 20.0 L96.0 32.0 L93.8 53.4 L64.5 67.2 L72.2 78.0 L53.8 79.3 L38.7 86.5 Z",
};

/** Small outline map used as a country marker. Stroke follows text colour (navy or cream). */
export function CountryOutline({ slug, className }) {
  const d = COUNTRY_PATHS[slug];
  if (!d) return null;
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn("h-auto shrink-0", className)}
      aria-hidden="true"
      fill="none"
    >
      <path
        d={d}
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
