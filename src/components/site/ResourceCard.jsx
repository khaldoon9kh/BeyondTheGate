import { Link } from "react-router";
import { FileText } from "lucide-react";
import { tf, useCountry, useResources } from "@/content/site";
import { Art } from "./Art";

const linkClass = "mt-3 inline-block font-bold text-primary underline underline-offset-4";

/** One resource (report, guide, dashboard…). Used on the Resources page and country pages. */
export function ResourceCard({ resource: r, as: Heading = "h2" }) {
  const country = useCountry(r.country);
  const { comingSoonImage } = useResources();
  return (
    <li className="card-surface flex flex-col p-5">
      <span className="eyebrow">
        <span data-tina-field={tf(country, "name")}>{country?.name}</span> ·{" "}
        <span data-tina-field={tf(r, "type")}>{r.type}</span>
      </span>
      {r.status === "coming-soon" ? (
        <Art src={comingSoonImage} className="mt-4 w-12" />
      ) : (
        <FileText className="mt-4 size-6 text-ink-soft" />
      )}
      <Heading className="mt-2 text-lg" data-tina-field={tf(r, "title")}>
        {r.title}
      </Heading>
      <p className="mt-1 text-sm text-muted-foreground" data-tina-field={tf(r, "description")}>
        {r.description}
      </p>
      <ResourceLink resource={r} />
    </li>
  );
}

function ResourceLink({ resource: r }) {
  if (r.status !== "available") return null;
  const field = tf(r, "linkLabel");
  if (r.to) {
    return (
      <Link to={r.to} className={linkClass} data-tina-field={field}>
        {r.linkLabel}
      </Link>
    );
  }
  if (r.href) {
    return (
      <a
        href={r.href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
        data-tina-field={field}
      >
        {r.linkLabel}
      </a>
    );
  }
  return (
    <p className="mt-3 text-sm font-semibold text-muted-foreground" data-tina-field={tf(r, "href")}>
      [Link to be added]
    </p>
  );
}
