import { Link } from "react-router";
import { useHead } from "@/lib/head";
import {
  ArrowRight,
  Check,
  Lock,
  UserPlus,
  Eye,
  FileStack,
  Handshake,
  Package,
  Scale,
} from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Art } from "@/components/site/Art";
import { tf, useCountries, useCountry, usePageContent } from "@/content/site";
import { BrandsDocument } from "../../tina/__generated__/types";
import json from "../../content/brands/index.json";

const HEAD = {
  meta: [
    { title: "For brands and buyers — Beyond the Gate" },
    {
      name: "description",
      content:
        "Worker-generated evidence on where labour rights violations recur and where remedy stalls. Evidence briefs, brand roundtables and a route to remedy in Pakistan and Cambodia.",
    },
    { property: "og:title", content: "See what audits miss — Beyond the Gate for brands" },
    {
      property: "og:description",
      content:
        "Evidence briefs, six-monthly brand roundtables and a route to remedy, built for human rights due diligence.",
    },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ],
};

/** Icons for the three benefit cards, in order (kept in code). */
const BENEFIT_ICONS = [Eye, FileStack, Package];

function ContactButton({ children, founding, field }) {
  return (
    <Link to={founding ? "/contact?type=founding" : "/contact"} className="btn btn-accent">
      <span data-tina-field={field}>{children}</span> <ArrowRight className="size-4" />
    </Link>
  );
}

/** A list of text lines with check marks. `source[key]` is the list in the content. */
function CheckList({ source, listKey, className = "mt-4 space-y-3" }) {
  return (
    <ul className={className}>
      {(source[listKey] ?? []).map((item, i) => (
        <li key={i} className="flex gap-3">
          <Check className="mt-1 size-5 shrink-0 text-ink-soft" />
          <span data-tina-field={tf(source, listKey, i)}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Brands() {
  useHead(HEAD);
  const page = usePageContent(BrandsDocument, "brands", json);
  const countries = useCountries();
  const pk = useCountry("pakistan");
  const {
    header,
    figures,
    membership: m,
    payToPlay,
    roundtables: rt,
    dataProtection,
    dueDiligence,
    toolkit,
    cta,
  } = page;

  return (
    <>
      <PageHeader
        content={header}
        art={
          <Art
            src={header.image}
            className="hidden w-48 md:block lg:w-56"
            field={tf(header, "image")}
          />
        }
      >
        <div className="mt-6">
          <ContactButton field={tf(header, "button")}>{header.button}</ContactButton>
        </div>
      </PageHeader>

      <section className="container-page grid gap-6 py-12 md:grid-cols-3">
        {page.benefits.map((x, i) => {
          const Icon = BENEFIT_ICONS[i] ?? Eye;
          return (
            <div key={i} className="card-surface p-6">
              <Icon className="size-6 text-ink-soft" />
              <h2 className="mt-3 text-h4" data-tina-field={tf(x, "title")}>
                {x.title}
              </h2>
              <p className="mt-2 text-muted-foreground" data-tina-field={tf(x, "body")}>
                {x.body}
              </p>
            </div>
          );
        })}
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="container-page py-12 md:py-16">
          <p className="eyebrow text-highlight" data-tina-field={tf(figures, "eyebrow")}>
            {figures.eyebrow}
          </p>
          <h2 className="mt-2 text-h2" data-tina-field={tf(figures, "title")}>
            {figures.title}
          </h2>
          <dl className="mt-8 grid gap-6 sm:grid-cols-3">
            {pk?.figures?.map((f, i) => (
              <div key={i}>
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-4xl text-accent" data-tina-field={tf(f, "value")}>
                  {f.value}
                </dd>
                <dd className="mt-1 text-sm opacity-85" data-tina-field={tf(f, "label")}>
                  {f.label}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm opacity-75">
            <span data-tina-field={tf(figures, "note")}>{figures.note}</span>{" "}
            <span data-tina-field={tf(pk, "figuresAsOf")}>{pk?.figuresAsOf}</span>.
          </p>
        </div>
      </section>

      <section id="membership" className="container-page scroll-mt-20 py-12">
        <h2 className="text-h2" data-tina-field={tf(m, "title")}>
          {m.title}
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="card-surface flex flex-col p-6">
            <h3 className="text-h3" data-tina-field={tf(m, "openTitle")}>
              {m.openTitle}
            </h3>
            <CheckList source={m} listKey="openItems" />
            <div className="mt-auto pt-6">
              <Link to="/resources" className="btn btn-outline">
                <span data-tina-field={tf(m, "openButton")}>{m.openButton}</span>{" "}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
          <div className="card-surface relative flex flex-col border-2 border-primary p-6">
            <Art
              src={m.foundingImage}
              className="absolute end-5 top-5 w-14"
              field={tf(m, "foundingImage")}
            />
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="pe-16 text-h3" data-tina-field={tf(m, "foundingTitle")}>
                {m.foundingTitle}
              </h3>
              <span
                className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-accent-foreground"
                data-tina-field={tf(m, "foundingBadge")}
              >
                {m.foundingBadge}
              </span>
            </div>
            <p className="mt-3 text-muted-foreground" data-tina-field={tf(m, "foundingIntro")}>
              {m.foundingIntro}
            </p>
            <CheckList source={m} listKey="foundingItems" />
            <p
              className="mt-5 text-sm text-muted-foreground"
              data-tina-field={tf(m, "foundingFee")}
            >
              {m.foundingFee}
            </p>
            <div className="mt-auto pt-6">
              <Link to="/contact?type=founding" className="btn btn-primary">
                <span data-tina-field={tf(m, "foundingButton")}>{m.foundingButton}</span>{" "}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y bg-secondary/60">
        <div className="container-page flex flex-col gap-3 py-8 md:flex-row md:items-start md:gap-6">
          <Scale className="size-8 shrink-0 text-ink-soft" />
          <div>
            <h2 className="text-h4" data-tina-field={tf(payToPlay, "title")}>
              {payToPlay.title}
            </h2>
            <p
              className="mt-2 max-w-3xl text-muted-foreground"
              data-tina-field={tf(payToPlay, "body")}
            >
              {payToPlay.body}
            </p>
          </div>
        </div>
      </section>

      <section className="weave border-y">
        <div className="container-page grid gap-8 py-12 md:grid-cols-2 md:py-16">
          <div>
            <p className="eyebrow" data-tina-field={tf(rt, "eyebrow")}>
              {rt.eyebrow}
            </p>
            <h2 className="mt-2 text-h2" data-tina-field={tf(rt, "title")}>
              {rt.title}
            </h2>
            <p className="mt-4 text-muted-foreground" data-tina-field={tf(rt, "body")}>
              {rt.body}
            </p>
          </div>
          <div className="flex flex-col gap-6 self-start">
            <Art src={rt.image} className="mx-auto w-40 md:w-52" field={tf(rt, "image")} />
            <div className="card-surface p-6">
              <CheckList source={rt} listKey="items" className="space-y-3" />
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="flex gap-3 rounded-lg border-s-4 border-s-primary bg-secondary/70 p-4">
                  <Lock className="mt-0.5 size-5 shrink-0 text-ink-soft" />
                  <div>
                    <p className="font-bold" data-tina-field={tf(rt, "confidentialTitle")}>
                      {rt.confidentialTitle}
                    </p>
                    <p
                      className="mt-1 text-sm text-muted-foreground"
                      data-tina-field={tf(rt, "confidentialBody")}
                    >
                      {rt.confidentialBody}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 rounded-lg border-s-4 border-s-accent bg-accent/15 p-4">
                  <UserPlus className="mt-0.5 size-5 shrink-0 text-ink-soft" />
                  <div>
                    <p className="font-bold" data-tina-field={tf(rt, "joinTitle")}>
                      {rt.joinTitle}
                    </p>
                    <p
                      className="mt-1 text-sm text-muted-foreground"
                      data-tina-field={tf(rt, "joinBody")}
                    >
                      {rt.joinBody}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b bg-secondary/60">
        <div className="container-page flex flex-col gap-3 py-8 md:flex-row md:items-start md:gap-6">
          <Art src={dataProtection.image} className="w-14" field={tf(dataProtection, "image")} />
          <div>
            <h2 className="text-h4" data-tina-field={tf(dataProtection, "title")}>
              {dataProtection.title}
            </h2>
            <p
              className="mt-2 max-w-3xl text-muted-foreground"
              data-tina-field={tf(dataProtection, "body")}
            >
              {dataProtection.body}
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-12">
        <h2 className="text-h2" data-tina-field={tf(page.engage, "title")}>
          {page.engage.title}
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {countries.map((c) => (
            <div key={c.slug} className="card-surface flex flex-col p-6">
              <h3 className="text-h3" data-tina-field={tf(c, "name")}>
                {c.name}
              </h3>
              <ul className="mt-3 list-disc space-y-1 ps-5 text-muted-foreground">
                {(c.brandsEngage ?? []).map((item, i) => (
                  <li key={i} data-tina-field={tf(c, "brandsEngage", i)}>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to={`/countries/${c.slug}`}
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold underline"
              >
                <span data-tina-field={tf(c, "brandsAboutLink")}>{c.brandsAboutLink}</span>{" "}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page grid gap-6 pb-12 md:grid-cols-[1fr_2fr]">
        <div className="flex items-start gap-3">
          <Handshake className="mt-1 size-6 shrink-0 text-ink-soft" />
          <h2 className="text-h3" data-tina-field={tf(dueDiligence, "title")}>
            {dueDiligence.title}
          </h2>
        </div>
        <p className="text-muted-foreground" data-tina-field={tf(dueDiligence, "body")}>
          {dueDiligence.body}
        </p>
      </section>

      <section className="container-page">
        <div className="flex flex-col gap-5 rounded-2xl border-2 border-dashed p-6 sm:flex-row sm:items-start md:p-8">
          <Art src={toolkit.image} className="w-16" field={tf(toolkit, "image")} />
          <div>
            <span className="eyebrow" data-tina-field={tf(toolkit, "eyebrow")}>
              {toolkit.eyebrow}
            </span>
            <h2 className="mt-2 text-h3" data-tina-field={tf(toolkit, "title")}>
              {toolkit.title}
            </h2>
            <p
              className="mt-2 max-w-2xl text-muted-foreground"
              data-tina-field={tf(toolkit, "body")}
            >
              {toolkit.body}
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-12">
        <div className="rounded-2xl bg-primary px-6 py-12 text-center text-primary-foreground">
          <h2 className="text-h2" data-tina-field={tf(cta, "title")}>
            {cta.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl opacity-85" data-tina-field={tf(cta, "body")}>
            {cta.body}
          </p>
          <div className="mt-6">
            <ContactButton founding field={tf(cta, "button")}>
              {cta.button}
            </ContactButton>
          </div>
        </div>
      </section>
    </>
  );
}
