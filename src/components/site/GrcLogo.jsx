import grcLogoLight from "@/assets/grc-logo.svg";
import grcLogoDark from "@/assets/grc-logo-dark.png";
import { cn } from "@/lib/utils";

/** Logo files and their natural sizes (used to reserve space before the image loads). */
const LOGOS = {
  // White logo, for dark backgrounds (footer, green panels).
  light: { src: grcLogoLight, width: 155, height: 57 },
  // Forest-green logo, for light backgrounds (header).
  dark: { src: grcLogoDark, width: 680, height: 240 },
};

/** Global Rights Compliance logo. Use variant="light" on dark backgrounds, "dark" on light ones. */
export function GrcLogo({ variant = "light", className }) {
  const logo = LOGOS[variant];
  return (
    <img
      src={logo.src}
      alt="Global Rights Compliance"
      width={logo.width}
      height={logo.height}
      className={cn("w-auto", className)}
    />
  );
}
