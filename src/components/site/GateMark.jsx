import { cn } from "@/lib/utils";

/** Dashes from foreground (y=196) to just short of the horizon, shrinking in length and width. */
const PATH_DASHES = [
  { y1: 196, y2: 182, w: 8 },
  { y1: 170, y2: 158, w: 7 },
  { y1: 148, y2: 138, w: 6 },
  { y1: 129, y2: 121, w: 5 },
  { y1: 113, y2: 107, w: 4 },
  { y1: 101, y2: 96, w: 3.2 },
  { y1: 91, y2: 87, w: 2.5 },
  { y1: 83, y2: 81, w: 2 },
];

/** Lightweight SVG motif: an open gate with a path leading out. No image download. */
export function GateMark({ className }) {
  return (
    <svg viewBox="0 0 240 200" className={cn("h-auto w-full", className)} aria-hidden="true">
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M30 170 V60 M210 170 V60" />
        <path d="M22 60 H48 M192 60 H218" />
        {/* left leaf swung open */}
        <path d="M30 70 L70 92 V176 L30 162" />
        <path d="M43 77 V167 M57 84 V172" />
        {/* right leaf swung open */}
        <path d="M210 70 L170 92 V176 L210 162" />
        <path d="M197 77 V167 M183 84 V172" />
      </g>
      {/* horizon beyond the gate */}
      <path
        d="M102 76 H138"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* straight path narrowing in perspective, dashes shrink towards the far end */}
      <g stroke="var(--color-accent)" strokeLinecap="round">
        {PATH_DASHES.map((d, i) => (
          <line key={i} x1="120" x2="120" y1={d.y1} y2={d.y2} strokeWidth={d.w} />
        ))}
      </g>
      <circle cx="120" cy="72.7" r="3.3" fill="var(--color-accent)" />
    </svg>
  );
}

/** Small version of the gate for the header: fewer, bolder lines so it reads at 32px. */
export function GateIcon({ className }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 27V8M27 27V8" />
        <path d="M5 10l6 3.5V28L5 26M27 10l-6 3.5V28l6-2" />
      </g>
      <path
        d="M16 29v-3M16 22.5v-3M16 16v-3"
        stroke="var(--color-accent)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="16" cy="8" r="2.6" fill="var(--color-accent)" />
    </svg>
  );
}
