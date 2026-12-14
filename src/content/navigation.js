import { countries } from "./countries";

/** Pages grouped under "About us" (a dropdown in the header, a column in the footer). */
export const aboutNavItems = [
  { to: "/who-we-are", label: "Who we are" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/partners", label: "Partners" },
];

/** One menu item per country page. */
export const countryNavItems = countries.map((c) => ({
  to: `/countries/${c.slug}`,
  label: c.name,
}));

/** Other main pages. */
export const pageNavItems = [
  { to: "/brands", label: "Brands" },
  { to: "/resources", label: "Resources" },
  { to: "/dashboard", label: "Data dashboard" },
  { to: "/contact", label: "Contact" },
];

/** Header menu. An item with `children` is shown as a dropdown. */
export const headerNavItems = [
  { label: "About us", children: aboutNavItems },
  ...countryNavItems,
  ...pageNavItems,
];

/** External links shown at the bottom of the footer. */
export const GRC_WEBSITE = "https://globalrightscompliance.org";
export const GRC_COOKIE_POLICY =
  "https://consent.vsolo.org/?lang=en#t=Af___xcgMEZQZPLy8igoKP___ygoKO7u7jl3VPLy8igoKAUEAA&o=globalrightscompliance.org";
