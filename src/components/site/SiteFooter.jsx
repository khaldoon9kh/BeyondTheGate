import { Link } from "react-router";
import { ExternalLink } from "lucide-react";
import { countries } from "@/content/countries";
import { aboutNavItems, GRC_COOKIE_POLICY, GRC_WEBSITE, pageNavItems } from "@/content/navigation";
import { GrcLogo } from "./GrcLogo";

const linkClass = "opacity-85 hover:opacity-100 hover:underline";

function FooterColumn({ title, children }) {
  return (
    <div className="text-sm">
      <p className="mb-2 font-semibold">{title}</p>
      <ul className="flex flex-col gap-2">{children}</ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-primary text-primary-foreground">
      <div className="stitch" />
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-xl">Beyond the Gate</p>
          <p className="mt-3 max-w-sm text-sm opacity-80">
            A community-led grievance mechanism run by Global Rights Compliance with local trade
            unions and labour rights organisations.
          </p>
          <p className="mt-5 text-xs font-semibold opacity-80">A GRC initiative</p>
          <GrcLogo variant="light" className="mt-2 h-10" />
        </div>
        <FooterColumn title="About us">
          {aboutNavItems.map((i) => (
            <li key={i.to}>
              <Link to={i.to} className={linkClass}>
                {i.label}
              </Link>
            </li>
          ))}
        </FooterColumn>
        <FooterColumn title="Explore">
          {pageNavItems.map((i) => (
            <li key={i.to}>
              <Link to={i.to} className={linkClass}>
                {i.label}
              </Link>
            </li>
          ))}
        </FooterColumn>
        <FooterColumn title="Where we work">
          {countries.map((c) => (
            <li key={c.slug}>
              <Link to={`/countries/${c.slug}`} className={linkClass}>
                {c.name} · <span lang={c.language}>{c.nativeName}</span>
              </Link>
            </li>
          ))}
        </FooterColumn>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="container-page flex flex-col gap-3 py-5 text-xs md:flex-row md:items-center md:justify-between">
          <p className="opacity-70">
            © {new Date().getFullYear()} Global Rights Compliance. Beyond the Gate is run with local
            trade unions and labour rights organisations.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>
              <Link to="/privacy" className={linkClass}>
                Privacy notice
              </Link>
            </li>
            <li>
              <a
                href={GRC_COOKIE_POLICY}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 ${linkClass}`}
              >
                Cookie policy <ExternalLink className="size-3" aria-hidden />
              </a>
            </li>
            <li>
              <a
                href={GRC_WEBSITE}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 ${linkClass}`}
              >
                GRC website <ExternalLink className="size-3" aria-hidden />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
