"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { GALLERY, type GalleryCategory, type GalleryPhoto } from "./gallery-data";

const FILTERS: [label: string, value: GalleryCategory | "all"][] = [
  ["All", "all"],
  ["Cakes", "cakes"],
  ["Cupcakes", "cupcakes"],
  ["Desserts", "desserts"],
  ["Cookies", "cookies"],
  ["Traybakes", "traybakes"],
  ["Mojitos", "drinks"],
  ["Sweet Bags", "favours"],
  ["Cake Shed", "cakeshed"],
];

const PAGE = 12;

// Random order for the "All" view, made once per page load. The page is pre-rendered, so the
// server (and the browser's first render) use the file's order; useSyncExternalStore then
// swaps in this shuffle without a hydration mismatch.
let shuffled: GalleryPhoto[] | null = null;
function getShuffled() {
  if (!shuffled) {
    shuffled = [...GALLERY];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
  }
  return shuffled;
}
const noSubscribe = () => () => {};

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c20d2c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffaf8]";

export default function Gallery({ serifClass }: { serifClass: string }) {
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const [visible, setVisible] = useState(PAGE);
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  // "All" shows the photos in a random order on each visit (see getShuffled).
  const allOrder = useSyncExternalStore(noSubscribe, getShuffled, () => GALLERY);

  const photos = filter === "all" ? allOrder : GALLERY.filter((p) => p.category === filter);
  const shown = photos.slice(0, visible);
  const current = open === null ? null : photos[open];

  const count = photos.length;
  // The React Compiler memoizes this, so no useCallback is needed.
  const step = (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + count) % count));

  // Native <dialog> gives us Escape-to-close, a focus trap and an inert page behind it.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (dir) setOpen((i) => (i === null ? i : (i + dir + count) % count));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, count]);

  return (
    <section id="gallery" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#c20d2c]">
            Fresh from our kitchen
          </p>
          <h2 className={`${serifClass} text-4xl font-bold sm:text-5xl`}>Our creations</h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-[#705d58]">
            A peek at some of the cakes, cupcakes, desserts and treats we have made for our
            customers&apos; celebrations.
          </p>
        </div>

        <div role="group" aria-label="Filter photos" className="mb-10 flex flex-wrap justify-center gap-2">
          {FILTERS.map(([label, value]) => {
            const active = filter === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setFilter(value);
                  setVisible(PAGE);
                }}
                className={`rounded-md px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${FOCUS} ${
                  active
                    ? "bg-[#c20d2c] text-white"
                    : "border border-[#eadbd5] bg-white text-[#705d58] hover:border-[#c20d2c] hover:text-[#c20d2c]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {shown.map((photo, i) => (
            <li key={photo.src}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className={`group relative block aspect-square w-full overflow-hidden rounded-md bg-[#f5e5df] ${FOCUS}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 300px, (min-width: 768px) 33vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <span className="pointer-events-none absolute inset-0 bg-[#211414]/0 transition group-hover:bg-[#211414]/10" />
              </button>
            </li>
          ))}
        </ul>

        {visible < photos.length && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setVisible((v) => v + PAGE)}
              className={`rounded-md border-2 border-[#211414] px-8 py-4 text-sm font-bold transition hover:bg-[#211414] hover:text-white ${FOCUS}`}
            >
              SHOW MORE ({photos.length - visible} more)
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <dialog
        ref={dialogRef}
        aria-label="Photo viewer"
        onClose={() => setOpen(null)}
        // Clicking the dark backdrop (the dialog itself, not its content) closes it.
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-[#211414]/90"
      >
        {current && (
          <div className="flex h-[100svh] w-screen flex-col items-center justify-center gap-4 p-4 sm:p-10">
            <div className="relative h-full max-h-[80svh] w-full">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <p className="max-w-xl text-center text-sm text-white/90">{current.alt}</p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className="rounded-md bg-white/15 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                ←
              </button>
              <span className="min-w-16 text-center text-xs text-white/70">
                {(open ?? 0) + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className="rounded-md bg-white/15 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                →
              </button>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="ml-2 rounded-md bg-white px-5 py-3 text-sm font-bold text-[#211414] transition hover:bg-[#f5e5df] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#211414]"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
