"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { EASE_OUT } from "./motion";
import { scrollToTop } from "./motion/SmoothScroll";

/** Small floating button that returns the visitor to the top of the page. */
export function ScrollTop() {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() => scrollToTop()}
          initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
          className="group fixed bottom-5 right-5 z-40 grid h-11 w-11 place-items-center rounded-full bg-pine text-cream shadow-[0_18px_35px_-15px_rgba(20,61,50,0.8)] ring-1 ring-cream/20 transition-colors duration-300 hover:bg-coral hover:text-ink sm:bottom-8 sm:right-8"
        >
          <ArrowUp className="h-4.5 w-4.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default ScrollTop;
