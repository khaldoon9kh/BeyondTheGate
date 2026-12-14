import { Link } from "react-router";
import { FileText } from "lucide-react";
import { getCountry } from "@/content/countries";
import { NeedleIcon } from "./Illustrations";

const linkClass = "mt-3 inline-block font-bold text-primary underline underline-offset-4";

/** One resource (report, guide, dashboard…). Used on the Resources page and country pages. */
export function ResourceCard({ resource: r, as: Heading = "h2" }) {
  return (
    <li className="card-surface flex flex-col p-5">
      <span className="eyebrow">
        {getCountry(r.country)?.name} · {r.type}
      </span>
      {r.status === "coming-soon" ? (
        <NeedleIcon className="mt-4 w-12 text-primary" />
      ) : (
        <FileText className="mt-4 size-6 text-ink-soft" />
      )}
      <Heading className="mt-2 text-lg">{r.title}</Heading>
      <p className="mt-1 text-sm text-muted-foreground">{r.description}</p>
      <ResourceLink resource={r} />
    </li>
  );
}

function ResourceLink({ resource: r }) {
  if (r.status !== "available") return null;
  if (r.to) {
    return (
      <Link to={r.to} className={linkClass}>
        View {r.type.toLowerCase()}
      </Link>
    );
  }
  if (r.href) {
    return (
      <a href={r.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
        Download PDF
      </a>
    );
  }
  return <p className="mt-3 text-sm font-semibold text-muted-foreground">[Link to be added]</p>;
}
