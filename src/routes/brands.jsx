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
import { countries, getCountry } from "@/content/countries";
import { PageHeader } from "@/components/site/PageHeader";
import {
  MagnifierWeave,
  NeedleIcon,
  PadlockIcon,
  Roundtable,
  SpoolIcon,
} from "@/components/site/Illustrations";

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

function ContactButton({ children, founding }) {
  return (
    <Link to={founding ? "/contact?type=founding" : "/contact"} className="btn btn-accent">
      {children} <ArrowRight className="size-4" />
    </Link>
  );
}

const engage = {
  pakistan: [
    "Receive evidence briefs on your sourcing regions",
    "Join the six-monthly brand roundtables",
    "Respond to cases shared with worker consent, and support remediation",
  ],
  cambodia: [
    "Join early dialogue as Worker Centres open with C.CAWDU and CATU",
    "Take part in the first Cambodia brand roundtable",
    "Commit to responding to cases shared with worker consent",
  ],
};

export default function Brands() {
  useHead(HEAD);
  const pk = getCountry("pakistan");
  return (
    <>
      <PageHeader
        eyebrow="For brands, buyers and industry bodies"
        title="See what audits miss"
        intro="Evidence gathered by workers, outside the factory, shows where labour rights violations recur and where remedy stalls. Beyond the Gate turns it into insight you can act on."
        art={<MagnifierWeave className="hidden w-48 text-primary md:block lg:w-56" />}
      >
        <div className="mt-6">
          <ContactButton>Talk to us about your sourcing regions</ContactButton>
        </div>
      </PageHeader>

      <section className="container-page grid gap-6 py-12 md:grid-cols-3">
        {[
          {
            icon: Eye,
            title: "Beyond the audit",
            body: "Workers speak more freely outside the factory gate, away from management. Concerns surface that audits rarely capture.",
          },
          {
            icon: FileStack,
            title: "Patterns, not anecdotes",
            body: "Anonymised, aggregated data shows which issues recur, where, and which remedy pathways are failing.",
          },
          {
            icon: Package,
            title: "Due diligence that responds",
            body: "Evidence supports human rights due diligence and helps you prioritise remediation across your supply chain.",
          },
        ].map((x) => (
          <div key={x.title} className="card-surface p-6">
            <x.icon className="size-6 text-ink-soft" />
            <h2 className="mt-3 text-h4">{x.title}</h2>
            <p className="mt-2 text-muted-foreground">{x.body}</p>
          </div>
        ))}
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="container-page py-12 md:py-16">
          <p className="eyebrow text-highlight">Pakistan</p>
          <h2 className="mt-2 text-h2">What workers reported in Pakistan</h2>
          <dl className="mt-8 grid gap-6 sm:grid-cols-3">
            {pk.figures?.map((f) => (
              <div key={f.label}>
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-4xl text-accent">{f.value}</dd>
                <dd className="mt-1 text-sm opacity-85">{f.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm opacity-75">
            Worker-reported data recorded through MyVox, as of {pk.figuresAsOf}.
          </p>
        </div>
      </section>

      <section id="membership" className="container-page scroll-mt-20 py-12">
        <h2 className="text-h2">Ways to work with us</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="card-surface flex flex-col p-6">
            <h3 className="text-h3">Open to everyone</h3>
            <ul className="mt-4 space-y-3">
              {[
                "Public evidence briefs and reports",
                "Headline data from Pakistan and Cambodia",
                "Responsible sourcing toolkit (coming soon)",
                "Routes to Remedy Guide (coming soon)",
              ].map((i) => (
                <li key={i} className="flex gap-3">
                  <Check className="mt-1 size-5 shrink-0 text-ink-soft" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-6">
              <Link to="/resources" className="btn btn-outline">
                Browse resources <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
          <div className="card-surface relative flex flex-col border-2 border-primary p-6">
            <SpoolIcon className="absolute end-5 top-5 w-14 text-primary" />
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="pe-16 text-h3">Founding members</h3>
              <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-accent-foreground">
                Limited places
              </span>
            </div>
            <p className="mt-3 text-muted-foreground">
              We're inviting a small group of brands to become founding members and shape how
              worker-generated evidence is used across the industry.
            </p>
            <ul className="mt-4 space-y-3">
              {[
                "Tailored evidence briefs on your sourcing regions and suppliers",
                "A seat at the six-monthly brand roundtables",
                "Earlier and more detailed access to anonymised data",
                "A direct channel for cases shared with worker consent, with remediation support and follow-up",
                "A voice in how Beyond the Gate develops",
              ].map((i) => (
                <li key={i} className="flex gap-3">
                  <Check className="mt-1 size-5 shrink-0 text-ink-soft" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted-foreground">
              Membership is by annual fee. Details on request.
            </p>
            <div className="mt-auto pt-6">
              <Link to="/contact?type=founding" className="btn btn-primary">
                Register interest <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y bg-secondary/60">
        <div className="container-page flex flex-col gap-3 py-8 md:flex-row md:items-start md:gap-6">
          <Scale className="size-8 shrink-0 text-ink-soft" />
          <div>
            <h2 className="text-h4">Remedy is never pay-to-play</h2>
            <p className="mt-2 max-w-3xl text-muted-foreground">
              Workers' access to Worker Centres, support and remedy never depends on brand
              membership. Where a worker consents to raising a concern involving any brand's
              supplier, we raise it, whether or not that brand is a member. Public evidence briefs
              are published in full and aren't reviewed or edited by members.
            </p>
          </div>
        </div>
      </section>

      <section className="weave border-y">
        <div className="container-page grid gap-8 py-12 md:grid-cols-2 md:py-16">
          <div>
            <p className="eyebrow">Brand roundtables</p>
            <h2 className="mt-2 text-h2">From evidence to solutions, twice a year</h2>
            <p className="mt-4 text-muted-foreground">
              Every six months we bring brands and buyers together with trade unions and labour
              rights organisations to work through what the evidence is showing. Each roundtable
              covers the issues coming up most often, where remedy is getting stuck, and what brands
              can do about it, whether through supplier engagement, their own purchasing practices
              or joint action. We agree actions and check back on progress at the next session.
            </p>
          </div>
          <div className="flex flex-col gap-6 self-start">
            <Roundtable className="mx-auto w-40 text-primary md:w-52" />
            <div className="card-surface p-6">
              <ul className="space-y-3">
                {[
                  "Findings from the latest worker-generated data",
                  "Discussion of recurring issues and blocked remedy pathways",
                  "Agreed actions, with follow-up at the next roundtable",
                ].map((i) => (
                  <li key={i} className="flex gap-3">
                    <Check className="mt-1 size-5 shrink-0 text-ink-soft" />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="flex gap-3 rounded-lg border-s-4 border-s-primary bg-secondary/70 p-4">
                  <Lock className="mt-0.5 size-5 shrink-0 text-ink-soft" />
                  <div>
                    <p className="font-bold">Confidential</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Held under the Chatham House Rule. No individual worker or case is identified.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 rounded-lg border-s-4 border-s-accent bg-accent/15 p-4">
                  <UserPlus className="mt-0.5 size-5 shrink-0 text-ink-soft" />
                  <div>
                    <p className="font-bold">Who can join</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Open to founding members. During the launch phase we're also inviting brands
                      sourcing from Pakistan and Cambodia to take part ahead of membership.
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
          <PadlockIcon className="w-14 text-primary" />
          <div>
            <h2 className="text-h4">How worker data is protected</h2>
            <p className="mt-2 max-w-3xl text-muted-foreground">
              Workers decide what happens with their information. Brands receive anonymised,
              aggregated evidence. A worker's identity or an individual case is shared only with
              their informed consent, and only where it's safe to do so.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-12">
        <h2 className="text-h2">How to engage</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {countries.map((c) => (
            <div key={c.slug} className="card-surface flex flex-col p-6">
              <h3 className="text-h3">{c.name}</h3>
              <ul className="mt-3 list-disc space-y-1 ps-5 text-muted-foreground">
                {(engage[c.slug] ?? []).map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <Link
                to={`/countries/${c.slug}`}
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold underline"
              >
                About {c.name} <ArrowRight className="size-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page grid gap-6 pb-12 md:grid-cols-[1fr_2fr]">
        <div className="flex items-start gap-3">
          <Handshake className="mt-1 size-6 shrink-0 text-ink-soft" />
          <h2 className="text-h3">Built for human rights due diligence</h2>
        </div>
        <p className="text-muted-foreground">
          The UN Guiding Principles and OECD Guidelines expect companies to identify risks, track
          remediation and listen to affected workers. Mandatory due diligence laws increasingly
          require it too. Beyond the Gate gives you a worker-led source of evidence for all three,
          rather than relying only on audits and supplier self-reporting.
        </p>
      </section>

      <section className="container-page">
        <div className="flex flex-col gap-5 rounded-2xl border-2 border-dashed p-6 sm:flex-row sm:items-start md:p-8">
          <NeedleIcon className="w-16 text-primary" />
          <div>
            <span className="eyebrow">Coming soon</span>
            <h2 className="mt-2 text-h3">Responsible sourcing toolkit</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Practical guidance on using worker-generated evidence in sourcing decisions, supplier
              engagement and remediation, including how your own purchasing practices affect labour
              conditions.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-12">
        <div className="rounded-2xl bg-primary px-6 py-12 text-center text-primary-foreground">
          <h2 className="text-h2">Help shape what comes next</h2>
          <p className="mx-auto mt-3 max-w-xl opacity-85">
            Founding membership is open to a small number of brands sourcing from Pakistan and
            Cambodia.
          </p>
          <div className="mt-6">
            <ContactButton founding>Register interest</ContactButton>
          </div>
        </div>
      </section>
    </>
  );
}
