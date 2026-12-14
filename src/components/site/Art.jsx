import { asset } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * A decorative drawing or picture from the content (an image path set in Tina).
 * `field` is the click-to-edit marker from tf(). Renders nothing when no image is set.
 */
export function Art({ src, className, field }) {
  if (!src) return null;
  return (
    <img
      src={asset(src)}
      alt=""
      aria-hidden="true"
      className={cn("h-auto shrink-0", className)}
      data-tina-field={field}
    />
  );
}
