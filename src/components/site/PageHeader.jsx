import { tf } from "@/content/site";

/**
 * Page title band. Pass `content` (a "Page header" group from the content) to show its
 * eyebrow, title and intro with click-to-edit; `title` overrides the content's title.
 */
export function PageHeader({ content: h = {}, title, children, art }) {
  const heading = title ?? h.title;
  return (
    <section className="border-b bg-secondary/60">
      <div
        className={
          art
            ? "container-page grid items-center gap-8 py-10 md:grid-cols-[1fr_auto] md:py-16"
            : "container-page py-10 md:py-16"
        }
      >
        <div>
          {h.eyebrow && (
            <div className="eyebrow mb-3" data-tina-field={tf(h, "eyebrow")}>
              {h.eyebrow}
            </div>
          )}
          <h1 className="max-w-3xl text-h1" data-tina-field={tf(h, "title")}>
            {heading}
          </h1>
          {h.intro && (
            <p
              className="mt-4 max-w-2xl text-lg text-muted-foreground"
              data-tina-field={tf(h, "intro")}
            >
              {h.intro}
            </p>
          )}
          {children}
        </div>
        {art}
      </div>
    </section>
  );
}
