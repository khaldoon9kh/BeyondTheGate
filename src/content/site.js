/**
 * Site content, edited with TinaCMS (see tina/config.js and the JSON files in /content).
 *
 * Every page reads its text and images through these helpers:
 *   - usePageContent(...) for the page's own file (e.g. content/brands/index.json)
 *   - useGlobal(), useCountries(), useCountry(slug), useResources() for content shared
 *     by several pages (header, footer, menu, form, countries, resources)
 *   - tf(object, "field") marks an element so it can be clicked to edit in the Tina editor
 *   - asset(path) turns an image path from the content into a working address
 *
 * For visitors the content is the JSON built into the site: useTina only talks to the
 * editor when the page is opened inside Tina's editor at /admin.
 */
import { createContext, useContext } from "react";
import { tinaField, useTina } from "tinacms/dist/react";

/** Live-editable content of one file. `key` is the collection name in tina/config.js. */
export function usePageContent(query, key, json, relativePath = "index.json") {
  const { data } = useTina({ query, variables: { relativePath }, data: { [key]: json } });
  return data[key];
}

/** Click-to-edit marker for an element (empty for visitors). */
export function tf(object, field, index) {
  return tinaField(object, field, index) || undefined;
}

/** Image address from the content, with the site's base path (for GitHub Pages). */
export function asset(src) {
  if (!src || /^(https?:|data:|blob:)/.test(src)) return src;
  return import.meta.env.BASE_URL + src.replace(/^\//, "");
}

/** Shared content (set up by SiteContentProvider in the root layout). */
export const SiteContext = createContext(null);

function useSite() {
  const site = useContext(SiteContext);
  if (!site) throw new Error("SiteContentProvider is missing");
  return site;
}

export const useGlobal = () => useSite().global;
export const useCountries = () => useSite().countries;
export const useCountry = (slug) => useSite().countries.find((c) => c.slug === slug);
/** The Resources page content: header texts plus `items`. */
export const useResources = () => useSite().resources;

/** Resources for one country ("all" or empty for every resource). */
export function filterResources(list, country) {
  if (!country || country === "all") return list;
  return list.filter((r) => r.country === country || r.country === "global");
}
