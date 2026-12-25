"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useHydrated } from "@/lib/use-hydrated";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds to wait after the element enters the viewport. */
  delay?: number;
  /** Initial vertical offset in pixels. */
  y?: number;
};

/**
 * Scroll-triggered reveal powered by Framer Motion.
 *
 * Progressive-enhancement detail: content is rendered visible on the server.
 * The hidden state is only applied after hydration, once the element is known
 * to be off-screen — so without JavaScript (or with reduced motion) nothing
 * is ever hidden.
 */
export function Reveal({ children, className, delay = 0, y = 24 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const reduceMotion = useReducedMotion();
  const hydrated = useHydrated();

  const hidden = hydrated && !reduceMotion && !inView;

  return (
    <motion.div
      ref={ref}
      data-reveal=""
      className={className}
      initial={false}
      animate={hidden ? "hidden" : "visible"}
      variants={{
        hidden: { opacity: 0, y, transition: { duration: 0 } },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.85, ease: [0.2, 0.8, 0.2, 1], delay },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
