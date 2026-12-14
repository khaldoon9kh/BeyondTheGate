import { Link } from "react-router";
import { useHead } from "@/lib/head";
import { ArrowRight, Database, Eraser, Languages, ListChecks, Smartphone } from "lucide-react";
import { FourSteps } from "@/components/site/FourSteps";
import { PageHeader } from "@/components/site/PageHeader";

const MYVOX_STEPS = [
  {
    icon: Smartphone,
    title: "Recorded at the Worker Centre",
    body: "Labour monitors receive workers' concerns and enter each one into the MyVox mobile app, with the worker's consent, capturing the details of the case.",
  },
  {
    icon: Eraser,
    title: "Cleaned",
    body: "GRC's data team checks for missing information, corrects entry errors and standardises the terms used.",
  },
  {
    icon: ListChecks,
    title: "Checked",
    body: "Each case is validated to make sure it meets the project's criteria and accurately reflects the violations reported.",
  },
  {
    icon: Languages,
    title: "Translated",
    body: "Where needed, entries are translated so the whole dataset uses one consistent language for analysis and reporting.",
  },
];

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
  return (
    <>
      <PageHeader
        eyebrow="How it works"
        title="From the factory gate to an outcome"
        intro="The same four steps in every country, adapted to each country's laws and remedy mechanisms."
      />

      <section className="container-page py-12 md:py-16">
        <FourSteps />
      </section>

      <section id="myvox" className="container-page scroll-mt-20 py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow mb-2">The MyVox tool</p>
            <h2 className="text-h2">How concerns are recorded</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              MyVox is GRC's documentation and monitoring tool. It has two parts: a mobile app that
              labour monitors use at Worker Centres, and a central platform where the data is
              managed.
            </p>
            <p className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-full bg-highlight px-3 py-1 text-sm font-semibold text-highlight-foreground">
              Bilingual: English · <span lang="ur">اردو</span>
            </p>
            <p className="mt-4 text-muted-foreground">
              Together, these steps produce a reliable dataset that shows patterns in reported
              violations by gender, age and location, and whether and how workers pursued remedy.
            </p>
            <Link to="/dashboard" className="btn btn-primary mt-6">
              Explore the data dashboard <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {MYVOX_STEPS.map((step, i) => (
              <li key={step.title} className="card-surface p-5">
                <div className="flex items-center justify-between">
                  <step.icon className="size-6 text-ink-soft" aria-hidden />
                  <span className="font-display text-2xl text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-3 text-lg">{step.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="container-page grid gap-6 py-12 md:grid-cols-[auto_1fr] md:items-center md:py-16">
          <Database className="size-12 text-accent" />
          <div>
            <h2 className="text-h2">From individual cases to shared evidence</h2>
            <p className="mt-3 max-w-3xl text-lg opacity-90">
              Cases are anonymised and aggregated before they're analysed. Together, the data shows
              where violations recur and where remedy stalls, and that evidence goes to employers,
              governments and international brands so they can act. A worker's identity is only ever
              shared with their informed consent.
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
