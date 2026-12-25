"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { HeartPulse, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "./motion";

const links = [
  { id: "home", name: "Home" },
  { id: "services", name: "Services" },
  { id: "why-us", name: "Why us" },
  { id: "testimonials", name: "Stories" },
  { id: "about", name: "About" },
];

export function BrandMark({ inverted = false }: { inverted?: boolean }) {
  return (
    <a href="#home" className="group flex items-center gap-2.5" aria-label="E-Sheba home">
      <span
        className={cn(
          "grid h-9 w-9 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-6",
          inverted ? "bg-cream text-pine" : "bg-pine text-cream"
        )}
      >
        <HeartPulse className="h-[18px] w-[18px]" strokeWidth={2.2} />
      </span>
      <span
        className={cn(
          "text-[1.15rem] font-extrabold tracking-tight",
          inverted ? "text-cream" : "text-ink"
        )}
      >
        E-Sheba<span className="text-coral">.</span>
      </span>
    </a>
  );
}

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link for the section currently in the middle of the screen.
  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu when the layout switches to desktop.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 sm:px-6">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="pointer-events-none fixed inset-x-0 top-0 h-[3px] origin-left bg-coral"
      />

      <div
        className={cn(
          "mx-auto mt-3 flex max-w-[1200px] items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-all duration-500 sm:px-5",
          scrolled || open
            ? "border-ink/10 bg-cream/85 shadow-[0_16px_40px_-22px_rgba(16,35,29,0.45)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        )}
      >
        <BrandMark />

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                  isActive ? "text-ink" : "text-ink/60 hover:text-ink"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-sage"
                    transition={{ duration: 0.35, ease: EASE_OUT }}
                  />
                )}
                {link.name}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            className="rounded-full px-4 py-2 text-sm font-semibold text-ink/70 transition-colors duration-300 hover:bg-ink/5 hover:text-ink"
          >
            Log in
          </button>
          <Button
            type="button"
            className="h-10 rounded-full bg-pine px-5 text-sm font-semibold text-cream shadow-none transition-colors duration-300 hover:bg-pine-soft"
          >
            Sign up
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-10 w-10 place-items-center rounded-full bg-sage text-pine transition-colors hover:bg-sage/70 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            className="mx-auto mt-2 max-w-[1200px] overflow-hidden rounded-[1.75rem] border border-ink/10 bg-cream p-3 shadow-[0_30px_60px_-25px_rgba(16,35,29,0.5)] md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {links.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-semibold transition-colors",
                    active === link.id
                      ? "bg-sage text-ink"
                      : "text-ink/70 hover:bg-ink/5 hover:text-ink"
                  )}
                >
                  {link.name}
                  <span className="font-display text-sm text-pine/40">
                    0{links.indexOf(link) + 1}
                  </span>
                </a>
              ))}
            </nav>
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-ink/10 pt-3">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="h-11 rounded-full border border-ink/15 text-sm font-semibold text-ink transition-colors hover:bg-ink/5"
              >
                Log in
              </button>
              <Button
                type="button"
                onClick={() => setOpen(false)}
                className="h-11 rounded-full bg-pine text-sm font-semibold text-cream shadow-none hover:bg-pine-soft"
              >
                Sign up
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
