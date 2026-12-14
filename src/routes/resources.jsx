import { Link, useSearchParams } from "react-router";
import { useHead } from "@/lib/head";
import { countries, getCountry } from "@/content/countries";
import { filterResources, resources } from "@/content/resources";
import { PageHeader } from "@/components/site/PageHeader";
import { ResourceCard } from "@/components/site/ResourceCard";
import { cn } from "@/lib/utils";

function validateSearch(s) {
  return typeof s["country"] === "string" && getCountry(s["country"])
    ? { country: s["country"] }
    : {};
}

const HEAD = {
  meta: [
    { title: "Resources — Beyond the Gate" },
    {
      name: "description",
      content: "Guides, evidence briefs and reports from Beyond the Gate in Pakistan and Cambodia.",
    },
    { property: "og:title", content: "Beyond the Gate resources" },
    {
      property: "og:description",
      content: "Guides, evidence briefs and reports, filterable by country.",
    },
  ],
};

export default function Resources() {
  useHead(HEAD);
  const [searchParams] = useSearchParams();
  const { country } = validateSearch(Object.fromEntries(searchParams));
  const active = country ?? "all";
  const list = filterResources(resources, active);
  const filters = [
    { slug: "all", name: "All countries" },
    ...countries.map((c) => ({ slug: c.slug, name: c.name })),
  ];

  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Evidence and guidance"
        intro="Reports, briefs and guides from each country."
      />
      <section className="container-page py-10">
        <div role="group" aria-label="Filter by country" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <Link
              key={f.slug}
              to={f.slug === "all" ? "/resources" : `/resources?country=${f.slug}`}
              aria-current={active === f.slug ? "true" : undefined}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold",
                active === f.slug
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card hover:border-primary",
              )}
            >
              {f.name}
            </Link>
          ))}
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((r) => (
            <ResourceCard key={r.id} resource={r} />
          ))}
        </ul>
      </section>
    </>
  );
}
