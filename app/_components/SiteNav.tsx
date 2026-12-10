"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/app/ThemeToggle";
import Logo from "./Logo";
import { FOCUS_RING, type NavLink } from "./ui";

export default function SiteNav({
  links,
  homeHref,
  quoteHref,
}: {
  links: NavLink[];
  /** Where the logo goes: "#home" on the homepage, "/" elsewhere. */
  homeHref: string;
  /** Where "Get a Quote" goes. */
  quoteHref: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the menu with Escape, or when the screen widens to desktop (e.g. rotating an iPad).
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const desktop = matchMedia("(min-width: 1024px)");
    const onWide = () => desktop.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onWide);
    };
  }, [menuOpen]);

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between bg-page/80 px-6 py-5 backdrop-blur-xl md:px-12">
      <Link href={homeHref} className={`rounded-sm ${FOCUS_RING}`}>
        <Logo priority className="w-[160px] md:w-[220px]" />
      </Link>

      {/* Desktop navigation. From lg (1024px), not md: at iPad-portrait widths the links,
          logo and buttons don't fit on one line. */}
      <div className="hidden items-center gap-8 text-sm text-soft lg:flex">
        {links.map(([label, href]) => (
          <Link
            key={label}
            href={href}
            className={`rounded-sm whitespace-nowrap transition hover:text-fg ${FOCUS_RING}`}
          >
            {label}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <Link
          href={quoteHref}
          className={`hidden whitespace-nowrap rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-10px_#087BFF] transition hover:bg-brand-dark sm:inline-flex ${FOCUS_RING}`}
        >
          Get a Quote
        </Link>

        <ThemeToggle
          className={`rounded-lg border border-brand/40 p-2.5 text-fg transition hover:bg-brand/10 ${FOCUS_RING}`}
        />

        {/* Menu button (phones and tablets) */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className={`rounded-lg border border-brand/40 p-2 text-fg transition hover:bg-brand/10 lg:hidden ${FOCUS_RING}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Dropdown (phones and tablets) */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="absolute left-0 right-0 top-full mx-4 rounded-2xl border border-brand/20 bg-surface p-6 shadow-xl lg:hidden"
        >
          <div className="flex flex-col gap-5 text-sm text-soft">
            {links.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-sm transition hover:text-accent ${FOCUS_RING}`}
              >
                {label}
              </Link>
            ))}

            <Link
              href={quoteHref}
              onClick={() => setMenuOpen(false)}
              className={`rounded-full bg-brand px-5 py-3 text-center font-semibold text-white ${FOCUS_RING}`}
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
