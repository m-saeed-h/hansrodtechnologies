"use client";

import { MotionConfig, motion } from "framer-motion";
import { Code, ShoppingCart, Bot, Cpu } from "lucide-react";

import Image from "next/image";
import dynamic from "next/dynamic";

import SiteNav from "@/app/_components/SiteNav";
import SiteFooter from "@/app/_components/SiteFooter";
import ServiceCard, { type Service } from "@/app/_components/ServiceCard";
import OrbitVisual from "@/app/_components/OrbitVisual";
import ContactSection from "@/app/_components/ContactSection";
import { FOCUS_RING, HOME_LINKS, fadeUp } from "@/app/_components/ui";

const OrbitalScene = dynamic(() => import("@/app/OrbitalScene"), {
  ssr: false,
});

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
    id: "patel-electrical",
    title: "Patel Electrical",
    category: "Business Website",
    description:
      "A modern website for a Durban electrical contractor, with light and dark modes, animated service highlights and one-tap WhatsApp and phone enquiries.",
    tags: ["Responsive Design", "Light & Dark Mode", "WhatsApp Leads"],
    visual: "corporate",
    image: {
      src: "/portfolio/patel-electrical.webp",
      alt: "Patel Electrical homepage: navy and gold hero reading “Powering Homes. Supporting Businesses.” beside a glowing light bulb illustration",
    },
    client: true,
    url: "/projects/patel-electrical",
    urlLabel: "View Website",
  },
  {
    id: "bakestagram",
    title: "Bakestagram",
    category: "Business Website",
    description:
      "A warm, photo-led website for a Bradford home bakery, with a filterable gallery of their bakes, their roadside Cake Shed and quick WhatsApp enquiries.",
    tags: ["Responsive Design", "Photo Gallery", "WhatsApp Leads"],
    visual: "corporate",
    image: {
      src: "/portfolio/bakestagram.webp",
      alt: "Bakestagram homepage: “Sweet things. Made special.” beside a collage of a raspberry cake, a pink heart cake and cupcakes",
    },
    client: true,
    url: "/projects/bakestagram",
    urlLabel: "View Website",
  },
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

export default function Home() {
  return (
    // reducedMotion="user": skips transform animations for visitors who ask for less motion
    <MotionConfig reducedMotion="user">
      {/* overflow-x-clip (not overflow-hidden) so the sticky nav keeps working */}
      <main className="min-h-screen overflow-x-clip bg-page text-fg">

        <SiteNav links={HOME_LINKS} homeHref="#home" quoteHref="#contact" />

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
              {SERVICES.map((service, index) => (
                <ServiceCard
                  key={service.number}
                  service={service}
                  index={index}
                  ctaHref="#contact"
                />
              ))}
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
            <OrbitVisual label="CONNECTING POSSIBILITIES" />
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

            {/* Flex-wrap so an odd last card sits centred instead of alone on the left. */}
            <div className="flex flex-wrap justify-center gap-8">
              {PROJECTS.map((project, index) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: index * 0.15 }}
                  className="group w-full overflow-hidden rounded-2xl border border-fg/10 bg-surface transition duration-300 md:w-[calc(50%-1rem)] hover:-translate-y-2 hover:border-brand/40"
                >
                  {/* Project visual */}
                  <div className="relative flex h-72 items-center justify-center overflow-hidden bg-linear-to-br from-[#DCE8F7] via-page to-surface-2 dark:from-[#102B4B] dark:to-[#06101D] p-6">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,123,255,0.18),transparent_70%)]" />

                    {project.image && (
                      <div className="relative w-full max-w-100 overflow-hidden rounded-xl border border-blue-400/30 bg-page shadow-2xl transition duration-500 group-hover:scale-105">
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
                          sizes="(min-width: 768px) 400px, 90vw"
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

                  </div>

                  {/* Project details */}
                  <div className="p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-ink">
                        {project.category}
                      </p>
                      <span className="rounded-full border border-brand/30 bg-brand/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent">
                        {project.client ? "Client Project" : "Concept Project"}
                      </span>
                    </div>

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

        <ContactSection />

        <SiteFooter links={HOME_LINKS} homeHref="#home" />
      </main>
    </MotionConfig>
  );
}
