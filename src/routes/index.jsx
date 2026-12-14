import { Link } from "react-router";
import { useHead } from "@/lib/head";
import { ArrowRight, BarChart3, Briefcase, MapPin } from "lucide-react";
import { countries, getCountry } from "@/content/countries";
import { GateMark } from "@/components/site/GateMark";
import {
  CardThread,
  CountryOutline,
  DocumentIcon,
  DoorwayIcon,
  MagnifierWeave,
  ScalesIcon,
  SpoolIcon,
  StitchDivider,
} from "@/components/site/Illustrations";
import { Fragment } from "react";
import { FourSteps } from "@/components/site/FourSteps";
import { ContactForm } from "@/components/site/ContactForm";

const FIGURE_ICONS = [DoorwayIcon, DocumentIcon, ScalesIcon];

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
  const pakistan = getCountry("pakistan");
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-primary-foreground">
        <div className="container-page grid items-center gap-8 py-12 md:grid-cols-[1.4fr_1fr] md:py-20">
          <div>
            <h1 className="text-accent text-display-xl">Beyond the Gate</h1>
            <p className="mt-5 max-w-xl text-lg opacity-90">
              A Global Rights Compliance programme supporting workers to raise concerns, access
              remedy, and build evidence for change.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/how-it-works" className="btn btn-outline">
                How it works
              </Link>
              <Link to="/brands" className="btn btn-outline">
                For brands and buyers
              </Link>
            </div>
          </div>
          <GateMark className="mx-auto max-w-[220px] text-primary-foreground/80 md:max-w-xs" />
        </div>
      </section>

      {/* Explainer */}
      <section className="container-page py-14 md:py-20">
        <div className="grid gap-8 md:grid-cols-2">
          <h2 className="text-h2">How community-based monitoring works.</h2>
          <div className="space-y-4 text-lg text-muted-foreground">
            <p>
              Trained labour monitors at community-based centres help workers understand their
              rights, document concerns with consent using GRC's MyVox tool, refer them to the right
              remedy pathway and follow up until there's an outcome.
            </p>
          </div>
        </div>
        <div className="mt-12">
          <FourSteps compact />
          <div className="mt-8 md:text-center">
            <Link to="/how-it-works" className="btn btn-primary">
              How it works <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* Where we work */}
      <section className="bg-secondary/60 py-14 md:py-20">
        <div className="container-page">
          <p className="eyebrow mb-2">Where we work</p>
          <h2 className="mb-8 text-h2">One model, adapted country by country</h2>
          <div className="grid gap-0 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
            {countries.map((c, idx) => (
              <Fragment key={c.slug}>
                {idx > 0 && <CardThread className="text-primary md:-mx-2" />}
                <Link
                  to={`/countries/${c.slug}`}
                  className="card-surface card-link group flex flex-col p-6"
                >
                  <h3 className="flex items-center gap-3 text-h2">
                    <CountryOutline slug={c.slug} className="w-10 text-primary" />
                    {c.name}
                  </h3>
                  <p className="mt-2 flex items-start gap-2 text-muted-foreground">
                    <MapPin className="mt-1 size-4 shrink-0" />
                    {c.summary}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold">
                    Explore {c.name}{" "}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Figures */}
      {pakistan.figures && (
        <section className="container-page py-14 md:py-20">
          <StitchDivider className="mb-12" />
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="eyebrow mb-2">Pakistan in numbers</p>
              <h2 className="text-h2">What workers have told us</h2>
            </div>
            <p className="text-sm text-muted-foreground">As of {pakistan.figuresAsOf}</p>
          </div>
          <div className="stitch my-6" />
          <dl className="grid gap-x-6 gap-y-8 sm:grid-cols-3">
            {pakistan.figures.map((f, i) => {
              const FigIcon = FIGURE_ICONS[i];
              return (
                <div key={f.label} className="text-center">
                  {FigIcon && <FigIcon className="mx-auto mb-3 w-14 text-primary" />}
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="font-display text-4xl text-primary md:text-5xl">{f.value}</dd>
                  <dd className="mt-1 text-sm text-muted-foreground">{f.label}</dd>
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
            <MagnifierWeave className="mb-6 w-28 text-primary md:w-36" />
            <p className="eyebrow mb-2">For brands and buyers</p>
            <h2 className="text-h2">Evidence from the workers in your supply chain</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Worker-generated evidence can help companies identify recurring labour-rights
              concerns, assess actual and potential adverse human rights impacts, and understand
              barriers to remedy. Beyond the Gate can inform human rights due diligence and
              engagement with workers and their representatives, and support companies in
              considering appropriate responses.
            </p>
            <Link
              to="/brands"
              className="mt-5 inline-flex items-center gap-1 font-semibold underline"
            >
              How brands work with us <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="card-surface relative p-6">
            <SpoolIcon className="absolute end-5 top-5 w-14 text-primary" />
            <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-accent-foreground">
              Limited places
            </span>
            <h3 className="mt-4 text-h3">Become a founding member</h3>
            <p className="mt-2 text-muted-foreground">
              We're inviting a small group of brands to shape how worker-generated evidence is used
              across the industry.
            </p>
            <Link to="/contact?type=founding" className="btn btn-primary mt-5">
              Register interest <ArrowRight className="size-4" />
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
            title="For brands and buyers"
            body="Why worker-generated evidence matters, and how to engage."
          />
          <EntryCard
            to="/resources"
            icon={<BarChart3 className="size-6" />}
            title="Our evidence"
            body="Reports, briefs and guides from each country."
          />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container-page scroll-mt-20 py-14 md:py-20">
        <StitchDivider className="mb-12" />
        <div className="mx-auto max-w-2xl">
          <p className="eyebrow mb-2">Contact</p>
          <h2 className="text-h2">Get in touch</h2>
          <p className="mt-3 mb-8 text-lg text-muted-foreground">
            For brands, buyers, industry bodies, partners and media.
          </p>
          <ContactForm />
        </div>
      </section>
    </>
  );
}

function EntryCard({ to, icon, title, body }) {
  return (
    <Link to={to} className="card-surface card-link group flex flex-col p-6">
      <span className="grid size-11 place-items-center rounded-full bg-accent text-accent-foreground">
        {icon}
      </span>
      <h3 className="mt-4 text-h4">{title}</h3>
      <p className="mt-2 text-muted-foreground">{body}</p>
      <ArrowRight className="mt-auto size-5 pt-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
