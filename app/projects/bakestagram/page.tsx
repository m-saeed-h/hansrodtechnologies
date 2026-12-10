import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import Gallery from "./Gallery";

// Serif close to the logo's wordmark. Without it, `font-serif` falls back to Times New Roman on Windows.
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700"],
  style: ["normal", "italic"],
  variable: "--font-bk-serif",
});
const SERIF = "[font-family:var(--font-bk-serif)]";

const WHATSAPP =
  "https://wa.me/447433574827?text=Hi%20Bakestagram!%20I%27d%20like%20to%20make%20an%20enquiry.";
const INSTAGRAM = "https://www.instagram.com/bakestagram/";
const EMAIL = "ummeksaleh@outlook.com";

const NAV = [
  ["Our Story", "#about"],
  ["Our Treats", "#treats"],
  ["Gallery", "#gallery"],
  ["Cake Shed", "#cakeshed"],
  ["Contact", "#contact"],
] as const;

const products = [
  {
    number: "01",
    name: "Bespoke Cakes",
    description: "Made to celebrate your special moments, your way.",
    image: "/bakestagram/gallery/monogram-vintage-cake.webp",
    alt: "Vintage-piped cream cake with a monogram topper",
  },
  {
    number: "02",
    name: "Cupcakes",
    description: "Little treats with plenty of personality.",
    image: "/bakestagram/gallery/cupcakes-bento-box.webp",
    alt: "Pink and cream rose cupcakes in a gift box",
  },
  {
    number: "03",
    name: "Desserts",
    description: "Sweet creations for every kind of craving.",
    image: "/bakestagram/gallery/mango-dessert-cups.webp",
    alt: "Mango dessert cups topped with jelly sweets",
  },
  {
    number: "04",
    name: "Cookies",
    description: "A little something sweet to brighten your day.",
    image: "/bakestagram/gallery/cookie-tubs-chocolate-dip.webp",
    alt: "Mini cookie tubs with chocolate dip",
  },
  {
    number: "05",
    name: "Mojitos",
    description: "Refreshing drinks to complete the occasion.",
    image: "/bakestagram/gallery/passion-fruit-strawberry-mojitos.webp",
    alt: "Passion fruit and strawberry mojitos in dispensers",
  },
];

const TITLE = "Bakestagram | Sweet Things. Made Special.";
const DESCRIPTION =
  "Discover bespoke cakes, cupcakes, desserts, cookies and more from Bakestagram in the Bradford area.";

export const metadata: Metadata = {
  // absolute: skip the root layout's "| Hansrod Technologies" title template.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  // Without these, the page inherits the Hansrod homepage's canonical URL and share card.
  // The share image comes from ./opengraph-image.tsx and the tab icon from ./icon.png.
  alternates: { canonical: "/projects/bakestagram" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/projects/bakestagram",
    siteName: "Bakestagram",
    locale: "en_GB",
    type: "website",
  },
};

// Red focus ring for keyboard users; the offset matches the background behind each control.
const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c20d2c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffaf8]";
// For controls on the blush-pink sections.
const FOCUS_ON_BLUSH =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c20d2c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7eae5]";
// For the red Cake Shed band.
const FOCUS_ON_RED =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#c20d2c]";
const FOCUS_ON_DARK =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f3a16c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#211414]";

const RED_BUTTON =
  "rounded-md bg-[#c20d2c] font-bold text-white transition hover:bg-[#9e0922]";
const OUTLINE_BUTTON =
  "rounded-md border-2 border-[#211414] px-8 py-4 text-sm font-bold transition hover:bg-[#211414] hover:text-white";

export default function BakestagramPage() {
  return (
    <main
      // This page is light-only, so keep native scrollbars and controls light even when the
      // visitor's saved site theme is dark.
      style={{ colorScheme: "light" }}
      className={`${playfair.variable} min-h-screen overflow-x-clip bg-[#fffaf8] text-[#211414]`}
    >
      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#eadbd5] bg-[#fffaf8]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
          <Link
            href="/projects/bakestagram"
            className={`flex min-w-0 items-center gap-2.5 rounded-md ${FOCUS}`}
          >
            <Image
              src="/bakestagram/cupcake.png"
              alt=""
              width={270}
              height={320}
              priority
              className="h-11 w-auto"
            />
            <span className={`${SERIF} truncate text-xl font-bold tracking-tight sm:text-2xl`}>
              Bakestagram
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 text-sm font-semibold md:flex">
            {NAV.map(([label, href]) => (
              <a key={href} href={href} className={`rounded-sm transition hover:text-[#c20d2c] ${FOCUS}`}>
                {label}
              </a>
            ))}
          </nav>

          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className={`${RED_BUTTON} shrink-0 px-4 py-2.5 text-xs sm:px-5 sm:py-3 ${FOCUS}`}
          >
            <span className="sm:hidden">ENQUIRE</span>
            <span className="hidden sm:inline">MAKE AN ENQUIRY</span>
          </a>
        </div>

        {/* Section links on phones (hidden on desktop, where they sit in the bar above). */}
        <nav
          aria-label="Sections"
          className="flex gap-5 overflow-x-auto border-t border-[#eadbd5] px-6 py-2.5 text-xs font-semibold [scrollbar-width:none] sm:justify-center md:hidden"
        >
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className={`rounded-sm whitespace-nowrap transition hover:text-[#c20d2c] ${FOCUS}`}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      {/* Hero */}
      <section className="relative px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div className="text-center md:text-left">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#c20d2c] sm:tracking-[0.35em]">
              Baked with love. Made for you.
            </p>

            <h1 className={`${SERIF} text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl`}>
              Sweet things.
              <br />
              <span className="text-[#c20d2c]">Made special.</span>
            </h1>

            <div className="my-7 flex items-center justify-center gap-3 md:justify-start">
              <span aria-hidden="true" className="h-[3px] w-6 shrink-0 rounded-md bg-[#dc7b2b] sm:w-12" />
              <span className="text-xs font-bold uppercase tracking-[0.15em] whitespace-nowrap text-[#c20d2c] sm:text-sm sm:tracking-[0.2em]">
                Welcome to Bakestagram
              </span>
              <span aria-hidden="true" className="h-[3px] w-6 shrink-0 rounded-md bg-[#dc7b2b] sm:w-12" />
            </div>

            <p className="mx-auto max-w-lg text-base leading-8 text-[#705d58] md:mx-0">
              From show-stopping bespoke cakes to little everyday treats,
              discover a world of sweetness made to make your moments special.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4 md:justify-start">
              <a
                href="#treats"
                className={`${RED_BUTTON} px-8 py-4 text-sm shadow-lg shadow-[#c20d2c]/15 hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${FOCUS}`}
              >
                EXPLORE OUR TREATS
              </a>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className={`${OUTLINE_BUTTON} ${FOCUS}`}
              >
                GET IN TOUCH
              </a>
            </div>

            <ul className="mt-9 flex flex-wrap justify-center gap-3 text-xs font-semibold text-[#705d58] md:justify-start">
              <li className="rounded-md bg-[#f5e5df] px-4 py-2">
                <span aria-hidden="true">★ </span>5-Star Food Rating
              </li>
              <li className="rounded-md bg-[#f5e5df] px-4 py-2">Insured</li>
              <li className="rounded-md bg-[#f5e5df] px-4 py-2">Halal</li>
            </ul>
          </div>

          {/* Photo collage of real bakes */}
          <div className="relative mx-auto aspect-square w-full max-w-[520px]">
            <div aria-hidden="true" className="absolute inset-6 rotate-3 rounded-lg bg-[#f1d7d1]" />
            <div className="absolute left-0 top-0 h-[78%] w-[66%] overflow-hidden rounded-md border-4 border-white shadow-xl shadow-[#5b2a25]/15">
              <Image
                src="/bakestagram/gallery/raspberry-cake.webp"
                alt="Cake crowned with fresh raspberries and tied with red ribbon bows"
                fill
                priority
                sizes="(min-width: 768px) 340px, 66vw"
                className="object-cover"
              />
            </div>
            <div className="absolute right-0 top-[8%] h-[44%] w-[40%] rotate-3 overflow-hidden rounded-md border-4 border-white shadow-xl shadow-[#5b2a25]/15">
              <Image
                src="/bakestagram/gallery/pink-heart-cake.webp"
                alt="Pink heart-shaped vintage cake finished with black ribbon bows"
                fill
                priority
                sizes="(min-width: 768px) 210px, 40vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-[4%] h-[46%] w-[48%] -rotate-2 overflow-hidden rounded-md border-4 border-white shadow-xl shadow-[#5b2a25]/15">
              <Image
                src="/bakestagram/gallery/cupcakes-bento-box.webp"
                alt="Pink and cream rose cupcakes boxed with a matching bento cake"
                fill
                priority
                sizes="(min-width: 768px) 250px, 48vw"
                className="object-cover"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute -bottom-3 left-2 rotate-[-6deg] rounded-md bg-[#b25418] px-6 py-3 text-sm font-bold text-white shadow-lg"
            >
              Made with love ♥
            </div>
          </div>
        </div>
      </section>

      {/* Decorative strip */}
      <div aria-hidden="true" className="overflow-hidden bg-[#c20d2c] py-4 text-white">
        <div className="flex min-w-max justify-around gap-10 text-xs font-bold uppercase tracking-[0.3em]">
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index}>CAKES ✦ CUPCAKES ✦ COOKIES ✦ SWEET TREATS ✦</span>
          ))}
        </div>
      </div>

      {/* About */}
      <section id="about" className="px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#c20d2c]">
            A little about us
          </p>
          <h2 className={`${SERIF} text-4xl font-bold leading-tight sm:text-5xl`}>
            Making life a little <span className="text-[#c20d2c]">sweeter.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#705d58]">
            At Bakestagram, we believe the sweetest moments deserve something
            special. Whether you are celebrating a milestone, treating someone
            you love or simply fancy something delicious, we have a sweet
            creation for you.
          </p>
          <p className={`${SERIF} mt-5 text-xl italic text-[#c20d2c]`}>
            Because every occasion deserves a little sweetness.
          </p>
        </div>
      </section>

      {/* Treats */}
      <section id="treats" className="bg-[#f7eae5] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#c20d2c]">
              Something for your sweet tooth
            </p>
            <h2 className={`${SERIF} text-4xl font-bold sm:text-5xl`}>
              Our sweet little world
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-[#705d58]">
              Take a look at the treats Bakestagram has to offer. Every enquiry
              is an opportunity to create something special.
            </p>
          </div>

          {/* Flex-wrap so the fifth card sits centred instead of alone on the left. */}
          <ul className="flex flex-wrap justify-center gap-5">
            {products.map((product) => (
              <li
                key={product.number}
                className="group w-full overflow-hidden rounded-md border border-[#eadbd5] bg-[#fffaf8] text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#5b2a25]/10 motion-reduce:hover:translate-y-0 sm:w-[calc(50%-10px)] lg:w-[calc(20%-16px)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#f5e5df]">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="(min-width: 1024px) 240px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="p-6">
                  <span className="mb-3 block text-xs font-bold tracking-[0.2em] text-[#a14b14]">
                    {product.number}
                  </span>
                  <h3 className={`${SERIF} text-xl font-bold`}>{product.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#705d58]">{product.description}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-10 text-center text-sm text-[#705d58]">
            Follow us on Instagram to see more of our creations.
          </p>
          <div className="mt-5 text-center">
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex rounded-md border-2 border-[#c20d2c] px-7 py-3 text-sm font-bold text-[#c20d2c] transition hover:bg-[#c20d2c] hover:text-white ${FOCUS_ON_BLUSH}`}
            >
              FOLLOW @BAKESTAGRAM
            </a>
          </div>
        </div>
      </section>

      <Gallery serifClass={SERIF} />

      {/* Cake Shed */}
      <section id="cakeshed" className="bg-[#c20d2c] px-6 py-20 text-white md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#ffe4dc]">
              Something sweet awaits
            </p>
            <h2 className={`${SERIF} text-4xl font-bold sm:text-5xl`}>Visit the Cake Shed.</h2>
            <span aria-hidden="true" className="mt-6 block h-0.75 w-14 bg-white/70" />
            <p className="mt-6 leading-8 text-white/90">
              The Bakestagram Cake Shed is another way to get your hands on
              something sweet. Follow our Instagram for the latest updates
              about the Cake Shed.
            </p>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-8 inline-flex rounded-md bg-[#fffaf8] px-7 py-4 text-sm font-bold text-[#c20d2c] transition hover:bg-[#f5e5df] ${FOCUS_ON_RED}`}
            >
              FIND US ON INSTAGRAM
            </a>
          </div>

          <figure className="relative">
            {/* Two real photos of the shed: open and stocked, and closed by day. */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="relative aspect-3/4 overflow-hidden rounded-md border-4 border-white/90 shadow-2xl shadow-black/20">
                <Image
                  src="/bakestagram/gallery/cake-shed-open.webp"
                  alt="The Cake Shed open and stocked with labelled cakes and treats, with a card reader on the top shelf"
                  fill
                  sizes="(min-width: 768px) 260px, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="relative mt-10 aspect-3/4 overflow-hidden rounded-md border-4 border-white/90 shadow-2xl shadow-black/20">
                <Image
                  src="/bakestagram/gallery/cake-shed-day.webp"
                  alt="The pink Bakestagram Cake Shed by the roadside, with its 5-star food hygiene rating on the front"
                  fill
                  sizes="(min-width: 768px) 260px, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption className="absolute -bottom-4 left-4 flex items-center gap-2 rounded-md bg-[#fffaf8] px-4 py-2.5 text-[#211414] shadow-lg">
              <Image src="/bakestagram/cupcake.png" alt="" width={270} height={320} className="h-7 w-auto" />
              <span className={`${SERIF} text-lg font-bold`}>Cake Shed</span>
              <span className="hidden text-[10px] font-bold uppercase tracking-[0.18em] text-[#c20d2c] sm:inline">
                · Sweetness lives here
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[#f7eae5] px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#c20d2c]">
            Let&apos;s make something special
          </p>
          <h2 className={`${SERIF} text-4xl font-bold sm:text-5xl`}>Got a sweet idea?</h2>
          <p className="mx-auto mt-6 max-w-xl leading-8 text-[#705d58]">
            Whether you have a celebration coming up or simply want to ask us
            something, we would love to hear from you.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className={`${RED_BUTTON} px-8 py-4 text-sm hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${FOCUS_ON_BLUSH}`}
            >
              ENQUIRE ON WHATSAPP
            </a>
            <a href={`mailto:${EMAIL}`} className={`${OUTLINE_BUTTON} ${FOCUS_ON_BLUSH}`}>
              SEND AN EMAIL
            </a>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className={`${OUTLINE_BUTTON} ${FOCUS_ON_BLUSH}`}
            >
              INSTAGRAM
            </a>
          </div>

          <p className="mt-8 text-xs leading-6 text-[#705d58]">
            Please note: we are unable to cater for allergies.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#211414] px-6 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <Image src="/bakestagram/cupcake.png" alt="" width={270} height={320} className="h-12 w-auto" />
            <div>
              <p className={`${SERIF} text-xl font-bold`}>Bakestagram</p>
              <p className="text-xs tracking-wider text-[#f3a16c]">SWEET THINGS. MADE SPECIAL.</p>
            </div>
          </div>

          <div className="text-xs leading-6 text-[#cdbbb5]">
            {/* Hard-coded: new Date() breaks static prerendering. Update each January. */}
            <p>© 2026 Bakestagram. All rights reserved.</p>
            <p>
              Website developed by{" "}
              <Link
                href="/"
                className={`rounded-sm font-semibold text-white transition hover:text-[#f3a16c] ${FOCUS_ON_DARK}`}
              >
                Hansrod Technologies
              </Link>
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
