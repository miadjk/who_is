"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowRight, Download, Sparkles } from "lucide-react";
import { Butterfly } from "./Butterfly";

const ease = [0.22, 1, 0.36, 1] as const;

/** Word that slides up from behind a mask. */
function MaskWord({ children, delay, className = "" }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
      <motion.span
        initial={{ y: "105%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.9, delay, ease }}
        className={`inline-block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

const stack = ["Next.js", "React", "Tailwind CSS", "Supabase", "PWA"];

export function Hero() {
  const [cvToast, setCvToast] = useState(false);
  const [toastKey, setToastKey] = useState(0);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const handleCvClick = () => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToastKey((k) => k + 1);
    setCvToast(true);
    toastTimer.current = setTimeout(() => setCvToast(false), 1800);
  };

  return (
    <section id="home" className="relative overflow-hidden pb-12 pt-[112px] sm:pb-16 sm:pt-[150px]">
      {/* quiet background: dotted paper + one soft wash */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="dot-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(65%_55%_at_50%_35%,black,transparent)]" />
        <div className="absolute -right-32 top-10 h-[420px] w-[420px] rounded-full bg-blush blur-[90px] dark:bg-deeppurple/20" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        {/* LEFT */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-deeppurple/15 bg-white/80 px-3.5 py-1.5 text-[13px] text-[#4a4160] shadow-sm backdrop-blur dark:bg-white/5 dark:text-[#d9cdf2]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for freelance projects
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-8 font-serif text-[22px] italic text-pinkpurple sm:text-[26px]"
          >
            Hi, call me Cho.
          </motion.p>

          <h1 className="mt-1 text-[clamp(2.9rem,8vw,5.6rem)] font-bold leading-[0.98] tracking-[-0.04em] text-ink dark:text-white">
            <MaskWord delay={0.2}>Camille</MaskWord>
            <br />
            <MaskWord delay={0.32} className="font-serif font-normal italic tracking-[-0.02em] text-deeppurple dark:text-lavender">
              B. Atibagos
            </MaskWord>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease }}
          >
            <p className="mt-6 text-[clamp(1.05rem,2.2vw,1.3rem)] font-medium text-[#3d3454] dark:text-[#e6dcfb]">
              Website developer <span className="font-serif italic text-pinkpurple">&amp;</span> UI/UX designer
            </p>
            <p className="mt-4 max-w-[44ch] text-[16px] leading-[1.75] text-muted dark:text-[#c9bede] sm:text-[17px]">
              I&apos;m a fourth-year IT student from Mati City who builds websites and web apps, like
              school report systems and inventory trackers. I care about two things: that it works,
              and that it feels nice to use.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-white shadow-soft transition-colors duration-300 hover:bg-deeppurple dark:bg-lavender dark:text-ink dark:hover:bg-white"
              >
                Let&apos;s work together
                <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>
              <motion.a
                href="/resume.pdf"
                download="Camille-B-Atibagos-Resume.pdf"
                onClick={handleCvClick}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/70 px-6 py-3.5 text-[15px] font-semibold text-ink backdrop-blur transition-colors duration-300 hover:border-deeppurple hover:text-deeppurple dark:border-white/20 dark:bg-transparent dark:text-white dark:hover:border-lavender dark:hover:text-lavender"
              >
                <Download size={17} />
                Download resume
              </motion.a>
            </div>

            <ul className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-[#6d6484] dark:text-[#a99acb]" aria-label="Main tools">
              {stack.map((t, i) => (
                <li key={t} className="inline-flex items-center gap-3">
                  {i > 0 && <span className="h-1 w-1 rounded-full bg-deeppurple/30" aria-hidden />}
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* RIGHT: code card */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease }}
          className="relative mx-auto w-full max-w-[430px] pt-6"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative overflow-hidden rounded-[1.6rem] border border-deeppurple/15 bg-white shadow-[0_30px_70px_-30px_rgba(136,102,222,0.45)] dark:bg-darkcard"
          >
            <div className="flex items-center gap-2 border-b border-deeppurple/10 px-5 py-3.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffb4c8]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffe1a8]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#bfe8cf]" />
              <span className="ml-3 text-[13px] text-[#5b5170] dark:text-[#c9bede]">cho.ts</span>
            </div>
            <pre className="no-scrollbar overflow-x-auto p-5 font-mono text-[12.5px] leading-[1.85] sm:p-6 sm:text-[13.5px]">
              <code>
                <span className="text-pinkpurple">const</span>{" "}
                <span className="font-semibold text-deeppurple dark:text-lavender">cho</span>{" "}
                <span className="opacity-60">= {"{"}</span>
                {"\n"}
                {"  "}role: <span className="text-[#2e7d4f] dark:text-[#9be3b8]">&quot;Website Developer&quot;</span>,
                {"\n"}
                {"  "}studying: <span className="text-[#2e7d4f] dark:text-[#9be3b8]">&quot;BS Info Tech&quot;</span>,
                {"\n"}
                {"  "}basedIn: <span className="text-[#2e7d4f] dark:text-[#9be3b8]">&quot;Mati City, PH&quot;</span>,
                {"\n"}
                {"  "}likes: [<span className="text-[#2e7d4f] dark:text-[#9be3b8]">&quot;the sea&quot;</span>,{" "}
                <span className="text-[#2e7d4f] dark:text-[#9be3b8]">&quot;coffee&quot;</span>],
                {"\n"}
                <span className="opacity-60">{"};"}</span>
                <span className="caret-blink font-bold text-pinkpurple">▍</span>
              </code>
            </pre>
          </motion.div>

          {/* floating notes sit on the card edges, never over the code */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            className="absolute -left-3 top-0 flex items-center gap-2 rounded-full border border-deeppurple/15 bg-white px-3.5 py-2 text-[13px] font-medium shadow-card dark:bg-[#241b3f] sm:-left-8"
          >
            <Sparkles size={14} className="text-pinkpurple" />
            UI / UX lover
          </motion.div>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-5 right-4 rotate-[-3deg] rounded-xl border border-deeppurple/15 bg-blush px-4 py-2 font-serif text-[16px] italic text-ink shadow-card dark:bg-[#2b2047] dark:text-white"
          >
            clean code, cute UI ♡
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20, y: 10 }}
            animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
            transition={{ opacity: { delay: 1 }, x: { delay: 1, duration: 1 }, y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
            className="absolute -right-2 -top-4 sm:-right-6"
          >
            <Butterfly flap className="h-9 w-9 -rotate-12 drop-shadow-sm" />
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mx-auto mt-16 hidden w-fit flex-col items-center gap-2 text-[12px] uppercase tracking-[0.2em] text-[#8a7fa3] transition-colors hover:text-deeppurple lg:flex"
      >
        scroll
        <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ArrowDown size={15} />
        </motion.span>
      </motion.a>

      {/* CV download confirmation (never blocks the download) */}
      <AnimatePresence>
        {cvToast && (
          <div className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 px-4">
            <motion.div
              key={toastKey}
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 14, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              className="flex items-center gap-2.5 whitespace-nowrap rounded-full bg-ink px-5 py-3 text-[14px] font-semibold text-white shadow-soft dark:bg-lavender dark:text-ink"
            >
              <Download size={15} />
              Resume downloaded ♡
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
