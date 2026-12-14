import { ExternalLink, Mail } from "lucide-react";

/** A partner organisation with its website and contact links. Used on Partners and country pages. */
export function PartnerCard({ partner: p, className }) {
  return (
    <li className={className}>
      <p className={p.placeholder ? "font-bold text-muted-foreground" : "text-lg font-bold"}>
        {p.placeholder ? `[${p.name}]` : p.name}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <PartnerLink href={p.website} icon={ExternalLink} label="Website" external />
        <PartnerLink href={p.contact} icon={Mail} label="Contact" />
      </div>
    </li>
  );
}

function PartnerLink({ href, icon: Icon, label, external }) {
  if (!href) {
    return (
      <span className="inline-flex items-center gap-1 text-muted-foreground">
        <Icon className="size-4" /> {label}: [Link to be added]
      </span>
    );
  }
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex items-center gap-1 font-semibold underline underline-offset-4"
    >
      <Icon className="size-4" /> {label}
    </a>
  );
}
