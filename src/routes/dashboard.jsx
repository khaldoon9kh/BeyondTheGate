import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { useHead } from "@/lib/head";
import { DASHBOARD_EMBED_URL } from "@/content/links";
import { tf, usePageContent } from "@/content/site";
import { DashboardDocument } from "../../tina/__generated__/types";
import json from "../../content/dashboard/index.json";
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
  const { header, buttons } = usePageContent(DashboardDocument, "dashboard", json);

  return (
    <>
      <PageHeader content={header} />

      <section className="container-page py-10 md:py-12">
        <DashboardEmbed title={header.title} embedUrl={DASHBOARD_EMBED_URL} />

        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/how-it-works#myvox" className="btn btn-primary">
            <span data-tina-field={tf(buttons, "myvox")}>{buttons.myvox}</span>{" "}
            <ArrowRight className="size-4 rtl:rotate-180" />
          </Link>
          <Link
            to="/countries/pakistan"
            className="btn btn-outline"
            data-tina-field={tf(buttons, "country")}
          >
            {buttons.country}
          </Link>
        </div>
      </section>
    </>
  );
}
