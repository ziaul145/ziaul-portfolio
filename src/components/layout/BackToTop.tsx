"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { EASE_SOFT } from "@/lib/utils";

/** Floating shortcut back to the top, revealed after a comfortable scroll. */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 720);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    const brand = document.querySelector<HTMLElement>(".site-header .brand");
    brand?.focus({ preventScroll: true });
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          key="to-top"
          type="button"
          className="to-top"
          aria-label="Back to top"
          title="Back to top"
          onClick={toTop}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, scale: 0.85, y: 8 }}
          transition={{ duration: reduceMotion ? 0 : 0.28, ease: EASE_SOFT }}
        >
          <ArrowUp aria-hidden="true" strokeWidth={2} />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
