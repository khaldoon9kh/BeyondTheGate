export function PageHeader({ eyebrow, title, intro, children, art }) {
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
          {eyebrow && <div className="eyebrow mb-3">{eyebrow}</div>}
          <h1 className="max-w-3xl text-h1">{title}</h1>
          {intro && <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{intro}</p>}
          {children}
        </div>
        {art}
      </div>
    </section>
  );
}
