"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Why me", href: "#why-me" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Mobile menu uses buttons + scrollIntoView: closing the animated menu in the
  // same click as an anchor jump used to cancel the jump.
  const handleMobileNav = (label: string, sectionId: string) => {
    setActive(label);
    setOpen(false);
    requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const match = links.find((l) => l.href === `#${e.target.id}`);
            setActive(match ? match.label : "");
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ["home", ...links.map((l) => l.href.slice(1)), "life"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-deeppurple/10 bg-cream/80 backdrop-blur-xl dark:bg-darkbg/80"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#home" className="group flex items-baseline gap-0.5 text-[19px] font-bold tracking-[-0.03em]">
          camille
          <span className="font-serif text-[22px] font-normal italic text-pinkpurple transition-transform duration-300 group-hover:rotate-12">
            .
          </span>
        </a>

        <div className="hidden items-center gap-6 text-[14px] md:flex lg:gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setActive(l.label)}
              aria-current={active === l.label ? "true" : undefined}
              className={`link-underline transition-colors duration-300 hover:text-deeppurple dark:hover:text-lavender ${
                active === l.label
                  ? "active font-semibold text-deeppurple dark:text-lavender"
                  : "text-[#3d3454] dark:text-[#d9cdf2]"
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-deeppurple/20 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-deeppurple/10 bg-cream/95 backdrop-blur-xl dark:bg-[#1a1330]/95 md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {links.map((l, i) => (
                <motion.button
                  key={l.label}
                  type="button"
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => handleMobileNav(l.label, l.href.slice(1))}
                  className={`flex w-full items-baseline gap-3 rounded-xl px-3 py-3 text-left text-[17px] transition-colors ${
                    active === l.label
                      ? "bg-blush font-semibold text-deeppurple dark:bg-deeppurple/30 dark:text-lavender"
                      : "hover:bg-blush/70 dark:hover:bg-white/5"
                  }`}
                >
                  <span className="font-serif text-[14px] italic text-pinkpurple">0{i + 1}</span>
                  {l.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
