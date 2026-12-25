import Image from "next/image";
import { Check, ShieldCheck } from "lucide-react";
import OperatingImg from "@/public/BGCSH.jpg";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { ImageReveal, SplitHeading } from "./motion/ScrollEffects";

const reasons = [
  {
    title: "Verified specialists",
    detail: "Every doctor is licensed, background-checked, and reviewed by real patients.",
  },
  {
    title: "Same-day appointments",
    detail: "Most visits are confirmed in minutes, not days. Evening and weekend slots included.",
  },
  {
    title: "Transparent pricing",
    detail: "See the full cost before you book. No hidden fees and no surprise bills.",
  },
  {
    title: "Records in one place",
    detail: "Prescriptions, lab results, and visit notes stay safe and easy to find.",
  },
  {
    title: "Medicine at your door",
    detail: "Digital prescriptions go straight to a partner pharmacy near you.",
  },
  {
    title: "Support that stays awake",
    detail: "Real people answer your calls and chats, 24 hours a day, every day.",
  },
];

const Features = () => {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-cream-deep py-24 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
        {/* Operating theatre image — stays in view while the reasons scroll */}
        <div className="relative lg:sticky lg:top-28">
          <div
            aria-hidden="true"
            className="absolute -inset-3 -z-10 hidden rounded-[2.5rem] border border-pine/15 sm:block lg:-inset-4"
          />
          <ImageReveal className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-pine shadow-[0_40px_80px_-45px_rgba(16,35,29,0.7)]">
            <Image
              src={OperatingImg}
              alt="Surgical team at work in a modern operating theatre"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover transition-transform duration-[1.6s] ease-out hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/5 to-transparent"
            />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-cream sm:inset-x-7 sm:bottom-7">
              <div>
                <p className="font-display text-4xl leading-none">15+ years</p>
                <p className="mt-1.5 text-sm text-cream/75">
                  of trusted, modern care
                </p>
              </div>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-cream/15 ring-1 ring-cream/20 backdrop-blur">
                <ShieldCheck className="h-5 w-5" />
              </span>
            </div>
          </ImageReveal>
        </div>

        {/* Reasons */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-pine">
              <span className="h-px w-6 bg-coral" />
              Why E-Sheba
            </span>
          </Reveal>

          <SplitHeading
            text="Care you can trust, from people who *listen.*"
            delay={0.05}
            className="mt-4 font-display text-4xl leading-[1.02] tracking-[-0.01em] text-ink sm:text-5xl lg:text-[3.5rem]"
          />

          <Reveal delay={0.1}>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink/60 sm:text-base">
              Great care is more than a diagnosis. It is the feeling that
              someone remembered your name, explained the next step clearly,
              and picked up when you called.
            </p>
          </Reveal>

          <Stagger className="mt-8 grid gap-x-6 gap-y-1 sm:grid-cols-2" stagger={0.07}>
            {reasons.map((reason, index) => (
              <StaggerItem key={reason.title}>
                <div className="group -mx-3 flex gap-3.5 rounded-2xl p-3 transition-colors duration-300 hover:bg-cream">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sage text-pine transition-colors duration-300 group-hover:bg-pine group-hover:text-cream">
                    <Check className="h-4 w-4" strokeWidth={2.6} />
                  </span>
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-sm text-pine/45">
                        0{index + 1}
                      </span>
                      <h3 className="text-[15px] font-bold text-ink">
                        {reason.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-ink/60">
                      {reason.detail}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
};

export default Features;
