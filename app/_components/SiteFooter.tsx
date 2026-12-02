import Link from "next/link";
import Logo from "./Logo";
import { CONTACT_EMAIL, FOCUS_RING, SECTION_X, type NavLink } from "./ui";

export default function SiteFooter({ links, homeHref }: { links: NavLink[]; homeHref: string }) {
  return (
    <footer className={`border-t border-fg/10 bg-surface-2 py-12 ${SECTION_X}`}>
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link href={homeHref} className={`inline-block rounded-sm ${FOCUS_RING}`}>
              <Logo className="w-52" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
              Beyond Ideas. Building modern software, websites and
              intelligent solutions for businesses worldwide.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-fg">Quick Links</h3>
            <div className="flex flex-col items-start gap-3 text-sm text-muted">
              {links.map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  className={`rounded-sm transition hover:text-brand-ink ${FOCUS_RING}`}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-fg">Get In Touch</h3>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className={`rounded-sm text-sm text-muted transition hover:text-brand-ink ${FOCUS_RING}`}
            >
              {CONTACT_EMAIL}
            </a>
            <p className="mt-3 text-sm text-muted">
              South Africa · Serving Clients Worldwide
            </p>
            <Link
              href="/south-africa"
              className={`mt-3 inline-block rounded-sm text-sm text-muted transition hover:text-brand-ink ${FOCUS_RING}`}
            >
              Web development in South Africa
            </Link>
            <Link
              href="/united-kingdom"
              className={`mt-3 block w-fit rounded-sm text-sm text-muted transition hover:text-brand-ink ${FOCUS_RING}`}
            >
              Web development in the United Kingdom
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-fg/10 pt-6 text-center">
          {/* Hard-coded: new Date() breaks static prerendering. Update each January. */}
          <p className="text-xs text-subtle">© 2026 Hansrod Technologies. All rights reserved.</p>
          <p className="mt-2 text-xs tracking-wider text-brand-ink">BEYOND IDEAS.</p>
        </div>
      </div>
    </footer>
  );
}
