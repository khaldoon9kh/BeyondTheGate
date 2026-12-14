import { useSearchParams } from "react-router";
import { useHead } from "@/lib/head";
import { PageHeader } from "@/components/site/PageHeader";
import { ContactForm } from "@/components/site/ContactForm";

const HEAD = {
  meta: [
    { title: "Contact — Beyond the Gate" },
    {
      name: "description",
      content:
        "Organisational enquiries about founding membership, evidence briefs, partnerships and media for Beyond the Gate.",
    },
    { property: "og:title", content: "Contact Beyond the Gate" },
    {
      property: "og:description",
      content:
        "Get in touch about founding membership, evidence briefs, partnerships or media enquiries.",
    },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ],
};

export default function Contact() {
  useHead(HEAD);
  const [searchParams] = useSearchParams();

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        intro="For brands, buyers, industry bodies, partners and media."
      />

      <section className="container-page max-w-2xl py-10">
        <ContactForm defaultType={searchParams.get("type") ?? undefined} />
      </section>
    </>
  );
}
