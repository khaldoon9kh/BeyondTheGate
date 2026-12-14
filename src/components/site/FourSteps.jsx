import {
  GateBubbleIcon,
  KnotIcon,
  PhoneTickIcon,
  SignpostIcon,
} from "@/components/site/Illustrations";

export const steps = [
  {
    icon: GateBubbleIcon,
    title: "Raise a concern at a centre",
    short: "Worker raises a concern at a centre",
    body: "Workers visit a community-based centre outside the factory, away from management.",
  },
  {
    icon: PhoneTickIcon,
    title: "A trained labour monitor documents it, with the worker's consent",
    short: "Labour Monitor documents it with the worker's consent",
    body: "Labour monitors explain workers' rights and record the concern using GRC's MyVox tool, only with consent.",
  },
  {
    icon: SignpostIcon,
    title: "Referral to the right remedy pathway",
    short: "Worker obtains help regarding the possible remedy routes",
    body: "The labour monitor helps the worker choose the route most likely to work, from workplace grievance processes to state mechanisms.",
  },
  {
    icon: KnotIcon,
    title: "Follow-up until there's an outcome",
    short: "Labour Monitor follows up and records the outcome",
    body: "Labour monitors stay in touch, track progress and step in when remedy stalls.",
  },
];

/** The four steps joined by a gold thread. `compact` shows short titles only (homepage). */
export function FourSteps({ compact = false }) {
  const Heading = compact ? "h3" : "h2";
  return (
    <ol className="relative grid gap-6 md:grid-cols-4 md:gap-4">
      <span aria-hidden className="stitch-v absolute start-10 top-10 bottom-10 md:hidden" />
      <span
        aria-hidden
        className="stitch absolute inset-x-[12.5%] top-10 hidden h-[3px] md:block"
      />
      {steps.map((s, i) => (
        <li key={s.title} className="relative flex items-center gap-4 md:flex-col md:items-center">
          <span className="relative z-10 grid size-20 shrink-0 place-items-center rounded-full border-2 border-primary bg-background text-primary">
            <s.icon className="w-12" />
          </span>
          {compact ? (
            <div className="md:text-center">
              <p className="eyebrow">Step {i + 1}</p>
              <Heading className="mt-1 text-lg">{s.short}</Heading>
            </div>
          ) : (
            <div className="card-surface flex-1 self-stretch p-5">
              <p className="eyebrow">Step {i + 1}</p>
              <Heading className="mt-2 text-h4">{s.title}</Heading>
              <p className="mt-2 text-muted-foreground">{s.body}</p>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
