import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { Globe, Images, Mail, MapPin, MessageCircle, type LucideIcon } from "lucide-react";
import { EMAIL, INSTAGRAM, TIKTOK, WHATSAPP } from "../projects/bakestagram/contact";

// Bakestagram's "link in bio" page for Instagram: hansrodtechnologies.com/bakestagram

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["700"], variable: "--font-bk-serif" });
const SERIF = "[font-family:var(--font-bk-serif)]";

const TITLE = "Bakestagram | Links";
const DESCRIPTION =
  "Enquire, see our creations and find the Cake Shed. Bespoke cakes, cupcakes and sweet treats from Bakestagram.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/bakestagram" },
  // A link hub for Instagram visitors; the main Bakestagram page is the one search engines should show.
  robots: { index: false, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/bakestagram",
    siteName: "Bakestagram",
    locale: "en_GB",
    type: "website",
  },
};

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c20d2c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffaf8]";

// Simple brand glyphs (lucide-react has no brand icons).
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M16.6 3c.4 2.3 1.9 3.9 4.4 4.1v3.1c-1.6.1-3-.4-4.4-1.3v6.3c0 3.4-2.6 5.8-5.8 5.8S5 18.6 5 15.3c0-3.5 3.1-6.1 6.7-5.6v3.2c-1.6-.4-3.5.6-3.5 2.4 0 1.4 1.1 2.5 2.5 2.5s2.6-1 2.6-2.7V3h3.3Z" />
    </svg>
  );
}

type LinkItem = {
  label: string;
  href: string;
  icon: LucideIcon | (() => React.ReactElement);
  external?: boolean;
  primary?: boolean;
};

const LINKS: LinkItem[] = [
  { label: "Enquire on WhatsApp", href: WHATSAPP, icon: MessageCircle, external: true, primary: true },
  { label: "Visit our website", href: "/projects/bakestagram", icon: Globe },
  { label: "See our creations", href: "/projects/bakestagram#gallery", icon: Images },
  { label: "Find the Cake Shed", href: "/projects/bakestagram#cakeshed", icon: MapPin },
  { label: "Instagram", href: INSTAGRAM, icon: InstagramIcon, external: true },
  { label: "TikTok", href: TIKTOK, icon: TikTokIcon, external: true },
  { label: "Send an email", href: `mailto:${EMAIL}`, icon: Mail, external: true },
];

const PHOTOS = [
  ["raspberry-cake", "Cake crowned with fresh raspberries and red ribbon bows"],
  ["pink-heart-cake", "Pink heart-shaped vintage cake with black bows"],
  ["mango-dessert-cups", "Rows of mango dessert cups topped with jelly sweets"],
] as const;

export default function BakestagramLinks() {
  return (
    <main
      style={{ colorScheme: "light" }}
      className={`${playfair.variable} min-h-svh bg-[#fffaf8] px-5 py-10 text-[#211414]`}
    >
      <div className="mx-auto flex w-full max-w-md flex-col items-center text-center">
        {/* The logo is the page's heading. */}
        <h1>
          <Image
            src="/bakestagram/logo.png"
            alt="Bakestagram: Sweet Things. Made Special."
            width={1000}
            height={718}
            priority
            sizes="240px"
            className="h-36 w-auto"
          />
        </h1>

        <p className="mt-5 text-sm leading-6 text-[#705d58]">
          Bespoke cakes, cupcakes and sweet treats, made with love.
        </p>

        <div className="mt-6 grid w-full grid-cols-3 gap-2">
          {PHOTOS.map(([slug, alt]) => (
            <div key={slug} className="relative aspect-square overflow-hidden rounded-md bg-[#f5e5df]">
              <Image
                src={`/bakestagram/gallery/${slug}.webp`}
                alt={alt}
                fill
                priority
                sizes="150px"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <ul className="mt-6 flex w-full flex-col gap-3">
          {LINKS.map(({ label, href, icon: Icon, external, primary }) => {
            const className = `flex w-full items-center gap-3 rounded-md px-5 py-4 text-left text-sm font-bold transition ${FOCUS} ${
              primary
                ? "bg-[#c20d2c] text-white shadow-lg shadow-[#c20d2c]/20 hover:bg-[#9e0922]"
                : "border-2 border-[#eadbd5] bg-white text-[#211414] hover:border-[#c20d2c] hover:text-[#c20d2c]"
            }`;
            const content = (
              <>
                <Icon size={20} aria-hidden="true" />
                <span className="flex-1">{label}</span>
                <span aria-hidden="true" className="opacity-60">
                  →
                </span>
              </>
            );
            return (
              <li key={label}>
                {external ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
                    {content}
                  </a>
                ) : (
                  <Link href={href} className={className}>
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <p className="mt-6 text-xs leading-6 text-[#705d58]">
          Please note: we are unable to cater for allergies.
        </p>

        <p className={`${SERIF} mt-8 text-lg font-bold italic text-[#c20d2c]`}>
          Sweet things. Made special.
        </p>

        <p className="mt-8 text-[11px] text-[#705d58]">
          Website by{" "}
          <Link href="/" className={`rounded-sm font-semibold text-[#c20d2c] hover:text-[#9e0922] ${FOCUS}`}>
            Hansrod Technologies
          </Link>
        </p>
      </div>
    </main>
  );
}
