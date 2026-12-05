"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Cable,
  CheckCircle2,
  Gauge,
  House,
  Lightbulb,
  MapPin,
  MessageCircle,
  Phone,
  Plug,
  Search,
  ShowerHead,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import ThemeToggle from "@/app/ThemeToggle";

const WHATSAPP =
  "https://wa.me/27633663397?text=Hi%20Patel%20Electrical%2C%20I%27d%20like%20to%20request%20a%20quote.";
const PHONE_HREF = "tel:+27633663397";
const PHONE_LABEL = "+27 63 366 3397";

const SERVICES: { title: string; icon: LucideIcon }[] = [
  { title: "Lighting installations and repairs", icon: Lightbulb },
  { title: "Plug and switch installations", icon: Plug },
  { title: "DB board installations and upgrades", icon: Zap },
  { title: "Electrical fault finding and repairs", icon: Search },
  { title: "Prepaid meter installations", icon: Gauge },
  { title: "New circuits and extensions", icon: Cable },
  { title: "Geyser and isolator wiring", icon: ShowerHead },
  { title: "General electrical maintenance", icon: Wrench },
];

const HIGHLIGHTS = [
  "Residential and commercial work",
  "Installations, repairs and upgrades",
  "Durban and surrounding areas",
  "Quick quotes on WhatsApp",
];

// Light and dark follow the site-wide theme (data-theme on <html>, set by the root layout).
// Light mode uses a deeper gold (#8A6318) for small text so it stays readable on white.

// Gold focus ring; the offset matches the section background in each theme.
const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AD55] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#07111F]";
// For the contact band, which is navy in both themes.
const FOCUS_ON_NAVY =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AD55] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07111F] dark:focus-visible:ring-offset-[#0B1626]";

const GOLD_BUTTON =
  "inline-flex items-center justify-center gap-2 rounded-md bg-[#D6AD55] text-sm font-semibold text-[#07111F] shadow-[0_10px_30px_-12px_rgba(214,173,85,0.8)] transition hover:-translate-y-0.5 hover:bg-[#E8C778] hover:shadow-[0_16px_40px_-12px_rgba(214,173,85,0.9)] motion-reduce:hover:translate-y-0";

const EYEBROW =
  "text-xs font-semibold uppercase tracking-[0.25em] text-[#8A6318] dark:text-[#D6AD55]";

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

function Logo({ className, priority }: { className: string; priority?: boolean }) {
  // Both logos are rendered and CSS shows the one for the current theme.
  return (
    <div className={className}>
      <Image
        src="/patel-electrical/logo-light-bg.png"
        alt="Patel Electrical: Services and Lighting"
        width={900}
        height={338}
        priority={priority}
        className="h-auto w-full dark:hidden"
      />
      <Image
        src="/patel-electrical/logo-dark-bg.png"
        alt="Patel Electrical: Services and Lighting"
        width={900}
        height={338}
        priority={priority}
        className="hidden h-auto w-full dark:block"
      />
    </div>
  );
}

/** Glowing light bulb with a pulsing bolt and orbiting sparks. Decorative. */
function BulbVisual() {
  const reduce = useReducedMotion();
  const loop = (duration: number, delay = 0) =>
    reduce ? { duration: 0 } : { duration, delay, repeat: Infinity, ease: "easeInOut" as const };

  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-110">
      {/* Glow */}
      <motion.div
        className="absolute inset-[12%] rounded-full bg-[#D6AD55]/40 blur-[70px] dark:bg-[#D6AD55]/30"
        animate={reduce ? undefined : { opacity: [0.55, 1, 0.55], scale: [0.95, 1.05, 0.95] }}
        transition={loop(4)}
      />

      {/* Rotating dashed ring */}
      <motion.div
        className="absolute inset-[4%] rounded-full border border-dashed border-[#A77B28]/40 dark:border-[#D6AD55]/30"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={reduce ? undefined : { duration: 40, repeat: Infinity, ease: "linear" }}
      />
      <div className="absolute inset-[16%] rounded-full border border-[#07111F]/10 dark:border-white/10" />

      {/* Sparks on the ring */}
      {[-60, 60, 180].map((deg, i) => {
        // Points on the dashed ring (radius 46% of the box).
        const rad = (deg * Math.PI) / 180;
        return (
          <motion.span
            key={deg}
            className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D6AD55] shadow-[0_0_14px_4px_rgba(214,173,85,0.7)]"
            style={{ left: `${50 + 46 * Math.cos(rad)}%`, top: `${50 + 46 * Math.sin(rad)}%` }}
            animate={reduce ? undefined : { opacity: [0.3, 1, 0.3] }}
            transition={loop(2.4, i * 0.8)}
          />
        );
      })}

      {/* Bulb */}
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
        <motion.path
          d="M100 38c-27 0-47 20-47 46 0 16 8 28 17 37 6 6 9 12 9 19v6h42v-6c0-7 3-13 9-19 9-9 17-21 17-37 0-26-20-46-47-46Z"
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-[#07111F] dark:stroke-white"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reduce ? 0 : 1.6, ease: "easeInOut" }}
        />
        {[156, 166].map((y, i) => (
          <motion.line
            key={y}
            x1={82 + i * 3}
            x2={118 - i * 3}
            y1={y}
            y2={y}
            strokeWidth="5"
            strokeLinecap="round"
            className="stroke-[#07111F]/60 dark:stroke-white/60"
            initial={{ opacity: reduce ? 1 : 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reduce ? 0 : 1.2 + i * 0.15 }}
          />
        ))}
        <motion.path
          d="M106 62 84 100h16l-8 34 24-42h-16l6-30Z"
          fill="#D6AD55"
          initial={{ opacity: reduce ? 1 : 0, scale: reduce ? 1 : 0.6 }}
          animate={
            reduce ? { opacity: 1, scale: 1 } : { opacity: [0, 1, 0.4, 1, 0.85, 1], scale: 1 }
          }
          transition={{ delay: reduce ? 0 : 1.3, duration: 1.1 }}
          style={{ transformOrigin: "100px 98px" }}
        />
      </svg>

      {/* Floating badges */}
      <motion.div
        className="absolute left-0 top-[18%] flex items-center gap-2 rounded-full border border-[#07111F]/10 bg-white/90 px-4 py-2 text-xs font-semibold text-[#07111F] shadow-lg backdrop-blur dark:border-white/10 dark:bg-[#0B1626]/90 dark:text-white"
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={loop(5)}
      >
        <House size={14} className="text-[#A77B28] dark:text-[#D6AD55]" /> Residential
      </motion.div>
      <motion.div
        className="absolute bottom-[16%] right-0 flex items-center gap-2 rounded-full border border-[#07111F]/10 bg-white/90 px-4 py-2 text-xs font-semibold text-[#07111F] shadow-lg backdrop-blur dark:border-white/10 dark:bg-[#0B1626]/90 dark:text-white"
        animate={reduce ? undefined : { y: [0, 8, 0] }}
        transition={loop(5, 1)}
      >
        <Building2 size={14} className="text-[#A77B28] dark:text-[#D6AD55]" /> Commercial
      </motion.div>
    </div>
  );
}

/** WhatsApp shortcut that appears on phones once the hero buttons scroll away. */
function FloatingWhatsApp() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Request a quote on WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          className={`fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#D6AD55] text-[#07111F] shadow-[0_10px_30px_-6px_rgba(214,173,85,0.9)] md:hidden ${FOCUS}`}
        >
          <span className="absolute inset-0 rounded-full bg-[#D6AD55] motion-safe:animate-ping motion-safe:opacity-40" />
          <MessageCircle size={24} className="relative" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

export default function PatelElectricalExperience() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen overflow-x-clip bg-white text-[#07111F] dark:bg-[#07111F] dark:text-white">
        {/* Navigation */}
        <header className="sticky top-0 z-40 border-b border-[#07111F]/10 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#07111F]/80">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 md:px-12">
            <Logo className="w-36 min-w-0 sm:w-44" priority />

            <div className="flex shrink-0 items-center gap-3">
              <a
                href={PHONE_HREF}
                className={`hidden items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-[#07111F]/80 transition-colors hover:text-[#8A6318] md:inline-flex dark:text-white/80 dark:hover:text-[#D6AD55] ${FOCUS}`}
              >
                <Phone size={16} /> {PHONE_LABEL}
              </a>
              <ThemeToggle
                className={`rounded-md border border-[#07111F]/15 p-2.5 text-[#07111F] transition-colors hover:bg-[#07111F]/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10 ${FOCUS}`}
              />
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className={`${GOLD_BUTTON} px-4 py-2.5 sm:px-5 sm:py-3 ${FOCUS}`}
              >
                <span className="sm:hidden">Quote</span>
                <span className="hidden sm:inline">Request a Quote</span>
              </a>
            </div>
          </div>
        </header>

        {/* Hero */}
        <section className="relative overflow-hidden bg-[#F7F5F0] dark:bg-[#07111F]">
          {/* Dotted grid background */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.35] bg-[radial-gradient(rgba(7,17,31,0.25)_1px,transparent_1px)] bg-size-[28px_28px] mask-[radial-gradient(ellipse_at_70%_40%,black,transparent_70%)] dark:bg-[radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)]"
          />
          <div
            aria-hidden="true"
            className="absolute -right-40 -top-40 h-130 w-130 rounded-full bg-[#D6AD55]/20 blur-[120px] dark:bg-[#D6AD55]/10"
          />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:px-12 md:py-28 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <motion.p
                className={`mb-6 flex items-center gap-2 ${EYEBROW}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <MapPin size={14} /> Electrical Services · Durban, South Africa
              </motion.p>

              <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight text-[#07111F] md:text-7xl dark:text-white">
                <motion.span
                  className="block"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  Powering Homes.
                </motion.span>
                <motion.span
                  className="block bg-linear-to-r from-[#8A6318] via-[#C9982F] to-[#8A6318] bg-clip-text text-transparent dark:from-[#D6AD55] dark:via-[#F3D58A] dark:to-[#D6AD55]"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  Supporting Businesses.
                </motion.span>
              </h1>

              <motion.p
                className="mt-8 max-w-xl text-base leading-8 text-[#07111F]/70 md:text-lg dark:text-white/70"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
              >
                Residential and commercial electrical installations, repairs and lighting
                solutions in Durban and surrounding areas.
              </motion.p>

              <motion.div
                className="mt-10 flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
              >
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group ${GOLD_BUTTON} px-7 py-4 ${FOCUS}`}
                >
                  Request a Quote
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </a>
                <a
                  href={PHONE_HREF}
                  className={`inline-flex items-center gap-2 rounded-md border border-[#07111F]/25 px-7 py-4 text-sm font-semibold text-[#07111F] transition-colors hover:border-[#A77B28] hover:bg-[#07111F]/5 dark:border-white/25 dark:text-white dark:hover:border-[#D6AD55] dark:hover:bg-white/10 ${FOCUS}`}
                >
                  <Phone size={16} /> Call {PHONE_LABEL}
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="mx-auto w-full max-w-sm lg:max-w-none"
            >
              <BulbVisual />
            </motion.div>
          </div>

          {/* Scrolling service ticker */}
          <div className="relative border-y border-[#07111F]/10 bg-white/60 py-4 dark:border-white/10 dark:bg-white/3">
            <div className="flex w-max motion-safe:animate-[pe-marquee_40s_linear_infinite]">
              {[0, 1].map((copy) => (
                <ul
                  key={copy}
                  aria-hidden={copy === 1}
                  className="flex shrink-0 items-center gap-10 pr-10 text-sm font-medium text-[#07111F]/70 dark:text-white/60"
                >
                  {SERVICES.map(({ title }) => (
                    <li key={title} className="flex items-center gap-10 whitespace-nowrap">
                      {title}
                      <Zap size={14} className="text-[#A77B28] dark:text-[#D6AD55]" aria-hidden="true" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="bg-white px-6 py-24 md:px-12 dark:bg-[#0B1626]">
          <div className="mx-auto max-w-7xl">
            <motion.div {...reveal}>
              <p className={EYEBROW}>Our Services</p>
              <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-[#07111F] md:text-5xl dark:text-white">
                Practical Electrical Solutions.
              </h2>
              <p className="mt-5 max-w-2xl leading-7 text-gray-600 dark:text-white/60">
                From lighting installations to electrical repairs and upgrades, we provide
                services for residential and commercial requirements.
              </p>
            </motion.div>

            <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {SERVICES.map(({ title, icon: Icon }, index) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: (index % 4) * 0.08 }}
                  className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-[#FBFAF7] transition duration-300 hover:-translate-y-1 hover:border-[#D6AD55] hover:shadow-[0_20px_50px_-25px_rgba(167,123,40,0.6)] p-4 motion-reduce:hover:translate-y-0 dark:border-white/10 dark:bg-[#07111F] dark:hover:border-[#D6AD55]/70 sm:p-6"
                >
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#D6AD55]/0 blur-2xl transition duration-500 group-hover:bg-[#D6AD55]/25" />
                  <span className="absolute right-4 top-4 text-xs sm:right-5 sm:top-5 sm:text-sm font-semibold text-[#07111F]/20 dark:text-white/20">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[#D6AD55]/15 text-[#8A6318] transition duration-300 group-hover:bg-[#D6AD55] group-hover:text-[#07111F] dark:text-[#D6AD55] dark:group-hover:text-[#07111F]">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3 className="relative mt-4 text-sm font-semibold leading-5 sm:mt-6 sm:text-base sm:leading-6 text-[#07111F] dark:text-white">
                    {title}
                  </h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section className="relative overflow-hidden bg-[#F5F5F3] px-6 py-24 md:px-12 dark:bg-[#07111F]">
          <div
            aria-hidden="true"
            className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#D6AD55]/15 blur-[100px] dark:bg-[#D6AD55]/10"
          />
          <div className="relative mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
            <motion.div {...reveal}>
              <p className={EYEBROW}>About Patel Electrical</p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-[#07111F] md:text-5xl dark:text-white">
                Electrical Work That Meets Your Needs.
              </h2>
              <p className="mt-6 text-base leading-8 text-gray-600 dark:text-white/60">
                Patel Electrical provides residential and commercial electrical services in
                Durban and surrounding areas. From lighting and installations to repairs and
                maintenance, get in touch to discuss your electrical requirements and request a
                quote.
              </p>
            </motion.div>

            <motion.ul {...reveal} transition={{ ...reveal.transition, delay: 0.15 }} className="grid gap-4">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-4 rounded-xl border border-[#07111F]/10 bg-white px-5 py-4 font-medium text-[#07111F] transition hover:border-[#D6AD55] dark:border-white/10 dark:bg-[#0B1626] dark:text-white dark:hover:border-[#D6AD55]/70"
                >
                  <CheckCircle2 size={20} className="shrink-0 text-[#A77B28] dark:text-[#D6AD55]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </motion.ul>
          </div>
        </section>

        {/* Contact */}
        <section className="relative overflow-hidden bg-[#07111F] px-6 py-28 text-center md:px-12 dark:bg-[#0B1626]">
          <motion.div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-105 w-105 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D6AD55]/20 blur-[120px]"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div {...reveal} className="relative mx-auto max-w-3xl">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D6AD55]/15 text-[#D6AD55]">
              <Zap size={26} aria-hidden="true" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D6AD55]">
              Get in Touch
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight text-white md:text-6xl">
              Let&apos;s Discuss Your Electrical Project.
            </h2>
            <p className="mx-auto mt-6 max-w-xl leading-8 text-white/60">
              Contact Patel Electrical for residential or commercial electrical work in Durban
              and surrounding areas.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className={`${GOLD_BUTTON} px-8 py-4 ${FOCUS_ON_NAVY}`}
              >
                <MessageCircle size={18} aria-hidden="true" /> Request a Quote on WhatsApp
              </a>
              <a
                href={PHONE_HREF}
                className={`inline-flex items-center gap-2 rounded-md border border-white/25 px-8 py-4 text-sm font-semibold text-white transition-colors hover:border-[#D6AD55] hover:bg-white/10 ${FOCUS_ON_NAVY}`}
              >
                <Phone size={16} aria-hidden="true" /> {PHONE_LABEL}
              </a>
            </div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="bg-[#F5F5F3] px-6 py-10 text-center text-sm text-[#07111F]/60 dark:bg-[#050C15] dark:text-white/50">
          <Logo className="mx-auto w-40" />

          <p className="mt-4">Durban, South Africa</p>
          <p className="mt-2">{PHONE_LABEL}</p>

          <div className="my-8 border-t border-[#07111F]/10 dark:border-white/10" />

          <p>
            Website developed by{" "}
            <Link
              href="/"
              className={`rounded-sm font-medium text-[#8A6318] transition-colors hover:text-[#07111F] dark:text-[#D6AD55] dark:hover:text-white ${FOCUS}`}
            >
              Hansrod Technologies
            </Link>
          </p>

          <p className="mt-3">
            {/* Hard-coded: new Date() breaks static prerendering. Update each January. */}
            © 2026 Patel Electrical. All rights reserved.
          </p>
        </footer>

        <FloatingWhatsApp />
      </main>
    </MotionConfig>
  );
}
