import { defineConfig } from "tinacms";

/**
 * TinaCMS setup: what can be edited, and how it appears in the editor at /admin.
 *
 * The site's text and images live in /content as one JSON file per page (plus "global" for the
 * header, footer, menu, contact form and the four steps, and one file per country).
 *
 * Deliberately NOT editable (kept in code): page titles/descriptions for search engines, image
 * alt text, the 404 and error pages, the Power BI dashboard address and the GRC website /
 * cookie policy links.
 *
 * Lists have a fixed number of items: editors can change the text of each item but cannot add
 * or remove items, and cannot create or delete pages.
 */

// GitHub Pages serves the site from a sub-folder (e.g. /BeyondTheGate/). Set by the deploy
// workflow; empty when running locally.
const basePath = (process.env.TINA_PUBLIC_BASE_PATH || "").replace(/^\/|\/$/g, "");

/* ---------- Field helpers ---------- */

const text = (name, label, description) => ({ type: "string", name, label, description });
const longText = (name, label, description) => ({
  ...text(name, label, description),
  ui: { component: "textarea" },
});
const image = (name, label = "Image", description) => ({
  type: "image",
  name,
  label,
  description: description ?? "Line drawing or picture. SVG, PNG or JPG.",
});
const link = (name, label, description) => ({
  ...text(name, label, description ?? "A web address (https://…), mailto:… or tel:…"),
});
const hidden = (name) => ({ type: "string", name, label: name, ui: { component: "hidden" } });
const group = (name, label, fields) => ({ type: "object", name, label, fields });

/** A list of plain text lines with a fixed number of items. */
const textList = (name, label, count) => ({
  type: "string",
  name,
  label,
  list: true,
  ui: { min: count, max: count },
});

/** A list of groups with a fixed number of items. `title` names the field used as each item's label. */
const groupList = (name, label, count, fields, title = fields[0].name) => ({
  type: "object",
  name,
  label,
  list: true,
  ui: {
    min: count,
    max: count,
    itemProps: (item) => ({ label: item?.[title] || label }),
  },
  fields,
});

const header = (extra = []) =>
  group("header", "Page header", [
    text("eyebrow", "Small heading above the title"),
    text("title", "Title"),
    longText("intro", "Introduction"),
    ...extra,
  ]);

/* ---------- Collections ---------- */

/** One editable document (content/<dir>/index.json). It can't be created, renamed or deleted. */
function page(name, label, dir, route, fields) {
  return {
    name,
    label,
    path: `content/${dir}`,
    format: "json",
    match: { include: "index" },
    ui: {
      allowedActions: {
        create: false,
        delete: false,
        createFolder: false,
        createNestedFolder: false,
      },
      router: () => route,
    },
    fields,
  };
}

const globalCollection = page("global", "Site-wide (header, footer, menu, form)", "global", "/", [
  group("header", "Header", [
    text("siteName", "Site name"),
    text("tagline", "Line under the site name"),
    text("foundingButton", "Founding members button"),
  ]),
  group("logos", "GRC logo", [
    image("dark", "Logo for light backgrounds (header)", "PNG or SVG, ideally about 680 × 240."),
    image("light", "Logo for dark backgrounds (footer, green panels)", "White logo, PNG or SVG."),
  ]),
  group("nav", "Menu labels", [
    text("aboutUs", "About us (dropdown)"),
    text("whoWeAre", "Who we are"),
    text("howItWorks", "How it works"),
    text("partners", "Partners"),
    text("brands", "Brands"),
    text("resources", "Resources"),
    text("dashboard", "Data dashboard"),
    text("contact", "Contact"),
  ]),
  group("footer", "Footer", [
    text("siteName", "Site name"),
    longText("description", "Description"),
    text("initiative", "Line above the logo"),
    text("aboutTitle", "About us column title"),
    text("exploreTitle", "Explore column title"),
    text("countriesTitle", "Countries column title"),
    longText("copyright", "Copyright line", "Shown after “© <current year>”."),
    text("privacyLink", "Privacy notice link"),
    text("cookieLink", "Cookie policy link"),
    text("grcLink", "GRC website link"),
  ]),
  group("steps", "The four steps (Home and How it works)", [
    text("stepLabel", "“Step” label"),
    groupList("items", "Steps", 4, [
      text("title", "Title (How it works page)"),
      text("short", "Short title (Home page)"),
      longText("body", "Text (How it works page)"),
      image("icon", "Icon"),
    ]),
  ]),
  group("contactForm", "Contact form", [
    longText("workerNotice", "Notice for workers"),
    text("workerNoticeLink", "Notice link (to Partners)"),
    text("nameLabel", "Name label"),
    text("organisationLabel", "Organisation label"),
    text("countryLabel", "Country label"),
    text("typeLabel", "Enquiry type label"),
    text("emailLabel", "Email label"),
    text("messageLabel", "Message label"),
    text("choose", "Empty choice text"),
    textList("countryOptions", "Country choices", 3),
    groupList("enquiryTypes", "Enquiry types", 5, [text("label", "Label"), hidden("key")]),
    text("submit", "Send button"),
    text("privacyBefore", "Privacy line: text before the link"),
    text("privacyLink", "Privacy line: link text"),
    text("privacyAfter", "Privacy line: text after the link"),
    text("errorName", "Error: name missing"),
    text("errorOrganisation", "Error: organisation missing"),
    text("errorCountry", "Error: no country chosen"),
    text("errorType", "Error: no enquiry type chosen"),
    text("errorEmail", "Error: email not valid"),
    text("errorMessage", "Error: message missing"),
  ]),
  group("partnerCard", "Partner link labels", [
    text("websiteLabel", "Website"),
    text("contactLabel", "Contact"),
  ]),
  group("dashboardEmbed", "Dashboard frame", [
    text("caption", "Caption"),
    text("fullScreen", "Full screen link"),
  ]),
]);

const home = page("home", "Home", "home", "/", [
  group("hero", "Top banner", [
    text("title", "Title"),
    longText("intro", "Introduction"),
    text("howItWorksButton", "First button"),
    text("brandsButton", "Second button"),
    image("image", "Drawing"),
  ]),
  group("explainer", "How it works section", [
    text("title", "Title"),
    longText("body", "Text"),
    text("button", "Button"),
  ]),
  group("countries", "Where we work section", [
    text("eyebrow", "Small heading"),
    text("title", "Title"),
  ]),
  group("figures", "Figures section", [
    text("eyebrow", "Small heading"),
    text("title", "Title"),
    text("asOf", "“As of” label", "The figures and date are edited on the Pakistan page."),
    groupList("icons", "Icons (one per figure)", 3, [image("image", "Icon")]),
  ]),
  group("brands", "Brands section", [
    image("image", "Drawing"),
    text("eyebrow", "Small heading"),
    text("title", "Title"),
    longText("body", "Text"),
    text("link", "Link"),
  ]),
  group("founding", "Founding member card", [
    image("image", "Drawing"),
    text("badge", "Badge"),
    text("title", "Title"),
    longText("body", "Text"),
    text("button", "Button"),
  ]),
  group("entryCards", "Two link cards", [
    text("brandsTitle", "Brands card title"),
    longText("brandsBody", "Brands card text"),
    text("evidenceTitle", "Evidence card title"),
    longText("evidenceBody", "Evidence card text"),
  ]),
  group("contact", "Contact section", [
    text("eyebrow", "Small heading"),
    text("title", "Title"),
    longText("intro", "Introduction"),
  ]),
]);

const brands = page("brands", "Brands", "brands", "/brands", [
  header([text("button", "Button"), image("image", "Drawing")]),
  groupList("benefits", "Three benefit cards", 3, [
    text("title", "Title"),
    longText("body", "Text"),
  ]),
  group("figures", "Figures section", [
    text("eyebrow", "Small heading"),
    text("title", "Title"),
    text("note", "Note before the date", "The figures and date are edited on the Pakistan page."),
  ]),
  group("membership", "Ways to work with us", [
    text("title", "Title"),
    text("openTitle", "Open to everyone: title"),
    textList("openItems", "Open to everyone: list", 4),
    text("openButton", "Open to everyone: button"),
    image("foundingImage", "Founding members: drawing"),
    text("foundingTitle", "Founding members: title"),
    text("foundingBadge", "Founding members: badge"),
    longText("foundingIntro", "Founding members: introduction"),
    textList("foundingItems", "Founding members: list", 5),
    text("foundingFee", "Founding members: fee note"),
    text("foundingButton", "Founding members: button"),
  ]),
  group("payToPlay", "Remedy is never pay-to-play", [
    text("title", "Title"),
    longText("body", "Text"),
  ]),
  group("roundtables", "Brand roundtables", [
    text("eyebrow", "Small heading"),
    text("title", "Title"),
    longText("body", "Text"),
    image("image", "Drawing"),
    textList("items", "List", 3),
    text("confidentialTitle", "Confidential: title"),
    longText("confidentialBody", "Confidential: text"),
    text("joinTitle", "Who can join: title"),
    longText("joinBody", "Who can join: text"),
  ]),
  group("dataProtection", "How worker data is protected", [
    image("image", "Drawing"),
    text("title", "Title"),
    longText("body", "Text"),
  ]),
  group("engage", "How to engage", [
    text("title", "Title", "Each country's list and link are edited on that country's page."),
  ]),
  group("dueDiligence", "Built for human rights due diligence", [
    text("title", "Title"),
    longText("body", "Text"),
  ]),
  group("toolkit", "Toolkit", [
    image("image", "Drawing"),
    text("eyebrow", "Small heading"),
    text("title", "Title"),
    longText("body", "Text"),
  ]),
  group("cta", "Closing banner", [
    text("title", "Title"),
    longText("body", "Text"),
    text("button", "Button"),
  ]),
]);

const howItWorks = page("howItWorks", "How it works", "how-it-works", "/how-it-works", [
  header(),
  group("myvox", "MyVox section", [
    text("eyebrow", "Small heading"),
    text("title", "Title"),
    longText("intro", "Introduction"),
    text("bilingual", "Language badge"),
    text("bilingualNative", "Language badge: Urdu"),
    longText("outro", "Closing text"),
    text("button", "Button"),
    groupList("steps", "MyVox steps", 4, [text("title", "Title"), longText("body", "Text")]),
  ]),
  group("evidence", "Shared evidence banner", [text("title", "Title"), longText("body", "Text")]),
]);

const whoWeAre = page("whoWeAre", "Who we are", "who-we-are", "/who-we-are", [
  header(),
  group("grc", "Global Rights Compliance", [
    text("title", "Title"),
    longText("body", "Text"),
    text("link", "Link text"),
  ]),
  group("team", "Team", [
    text("title", "Title"),
    groupList("members", "Team members", 4, [
      text("name", "Name"),
      text("role", "Role"),
      longText("bio", "Short bio"),
      image("photo", "Photo", "Square photo, at least 200 × 200."),
    ]),
  ]),
  group("buttons", "Buttons", [
    text("howItWorks", "First button"),
    text("partners", "Second button"),
  ]),
]);

const partners = page("partners", "Partners", "partners", "/partners", [
  header(),
  group("notice", "Notice for workers", [text("title", "Title"), longText("body", "Text")]),
  group("grc", "Global Rights Compliance", [text("title", "Title"), longText("body", "Text")]),
]);

const resources = page("resources", "Resources", "resources", "/resources", [
  header(),
  text("allCountries", "“All countries” filter"),
  image("comingSoonImage", "Drawing for resources without a link yet"),
  groupList("items", "Resources", 6, [
    text("title", "Title"),
    text("type", "Type (e.g. Report, Guide)"),
    longText("description", "Description"),
    link(
      "href",
      "Link",
      "Web address of the file or page. Leave empty to show “[Link to be added]”.",
    ),
    text("linkLabel", "Link text", "e.g. Download PDF"),
    hidden("id"),
    hidden("country"),
    hidden("status"),
    hidden("to"),
  ]),
]);

const dashboard = page("dashboard", "Data dashboard", "dashboard", "/dashboard", [
  header(),
  group("buttons", "Buttons", [text("myvox", "First button"), text("country", "Second button")]),
]);

const contact = page("contact", "Contact", "contact", "/contact", [header()]);

const privacy = page("privacy", "Privacy notice", "privacy", "/privacy", [
  group("header", "Page header", [
    text("eyebrow", "Small heading above the title"),
    text("title", "Title"),
  ]),
  longText("body", "Text"),
]);

/** Country pages. `partners` is the fixed number of partner organisations. */
function country(slug, label, { partners: partnerCount, figures }) {
  return page(slug, label, slug, `/countries/${slug}`, [
    hidden("slug"),
    hidden("language"),
    text("name", "Country name", "Also used in the menu, footer and contact form."),
    text("nativeName", "Name in the local language"),
    image("outline", "Outline map"),
    text("summary", "Summary (Home page card)"),
    longText("context", "Introduction"),
    text("resourcesButton", "Resources button"),
    ...(figures
      ? [
          text("figuresTitle", "Key figures: title"),
          text("asOf", "“As of” label"),
          groupList(
            "figures",
            "Key figures (also on Home and Brands)",
            3,
            [text("value", "Number"), text("label", "Label")],
            "label",
          ),
          text("figuresAsOf", "Figures date"),
          text("dashboardTitle", "Dashboard title"),
        ]
      : []),
    text("centresHeading", "Worker Centres: title"),
    longText("centresSummary", "Worker Centres: text"),
    textList("regions", "Worker Centres: places", 3),
    text("partnersTitle", "Partners: title"),
    groupList("partners", "Partner organisations (also on the Partners page)", partnerCount, [
      text("name", "Name"),
      longText("description", "Description"),
      link("website", "Website link"),
      link("contact", "Contact link"),
    ]),
    text("remedyTitle", "Remedy pathways: title"),
    longText("remedyIntro", "Remedy pathways: introduction"),
    groupList("remedyPathways", "Remedy pathways", 4, [
      text("name", "Name"),
      longText("description", "Description"),
    ]),
    text("resourcesTitle", "Resources: title"),
    text("brandsLink", "Link to the Brands page"),
    text("homeCardLink", "Home page card link"),
    text("partnersPageLink", "Partners page link"),
    textList("brandsEngage", "Brands page: how to engage", 3),
    text("brandsAboutLink", "Brands page: link to this country"),
  ]);
}

export default defineConfig({
  branch: process.env.TINA_BRANCH || process.env.GITHUB_REF_NAME || "main",
  clientId: process.env.TINA_CLIENT_ID || null,
  token: process.env.TINA_TOKEN || null,
  build: { outputFolder: "admin", publicFolder: "public", basePath },
  media: { tina: { mediaRoot: "uploads", publicFolder: "public" } },
  schema: {
    collections: [
      globalCollection,
      home,
      howItWorks,
      whoWeAre,
      partners,
      country("pakistan", "Pakistan", { partners: 4, figures: true }),
      country("cambodia", "Cambodia", { partners: 2, figures: false }),
      brands,
      resources,
      dashboard,
      contact,
      privacy,
    ],
  },
});
