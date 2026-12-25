"use client";

import { Fragment, useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const NO_PREFERENCE = "(prefers-reduced-motion: no-preference)";

/* ------------------------------------------------------------------ */
/* ImageReveal                                                         */
/* ------------------------------------------------------------------ */

type ImageRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** How far the frame drifts in pixels while it crosses the viewport. */
  parallax?: number;
};

/**
 * A soft curtain opens over the image while the image eases out of a
 * slow zoom. After the reveal, hover zoom on the image works as before.
 */
export function ImageReveal({
  children,
  className,
  delay = 0,
  parallax = 20,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add(NO_PREFERENCE, () => {
        const img = el.querySelector<HTMLElement>("img");
        // Stop the CSS hover transition so GSAP can move the image freely.
        if (img) img.style.transition = "none";

        const revealTrigger = { trigger: el, start: "top 82%", once: true };

        gsap.fromTo(
          el,
          { clipPath: "inset(14% 9% 14% 9% round 2rem)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 2rem)",
            duration: 1.25,
            delay,
            ease: "power3.out",
            scrollTrigger: revealTrigger,
          }
        );

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.22 },
            {
              scale: 1,
              duration: 1.6,
              delay,
              ease: "power3.out",
              scrollTrigger: revealTrigger,
              onComplete: () => {
                // Hand the transform back to CSS so hover zoom works again.
                gsap.set(img, { clearProps: "transform" });
                img.style.transition = "";
              },
            }
          );
        }

        gsap.to(el, {
          y: -parallax,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* SplitHeading                                                        */
/* ------------------------------------------------------------------ */

type SplitHeadingProps = {
  /** Text to show. Wrap words that should be italic in *asterisks*. */
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  accentClassName?: string;
  delay?: number;
};

/** Words rise out of a mask, one after another, when the heading scrolls in. */
export function SplitHeading({
  text,
  as: Tag = "h2",
  className,
  accentClassName = "italic text-pine",
  delay = 0,
}: SplitHeadingProps) {
  const ref = useRef<HTMLElement>(null);
  const Component = Tag as ElementType;

  const words = text.split(" ").map((raw) => ({
    text: raw.replaceAll("*", ""),
    italic: raw.includes("*"),
  }));

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add(NO_PREFERENCE, () => {
        const items = el.querySelectorAll("[data-word]");
        gsap.fromTo(
          items,
          { yPercent: 115, rotate: 2 },
          {
            yPercent: 0,
            rotate: 0,
            duration: 0.9,
            delay,
            ease: "power4.out",
            stagger: 0.045,
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <Component
      ref={ref}
      className={className}
      aria-label={text.replaceAll("*", "")}
    >
      <span aria-hidden="true">
        {words.map((word, index) => (
          <Fragment key={index}>
            <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
              {word.italic ? (
                <em
                  data-word
                  className={cn("inline-block will-change-transform", accentClassName)}
                >
                  {word.text}
                </em>
              ) : (
                <span data-word className="inline-block will-change-transform">
                  {word.text}
                </span>
              )}
            </span>
            {index < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </Component>
  );
}

/* ------------------------------------------------------------------ */
/* Magnetic                                                            */
/* ------------------------------------------------------------------ */

type MagneticProps = {
  children: ReactNode;
  className?: string;
  /** 0 to 1. Higher values pull the element closer to the cursor. */
  strength?: number;
};

/** A button or link that gently leans toward the cursor on hover. */
export function Magnetic({ children, className, strength = 0.25 }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add(
        "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
        () => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });

          const move = (event: PointerEvent) => {
            const rect = el.getBoundingClientRect();
            const x = event.clientX - (rect.left + rect.width / 2);
            const y = event.clientY - (rect.top + rect.height / 2);
            xTo(x * strength);
            yTo(y * strength);
          };
          const reset = () => {
            xTo(0);
            yTo(0);
          };

          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", reset);

          return () => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", reset);
          };
        }
      );

      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <span ref={ref} className={cn("inline-block will-change-transform", className)}>
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* ParallaxWordmark                                                    */
/* ------------------------------------------------------------------ */

/** The oversized footer wordmark drifts sideways as it scrolls into view. */
export function ParallaxWordmark({
  text = "E-Sheba",
  className = "pointer-events-none -mb-[0.16em] select-none whitespace-nowrap text-center font-display text-[24vw] leading-[0.8] tracking-[-0.03em] text-cream/5",
}: {
  text?: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add(NO_PREFERENCE, () => {
        gsap.fromTo(
          el,
          { xPercent: -3 },
          {
            xPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 0.8,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <p ref={ref} aria-hidden="true" className={className}>
      {text}
    </p>
  );
}
