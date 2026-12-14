import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { useHead } from "@/lib/head";
import { getCountry } from "@/content/countries";
import { PageHeader } from "@/components/site/PageHeader";
import { DashboardEmbed } from "@/components/site/DashboardEmbed";

const HEAD = {
  meta: [
    { title: "Data dashboard — Beyond the Gate" },
    {
      name: "description",
      content:
        "Anonymised data on labour rights concerns recorded through MyVox at Worker Centres in Pakistan.",
    },
    { property: "og:title", content: "MyVox data dashboard — Beyond the Gate" },
    {
      property: "og:description",
      content: "Anonymised data recorded through MyVox at Worker Centres in Pakistan.",
    },
  ],
};

export default function Dashboard() {
  useHead(HEAD);
  const { dashboard } = getCountry("pakistan");

  return (
    <>
      <PageHeader
        eyebrow="Data dashboard"
        title={dashboard.title}
        intro="Anonymised data on the concerns workers raise at Worker Centres in Pakistan, recorded by labour monitors through MyVox."
      />

      <section className="container-page py-10 md:py-12">
        <DashboardEmbed title={dashboard.title} embedUrl={dashboard.embedUrl} />

        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/how-it-works#myvox" className="btn btn-primary">
            How MyVox works <ArrowRight className="size-4 rtl:rotate-180" />
          </Link>
          <Link to="/countries/pakistan" className="btn btn-outline">
            Beyond the Gate in Pakistan
          </Link>
        </div>
      </section>
    </>
  );
}
