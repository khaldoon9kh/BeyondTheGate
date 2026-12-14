import { tf, useGlobal } from "@/content/site";
import { Art } from "./Art";

/**
 * The four steps joined by a gold thread. `compact` shows short titles only (homepage).
 * Text and icons are edited in Tina ("Site-wide" → "The four steps").
 */
export function FourSteps({ compact = false }) {
  const { steps } = useGlobal();
  const Heading = compact ? "h3" : "h2";
  const stepLabel = (i) => (
    <p className="eyebrow" data-tina-field={tf(steps, "stepLabel")}>
      {steps.stepLabel} {i + 1}
    </p>
  );
  return (
    <ol className="relative grid gap-6 md:grid-cols-4 md:gap-4">
      <span aria-hidden className="stitch-v absolute start-10 top-10 bottom-10 md:hidden" />
      <span
        aria-hidden
        className="stitch absolute inset-x-[12.5%] top-10 hidden h-[3px] md:block"
      />
      {steps.items.map((s, i) => (
        <li key={i} className="relative flex items-center gap-4 md:flex-col md:items-center">
          <span className="relative z-10 grid size-20 shrink-0 place-items-center rounded-full border-2 border-primary bg-background">
            <Art src={s.icon} className="w-12" field={tf(s, "icon")} />
          </span>
          {compact ? (
            <div className="md:text-center">
              {stepLabel(i)}
              <Heading className="mt-1 text-lg" data-tina-field={tf(s, "short")}>
                {s.short}
              </Heading>
            </div>
          ) : (
            <div className="card-surface flex-1 self-stretch p-5">
              {stepLabel(i)}
              <Heading className="mt-2 text-h4" data-tina-field={tf(s, "title")}>
                {s.title}
              </Heading>
              <p className="mt-2 text-muted-foreground" data-tina-field={tf(s, "body")}>
                {s.body}
              </p>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
