
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Code, ShoppingCart, Bot, Cpu } from "lucide-react";

import Image from "next/image";
import dynamic from "next/dynamic";

const OrbitalScene = dynamic(() => import("@/app/OrbitalScene"), {
  ssr: false,
});



const NAV_LINKS = [
  ["Home", "#home"],
  ["Services", "#services"],
  ["About", "#about"],
  ["Portfolio", "#portfolio"],
  ["Contact", "#contact"],
] as const;

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07111F]";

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
    <main className="min-h-screen overflow-hidden bg-[#07111F] text-white">

      {/* Navigation */}
      <nav className="sticky top-0 z-50 flex items-center justify-between bg-[#07111F]/80 px-6 py-5 backdrop-blur-xl md:px-12">
        <Image
          src="/logo-new.png"
          alt="Hansrod Technologies"
          width={220}
          height={80}
          priority
          className="h-auto w-[160px] md:w-[220px]"
        />

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          {NAV_LINKS.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className={`rounded-sm transition hover:text-white ${FOCUS_RING}`}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className={`hidden rounded-full bg-brand px-5 py-3 text-sm font-semibold shadow-[0_0_30px_-10px_#087BFF] transition hover:bg-brand-dark sm:inline-flex ${FOCUS_RING}`}
          >
            Get a Quote
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className={`rounded-lg border border-brand/40 p-2 text-white transition hover:bg-blue-500/10 md:hidden ${FOCUS_RING}`}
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
            className="absolute left-0 right-0 top-full mx-4 rounded-2xl border border-blue-500/20 bg-[#0B192B] p-6 shadow-xl md:hidden"
          >
            <div className="flex flex-col gap-5 text-sm text-slate-300">
              {NAV_LINKS.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-sm transition hover:text-blue-400 ${FOCUS_RING}`}
                >
                  {label}
                </a>
              ))}

              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className={`rounded-full bg-brand px-5 py-3 text-center font-semibold text-white ${FOCUS_RING}`}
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
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(7,17,31,0.80)_0%,rgba(7,17,31,0.55)_42%,transparent_75%)]" />

        {/* Hero content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 mx-auto max-w-5xl"
        >
          <p className="mb-7 text-xs font-semibold uppercase tracking-[0.25em] text-blue-400 sm:text-sm md:tracking-[0.45em]">
            Software · Websites · Intelligent Solutions
          </p>

          <h1 className="text-6xl font-extrabold tracking-tight sm:text-7xl md:text-8xl lg:text-9xl">
            Beyond
            <span className="block text-brand">Ideas.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-slate-200 md:text-xl">
            We transform ambitious ideas into powerful digital experiences
            that move businesses forward. From websites to intelligent
            software, we build solutions without boundaries.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#services"
              className={`rounded-full bg-brand px-8 py-4 font-semibold shadow-[0_0_35px_-10px_#087BFF] transition hover:bg-brand-dark ${FOCUS_RING}`}
            >
              Explore Our Services
            </a>

            <a
              href="#contact"
              className={`rounded-full border border-blue-400/60 bg-[#07111F]/40 px-8 py-4 font-semibold backdrop-blur-sm transition hover:bg-blue-500/10 ${FOCUS_RING}`}
            >
              Start a Project
            </a>
          </div>
        </motion.div>

        {/* Scroll indicator */}
       <div className="hidden sm:block absolute bottom-6 left-1/2 z-10 -translate-x-1/2">s
          <div className="flex flex-col items-center gap-2 text-xs tracking-widest text-slate-400">
            <span>SCROLL TO EXPLORE</span>
            <div className="h-8 w-px bg-gradient-to-b from-blue-400 to-transparent" />
          </div>
        </div>

      </section>


{/* Services Section */}
<section
  id="services"
  className="relative px-6 py-28 md:px-12 lg:px-20"
>
  <div className="mx-auto max-w-7xl">

    {/* Section heading */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mx-auto mb-16 max-w-3xl text-center"
    >
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-brand">
        What We Do
      </p>

   <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">
  Technology That Drives{" "}
  <span className="text-brand">Progress.</span>
</h2>
      <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg">
        We combine creativity, engineering and intelligent technology
        to build digital solutions that help businesses grow.
      </p>
    </motion.div>

    {/* Service cards */}
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

      {[
        {
          number: "01",
          icon: "01",
          title: "Web Development",
          description:
            "Modern, responsive websites designed to strengthen your brand and turn visitors into customers.",
          features: ["Business websites", "Custom web applications", "Responsive design"],
        },
        {
          number: "02",
          icon: "02",
          title: "E-commerce Solutions",
          description:
            "Powerful online stores that make selling products and managing orders simple.",
          features: ["Online stores", "Payment integration", "Order management"],
        },
        {
          number: "03",
          icon: "03",
          title: "AI & Automation",
          description:
            "Intelligent systems that automate repetitive tasks and create smarter customer experiences.",
          features: ["AI chatbots", "Business automation", "AI integrations"],
        },
        {
          number: "04",
          icon: "04",
          title: "Custom Software",
          description:
            "Purpose-built software engineered around your business processes and unique requirements.",
          features: ["Custom platforms", "Business systems", "Software integrations"],
        },
      ].map((service, index) => (
        <motion.div
          key={service.number}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.12 }}
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B192B] p-7 transition duration-300 hover:-translate-y-2 hover:border-brand/50 hover:shadow-[0_15px_50px_-20px_#087BFF]"
        >
          <div className="absolute right-5 top-5 text-5xl font-black text-white/[0.04]">
            {service.icon}
          </div>

          <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-lg font-bold text-brand transition group-hover:bg-brand group-hover:text-white">
             {index === 0 && <Code size={26} />}
  {index === 1 && <ShoppingCart size={26} />}
  {index === 2 && <Bot size={26} />}
  {index === 3 && <Cpu size={26} />}
          </div>

          <h3 className="text-xl font-bold text-white">
            {service.title}
          </h3>

          <p className="mt-4 min-h-[100px] text-sm leading-relaxed text-slate-400">
            {service.description}
          </p>

          <div className="mt-6 space-y-3 border-t border-white/10 pt-6">
            {service.features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 text-sm text-slate-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_10px_#087BFF]" />
                {feature}
              </div>
            ))}
          </div>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:gap-4"
          >
            Discuss a project <span>→</span>
          </a>
        </motion.div>
      ))}

    </div>
  </div>
</section>



{/* About Section */}
<section
  id="about"
  className="relative overflow-hidden border-t border-white/5 px-6 py-28 md:px-12 lg:px-20"
>
  <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">

    {/* Left: Company introduction */}
    <motion.div
      initial={{ opacity: 0, x: -35 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-brand">
        About Hansrod Technologies
      </p>

      <h2 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
        Technology That Moves{" "}
        <span className="text-brand">Businesses Forward.</span>
      </h2>

      <p className="mt-7 text-lg font-medium text-slate-200">
        Built in South Africa. Connecting businesses to possibilities worldwide.
      </p>

      <p className="mt-5 leading-relaxed text-slate-400">
        At Hansrod Technologies, we believe great technology starts with
        great ideas. We work with businesses to transform those ideas into
        powerful websites, intelligent systems and custom software
        solutions.
      </p>

      <p className="mt-4 leading-relaxed text-slate-400">
        Our approach combines creative thinking, modern engineering and
        a commitment to building digital experiences that deliver real
        value.
      </p>

      <a
        href="#contact"
        className="mt-9 inline-flex items-center gap-3 rounded-full bg-brand px-7 py-4 font-semibold text-white shadow-[0_0_30px_-10px_#087BFF] transition hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      >
        Let&apos;s Work Together <span>→</span>
      </a>
    </motion.div>

    {/* Right: Global technology visual */}
    <motion.div
      initial={{ opacity: 0, x: 35 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9 }}
      className="relative mx-auto flex aspect-square w-full max-w-[480px] items-center justify-center"
    >
      <div className="absolute inset-10 rounded-full bg-blue-600/20 blur-[90px]" />

      <div className="relative flex aspect-square w-[85%] items-center justify-center rounded-full border border-brand/20 bg-gradient-to-br from-blue-500/10 via-[#0B192B] to-[#07111F] shadow-[0_0_80px_-30px_#087BFF]">

        <div className="absolute inset-5 rounded-full border border-blue-400/20" />
        <div className="absolute inset-12 rounded-full border border-blue-400/10" />

        <div className="absolute h-full w-full animate-[spin_25s_linear_infinite] rounded-full border border-dashed border-blue-400/30" />

        <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-brand/20 shadow-[0_0_60px_#087BFF]">
          <div className="h-16 w-16 rounded-full bg-gradient-to-br from-cyan-300 via-brand to-blue-900 shadow-[0_0_35px_#087BFF]" />
        </div>

        <div className="absolute left-[8%] top-[28%] h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_20px_#00C8FF]" />
        <div className="absolute right-[12%] top-[35%] h-2.5 w-2.5 rounded-full bg-brand shadow-[0_0_20px_#087BFF]" />
        <div className="absolute bottom-[15%] left-[30%] h-2.5 w-2.5 rounded-full bg-blue-300 shadow-[0_0_20px_#087BFF]" />

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-brand/20 bg-[#07111F]/80 px-5 py-2 text-xs font-semibold tracking-widest text-blue-300 backdrop-blur-md">
          CONNECTING POSSIBILITIES
        </div>
      </div>
    </motion.div>

  </div>

  {/* Company strengths */}
  <div className="mx-auto mt-24 grid max-w-7xl gap-8 border-t border-white/10 pt-12 sm:grid-cols-3">

    {[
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
    ].map((item, index) => (
      <motion.div
        key={item.title}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.15 }}
        className="text-center sm:text-left"
      >
        <h3 className="text-lg font-bold text-white">{item.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          {item.description}
        </p>
      </motion.div>
    ))}

  </div>
</section>



{/* Portfolio Section */}
<section
  id="portfolio"
  className="relative border-t border-white/5 px-6 py-28 md:px-12 lg:px-20"
>
  <div className="mx-auto max-w-7xl">

    {/* Heading */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mx-auto mb-16 max-w-3xl text-center"
    >
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-brand">
        Our Work
      </p>

      <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">
       Selected <span className="text-brand">Work.</span>
      </h2>

      <p className="mt-6 text-base leading-relaxed text-slate-400 md:text-lg">
        Explore a glimpse of what we can create. A selection of client work and concept projects showcasing our approach to innovative design, powerful technology and meaningful digital experiences.
      </p>
    </motion.div>

    {/* Project cards */}
    <div className="grid gap-8 lg:grid-cols-3">

      {[
        {
          number: "01",
          title: "Corporate Website",
          category: "Web Development",
          description:
            "A premium digital presence designed to help a professional business build trust, communicate its value and attract customers.",
          tags: ["Responsive Design", "Modern UI", "SEO Ready"],
          visual: "corporate",
        },
        {
  number: "02",
  title: "WADUD Perfumes",
  category: "Shopify E-commerce",
  description:
    "A complete Shopify e-commerce store designed, developed and launched for WADUD Perfumes, featuring a customised storefront, product catalogue and online shopping experience.",
  tags: ["Shopify", "Store Design", "E-commerce"],
  visual: "store",
},
        {
          number: "03",
          title: "Intelligent Business Platform",
          category: "AI & Custom Software",
          description:
            "An intelligent business platform concept showcasing data insights, automation and smarter digital workflows.",
          tags: ["AI Integration", "Analytics", "Automation"],
          visual: "ai",
        },
      ].map((project, index) => (
        <motion.article
          key={project.number}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: index * 0.15 }}
          className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0B192B] transition duration-300 hover:-translate-y-2 hover:border-brand/40"
        >

          {/* Project visual */}
          <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-[#102B4B] via-[#07111F] to-[#06101D] p-6">

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,123,255,0.18),transparent_70%)]" />

            {project.visual === "corporate" && (
              <div className="relative w-full max-w-[280px] rounded-xl border border-blue-400/30 bg-[#07111F] p-4 shadow-2xl transition duration-500 group-hover:scale-105">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="h-3 w-20 rounded bg-brand/70" />
                  <div className="flex gap-2">
                    <div className="h-2 w-5 rounded bg-slate-600" />
                    <div className="h-2 w-5 rounded bg-slate-600" />
                  </div>
                </div>
                <div className="py-7">
                  <div className="h-4 w-3/4 rounded bg-white/80" />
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

            {project.visual === "store" && (
              <div className="relative w-full max-w-[280px] rounded-xl border border-blue-400/30 bg-[#07111F] p-4 shadow-2xl transition duration-500 group-hover:scale-105">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="h-3 w-16 rounded bg-brand/70" />
                  <div className="h-5 w-5 rounded-full bg-blue-500/30" />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="h-20 rounded-lg bg-gradient-to-br from-blue-400/40 to-blue-900/30" />
                  <div className="h-20 rounded-lg bg-gradient-to-br from-cyan-400/30 to-blue-900/40" />
                  <div className="h-20 rounded-lg bg-gradient-to-br from-indigo-400/30 to-blue-900/40" />
                  <div className="h-20 rounded-lg bg-gradient-to-br from-blue-300/30 to-slate-900" />
                </div>
                <div className="mt-4 h-2 w-2/3 rounded bg-slate-600" />
              </div>
            )}

            {project.visual === "ai" && (
              <div className="relative w-full max-w-[280px] rounded-xl border border-blue-400/30 bg-[#07111F] p-4 shadow-2xl transition duration-500 group-hover:scale-105">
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

           <span className="absolute left-5 top-5 rounded-full border border-brand/30 bg-[#07111F]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-blue-300">
  {project.number === "02" ? "Client Project" : "Concept Project"}
</span>
          </div>

          {/* Project details */}
          <div className="p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              {project.category}
            </p>

            <h3 className="mt-3 text-xl font-bold text-white">
              {project.title}
            </h3>

            <p className="mt-4 min-h-[100px] text-sm leading-relaxed text-slate-400">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            {project.number === "02" && (
              <a
                href="https://wadudperfumes.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:text-white"
              >
                Visit Live Store
                <span aria-hidden="true">↗</span>
              </a>
            )}
            

          </div>
        </motion.article>
      ))}

    </div>
  </div>
</section>

{/* Contact Section */}
<section id="contact" className="relative overflow-hidden bg-[#07111F] px-6 py-24">
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(8,123,255,0.12),transparent_60%)]" />

  <div className="relative mx-auto max-w-6xl">
    <div className="mx-auto mb-16 max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">
        Contact Us
      </p>
      <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
        Let&apos;s Build Something <span className="text-brand">Great.</span>
      </h2>
      <p className="mt-6 text-slate-400">
        Have an idea, a project or a business challenge? Let&apos;s talk about how we can bring it to life.
      </p>
    </div>

    <div className="grid gap-12 md:grid-cols-2">
      <div>
        <h3 className="text-2xl font-semibold text-white">
          Let&apos;s Start a Conversation
        </h3>
        <p className="mt-4 leading-7 text-slate-400">
          Tell us about your project. Whether you need a website, an online store,
          intelligent automation or custom software, we&apos;d love to hear from you.
        </p>

        <div className="mt-10 space-y-6">
          <div>
            <p className="text-sm text-slate-500">Email</p>
            <a
              href="mailto:info@hansrodtechnologies.com"
              className="mt-1 inline-block text-white transition hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              info@hansrodtechnologies.com
            </a>
          </div>

          <div>
            <p className="text-sm text-slate-500">Location</p>
            <p className="mt-1 text-white">
              South Africa · Serving Clients Worldwide
            </p>
          </div>
        </div>
      </div>

      <form
        action="https://formsubmit.co/info@hansrodtechnologies.com"
        method="POST"
        className="space-y-5 rounded-2xl border border-white/10 bg-[#0B192B] p-6 md:p-8"
      >
        <input type="hidden" name="_subject" value="New Hansrod Technologies Enquiry" />
        <input type="hidden" name="_captcha" value="true" />

        <div>
          <label htmlFor="contact-name" className="mb-2 block text-sm text-slate-300">
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            required
            placeholder="Enter your name"
            className="w-full rounded-lg border border-white/10 bg-[#07111F] px-4 py-3 text-white outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-2 block text-sm text-slate-300">
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            required
            placeholder="you@example.com"
            className="w-full rounded-lg border border-white/10 bg-[#07111F] px-4 py-3 text-white outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30"
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="mb-2 block text-sm text-slate-300">
            Tell Us About Your Project
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            placeholder="Tell us what you have in mind..."
            className="w-full resize-none rounded-lg border border-white/10 bg-[#07111F] px-4 py-3 text-white outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B192B]"
        >
          Send Enquiry
        </button>
      </form>
    </div>
  </div>
</section>

{/* Footer */}
<footer className="border-t border-white/10 bg-[#050D18] px-6 py-12">
  <div className="mx-auto max-w-7xl">

    <div className="grid gap-10 md:grid-cols-3">

      <div>
        <a href="#home" className="inline-block">
          <Image
            src="/logo-new.png"
            alt="Hansrod Technologies"
            width={220}
            height={70}
            className="h-auto w-52"
          />
        </a>
        <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
          Beyond Ideas. Building modern software, websites and intelligent solutions for businesses worldwide.
        </p>
      </div>

      <div>
        <h3 className="mb-4 font-semibold text-white">Quick Links</h3>
        <div className="flex flex-col gap-3 text-sm text-slate-400">
          <a href="#home" className="transition hover:text-brand">Home</a>
          <a href="#services" className="transition hover:text-brand">Services</a>
          <a href="#about" className="transition hover:text-brand">About</a>
          <a href="#portfolio" className="transition hover:text-brand">Portfolio</a>
          <a href="#contact" className="transition hover:text-brand">Contact</a>
        </div>
      </div>

      <div>
        <h3 className="mb-4 font-semibold text-white">Get In Touch</h3>
        <a
          href="mailto:info@hansrodtechnologies.com"
          className="text-sm text-slate-400 transition hover:text-brand"
        >
          info@hansrodtechnologies.com
        </a>
        <p className="mt-3 text-sm text-slate-400">
          South Africa · Serving Clients Worldwide
        </p>
      </div>

    </div>

    <div className="mt-12 border-t border-white/10 pt-6 text-center">
      <p className="text-xs text-slate-500">
        © {new Date().getFullYear()} Hansrod Technologies. All rights reserved.
      </p>
      <p className="mt-2 text-xs tracking-wider text-brand">
        BEYOND IDEAS.
      </p>
    </div>

  </div>
</footer>


       </main>
  );
}
