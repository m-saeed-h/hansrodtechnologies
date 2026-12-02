import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Your enquiry has been sent to Hansrod Technologies.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/thank-you" },
};

export default function ThankYou() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-page px-6 text-center text-fg">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/15 blur-[140px]" />

      <div className="relative max-w-xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-brand-ink">
          Message Received
        </p>
        <h1 className="text-5xl font-extrabold tracking-tight md:text-6xl">
          Thank <span className="text-brand-ink">You.</span>
        </h1>
        <p className="mt-6 text-base leading-relaxed text-soft md:text-lg">
          Your enquiry is on its way. We&apos;ll get back to you within one to
          two business days.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex rounded-full bg-brand text-white px-8 py-4 font-semibold shadow-[0_0_35px_-10px_#087BFF] transition hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-page"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
