"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { FOCUS_RING } from "./ui";

export type Service = {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
};

export default function ServiceCard({
  service,
  index,
  ctaHref,
}: {
  service: Service;
  index: number;
  ctaHref: string;
}) {
  const Icon = service.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="group relative overflow-hidden rounded-2xl border border-fg/10 bg-surface p-7 transition duration-300 hover:-translate-y-2 hover:border-brand/50 hover:shadow-[0_15px_50px_-20px_#087BFF]"
    >
      <div aria-hidden="true" className="absolute right-5 top-5 text-5xl font-black text-fg/4">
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
          <div key={feature} className="flex items-center gap-3 text-sm text-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_10px_#087BFF]" />
            {feature}
          </div>
        ))}
      </div>

      <Link
        href={ctaHref}
        className={`mt-8 inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-brand-ink transition-all hover:gap-4 ${FOCUS_RING}`}
      >
        Discuss a project <span aria-hidden="true">→</span>
      </Link>
    </motion.div>
  );
}
