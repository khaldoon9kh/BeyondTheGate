import { Link } from "react-router";
import { useHead } from "@/lib/head";
import { ArrowRight, Database, Eraser, Languages, ListChecks, Smartphone } from "lucide-react";
import { FourSteps } from "@/components/site/FourSteps";
import { PageHeader } from "@/components/site/PageHeader";
import { tf, usePageContent } from "@/content/site";
import { HowItWorksDocument } from "../../tina/__generated__/types";
import json from "../../content/how-it-works/index.json";

/** Icons for the four MyVox steps, in order (kept in code). */
const MYVOX_ICONS = [Smartphone, Eraser, ListChecks, Languages];

const HEAD = {
  meta: [
    { title: "How it works — Beyond the Gate" },
    {
      name: "description",
      content:
        "Four steps from concern to outcome: raise it at a centre, document with consent, refer to remedy, follow up until resolved.",
    },
    { property: "og:title", content: "How Beyond the Gate works" },
    {
      property: "og:description",
      content:
        "Four steps from a worker's concern to an outcome, and how anonymised data becomes evidence.",
    },
  ],
};

export default function HowItWorks() {
  useHead(HEAD);
  const { header, myvox, evidence } = usePageContent(HowItWorksDocument, "howItWorks", json);
  return (
    <>
      <PageHeader content={header} />

      <section className="container-page py-12 md:py-16">
        <FourSteps />
      </section>

      <section id="myvox" className="container-page scroll-mt-20 py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow mb-2" data-tina-field={tf(myvox, "eyebrow")}>
              {myvox.eyebrow}
            </p>
            <h2 className="text-h2" data-tina-field={tf(myvox, "title")}>
              {myvox.title}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground" data-tina-field={tf(myvox, "intro")}>
              {myvox.intro}
            </p>
            <p className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-full bg-highlight px-3 py-1 text-sm font-semibold text-highlight-foreground">
              <span data-tina-field={tf(myvox, "bilingual")}>{myvox.bilingual}</span>{" "}
              <span lang="ur" data-tina-field={tf(myvox, "bilingualNative")}>
                {myvox.bilingualNative}
              </span>
            </p>
            <p className="mt-4 text-muted-foreground" data-tina-field={tf(myvox, "outro")}>
              {myvox.outro}
            </p>
            <Link to="/dashboard" className="btn btn-primary mt-6">
              <span data-tina-field={tf(myvox, "button")}>{myvox.button}</span>{" "}
              <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {myvox.steps.map((step, i) => {
              const Icon = MYVOX_ICONS[i] ?? Smartphone;
              return (
                <li key={i} className="card-surface p-5">
                  <div className="flex items-center justify-between">
                    <Icon className="size-6 text-ink-soft" aria-hidden />
                    <span className="font-display text-2xl text-primary">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg" data-tina-field={tf(step, "title")}>
                    {step.title}
                  </h3>
                  <p
                    className="mt-1 text-sm text-muted-foreground"
                    data-tina-field={tf(step, "body")}
                  >
                    {step.body}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="container-page grid gap-6 py-12 md:grid-cols-[auto_1fr] md:items-center md:py-16">
          <Database className="size-12 text-accent" />
          <div>
            <h2 className="text-h2" data-tina-field={tf(evidence, "title")}>
              {evidence.title}
            </h2>
            <p className="mt-3 max-w-3xl text-lg opacity-90" data-tina-field={tf(evidence, "body")}>
              {evidence.body}
            </p>
          </div>
        </div>
      </section>

      {/* <section className="container-page py-12 md:py-16">
        <div className="card-surface p-6 md:p-8">
          <h2 className="text-h3">One model, local roots</h2>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            The model is the same in every country. What changes is the law, the remedy mechanisms
            and the partners who run the Worker Centres in Pakistan and Cambodia.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/countries/pakistan" className="btn btn-primary">
              Pakistan <ArrowRight className="size-4" />
            </Link>
            <Link to="/countries/cambodia" className="btn btn-outline">
              Cambodia <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section> */}
    </>
  );
}
