import { asset, tf, useGlobal } from "@/content/site";
import { cn } from "@/lib/utils";

/** Natural sizes of the original logo files (used to reserve space before the image loads). */
const SIZES = {
  // White logo, for dark backgrounds (footer, green panels).
  light: { width: 155, height: 57 },
  // Forest-green logo, for light backgrounds (header).
  dark: { width: 680, height: 240 },
};

/**
 * Global Rights Compliance logo. Use variant="light" on dark backgrounds, "dark" on light ones.
 * The logo files are set in Tina ("Site-wide" → "GRC logo").
 */
export function GrcLogo({ variant = "light", className }) {
  const { logos } = useGlobal();
  const src = logos?.[variant];
  if (!src) return null;
  return (
    <img
      src={asset(src)}
      alt="Global Rights Compliance"
      {...SIZES[variant]}
      className={cn("w-auto", className)}
      data-tina-field={tf(logos, variant)}
    />
  );
}
