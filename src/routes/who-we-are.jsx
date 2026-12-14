import { Link } from "react-router";
import { ArrowRight, ExternalLink, User } from "lucide-react";
import { useHead } from "@/lib/head";
import { GRC_WEBSITE } from "@/content/links";
import { asset, tf, usePageContent } from "@/content/site";
import { WhoWeAreDocument } from "../../tina/__generated__/types";
import json from "../../content/who-we-are/index.json";
import { PageHeader } from "@/components/site/PageHeader";
import { GrcLogo } from "@/components/site/GrcLogo";

const HEAD = {
  meta: [
    { title: "Who we are — Beyond the Gate" },
    {
      name: "description",
      content:
        "Beyond the Gate is a Global Rights Compliance initiative, run with local trade unions and labour rights organisations.",
    },
    { property: "og:title", content: "Who we are — Beyond the Gate" },
    {
      property: "og:description",
      content: "The Global Rights Compliance team behind Beyond the Gate.",
    },
  ],
};

export default function WhoWeAre() {
  useHead(HEAD);
  const { header, grc, team, buttons } = usePageContent(WhoWeAreDocument, "whoWeAre", json);
  return (
    <>
      <PageHeader content={header} />

      {/* GRC */}
      <section className="container-page py-12">
        <div className="card-surface grid gap-6 p-6 md:grid-cols-[auto_1fr] md:items-center md:p-8">
          <span className="grid place-items-center self-start rounded-xl bg-primary px-5 py-4">
            <GrcLogo variant="light" className="h-12" />
          </span>
          <div>
            <h2 className="text-h3" data-tina-field={tf(grc, "title")}>
              {grc.title}
            </h2>
            <p className="mt-2 text-muted-foreground" data-tina-field={tf(grc, "body")}>
              {grc.body}
            </p>
            <a
              href={GRC_WEBSITE}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 font-semibold underline underline-offset-4"
            >
              <span data-tina-field={tf(grc, "link")}>{grc.link}</span>{" "}
              <ExternalLink className="size-4" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="container-page py-6">
        <h2 className="text-h2" data-tina-field={tf(team, "title")}>
          {team.title}
        </h2>
        <div className="stitch my-5" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {team.members.map((m, i) => (
            <TeamCard key={i} member={m} />
          ))}
        </ul>
      </section>

      {/* Next */}
      <section className="container-page py-12">
        <div className="flex flex-wrap gap-3">
          <Link to="/how-it-works" className="btn btn-primary">
            <span data-tina-field={tf(buttons, "howItWorks")}>{buttons.howItWorks}</span>{" "}
            <ArrowRight className="size-4 rtl:rotate-180" />
          </Link>
          <Link
            to="/partners"
            className="btn btn-outline"
            data-tina-field={tf(buttons, "partners")}
          >
            {buttons.partners}
          </Link>
        </div>
      </section>
    </>
  );
}

function TeamCard({ member: m }) {
  return (
    <li className="card-surface flex flex-col p-5">
      {m.photo ? (
        <img
          src={asset(m.photo)}
          alt=""
          data-tina-field={tf(m, "photo")}
          className="size-24 rounded-full object-cover"
          width={96}
          height={96}
        />
      ) : (
        <span
          aria-hidden
          data-tina-field={tf(m, "photo")}
          className="grid size-24 place-items-center rounded-full border-2 border-dashed text-muted-foreground"
        >
          <User className="size-10" />
        </span>
      )}
      <h3
        data-tina-field={tf(m, "name")}
        className={
          m.name ? "mt-4 text-lg font-bold" : "mt-4 text-lg font-bold text-muted-foreground"
        }
      >
        {m.name || "[Name]"}
      </h3>
      <p className="text-sm font-semibold text-ink-soft" data-tina-field={tf(m, "role")}>
        {m.role || "[Role]"}
      </p>
      <p className="mt-2 text-sm text-muted-foreground" data-tina-field={tf(m, "bio")}>
        {m.bio || "[Short bio]"}
      </p>
    </li>
  );
}
