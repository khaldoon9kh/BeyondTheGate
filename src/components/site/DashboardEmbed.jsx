import { BarChart3, Maximize2 } from "lucide-react";
import { tf, useGlobal } from "@/content/site";

/**
 * Embedded Power BI dashboard. Shows the dashboard in a frame when `embedUrl` is set,
 * otherwise a placeholder. The URL is set in src/content/links.js (DASHBOARD_EMBED_URL).
 * The caption and link text are edited in Tina ("Site-wide" → "Dashboard frame").
 *
 * Power BI "Publish to web" reports are 16:9 plus a 36px toolbar strip at the bottom,
 * so the frame keeps that exact shape at every screen width (no grey bars, no cut-off toolbar).
 */
export function DashboardEmbed({ title, embedUrl }) {
  const { dashboardEmbed: text } = useGlobal();
  if (!embedUrl) {
    return (
      <div className="grid aspect-video w-full place-items-center rounded-xl border-2 border-dashed p-6 text-center">
        <div>
          <BarChart3 className="mx-auto size-10 text-ink-soft" />
          <p className="mt-3 font-semibold text-muted-foreground">
            [Data dashboard to be embedded]
          </p>
        </div>
      </div>
    );
  }
  return (
    <figure>
      <div
        className="card-surface relative w-full overflow-hidden shadow-sm"
        style={{ paddingBottom: "calc(56.25% + 36px)" }}
      >
        <iframe
          src={embedUrl}
          title={title}
          loading="lazy"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <span data-tina-field={tf(text, "caption")}>{text.caption}</span>
        <a
          href={embedUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-primary underline underline-offset-4"
        >
          <Maximize2 className="size-4" aria-hidden />{" "}
          <span data-tina-field={tf(text, "fullScreen")}>{text.fullScreen}</span>
        </a>
      </figcaption>
    </figure>
  );
}
