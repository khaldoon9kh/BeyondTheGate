import { useHead } from "@/lib/head";
import { PageHeader } from "@/components/site/PageHeader";
import { tf, usePageContent } from "@/content/site";
import { PrivacyDocument } from "../../tina/__generated__/types";
import json from "../../content/privacy/index.json";

const HEAD = {
  meta: [
    { title: "Privacy notice — Beyond the Gate" },
    {
      name: "description",
      content: "How Global Rights Compliance handles personal information for Beyond the Gate.",
    },
    { property: "og:title", content: "Beyond the Gate privacy notice" },
    {
      property: "og:description",
      content: "How personal information is handled for Beyond the Gate.",
    },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ],
};

export default function Privacy() {
  useHead(HEAD);
  const page = usePageContent(PrivacyDocument, "privacy", json);
  return (
    <>
      <PageHeader content={page.header} />
      <section className="container-page py-10">
        <p
          className="whitespace-pre-line text-lg text-muted-foreground"
          data-tina-field={tf(page, "body")}
        >
          {page.body}
        </p>
      </section>
    </>
  );
}
