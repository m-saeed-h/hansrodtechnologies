"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const NAV = [
  ["Our Story", "#about"],
  ["Our Treats", "#treats"],
  ["Gallery", "#gallery"],
  ["Cake Shed", "#cakeshed"],
  ["Contact", "#contact"],
] as const;

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c20d2c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffaf8]";
const RED_BUTTON =
  "rounded-md bg-[#c20d2c] text-xs font-bold text-white transition hover:bg-[#9e0922]";

/**
 * Desktop (lg+): logo, inline links, enquiry button.
 * Below lg: logo, enquiry button (sm+) and a menu button that opens a dropdown with the links.
 */
export default function BakestagramNav({
  serifClass,
  whatsapp,
}: {
  serifClass: string;
  whatsapp: string;
}) {
  const [open, setOpen] = useState(false);

  // Close on Escape, and if the window grows to desktop width while the menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#eadbd5] bg-[#fffaf8]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/projects/bakestagram"
          onClick={() => setOpen(false)}
          className={`flex min-w-0 items-center gap-2.5 rounded-md ${FOCUS}`}
        >
          <Image
            src="/bakestagram/cupcake.png"
            alt=""
            width={270}
            height={320}
            priority
            className="h-10 w-auto sm:h-11"
          />
          <span className={`${serifClass} truncate text-xl font-bold tracking-tight sm:text-2xl`}>
            Bakestagram
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 text-sm font-semibold lg:flex">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className={`rounded-sm transition hover:text-[#c20d2c] ${FOCUS}`}>
              {label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={`${RED_BUTTON} hidden px-5 py-3 sm:inline-flex ${FOCUS}`}
          >
            MAKE AN ENQUIRY
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="bk-mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`flex h-11 w-11 items-center justify-center rounded-md border border-[#eadbd5] text-[#211414] transition hover:border-[#c20d2c] hover:text-[#c20d2c] lg:hidden ${FOCUS}`}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Dropdown menu below desktop width */}
      <nav
        id="bk-mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="border-t border-[#eadbd5] bg-[#fffaf8] lg:hidden"
      >
        <ul className="mx-auto max-w-7xl px-4 py-2 sm:px-6">
          {NAV.map(([label, href]) => (
            <li key={href} className="border-b border-[#f0e3de] last:border-b-0">
              <a
                href={href}
                onClick={() => setOpen(false)}
                className={`block rounded-sm py-3.5 text-base font-semibold transition hover:text-[#c20d2c] ${FOCUS}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mx-auto max-w-7xl px-4 pb-4 sm:hidden">
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className={`${RED_BUTTON} flex w-full justify-center py-3.5 text-sm ${FOCUS}`}
          >
            MAKE AN ENQUIRY ON WHATSAPP
          </a>
        </div>
      </nav>
    </header>
  );
}
