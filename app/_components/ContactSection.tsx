"use client";

import { motion } from "framer-motion";
import { CONTACT_EMAIL, FOCUS_RING, SECTION_X, SITE_URL, fadeUp } from "./ui";

const FIELD =
  "w-full rounded-lg border border-fg/10 bg-page px-4 py-3 text-fg outline-none transition placeholder:text-subtle focus:border-brand focus:ring-2 focus:ring-brand/30";

export default function ContactSection({
  subject = "New Hansrod Technologies Enquiry",
  intro = "Tell us about your project. Whether you need a website, an online store, intelligent automation or custom software, we'd love to hear from you.",
}: {
  /** Email subject, so you can tell which page an enquiry came from. */
  subject?: string;
  intro?: string;
}) {
  return (
    <section
      id="contact"
      className={`relative overflow-hidden border-t border-fg/5 py-28 ${SECTION_X}`}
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
            <h3 className="text-2xl font-bold text-fg">Let&apos;s Start a Conversation</h3>
            <p className="mt-4 leading-7 text-muted">{intro}</p>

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
                <p className="mt-1 text-fg">South Africa · Serving Clients Worldwide</p>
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
            <input type="hidden" name="_subject" value={subject} />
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
                className={FIELD}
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
                className={FIELD}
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
                className={`resize-none ${FIELD}`}
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-brand px-6 py-4 font-semibold text-white shadow-[0_0_30px_-10px_#087BFF] transition hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              Send Enquiry
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
