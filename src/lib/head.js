import { useEffect } from "react";

/**
 * Sets the page <title> and <meta> tags while a page is shown, and restores the
 * site-wide defaults from index.html when it is left.
 *
 * Takes the same shape the pages used before:
 *   useHead({ meta: [{ title: "…" }, { name: "description", content: "…" }, { property: "og:title", content: "…" }] })
 */
export function useHead({ meta = [] }) {
  const key = JSON.stringify(meta);

  useEffect(() => {
    const undo = [];

    for (const entry of JSON.parse(key)) {
      if (entry.title !== undefined) {
        const previous = document.title;
        document.title = entry.title;
        undo.push(() => {
          document.title = previous;
        });
        continue;
      }

      const attr = entry.name !== undefined ? "name" : "property";
      const value = entry[attr];
      if (value === undefined) continue;

      let tag = document.head.querySelector(`meta[${attr}="${value}"]`);
      if (tag) {
        const previous = tag.getAttribute("content");
        tag.setAttribute("content", entry.content);
        const existing = tag;
        undo.push(() => existing.setAttribute("content", previous));
      } else {
        tag = document.createElement("meta");
        tag.setAttribute(attr, value);
        tag.setAttribute("content", entry.content);
        document.head.appendChild(tag);
        const created = tag;
        undo.push(() => created.remove());
      }
    }

    return () => {
      for (const fn of undo.reverse()) fn();
    };
  }, [key]);
}
