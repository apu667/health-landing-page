"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { CalendarDays, HeartPulse, MapPin, Search, Star, User } from "lucide-react";
import HeroImg from "@/public/hero.png";
import { EASE_OUT, FadeIn, LineReveal } from "./motion";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const reviewAvatars = [
  { initials: "AR", tone: "bg-pine text-cream" },
  { initials: "MK", tone: "bg-coral text-ink" },
  { initials: "JT", tone: "bg-sage text-pine" },
  { initials: "SL", tone: "bg-gold text-ink" },
];

const popularSearches = ["General physician", "Pediatrician", "Dermatologist"];

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const doctorInputRef = useRef<HTMLInputElement>(null);
  const [doctorQuery, setDoctorQuery] = useState("");
  const reduceMotion = useReducedMotion();

  // Depth parallax: the portrait, the ambient glow, and the two cards
  // move at different speeds as the hero scrolls away.
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        };

        const portrait = section.querySelector("[data-hero-portrait]");
        const blob = section.querySelector("[data-hero-blob]");
        const cardRight = section.querySelector('[data-hero-drift="right"]');
        const cardLeft = section.querySelector('[data-hero-drift="left"]');

        if (portrait) gsap.to(portrait, { y: 64, ease: "none", scrollTrigger: trigger });
        if (blob) gsap.to(blob, { y: -120, ease: "none", scrollTrigger: trigger });
        if (cardRight) gsap.to(cardRight, { y: -56, ease: "none", scrollTrigger: trigger });
        if (cardLeft) gsap.to(cardLeft, { y: 34, ease: "none", scrollTrigger: trigger });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const float = (duration: number, distance = 10) =>
    reduceMotion ? undefined : { y: [0, -distance, 0] };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-cream pt-32 pb-20 sm:pt-36 lg:pt-40 lg:pb-28"
    >
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          data-hero-blob
          className="absolute -right-40 -top-48 h-[620px] w-[620px] rounded-full bg-sage/70 blur-3xl will-change-transform"
        />
        <div className="bg-dots absolute right-4 top-28 hidden h-64 w-64 opacity-60 [mask-image:linear-gradient(to_bottom_left,black,transparent)] lg:block" />
        <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-coral-soft/60 blur-3xl" />
      </div>

      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
        {/* Copy */}
        <div>
          <FadeIn>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-pine/15 bg-white/70 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-pine">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-coral" />
              </span>
              Care that fits your life
            </span>
          </FadeIn>

          <h1 className="mt-6 font-display text-[clamp(2.9rem,7.4vw,5.4rem)] leading-[0.95] tracking-[-0.02em] text-ink">
            <LineReveal
              delay={0.12}
              lines={[
                <>Find your</>,
                <>
                  <em className="italic text-pine">favourite</em> doctor,
                </>,
                <>closer than ever.</>,
              ]}
            />
          </h1>

          <FadeIn delay={0.55} className="mt-7 max-w-xl">
            <p className="text-base leading-relaxed text-ink/65 sm:text-lg">
              Book trusted specialists, read your lab results, and look after
              your family&apos;s health in one calm place. E-Sheba connects you
              with 100+ verified doctors, labs, and pharmacies.
            </p>
          </FadeIn>

          {/* Doctor search */}
          <FadeIn delay={0.68} className="mt-8">
            <form
              onSubmit={(event) => event.preventDefault()}
              role="search"
              aria-label="Find a doctor"
              className="flex flex-col gap-2 rounded-[1.75rem] border border-ink/10 bg-white p-3 shadow-[0_28px_70px_-35px_rgba(16,35,29,0.5)] sm:flex-row sm:items-center sm:rounded-full sm:p-2 sm:pl-4"
            >
              <label className="flex flex-1 items-center gap-2.5 px-2 py-1.5">
                <span className="sr-only">Doctor name or speciality</span>
                <User className="h-5 w-5 shrink-0 text-pine" />
                <input
                  ref={doctorInputRef}
                  type="text"
                  name="doctor"
                  placeholder="Doctor or speciality"
                  value={doctorQuery}
                  onChange={(event) => setDoctorQuery(event.target.value)}
                  className="w-full min-w-0 bg-transparent text-sm text-ink outline-none placeholder:text-ink/45"
                />
              </label>

              <span className="hidden h-6 w-px bg-ink/10 sm:block" />

              <label className="flex flex-1 items-center gap-2.5 px-2 py-1.5">
                <span className="sr-only">Location</span>
                <MapPin className="h-5 w-5 shrink-0 text-pine" />
                <input
                  type="text"
                  name="location"
                  placeholder="Your location"
                  className="w-full min-w-0 bg-transparent text-sm text-ink outline-none placeholder:text-ink/45"
                />
              </label>

              <button
                type="submit"
                aria-label="Search for doctors"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-pine px-6 text-sm font-semibold text-cream transition-colors duration-300 hover:bg-pine-soft"
              >
                <Search className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                <span className="sm:hidden">Search doctors</span>
                <span className="hidden lg:inline">Search</span>
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 px-2 text-xs text-ink/50">
              <span>Popular right now:</span>
              {popularSearches.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setDoctorQuery(item);
                    doctorInputRef.current?.focus();
                  }}
                  className={cn(
                    "rounded-full px-2.5 py-1 font-medium transition-colors duration-300",
                    doctorQuery === item
                      ? "bg-pine text-cream"
                      : "bg-ink/5 text-ink/70 hover:bg-sage hover:text-ink"
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
          </FadeIn>

          {/* Social proof */}
          <FadeIn delay={0.82} className="mt-8">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {reviewAvatars.map((person) => (
                  <span
                    key={person.initials}
                    className={cn(
                      "grid h-10 w-10 place-items-center rounded-full border-2 border-cream text-[11px] font-bold",
                      person.tone
                    )}
                  >
                    {person.initials}
                  </span>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5 text-gold" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-1 text-xs font-medium text-ink/60">
                  <span className="sr-only">Rated 4.9 out of 5.</span>
                  4.9 from 12,000+ patient reviews
                </p>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Portrait composition */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.15, ease: EASE_OUT }}
          className="relative mx-auto w-full max-w-[540px]"
        >
          {/* Arch backdrop + doctor portrait */}
          <div
            data-hero-portrait
            className="relative mx-auto aspect-[4/5] w-[84%] overflow-hidden rounded-t-full rounded-b-[2.5rem] bg-sage ring-1 ring-pine/10 will-change-transform sm:w-[82%]"
          >
            <div
              aria-hidden="true"
              className="bg-dots absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]"
            />
            <Image
              src={HeroImg}
              alt="Smiling doctor in a white coat with a stethoscope, arms folded"
              fill
              priority
              sizes="(min-width: 1024px) 460px, 80vw"
              className="scale-[1.05] object-contain object-bottom mix-blend-multiply"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-pine/20 to-transparent"
            />
          </div>

          {/* Availability card */}
          <div
            data-hero-drift="right"
            className="absolute right-0 top-[9%] z-20 sm:-right-3"
          >
            <motion.div
              animate={float(6.5, 10)}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center gap-3 rounded-2xl border border-ink/5 bg-white/95 p-3 shadow-[0_22px_45px_-22px_rgba(16,35,29,0.5)] backdrop-blur sm:p-4"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sage text-pine sm:h-11 sm:w-11">
                <CalendarDays className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink/45">
                  Next available
                </p>
                <p className="text-sm font-bold text-ink">Today, 4:30 PM</p>
              </div>
            </motion.div>
          </div>

          {/* Doctor rating card */}
          <div
            data-hero-drift="left"
            className="absolute bottom-[9%] left-0 z-20 w-[220px] sm:-left-4"
          >
            <motion.div
              animate={float(7.5, 8)}
              transition={{
                duration: 7.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.6,
              }}
              className="w-full rounded-2xl border border-ink/5 bg-white/95 p-4 shadow-[0_22px_45px_-22px_rgba(16,35,29,0.5)] backdrop-blur"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-pine text-xs font-bold text-cream">
                  AR
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-ink">
                    Dr. Ayesha Rahman
                  </p>
                  <p className="text-xs text-ink/55">Cardiologist · 12 yrs</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-ink/10 pt-3">
                <div className="flex items-center gap-0.5 text-gold" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-bold text-ink">4.9</span>
              </div>
            </motion.div>
          </div>

          {/* Care badge */}
          <motion.div
            animate={
              reduceMotion
                ? undefined
                : { rotate: [0, 8, 0], scale: [1, 1.04, 1] }
            }
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-[1%] top-[30%] z-20 hidden h-24 w-24 flex-col items-center justify-center rounded-full bg-coral text-ink shadow-[0_20px_40px_-18px_rgba(240,106,74,0.8)] sm:flex"
          >
            <HeartPulse className="h-6 w-6" />
            <span className="mt-1 font-display text-xl leading-none">24/7</span>
            <span className="text-[9px] font-bold uppercase tracking-[0.12em]">
              care
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
