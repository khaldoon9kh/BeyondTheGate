import { Link } from "react-router";
import { useHead } from "@/lib/head";
import { ArrowRight, BarChart3, Briefcase, MapPin } from "lucide-react";
import { CardThread, StitchDivider } from "@/components/site/Illustrations";
import { Art } from "@/components/site/Art";
import { Fragment } from "react";
import { FourSteps } from "@/components/site/FourSteps";
import { ContactForm } from "@/components/site/ContactForm";
import { tf, useCountries, useCountry, usePageContent } from "@/content/site";
import { HomeDocument } from "../../tina/__generated__/types";
import json from "../../content/home/index.json";

const HEAD = {
  meta: [
    { title: "Beyond the Gate — a worker-led route to remedy" },
    {
      name: "description",
      content:
        "Garment workers raise concerns safely outside the factory and get support to reach remedy. Proven in Pakistan, now launching in Cambodia.",
    },
    { property: "og:title", content: "Beyond the Gate — a worker-led route to remedy" },
    {
      property: "og:description",
      content:
        "A community-led grievance mechanism for garment workers. Proven in Pakistan, now launching in Cambodia.",
    },
  ],
};

export default function Index() {
  useHead(HEAD);
  const page = usePageContent(HomeDocument, "home", json);
  const countries = useCountries();
  const pakistan = useCountry("pakistan");
  const { hero, explainer, figures, brands, founding, entryCards, contact } = page;

  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-primary-foreground">
        <div className="container-page grid items-center gap-8 py-12 md:grid-cols-[1.4fr_1fr] md:py-20">
          <div>
            <h1 className="text-accent text-display-xl" data-tina-field={tf(hero, "title")}>
              {hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg opacity-90" data-tina-field={tf(hero, "intro")}>
              {hero.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/how-it-works"
                className="btn btn-outline"
                data-tina-field={tf(hero, "howItWorksButton")}
              >
                {hero.howItWorksButton}
              </Link>
              <Link
                to="/brands"
                className="btn btn-outline"
                data-tina-field={tf(hero, "brandsButton")}
              >
                {hero.brandsButton}
              </Link>
            </div>
          </div>
          <Art
            src={hero.image}
            className="mx-auto w-full max-w-[220px] md:max-w-xs"
            field={tf(hero, "image")}
          />
        </div>
      </section>

      {/* Explainer */}
      <section className="container-page py-14 md:py-20">
        <div className="grid gap-8 md:grid-cols-2">
          <h2 className="text-h2" data-tina-field={tf(explainer, "title")}>
            {explainer.title}
          </h2>
          <div className="space-y-4 text-lg text-muted-foreground">
            <p data-tina-field={tf(explainer, "body")}>{explainer.body}</p>
          </div>
        </div>
        <div className="mt-12">
          <FourSteps compact />
          <div className="mt-8 md:text-center">
            <Link to="/how-it-works" className="btn btn-primary">
              <span data-tina-field={tf(explainer, "button")}>{explainer.button}</span>{" "}
              <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* Where we work */}
      <section className="bg-secondary/60 py-14 md:py-20">
        <div className="container-page">
          <p className="eyebrow mb-2" data-tina-field={tf(page.countries, "eyebrow")}>
            {page.countries.eyebrow}
          </p>
          <h2 className="mb-8 text-h2" data-tina-field={tf(page.countries, "title")}>
            {page.countries.title}
          </h2>
          <div className="grid gap-0 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
            {countries.map((c, idx) => (
              <Fragment key={c.slug}>
                {idx > 0 && <CardThread className="text-primary md:-mx-2" />}
                <Link
                  to={`/countries/${c.slug}`}
                  className="card-surface card-link group flex flex-col p-6"
                >
                  <h3 className="flex items-center gap-3 text-h2">
                    <Art src={c.outline} className="w-10" field={tf(c, "outline")} />
                    <span data-tina-field={tf(c, "name")}>{c.name}</span>
                  </h3>
                  <p className="mt-2 flex items-start gap-2 text-muted-foreground">
                    <MapPin className="mt-1 size-4 shrink-0" />
                    <span data-tina-field={tf(c, "summary")}>{c.summary}</span>
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold">
                    <span data-tina-field={tf(c, "homeCardLink")}>{c.homeCardLink}</span>{" "}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Figures */}
      {pakistan?.figures?.length > 0 && (
        <section className="container-page py-14 md:py-20">
          <StitchDivider className="mb-12" />
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="eyebrow mb-2" data-tina-field={tf(figures, "eyebrow")}>
                {figures.eyebrow}
              </p>
              <h2 className="text-h2" data-tina-field={tf(figures, "title")}>
                {figures.title}
              </h2>
            </div>
            <p className="text-sm text-muted-foreground">
              <span data-tina-field={tf(figures, "asOf")}>{figures.asOf}</span>{" "}
              <span data-tina-field={tf(pakistan, "figuresAsOf")}>{pakistan.figuresAsOf}</span>
            </p>
          </div>
          <div className="stitch my-6" />
          <dl className="grid gap-x-6 gap-y-8 sm:grid-cols-3">
            {pakistan.figures.map((f, i) => {
              const icon = figures.icons?.[i];
              return (
                <div key={i} className="text-center">
                  {icon && (
                    <Art src={icon.image} className="mx-auto mb-3 w-14" field={tf(icon, "image")} />
                  )}
                  <dt className="sr-only">{f.label}</dt>
                  <dd
                    className="font-display text-4xl text-primary md:text-5xl"
                    data-tina-field={tf(f, "value")}
                  >
                    {f.value}
                  </dd>
                  <dd
                    className="mt-1 text-sm text-muted-foreground"
                    data-tina-field={tf(f, "label")}
                  >
                    {f.label}
                  </dd>
                </div>
              );
            })}
          </dl>
        </section>
      )}

      {/* Brands */}
      <section className="weave mb-12 border-y">
        <div className="container-page grid items-center gap-8 py-12 md:grid-cols-[1.4fr_1fr] md:py-16">
          <div>
            <Art src={brands.image} className="mb-6 w-28 md:w-36" field={tf(brands, "image")} />
            <p className="eyebrow mb-2" data-tina-field={tf(brands, "eyebrow")}>
              {brands.eyebrow}
            </p>
            <h2 className="text-h2" data-tina-field={tf(brands, "title")}>
              {brands.title}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground" data-tina-field={tf(brands, "body")}>
              {brands.body}
            </p>
            <Link
              to="/brands"
              className="mt-5 inline-flex items-center gap-1 font-semibold underline"
            >
              <span data-tina-field={tf(brands, "link")}>{brands.link}</span>{" "}
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="card-surface relative p-6">
            <Art
              src={founding.image}
              className="absolute end-5 top-5 w-14"
              field={tf(founding, "image")}
            />
            <span
              className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-accent-foreground"
              data-tina-field={tf(founding, "badge")}
            >
              {founding.badge}
            </span>
            <h3 className="mt-4 text-h3" data-tina-field={tf(founding, "title")}>
              {founding.title}
            </h3>
            <p className="mt-2 text-muted-foreground" data-tina-field={tf(founding, "body")}>
              {founding.body}
            </p>
            <Link to="/contact?type=founding" className="btn btn-primary mt-5">
              <span data-tina-field={tf(founding, "button")}>{founding.button}</span>{" "}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Entry cards */}
      <section className="container-page">
        <StitchDivider className="mb-12" />
        <div className="grid gap-4 md:grid-cols-2">
          <EntryCard
            to="/brands"
            icon={<Briefcase className="size-6" />}
            content={entryCards}
            titleKey="brandsTitle"
            bodyKey="brandsBody"
          />
          <EntryCard
            to="/resources"
            icon={<BarChart3 className="size-6" />}
            content={entryCards}
            titleKey="evidenceTitle"
            bodyKey="evidenceBody"
          />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container-page scroll-mt-20 py-14 md:py-20">
        <StitchDivider className="mb-12" />
        <div className="mx-auto max-w-2xl">
          <p className="eyebrow mb-2" data-tina-field={tf(contact, "eyebrow")}>
            {contact.eyebrow}
          </p>
          <h2 className="text-h2" data-tina-field={tf(contact, "title")}>
            {contact.title}
          </h2>
          <p
            className="mt-3 mb-8 text-lg text-muted-foreground"
            data-tina-field={tf(contact, "intro")}
          >
            {contact.intro}
          </p>
          <ContactForm />
        </div>
      </section>
    </>
  );
}

function EntryCard({ to, icon, content, titleKey, bodyKey }) {
  return (
    <Link to={to} className="card-surface card-link group flex flex-col p-6">
      <span className="grid size-11 place-items-center rounded-full bg-accent text-accent-foreground">
        {icon}
      </span>
      <h3 className="mt-4 text-h4" data-tina-field={tf(content, titleKey)}>
        {content[titleKey]}
      </h3>
      <p className="mt-2 text-muted-foreground" data-tina-field={tf(content, bodyKey)}>
        {content[bodyKey]}
      </p>
      <ArrowRight className="mt-auto size-5 pt-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
