/**
 * Resources shown on the Resources page and on each country page.
 *
 * Links: `href` is an external link (e.g. a PDF). Leave it as "" until the real link
 * is known; the site shows "[Link to be added]". `to` is a link to a page on this site.
 */
export const resources = [
  {
    id: "kh-routes-to-remedy",
    title: "Routes to Remedy Guide",
    type: "Guide",
    country: "cambodia",
    description:
      "A practical guide to the remedy pathways available to garment workers in Cambodia.",
    status: "coming-soon",
  },
  {
    id: "kh-evidence-briefs",
    title: "Evidence briefs",
    type: "Evidence brief",
    country: "cambodia",
    description: "Short briefs drawing on anonymised, aggregated data from Worker Centres.",
    status: "coming-soon",
  },
  {
    id: "kh-foa-report",
    title: "Freedom of association report",
    type: "Report",
    country: "cambodia",
    description: "An assessment of freedom of association in Cambodia's garment sector.",
    status: "coming-soon",
  },
  {
    id: "pk-routes-to-remedy",
    title: "Routes to Remedy",
    type: "Report",
    country: "pakistan",
    description:
      "Global Rights Compliance report on the remedy pathways available to garment workers in Pakistan.",
    status: "available",
    href: "https://globalrightscompliance.org/wp-content/uploads/2026/10/GRC-Report-Digital-Artwork.pdf",
  },
  {
    id: "pk-cbm-report",
    title: "Community-based monitoring report",
    type: "Report",
    country: "pakistan",
    description: "Findings from community-based monitoring in Pakistan, published September 2026.",
    status: "available",
    // PLACEHOLDER: add the report's link here.
    href: "",
  },
  {
    id: "pk-dashboard",
    title: "Data dashboard",
    type: "Dashboard",
    country: "pakistan",
    description: "Data from Worker Centres in Pakistan.",
    status: "available",
    // Internal link: the dashboard has its own page (and is also on the Pakistan page).
    to: "/dashboard",
  },
];

export function filterResources(list, country) {
  if (!country || country === "all") return list;
  return list.filter((r) => r.country === country || r.country === "global");
}
