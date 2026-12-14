import { useHead } from "@/lib/head";
import { PageHeader } from "@/components/site/PageHeader";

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
  return (
    <>
      <PageHeader eyebrow="Privacy" title="Privacy notice" />
      <section className="container-page py-10">
        <p className="text-lg text-muted-foreground">[Privacy notice to be provided by GRC]</p>
      </section>
    </>
  );
}
