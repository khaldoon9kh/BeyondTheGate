import grcLogo from "@/assets/grc-logo.svg";
import { Link } from "react-router";
import { useHead } from "@/lib/head";
import { ArrowRight, HandHeart } from "lucide-react";
import { countries } from "@/content/countries";
import { PageHeader } from "@/components/site/PageHeader";
import { CountryOutline } from "@/components/site/Illustrations";
import { PartnerCard } from "@/components/site/PartnerCard";

const HEAD = {
  meta: [
    { title: "Partners — Beyond the Gate" },
    {
      name: "description",
      content:
        "Global Rights Compliance and the trade unions and labour rights organisations running Beyond the Gate.",
    },
    { property: "og:title", content: "Beyond the Gate partners" },
    {
      property: "og:description",
      content:
        "Global Rights Compliance with local unions and labour rights organisations in Pakistan and Cambodia.",
    },
  ],
};

export default function Partners() {
  useHead(HEAD);
  return (
    <>
      <PageHeader
        eyebrow="Partners"
        title="Run with workers' own organisations"
        intro="Beyond the Gate is led by Global Rights Compliance with local trade unions and labour rights organisations."
      />

      <section className="container-page pt-12">
        <div className="card-surface flex gap-3 border-s-4 border-s-accent p-5">
          <HandHeart className="mt-0.5 size-6 shrink-0 text-ink-soft" />
          <div>
            <h2 className="text-h4">Need help with a problem at work?</h2>
            <p className="mt-1 text-muted-foreground">
              Contact one of the trade unions or labour rights organisations below directly. They
              can record your concern safely and support you to reach remedy.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-12">
        <div className="card-surface grid gap-4 p-6 md:grid-cols-[auto_1fr] md:items-center md:p-8">
          <span className="grid place-items-center self-start rounded-xl bg-primary px-5 py-4">
            <img
              src={grcLogo}
              alt="Global Rights Compliance logo"
              width={155}
              height={57}
              className="h-12 w-auto"
            />
          </span>
          <div>
            <h2 className="text-h3">Global Rights Compliance</h2>
            <p className="mt-2 text-muted-foreground">
              Runs Beyond the Gate, trains labour monitors and provides MyVox, the documentation
              tool used to record workers' concerns with consent.
            </p>
          </div>
        </div>
      </section>

      {countries.map((c) => (
        <section key={c.slug} className="container-page py-6">
          <div className="flex items-center gap-3">
            <CountryOutline slug={c.slug} className="w-9 text-primary" />
            <h2 className="text-h3">{c.name}</h2>
          </div>
          <div className="stitch my-4" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.partners.map((p) => (
              <PartnerCard key={p.name} partner={p} className="card-surface p-5" />
            ))}
          </ul>
          <Link
            to={`/countries/${c.slug}`}
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold underline"
          >
            Beyond the Gate in {c.name} <ArrowRight className="size-4" />
          </Link>
        </section>
      ))}
    </>
  );
}
