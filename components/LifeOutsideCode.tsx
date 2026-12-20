"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Hand, X } from "lucide-react";
import { lifePhotos, type LifePhoto } from "@/data/portfolio";
import { SectionHeading, Accent } from "./SectionHeading";
import { Butterfly } from "./Butterfly";

/**
 * Scrapbook layout for md+ screens. Positions are percentages of a fixed-ratio
 * board, so the arrangement scales without overlapping differently per size.
 */
const layout: { left: string; top: string; rotate: number; tape?: "left" | "center" | "right" }[] = [
  { left: "0%", top: "5%", rotate: -6, tape: "center" },
  { left: "20%", top: "0%", rotate: 4 },
  { left: "36%", top: "10%", rotate: -3, tape: "left" },
  { left: "60%", top: "1%", rotate: 6, tape: "right" },
  { left: "80.5%", top: "8%", rotate: -5 },
  { left: "12%", top: "49%", rotate: 3, tape: "center" },
  { left: "55%", top: "53%", rotate: 4, tape: "left" },
];

function Polaroid({ photo, className = "", imgClass = "" }: { photo: LifePhoto; className?: string; imgClass?: string }) {
  return (
    <div className={`bg-white p-2 pb-0 shadow-polaroid dark:bg-[#f6f1fb] ${className}`}>
      <div className="overflow-hidden bg-blush">
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          draggable={false}
          className={`block w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] ${imgClass}`}
        />
      </div>
      <p className="py-2.5 text-center font-serif text-[15px] italic text-[#4a4160]">{photo.caption}</p>
    </div>
  );
}

function Lightbox({ index, onClose, onStep }: { index: number; onClose: () => void; onStep: (dir: 1 | -1) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const photo = lifePhotos[index];

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onStep]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo: ${photo.caption}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#1b1428]/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <AnimatePresence mode="wait">
        <motion.figure
          key={photo.src}
          initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.95, rotate: 2 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white p-3 pb-0 shadow-2xl"
        >
          <img src={photo.src} alt={photo.alt} className="block max-h-[74vh] w-auto max-w-[86vw] object-contain" />
          <figcaption className="flex items-center justify-between gap-6 py-3 text-[#4a4160]">
            <span className="font-serif text-[18px] italic">{photo.caption}</span>
            <span className="text-[12px] tabular-nums text-[#8a7fa3]">
              {index + 1} / {lifePhotos.length}
            </span>
          </figcaption>
        </motion.figure>
      </AnimatePresence>

      <button
        ref={closeRef}
        onClick={onClose}
        aria-label="Close photo"
        className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30"
      >
        <X size={20} />
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onStep(-1);
        }}
        aria-label="Previous photo"
        className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30 sm:left-6"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onStep(1);
        }}
        aria-label="Next photo"
        className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30 sm:right-6"
      >
        <ChevronRight size={22} />
      </button>
    </motion.div>
  );
}

export function LifeOutsideCode() {
  const boardRef = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [top, setTop] = useState<number | null>(null); // photo brought to front

  const openPhoto = (i: number, el: HTMLElement) => {
    lastTrigger.current = el;
    setOpen(i);
  };
  const close = useCallback(() => {
    setOpen(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback((dir: 1 | -1) => {
    setOpen((i) => (i === null ? i : (i + dir + lifePhotos.length) % lifePhotos.length));
  }, []);

  return (
    <section id="life" className="relative scroll-mt-20 overflow-hidden border-y border-deeppurple/10 bg-offwhite/70 py-20 dark:bg-white/[0.02] sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          align="center"
          number="06"
          eyebrow="Life outside code"
          title={
            <>
              Soft moments, <Accent>quick snaps.</Accent>
            </>
          }
          description="Outside of coding, you'll find me by the sea, grabbing a good cup of coffee, or off on some little side quest. I like trying different things and keeping life a bit fun and varied."
        />

        {/* desktop / tablet: draggable scrapbook board */}
        <div ref={boardRef} className="relative mx-auto mt-14 hidden aspect-[7/4] w-full md:block">
          {lifePhotos.map((photo, i) => {
            const pos = layout[i];
            const landscape = photo.shape === "landscape";
            return (
              <motion.button
                key={photo.src}
                type="button"
                aria-label={`Open photo: ${photo.caption}`}
                drag
                dragConstraints={boardRef}
                dragElastic={0.15}
                dragMomentum={false}
                onDragStart={() => {
                  dragged.current = true;
                  setTop(i);
                }}
                onPointerDown={() => (dragged.current = false)}
                onClick={(e) => {
                  if (dragged.current) return;
                  openPhoto(i, e.currentTarget);
                }}
                onHoverStart={() => setTop(i)}
                initial={{ opacity: 0, y: -40, rotate: pos.rotate * 2, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, rotate: pos.rotate, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ type: "spring", stiffness: 140, damping: 16, delay: i * 0.08 }}
                whileHover={{ rotate: 0, scale: 1.05, transition: { type: "spring", stiffness: 260, damping: 18 } }}
                whileDrag={{ scale: 1.08, rotate: 0 }}
                whileFocus={{ rotate: 0, scale: 1.04 }}
                style={{ left: pos.left, top: pos.top, zIndex: top === i ? 20 : 10 - (i % 3) }}
                className={`group absolute touch-none text-left ${landscape ? "w-[26%]" : "w-[17.5%]"}`}
              >
                {pos.tape && (
                  <span
                    aria-hidden
                    className={`tape absolute -top-3 z-10 h-6 w-16 ${
                      pos.tape === "left" ? "left-3 -rotate-12" : pos.tape === "right" ? "right-3 rotate-12" : "left-1/2 -translate-x-1/2 rotate-2"
                    }`}
                  />
                )}
                <Polaroid photo={photo} imgClass={landscape ? "aspect-[4/3]" : "aspect-[3/4]"} />
              </motion.button>
            );
          })}

          {/* handwritten note + butterfly */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="pointer-events-none absolute left-[33%] top-[68%] w-[19%] -rotate-3 rounded-md bg-[#fff6d9] p-4 font-serif text-[16px] italic leading-snug text-[#4a4160] shadow-polaroid lg:text-[18px]"
          >
            more sea, more coffee, more little side quests ♡
          </motion.div>
          <motion.div
            className="pointer-events-none absolute right-[4%] top-[62%]"
            animate={{ y: [0, -12, 0], x: [0, 6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Butterfly flap className="h-10 w-10 rotate-12" />
          </motion.div>
        </div>
        <p className="mt-6 hidden items-center justify-center gap-2 text-[13px] text-[#6d6484] dark:text-[#a99acb] md:flex">
          <Hand size={14} /> Drag the photos around, or click one for a closer look.
        </p>

        {/* mobile: swipeable row of polaroids */}
        <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-8 pb-8 pt-4 md:hidden">
          {lifePhotos.map((photo, i) => (
            <motion.button
              key={photo.src}
              type="button"
              aria-label={`Open photo: ${photo.caption}`}
              onClick={(e) => openPhoto(i, e.currentTarget)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: Math.min(i, 3) * 0.08 }}
              whileTap={{ scale: 0.97 }}
              className="group w-[64vw] max-w-[260px] shrink-0 snap-center"
            >
              <Polaroid photo={photo} imgClass="aspect-[4/5]" className={i % 2 === 0 ? "-rotate-2" : "rotate-2"} />
            </motion.button>
          ))}
        </div>
        <p className="text-center text-[13px] text-[#6d6484] dark:text-[#a99acb] md:hidden">Swipe through · tap a photo to open it</p>
      </div>

      <AnimatePresence>{open !== null && <Lightbox index={open} onClose={close} onStep={step} />}</AnimatePresence>
    </section>
  );
}
