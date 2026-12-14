import { Link } from "react-router";
import { ExternalLink } from "lucide-react";
import { useNav } from "@/content/navigation";
import { GRC_COOKIE_POLICY, GRC_WEBSITE } from "@/content/links";
import { tf, useCountries, useGlobal } from "@/content/site";
import { GrcLogo } from "./GrcLogo";

const linkClass = "opacity-85 hover:opacity-100 hover:underline";

function FooterColumn({ title, titleField, children }) {
  return (
    <div className="text-sm">
      <p className="mb-2 font-semibold" data-tina-field={titleField}>
        {title}
      </p>
      <ul className="flex flex-col gap-2">{children}</ul>
    </div>
  );
}

function NavLinks({ items }) {
  return items.map((i) => (
    <li key={i.to}>
      <Link to={i.to} className={linkClass} data-tina-field={tf(i.source, i.field)}>
        {i.label}
      </Link>
    </li>
  ));
}

export function SiteFooter() {
  const { footer } = useGlobal();
  const nav = useNav();
  const countries = useCountries();

  return (
    <footer className="mt-20 bg-primary text-primary-foreground">
      <div className="stitch" />
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-xl" data-tina-field={tf(footer, "siteName")}>
            {footer.siteName}
          </p>
          <p
            className="mt-3 max-w-sm text-sm opacity-80"
            data-tina-field={tf(footer, "description")}
          >
            {footer.description}
          </p>
          <p
            className="mt-5 text-xs font-semibold opacity-80"
            data-tina-field={tf(footer, "initiative")}
          >
            {footer.initiative}
          </p>
          <GrcLogo variant="light" className="mt-2 h-10" />
        </div>
        <FooterColumn title={footer.aboutTitle} titleField={tf(footer, "aboutTitle")}>
          <NavLinks items={nav.about} />
        </FooterColumn>
        <FooterColumn title={footer.exploreTitle} titleField={tf(footer, "exploreTitle")}>
          <NavLinks items={nav.pages} />
        </FooterColumn>
        <FooterColumn title={footer.countriesTitle} titleField={tf(footer, "countriesTitle")}>
          {countries.map((c) => (
            <li key={c.slug}>
              <Link to={`/countries/${c.slug}`} className={linkClass}>
                <span data-tina-field={tf(c, "name")}>{c.name}</span> ·{" "}
                <span lang={c.language} data-tina-field={tf(c, "nativeName")}>
                  {c.nativeName}
                </span>
              </Link>
            </li>
          ))}
        </FooterColumn>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="container-page flex flex-col gap-3 py-5 text-xs md:flex-row md:items-center md:justify-between">
          <p className="opacity-70">
            © {new Date().getFullYear()}{" "}
            <span data-tina-field={tf(footer, "copyright")}>{footer.copyright}</span>
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>
              <Link to="/privacy" className={linkClass} data-tina-field={tf(footer, "privacyLink")}>
                {footer.privacyLink}
              </Link>
            </li>
            <li>
              <a
                href={GRC_COOKIE_POLICY}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 ${linkClass}`}
                data-tina-field={tf(footer, "cookieLink")}
              >
                {footer.cookieLink} <ExternalLink className="size-3" aria-hidden />
              </a>
            </li>
            <li>
              <a
                href={GRC_WEBSITE}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 ${linkClass}`}
                data-tina-field={tf(footer, "grcLink")}
              >
                {footer.grcLink} <ExternalLink className="size-3" aria-hidden />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
