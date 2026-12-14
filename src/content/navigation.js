import { useCountries, useGlobal } from "./site";

/**
 * Menu items for the header and footer. The labels are edited in Tina ("Site-wide" → "Menu
 * labels"; country names on each country page). Which pages appear, and in what order, is set here.
 * Each item has `field`: the place its label is edited (for click-to-edit).
 */
export function useNav() {
  const { nav } = useGlobal();
  const countries = useCountries();
  const item = (to, key) => ({ to, label: nav[key], source: nav, field: key });

  /** Pages grouped under "About us" (a dropdown in the header, a column in the footer). */
  const about = [
    item("/who-we-are", "whoWeAre"),
    item("/how-it-works", "howItWorks"),
    item("/partners", "partners"),
  ];

  /** One menu item per country page. */
  const countryItems = countries.map((c) => ({
    to: `/countries/${c.slug}`,
    label: c.name,
    source: c,
    field: "name",
  }));

  /** Other main pages. */
  const pages = [
    item("/brands", "brands"),
    item("/resources", "resources"),
    item("/dashboard", "dashboard"),
    item("/contact", "contact"),
  ];

  /** Header menu. An item with `children` is shown as a dropdown. */
  const header = [
    { label: nav.aboutUs, source: nav, field: "aboutUs", children: about },
    ...countryItems,
    ...pages,
  ];

  return { about, countries: countryItems, pages, header };
}
