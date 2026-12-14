import { cn } from "@/lib/utils";

/**
 * Decorative stitch lines drawn in code (not editable). The other line drawings are image
 * files in public/uploads/illustrations and are set in Tina.
 */

const GOLD = "var(--color-accent)";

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
