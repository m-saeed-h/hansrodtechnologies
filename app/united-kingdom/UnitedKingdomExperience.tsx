
"use client";

import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { Code, ShoppingCart, Bot, Cpu, CheckCircle2 } from "lucide-react";

import SiteNav from "@/app/_components/SiteNav";
import SiteFooter from "@/app/_components/SiteFooter";
import ServiceCard, { type Service } from "@/app/_components/ServiceCard";
import OrbitVisual from "@/app/_components/OrbitVisual";
import ContactSection from "@/app/_components/ContactSection";
import {
  FOCUS_RING,
  SECTION_X,
  SUBPAGE_LINKS,
  fadeUp,
  type NavLink,
} from "@/app/_components/ui";

const PAGE_LINKS: NavLink[] = [
  ["Home", "/"],
  ["Services", "#services"],
  ["Why Us", "#why-us"],
  ["Portfolio", "/#portfolio"],
  ["Contact", "#contact"],
];

const SERVICES: Service[] = [
  {
    number: "01",
    icon: Code,
    title: "Business Websites",
    description:
      "Professional, responsive websites that help UK businesses establish credibility, reach customers and generate enquiries.",
    features: ["Company websites", "Landing pages", "Mobile-friendly design"],
  },
  {
    number: "02",
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    description:
      "Modern online stores designed to help businesses across the United Kingdom sell products and grow online.",
    features: ["Shopify stores", "Payment integrations", "Order management"],
  },
  {
    number: "03",
    icon: Bot,
    title: "AI & Automation",
    description:
      "Intelligent AI integrations, chatbots and automated workflows that help businesses save time and improve customer experiences.",
    features: ["AI chatbots", "Workflow automation", "AI integrations"],
  },
  {
    number: "04",
    icon: Cpu,
    title: "Custom Software",
    description:
      "Purpose-built software designed around your operations, business challenges and long-term objectives.",
    features: ["Business systems", "Custom platforms", "Software integrations"],
  },
];

const BENEFITS = [
  "Modern, responsive digital experiences",
  "Solutions tailored to your business objectives",
  "Clear communication throughout every project",
  "International service with a global outlook",
];

const STRENGTHS = [
  {
    title: "UK Market Focus",
    description:
      "Digital experiences designed with UK businesses, customers and online audiences in mind.",
  },
  {
    title: "International Standards",
    description:
      "Modern engineering and thoughtful design built to compete in today's digital marketplace.",
  },
  {
    title: "A Worldwide Perspective",
    description:
      "A South African software agency working with businesses across the United Kingdom and beyond.",
  },
];

export default function UnitedKingdomExperience() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen overflow-x-clip bg-page text-fg">
        <SiteNav links={PAGE_LINKS} homeHref="/" quoteHref="#contact" />

        {/* Hero */}
        <section className={`relative py-20 md:py-28 ${SECTION_X}`}>
          <div className="pointer-events-none absolute left-1/4 top-1/3 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/15 blur-[140px]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-center md:text-left"
            >
              <p className="mb-7 text-xs font-semibold uppercase tracking-[0.25em] text-accent sm:text-sm md:tracking-[0.35em]">
                United Kingdom · Serving Clients Worldwide
              </p>

              <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                Digital Solutions for{" "}
                <span className="text-brand-ink">
                  UK Businesses.
                </span>
              </h1>

              <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-strong md:mx-0 md:text-xl">
                We create professional websites, e-commerce platforms, custom
                software and intelligent AI solutions that help businesses
                across the United Kingdom grow and compete online.
              </p>

              <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row md:justify-start">
                <Link
                  href="#contact"
                  className={`rounded-full bg-brand px-8 py-4 text-center font-semibold text-white shadow-[0_0_35px_-10px_#087BFF] transition hover:bg-brand-dark ${FOCUS_RING}`}
                >
                  Start Your Project
                </Link>

                <Link
                  href="#services"
                  className={`rounded-full border border-blue-400/60 bg-page/40 px-8 py-4 text-center font-semibold backdrop-blur-sm transition hover:bg-brand/10 ${FOCUS_RING}`}
                >
                  Explore Services
                </Link>
              </div>

              <p className="mt-8 text-sm text-subtle">
                South African roots. UK-focused solutions. Worldwide reach.
              </p>
            </motion.div>

            <OrbitVisual label="SERVING THE UNITED KINGDOM" animateOnLoad />
          </div>
        </section>

        {/* Services */}
        <section
          id="services"
          className={`relative border-t border-fg/5 py-28 ${SECTION_X}`}
        >
          <div className="mx-auto max-w-7xl">
            <motion.div
              {...fadeUp}
              className="mx-auto mb-16 max-w-3xl text-center"
            >
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-brand-ink">
                What We Do
              </p>

              <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">
                Technology That Moves{" "}
                <span className="text-brand-ink">Your Business.</span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
                From a professional business website to advanced digital
                systems, we build solutions designed to support your growth
                in the UK market.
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

        {/* Why us */}
        <section
          id="why-us"
          className={`relative overflow-hidden border-t border-fg/5 py-28 ${SECTION_X}`}
        >
          <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-brand-ink">
                Why Hansrod Technologies
              </p>

              <h2 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                More Than Technology.{" "}
                <span className="text-brand-ink">
                  A Partner in Progress.
                </span>
              </h2>

              <p className="mt-7 text-lg font-medium text-strong">
                Based in South Africa. Working with businesses across the UK.
              </p>

              <p className="mt-5 leading-relaxed text-muted">
                We believe technology should solve real problems and create
                meaningful opportunities. Hansrod Technologies combines
                creative thinking with modern development to deliver digital
                solutions that help businesses move forward.
              </p>

              <p className="mt-4 leading-relaxed text-muted">
                Whether you are launching a new business, improving your
                online presence or investing in smarter systems, we bring
                an international perspective to every project.
              </p>

              <Link
                href="#contact"
                className={`mt-9 inline-flex items-center gap-3 rounded-full bg-brand px-7 py-4 font-semibold text-white shadow-[0_0_30px_-10px_#087BFF] transition hover:bg-brand-dark ${FOCUS_RING}`}
              >
                Let&apos;s Work Together <span aria-hidden="true">→</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="rounded-2xl border border-fg/10 bg-surface p-7 md:p-10"
            >
              <h3 className="text-2xl font-bold text-fg">
                Built Around Your Goals
              </h3>

              <ul className="mt-8 space-y-5">
                {BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-4">
                    <CheckCircle2
                      className="mt-0.5 shrink-0 text-brand-ink"
                      size={22}
                      aria-hidden="true"
                    />
                    <span className="leading-7 text-soft">{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 rounded-xl border border-brand/20 bg-brand/10 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-ink">
                  Our Philosophy
                </p>
                <p className="mt-3 text-2xl font-extrabold tracking-tight text-fg">
                  Beyond <span className="text-brand-ink">Ideas.</span>
                </p>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Turning ambitious ideas into practical digital solutions.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Strengths */}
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
                <h3 className="text-lg font-bold text-fg">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        <ContactSection
          subject="New Enquiry (United Kingdom page)"
          intro="Tell us about your business and what you want to achieve. Whether you need a website, an online store, automation or custom software, we'd love to hear from you."
        />

        <SiteFooter links={SUBPAGE_LINKS} homeHref="/" />
      </main>
    </MotionConfig>
  );
}
