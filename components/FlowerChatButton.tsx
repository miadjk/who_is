"use client";

import { motion } from "framer-motion";
import { Flower2 } from "lucide-react";
import { contact } from "@/data/portfolio";

/** Floating shortcut to message me on Facebook. */
export function FlowerChatButton() {
  return (
    <motion.a
      href={contact.facebook}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message me on Facebook (opens in a new tab)"
      title="Message me on Facebook"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.4, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.1, rotate: 12 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-deeppurple text-white shadow-soft ring-4 ring-lavender/40 transition-colors hover:bg-pinkpurple sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
    >
      <Flower2 size={24} />
    </motion.a>
  );
}
