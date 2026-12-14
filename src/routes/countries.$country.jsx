import { Link, useParams } from "react-router";
import { useHead } from "@/lib/head";
import { NotFoundComponent } from "./__root";
import { ArrowRight, BarChart3, FileText, MapPin, Scale, Users } from "lucide-react";
import { Art } from "@/components/site/Art";
import { PartnerCard } from "@/components/site/PartnerCard";
import { ResourceCard } from "@/components/site/ResourceCard";
import { DashboardEmbed } from "@/components/site/DashboardEmbed";
import { DASHBOARD_EMBED_URL } from "@/content/links";
import { filterResources, tf, useCountry, useResources } from "@/content/site";

function head(c) {
  const title = `Beyond the Gate in ${c.name}`;
  const description = `${c.summary} Partners, centres and remedy pathways for garment workers in ${c.name}.`;
  return {
    meta: [
      { title: `${c.name} — Beyond the Gate` },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  };
}

export default function CountryPage() {
  const params = useParams();
  const c = useCountry(params.country);
  const { items: resources } = useResources();
  useHead(c ? head(c) : { meta: [] });
  if (!c) return <NotFoundComponent />;
  const countryResources = filterResources(resources, c.slug);
  // The dashboard is only shown on the Pakistan page.
  const showDashboard = c.slug === "pakistan";

  return (
    <>
      <section className="border-b bg-secondary/60">
        <div className="container-page py-10 md:py-16">
          <span
            lang={c.language}
            className="text-lg text-muted-foreground"
            data-tina-field={tf(c, "nativeName")}
          >
            {c.nativeName}
          </span>
          <h1 className="mt-4 flex items-center gap-4 text-h1">
            <Art src={c.outline} className="w-12 md:w-16" field={tf(c, "outline")} />
            <span data-tina-field={tf(c, "name")}>{c.name}</span>
          </h1>
          <p
            className="mt-4 max-w-3xl text-lg text-muted-foreground"
            data-tina-field={tf(c, "context")}
          >
            {c.context}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#resources"
              className="btn btn-outline"
              data-tina-field={tf(c, "resourcesButton")}
            >
              {c.resourcesButton}
            </a>
          </div>
        </div>
      </section>

      {c.figures?.length > 0 && (
        <section className="container-page py-12">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="text-h3" data-tina-field={tf(c, "figuresTitle")}>
              {c.figuresTitle}
            </h2>
            <p className="text-sm text-muted-foreground">
              <span data-tina-field={tf(c, "asOf")}>{c.asOf}</span>{" "}
              <span data-tina-field={tf(c, "figuresAsOf")}>{c.figuresAsOf}</span>
            </p>
          </div>
          <div className="stitch my-5" />
          <dl className="grid gap-6 sm:grid-cols-3">
            {c.figures.map((f, i) => (
              <div key={i}>
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-4xl text-primary" data-tina-field={tf(f, "value")}>
                  {f.value}
                </dd>
                <dd className="mt-1 text-sm text-muted-foreground" data-tina-field={tf(f, "label")}>
                  {f.label}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {showDashboard && (
        <section id="dashboard" className="container-page scroll-mt-20 py-12">
          <div className="flex items-center gap-2">
            <BarChart3 className="size-6 text-ink-soft" />
            <h2 className="text-h3" data-tina-field={tf(c, "dashboardTitle")}>
              {c.dashboardTitle}
            </h2>
          </div>
          <div className="mt-6">
            <DashboardEmbed title={c.dashboardTitle} embedUrl={DASHBOARD_EMBED_URL} />
          </div>
        </section>
      )}

      <section className="container-page grid gap-6 py-12 md:grid-cols-2">
        <div className="card-surface p-6">
          <MapPin className="size-6 text-ink-soft" />
          <h2 className="mt-3 text-h3" data-tina-field={tf(c, "centresHeading")}>
            {c.centresHeading}
          </h2>
          <p className="mt-2 text-muted-foreground" data-tina-field={tf(c, "centresSummary")}>
            {c.centresSummary}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {c.regions.map((r, i) => (
              <li
                key={i}
                className="rounded-full bg-secondary px-3 py-1 text-sm font-semibold"
                data-tina-field={tf(c, "regions", i)}
              >
                {r}
              </li>
            ))}
          </ul>
        </div>

        <div className="card-surface p-6">
          <Users className="size-6 text-ink-soft" />
          <h2 className="mt-3 text-h3" data-tina-field={tf(c, "partnersTitle")}>
            {c.partnersTitle}
          </h2>
          <ul className="mt-4 divide-y">
            {c.partners.map((p, i) => (
              <PartnerCard key={i} partner={p} className="py-3" />
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page py-6">
        <div className="flex items-center gap-2">
          <Scale className="size-6 text-ink-soft" />
          <h2 className="text-h3" data-tina-field={tf(c, "remedyTitle")}>
            {c.remedyTitle}
          </h2>
        </div>
        <p className="mt-2 max-w-2xl text-muted-foreground" data-tina-field={tf(c, "remedyIntro")}>
          {c.remedyIntro}
        </p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {c.remedyPathways.map((r, i) => (
            <li key={i} className="card-surface flex gap-4 p-5">
              <span className="font-display text-2xl text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-lg" data-tina-field={tf(r, "name")}>
                  {r.name}
                </h3>
                <p
                  className="mt-1 text-sm text-muted-foreground"
                  data-tina-field={tf(r, "description")}
                >
                  {r.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {countryResources.length > 0 && (
        <section id="resources" className="container-page scroll-mt-20 py-12">
          <div className="flex items-center gap-2">
            <FileText className="size-6 text-ink-soft" />
            <h2 className="text-h3" data-tina-field={tf(c, "resourcesTitle")}>
              {c.resourcesTitle}
            </h2>
          </div>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {countryResources.map((r) => (
              <ResourceCard key={r.id} resource={r} as="h3" />
            ))}
          </ul>
        </section>
      )}

      <section className="container-page py-6">
        <Link to="/brands" className="inline-flex items-center gap-1 font-semibold underline">
          <span data-tina-field={tf(c, "brandsLink")}>{c.brandsLink}</span>{" "}
          <ArrowRight className="size-4" />
        </Link>
      </section>
    </>
  );
}
