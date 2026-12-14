import { ExternalLink, Mail } from "lucide-react";
import { tf, useGlobal } from "@/content/site";

/** A partner organisation with its website and contact links. Used on Partners and country pages. */
export function PartnerCard({ partner: p, className }) {
  const { partnerCard: labels } = useGlobal();
  return (
    <li className={className}>
      <p className="text-lg font-bold" data-tina-field={tf(p, "name")}>
        {p.name}
      </p>
      <p className="mt-1 text-sm text-muted-foreground" data-tina-field={tf(p, "description")}>
        {p.description}
      </p>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <PartnerLink
          href={p.website}
          icon={ExternalLink}
          label={labels.websiteLabel}
          field={tf(p, "website")}
          external
        />
        <PartnerLink
          href={p.contact}
          icon={Mail}
          label={labels.contactLabel}
          field={tf(p, "contact")}
        />
      </div>
    </li>
  );
}

function PartnerLink({ href, icon: Icon, label, field, external }) {
  if (!href) {
    return (
      <span
        className="inline-flex items-center gap-1 text-muted-foreground"
        data-tina-field={field}
      >
        <Icon className="size-4" /> {label}: [Link to be added]
      </span>
    );
  }
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex items-center gap-1 font-semibold underline underline-offset-4"
      data-tina-field={field}
    >
      <Icon className="size-4" /> {label}
    </a>
  );
}
