import { GrcLogo } from "./GrcLogo";
import { Link, NavLink, useLocation } from "react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { headerNavItems } from "@/content/navigation";
import { cn } from "@/lib/utils";

const navLinkClass = (isActive) =>
  cn(
    "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground",
    isActive && "bg-secondary text-foreground",
  );

/** Desktop dropdown for a menu item with `children` (e.g. "About us"). */
function NavDropdown({ item }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const buttonRef = useRef(null);
  const { pathname } = useLocation();
  const active = item.children.some((c) => c.to === pathname);
  const menuId = `menu-${item.label.toLowerCase().replace(/\s+/g, "-")}`;

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
        className={navLinkClass(active)}
      >
        {item.label}
        <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <ul
          id={menuId}
          className="card-surface absolute start-0 top-full z-50 mt-2 min-w-48 p-1.5 shadow-lg"
        >
          {item.children.map((c) => (
            <li key={c.to}>
              <NavLink
                to={c.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "block rounded-md px-3 py-2 text-sm font-medium hover:bg-secondary",
                    isActive && "bg-secondary",
                  )
                }
              >
                {c.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const mobileLinkClass = ({ isActive }) =>
  cn("border-b py-3 text-lg font-medium", isActive && "text-ink-soft");

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <span className="flex flex-col leading-tight max-[439px]:sr-only">
              <span className="whitespace-nowrap font-display text-lg tracking-tight">
                Beyond the Gate
              </span>
              <span className="whitespace-nowrap text-xs text-muted-foreground">
                A GRC initiative
              </span>
            </span>
          </Link>
          <span className="hidden border-s ps-3 sm:block">
            <GrcLogo variant="dark" className="h-10" />
          </span>
        </div>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
          {headerNavItems.map((i) =>
            i.children ? (
              <NavDropdown key={i.label} item={i} />
            ) : (
              <NavLink key={i.to} to={i.to} className={({ isActive }) => navLinkClass(isActive)}>
                {i.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/brands#membership"
            className="hidden whitespace-nowrap rounded-full border border-primary px-3 py-1 text-sm font-semibold hover:bg-primary hover:text-primary-foreground xl:inline-flex"
          >
            Founding members
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full hover:bg-secondary xl:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close" : "Menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t bg-background xl:hidden">
          <nav className="container-page flex flex-col py-3" aria-label="Main">
            {headerNavItems.map((i) =>
              i.children ? (
                <div key={i.label} className="flex flex-col border-b py-3">
                  <p className="eyebrow">{i.label}</p>
                  {i.children.map((c) => (
                    <NavLink
                      key={c.to}
                      to={c.to}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        cn("py-2 ps-3 text-lg font-medium", isActive && "text-ink-soft")
                      }
                    >
                      {c.label}
                    </NavLink>
                  ))}
                </div>
              ) : (
                <NavLink
                  key={i.to}
                  to={i.to}
                  onClick={() => setOpen(false)}
                  className={mobileLinkClass}
                >
                  {i.label}
                </NavLink>
              ),
            )}
            <Link
              to="/brands#membership"
              onClick={() => setOpen(false)}
              className="mt-3 self-start rounded-full border border-primary px-4 py-2 text-base font-semibold"
            >
              Founding members
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
