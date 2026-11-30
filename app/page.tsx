"use client";

import { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import {
  Menu,
  X,
  Code,
  ShoppingCart,
  Bot,
  Cpu,
  type LucideIcon,
} from "lucide-react";

import Image from "next/image";
import dynamic from "next/dynamic";
import ThemeToggle from "@/app/ThemeToggle";

const OrbitalScene = dynamic(() => import("@/app/OrbitalScene"), {
  ssr: false,
});

/** Dark logo has a solid navy background; the light one is transparent with navy text. */
function Logo({ className, priority }: { className: string; priority?: boolean }) {
  return (
    <>
      <Image
        src="/logo-new.png"
        alt="Hansrod Technologies"
        width={1457}
        height={403}
        priority={priority}
        className={`hidden h-auto dark:block ${className}`}
      />
      <Image
        src="/logo-light.png"
        alt="Hansrod Technologies"
        width={1457}
        height={403}
        priority={priority}
        className={`h-auto dark:hidden ${className}`}
      />
    </>
  );
}

const SITE_URL = "https://hansrodtechnologies.com";
const CONTACT_EMAIL = "info@hansrodtechnologies.com";

const NAV_LINKS = [
  ["Home", "#home"],
  ["Services", "#services"],
  ["About", "#about"],
  ["Portfolio", "#portfolio"],
  ["Contact", "#contact"],
] as const;

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-page";

type Service = {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
};

const SERVICES: Service[] = [
  {
    number: "01",
    icon: Code,
    title: "Web Development",
    description:
      "Modern, responsive websites designed to strengthen your brand and turn visitors into customers.",
    features: ["Business websites", "Custom web applications", "Responsive design"],
  },
  {
    number: "02",
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    description:
      "Powerful online stores that make selling products and managing orders simple.",
    features: ["Online stores", "Payment integration", "Order management"],
  },
  {
    number: "03",
    icon: Bot,
    title: "AI & Automation",
    description:
      "Intelligent systems that automate repetitive tasks and create smarter customer experiences.",
    features: ["AI chatbots", "Business automation", "AI integrations"],
  },
  {
    number: "04",
    icon: Cpu,
    title: "Custom Software",
    description:
      "Purpose-built software engineered around your business processes and unique requirements.",
    features: ["Custom platforms", "Business systems", "Software integrations"],
  },
];

type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  visual: "corporate" | "store" | "ai";
  /** Real client work (shows a "Client Project" badge) vs. a concept piece. */
  client?: boolean;
  /** Live site link, shown as "Visit Live Site". */
  url?: string;
  urlLabel?: string;
  /** Real screenshot (from /public). When set, it replaces the illustrated mockup. */
  image?: { src: string; alt: string };
};

const PROJECTS: Project[] = [
  {
    id: "corporate-website",
    title: "Corporate Website",
    category: "Web Development",
    description:
      "A premium digital presence designed to help a professional business build trust, communicate its value and attract customers.",
    tags: ["Responsive Design", "Modern UI", "SEO Ready"],
    visual: "corporate",
  },
  {
    id: "wadud-perfumes",
    title: "WADUD Perfumes",
    category: "Shopify E-commerce",
    description:
      "A complete Shopify e-commerce store designed, developed and launched for WADUD Perfumes, featuring a customised storefront, product catalogue and online shopping experience.",
    tags: ["Shopify", "Store Design", "E-commerce"],
    visual: "store",
    image: {
      src: "/portfolio/wadud-perfumes.webp",
      alt: "WADUD Perfumes homepage: dark and gold hero with the WADUD wordmark, the tagline “Smell good, it’s Sunnah” and perfume oil bottles",
    },
    client: true,
    url: "https://wadudperfumes.com/",
    urlLabel: "Visit Live Store",
  },
  {
    id: "intelligent-business-platform",
    title: "Intelligent Business Platform",
    category: "AI & Custom Software",
    description:
      "An intelligent business platform concept showcasing data insights, automation and smarter digital workflows.",
    tags: ["AI Integration", "Analytics", "Automation"],
    visual: "ai",
  },
];

const STRENGTHS = [
  {
    title: "Innovation",
    description: "Turning ambitious ideas into intelligent digital solutions.",
  },
  {
    title: "Quality Engineering",
    description: "Building reliable, scalable and carefully crafted software.",
  },
  {
    title: "Global Reach",
    description: "Working with businesses in South Africa and worldwide.",
  },
];

/** Shared fade-up used by every section heading. */
const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8 },
} as const;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu with the Escape key
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    // reducedMotion="user": skips transform animations for visitors who ask for less motion
    <MotionConfig reducedMotion="user">
      {/* overflow-x-clip (not overflow-hidden) so the sticky nav keeps working */}
      <main className="min-h-screen overflow-x-clip bg-page text-fg">

        {/* Navigation */}
        <nav className="sticky top-0 z-50 flex items-center justify-between bg-page/80 px-6 py-5 backdrop-blur-xl md:px-12">
          <a href="#home" className={`rounded-sm ${FOCUS_RING}`}>
            <Logo priority className="w-[160px] md:w-[220px]" />
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-8 text-sm text-soft md:flex">
            {NAV_LINKS.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className={`rounded-sm transition hover:text-fg ${FOCUS_RING}`}
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className={`hidden rounded-full bg-brand text-white px-5 py-3 text-sm font-semibold shadow-[0_0_30px_-10px_#087BFF] transition hover:bg-brand-dark sm:inline-flex ${FOCUS_RING}`}
            >
              Get a Quote
            </a>

            <ThemeToggle
              className={`rounded-lg border border-brand/40 p-2.5 text-fg transition hover:bg-brand/10 ${FOCUS_RING}`}
            />

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className={`rounded-lg border border-brand/40 p-2 text-fg transition hover:bg-brand/10 md:hidden ${FOCUS_RING}`}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile dropdown */}
          {menuOpen && (
            <div
              id="mobile-menu"
              className="absolute left-0 right-0 top-full mx-4 rounded-2xl border border-brand/20 bg-surface p-6 shadow-xl md:hidden"
            >
              <div className="flex flex-col gap-5 text-sm text-soft">
                {NAV_LINKS.map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className={`rounded-sm transition hover:text-accent ${FOCUS_RING}`}
                  >
                    {label}
                  </a>
                ))}

                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-full bg-brand text-white px-5 py-3 text-center font-semibold ${FOCUS_RING}`}
                >
                  Get a Quote
                </a>
              </div>
            </div>
          )}
        </nav>

        {/* Cinematic Hero */}
        <section
          id="home"
          className="relative flex min-h-[85svh] items-center justify-center px-5 py-16 pb-28 text-center"
        >
          {/* Atmospheric background glow */}
          <div className="pointer-events-none absolute left-1/2 top-[45%] h-[550px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/15 blur-[140px]" />

          {/* Large 3D sphere behind headline */}
          <OrbitalScene />

          {/* Dark text readability gradient */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--page)_80%,transparent)_0%,color-mix(in_oklab,var(--page)_55%,transparent)_42%,transparent_75%)]" />

          {/* Hero content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10 mx-auto max-w-5xl"
          >
            <p className="mb-7 text-xs font-semibold uppercase tracking-[0.25em] text-accent sm:text-sm md:tracking-[0.45em]">
              Software · Websites · Intelligent Solutions
            </p>

            <h1 className="text-6xl font-extrabold tracking-tight sm:text-7xl md:text-8xl lg:text-9xl">
              Beyond
              <span className="block text-brand-ink">Ideas.</span>
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-strong md:text-xl">
              We transform ambitious ideas into powerful digital experiences
              that move businesses forward. From websites to intelligent
              software, we build solutions without boundaries.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="#services"
                className={`rounded-full bg-brand text-white px-8 py-4 font-semibold shadow-[0_0_35px_-10px_#087BFF] transition hover:bg-brand-dark ${FOCUS_RING}`}
              >
                Explore Our Services
              </a>

              <a
                href="#contact"
                className={`rounded-full border border-blue-400/60 bg-page/40 px-8 py-4 font-semibold backdrop-blur-sm transition hover:bg-brand/10 ${FOCUS_RING}`}
              >
                Start a Project
              </a>
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 sm:block">
            <div className="flex flex-col items-center gap-2 text-xs tracking-widest text-muted">
              <span>SCROLL TO EXPLORE</span>
              <div className="h-8 w-px bg-linear-to-b from-blue-400 to-transparent" />
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="relative px-6 py-28 md:px-12 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <motion.div {...fadeUp} className="mx-auto mb-16 max-w-3xl text-center">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-brand-ink">
                What We Do
              </p>

              <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">
                Technology That Drives{" "}
                <span className="text-brand-ink">Progress.</span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
                We combine creativity, engineering and intelligent technology
                to build digital solutions that help businesses grow.
              </p>
            </motion.div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((service, index) => {
                const Icon = service.icon;
                return (
                  <motion.div
                    key={service.number}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.12 }}
                    className="group relative overflow-hidden rounded-2xl border border-fg/10 bg-surface p-7 transition duration-300 hover:-translate-y-2 hover:border-brand/50 hover:shadow-[0_15px_50px_-20px_#087BFF]"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute right-5 top-5 text-5xl font-black text-fg/4"
                    >
                      {service.number}
                    </div>

                    <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-brand-ink transition group-hover:bg-brand group-hover:text-white">
                      <Icon size={26} aria-hidden="true" />
                    </div>

                    <h3 className="text-xl font-bold text-fg">{service.title}</h3>

                    <p className="mt-4 min-h-[100px] text-sm leading-relaxed text-muted">
                      {service.description}
                    </p>

                    <div className="mt-6 space-y-3 border-t border-fg/10 pt-6">
                      {service.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-3 text-sm text-soft"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_10px_#087BFF]" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <a
                      href="#contact"
                      className={`mt-8 inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-brand-ink transition-all hover:gap-4 ${FOCUS_RING}`}
                    >
                      Discuss a project <span aria-hidden="true">→</span>
                    </a>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="relative overflow-hidden border-t border-fg/5 px-6 py-28 md:px-12 lg:px-20"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
            {/* Left: Company introduction */}
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-brand-ink">
                About Hansrod Technologies
              </p>

              <h2 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                Technology That Moves{" "}
                <span className="text-brand-ink">Businesses Forward.</span>
              </h2>

              <p className="mt-7 text-lg font-medium text-strong">
                Built in South Africa. Connecting businesses to possibilities worldwide.
              </p>

              <p className="mt-5 leading-relaxed text-muted">
                At Hansrod Technologies, we believe great technology starts with
                great ideas. We work with businesses to transform those ideas into
                powerful websites, intelligent systems and custom software
                solutions.
              </p>

              <p className="mt-4 leading-relaxed text-muted">
                Our approach combines creative thinking, modern engineering and
                a commitment to building digital experiences that deliver real
                value.
              </p>

              <a
                href="#contact"
                className={`mt-9 inline-flex items-center gap-3 rounded-full bg-brand text-white px-7 py-4 font-semibold shadow-[0_0_30px_-10px_#087BFF] transition hover:bg-brand-dark ${FOCUS_RING}`}
              >
                Let&apos;s Work Together <span aria-hidden="true">→</span>
              </a>
            </motion.div>

            {/* Right: Global technology visual */}
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              aria-hidden="true"
              className="relative mx-auto flex aspect-square w-full max-w-[480px] items-center justify-center"
            >
              <div className="absolute inset-10 rounded-full bg-blue-600/20 blur-[90px]" />

              <div className="relative flex aspect-square w-[85%] items-center justify-center rounded-full border border-brand/20 bg-linear-to-br from-blue-500/10 via-surface to-page shadow-[0_0_80px_-30px_#087BFF]">
                <div className="absolute inset-5 rounded-full border border-blue-400/20" />
                <div className="absolute inset-12 rounded-full border border-blue-400/10" />

                <div className="absolute h-full w-full rounded-full border border-dashed border-blue-400/30 motion-safe:animate-[spin_25s_linear_infinite]" />

                <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-brand/20 shadow-[0_0_60px_#087BFF]">
                  <div className="h-16 w-16 rounded-full bg-linear-to-br from-cyan-300 via-brand to-blue-900 shadow-[0_0_35px_#087BFF]" />
                </div>

                <div className="absolute left-[8%] top-[28%] h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_20px_#00C8FF]" />
                <div className="absolute right-[12%] top-[35%] h-2.5 w-2.5 rounded-full bg-brand shadow-[0_0_20px_#087BFF]" />
                <div className="absolute bottom-[15%] left-[30%] h-2.5 w-2.5 rounded-full bg-blue-300 shadow-[0_0_20px_#087BFF]" />

                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-brand/20 bg-page/80 px-5 py-2 text-xs font-semibold tracking-widest text-accent backdrop-blur-md">
                  CONNECTING POSSIBILITIES
                </div>
              </div>
            </motion.div>
          </div>

          {/* Company strengths */}
          <div className="mx-auto mt-24 grid max-w-7xl gap-8 border-t border-fg/10 pt-12 sm:grid-cols-3">
            {STRENGTHS.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="text-center sm:text-left"
              >
                <h3 className="text-lg font-bold text-fg">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Portfolio Section */}
        <section
          id="portfolio"
          className="relative border-t border-fg/5 px-6 py-28 md:px-12 lg:px-20"
        >
          <div className="mx-auto max-w-7xl">
            <motion.div {...fadeUp} className="mx-auto mb-16 max-w-3xl text-center">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-brand-ink">
                Portfolio
              </p>

              <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">
                Selected <span className="text-brand-ink">Work.</span>
              </h2>

              <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
                Explore a glimpse of what we can create. A selection of client
                work and concept projects showcasing our approach to innovative
                design, powerful technology and meaningful digital experiences.
              </p>
            </motion.div>

            <div className="grid gap-8 lg:grid-cols-3">
              {PROJECTS.map((project, index) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: index * 0.15 }}
                  className="group overflow-hidden rounded-2xl border border-fg/10 bg-surface transition duration-300 hover:-translate-y-2 hover:border-brand/40"
                >
                  {/* Project visual */}
                  <div className="relative flex h-64 items-center justify-center overflow-hidden bg-linear-to-br from-[#DCE8F7] via-page to-surface-2 dark:from-[#102B4B] dark:to-[#06101D] p-6">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,123,255,0.18),transparent_70%)]" />

                    {project.image && (
                      <div className="relative w-full max-w-[340px] overflow-hidden rounded-xl border border-blue-400/30 bg-page shadow-2xl transition duration-500 group-hover:scale-105">
                        {/* Browser chrome */}
                        <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-fg/10 px-3 py-2">
                          <span className="h-2 w-2 rounded-full bg-slate-600" />
                          <span className="h-2 w-2 rounded-full bg-slate-600" />
                          <span className="h-2 w-2 rounded-full bg-slate-600" />
                        </div>
                        <Image
                          src={project.image.src}
                          alt={project.image.alt}
                          width={1400}
                          height={723}
                          sizes="(min-width: 1024px) 340px, 90vw"
                          className="h-auto w-full"
                        />
                      </div>
                    )}

                    {!project.image && project.visual === "corporate" && (
                      <div aria-hidden="true" className="relative w-full max-w-[280px] rounded-xl border border-blue-400/30 bg-page p-4 shadow-2xl transition duration-500 group-hover:scale-105">
                        <div className="flex items-center justify-between border-b border-fg/10 pb-3">
                          <div className="h-3 w-20 rounded bg-brand/70" />
                          <div className="flex gap-2">
                            <div className="h-2 w-5 rounded bg-slate-600" />
                            <div className="h-2 w-5 rounded bg-slate-600" />
                          </div>
                        </div>
                        <div className="py-7">
                          <div className="h-4 w-3/4 rounded bg-fg/80" />
                          <div className="mt-3 h-2 w-full rounded bg-slate-700" />
                          <div className="mt-2 h-2 w-2/3 rounded bg-slate-700" />
                          <div className="mt-5 h-8 w-24 rounded-full bg-brand" />
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="h-10 rounded bg-blue-500/20" />
                          <div className="h-10 rounded bg-blue-500/20" />
                          <div className="h-10 rounded bg-blue-500/20" />
                        </div>
                      </div>
                    )}

                    {!project.image && project.visual === "store" && (
                      <div aria-hidden="true" className="relative w-full max-w-[280px] rounded-xl border border-blue-400/30 bg-page p-4 shadow-2xl transition duration-500 group-hover:scale-105">
                        <div className="flex items-center justify-between border-b border-fg/10 pb-3">
                          <div className="h-3 w-16 rounded bg-brand/70" />
                          <div className="h-5 w-5 rounded-full bg-blue-500/30" />
                        </div>
                        <div className="mt-4 grid grid-cols-2 gap-3">
                          <div className="h-20 rounded-lg bg-linear-to-br from-blue-400/40 to-blue-900/30" />
                          <div className="h-20 rounded-lg bg-linear-to-br from-cyan-400/30 to-blue-900/40" />
                          <div className="h-20 rounded-lg bg-linear-to-br from-indigo-400/30 to-blue-900/40" />
                          <div className="h-20 rounded-lg bg-linear-to-br from-blue-300/30 to-slate-900" />
                        </div>
                        <div className="mt-4 h-2 w-2/3 rounded bg-slate-600" />
                      </div>
                    )}

                    {!project.image && project.visual === "ai" && (
                      <div aria-hidden="true" className="relative w-full max-w-[280px] rounded-xl border border-blue-400/30 bg-page p-4 shadow-2xl transition duration-500 group-hover:scale-105">
                        <div className="flex items-center justify-between">
                          <div className="h-3 w-24 rounded bg-brand/70" />
                          <div className="h-3 w-3 rounded-full bg-green-400 shadow-[0_0_12px_#4ade80]" />
                        </div>
                        <div className="mt-5 grid grid-cols-3 gap-2">
                          <div className="h-12 rounded bg-blue-500/20" />
                          <div className="h-12 rounded bg-blue-500/20" />
                          <div className="h-12 rounded bg-blue-500/20" />
                        </div>
                        <div className="mt-4 flex h-20 items-end gap-2 rounded-lg bg-blue-500/10 p-3">
                          <div className="h-1/3 flex-1 rounded-t bg-blue-400/60" />
                          <div className="h-2/3 flex-1 rounded-t bg-blue-400/70" />
                          <div className="h-1/2 flex-1 rounded-t bg-blue-400/60" />
                          <div className="h-full flex-1 rounded-t bg-brand" />
                          <div className="h-3/4 flex-1 rounded-t bg-blue-400/70" />
                        </div>
                      </div>
                    )}

                    <span className="absolute left-5 top-5 rounded-full border border-brand/30 bg-page/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent">
                      {project.client ? "Client Project" : "Concept Project"}
                    </span>
                  </div>

                  {/* Project details */}
                  <div className="p-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-ink">
                      {project.category}
                    </p>

                    <h3 className="mt-3 text-xl font-bold text-fg">{project.title}</h3>

                    <p className="mt-4 min-h-[100px] text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-fg/10 bg-fg/5 px-3 py-1.5 text-xs text-soft"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`mt-6 inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-brand-ink transition hover:text-fg ${FOCUS_RING}`}
                      >
                        {project.urlLabel ?? "Visit Live Site"}
                        <span aria-hidden="true">↗</span>
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="relative overflow-hidden border-t border-fg/5 px-6 py-28 md:px-12 lg:px-20"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(8,123,255,0.12),transparent_60%)]" />

          <div className="relative mx-auto max-w-7xl">
            <motion.div {...fadeUp} className="mx-auto mb-16 max-w-3xl text-center">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-brand-ink">
                Contact Us
              </p>
              <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">
                Let&apos;s Build Something <span className="text-brand-ink">Great.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
                Have an idea, a project or a business challenge? Let&apos;s talk
                about how we can bring it to life.
              </p>
            </motion.div>

            <div className="grid gap-12 md:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, x: -35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-2xl font-bold text-fg">
                  Let&apos;s Start a Conversation
                </h3>
                <p className="mt-4 leading-7 text-muted">
                  Tell us about your project. Whether you need a website, an
                  online store, intelligent automation or custom software,
                  we&apos;d love to hear from you.
                </p>

                <div className="mt-10 space-y-6">
                  <div>
                    <p className="text-sm text-subtle">Email</p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className={`mt-1 inline-block rounded-sm text-fg transition hover:text-brand-ink ${FOCUS_RING}`}
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>

                  <div>
                    <p className="text-sm text-subtle">Location</p>
                    <p className="mt-1 text-fg">
                      South Africa · Serving Clients Worldwide
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.form
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
                action={`https://formsubmit.co/${CONTACT_EMAIL}`}
                method="POST"
                className="space-y-5 rounded-2xl border border-fg/10 bg-surface p-6 md:p-8"
              >
                <input type="hidden" name="_subject" value="New Hansrod Technologies Enquiry" />
                <input type="hidden" name="_captcha" value="true" />
                <input type="hidden" name="_template" value="table" />
                {/* Send visitors back to our own thank-you page instead of FormSubmit's */}
                <input type="hidden" name="_next" value={`${SITE_URL}/thank-you`} />
                {/* Honeypot: hidden from people, bots fill it in and get rejected */}
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm text-soft">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-fg/10 bg-page px-4 py-3 text-fg outline-none transition placeholder:text-subtle focus:border-brand focus:ring-2 focus:ring-brand/30"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm text-soft">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-fg/10 bg-page px-4 py-3 text-fg outline-none transition placeholder:text-subtle focus:border-brand focus:ring-2 focus:ring-brand/30"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-2 block text-sm text-soft">
                    Tell Us About Your Project
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell us what you have in mind..."
                    className="w-full resize-none rounded-lg border border-fg/10 bg-page px-4 py-3 text-fg outline-none transition placeholder:text-subtle focus:border-brand focus:ring-2 focus:ring-brand/30"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-brand text-white px-6 py-4 font-semibold shadow-[0_0_30px_-10px_#087BFF] transition hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  Send Enquiry
                </button>
              </motion.form>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-fg/10 bg-surface-2 px-6 py-12 md:px-12 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 md:grid-cols-3">
              <div>
                <a href="#home" className={`inline-block rounded-sm ${FOCUS_RING}`}>
                  <Logo className="w-52" />
                </a>
                <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
                  Beyond Ideas. Building modern software, websites and
                  intelligent solutions for businesses worldwide.
                </p>
              </div>

              <div>
                <h3 className="mb-4 font-semibold text-fg">Quick Links</h3>
                <div className="flex flex-col items-start gap-3 text-sm text-muted">
                  {NAV_LINKS.map(([label, href]) => (
                    <a
                      key={label}
                      href={href}
                      className={`rounded-sm transition hover:text-brand-ink ${FOCUS_RING}`}
                    >
                      {label}
                    </a>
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
              </div>
            </div>

            <div className="mt-12 border-t border-fg/10 pt-6 text-center">
              {/* Hard-coded: new Date() breaks static prerendering here. Update each January. */}
              <p className="text-xs text-subtle">
                © 2026 Hansrod Technologies. All rights reserved.
              </p>
              <p className="mt-2 text-xs tracking-wider text-brand-ink">BEYOND IDEAS.</p>
            </div>
          </div>
        </footer>
      </main>
    </MotionConfig>
  );
}
