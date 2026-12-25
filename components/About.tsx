import Image from "next/image";
import { ArrowRight, Clock, HeartPulse, Quote, ShieldCheck } from "lucide-react";
import AboutImg from "@/public/about.jpg";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { ImageReveal, Magnetic, SplitHeading } from "./motion/ScrollEffects";

const pillars = [
  {
    icon: HeartPulse,
    title: "Patient-first, always",
    detail: "Care plans built around your life, not our schedule.",
  },
  {
    icon: ShieldCheck,
    title: "Private by design",
    detail: "Your records are encrypted and never shared without consent.",
  },
  {
    icon: Clock,
    title: "Always within reach",
    detail: "Doctors, labs, and support in one place, around the clock.",
  },
];

const About = () => {
  return (
    <section id="about" className="bg-cream-deep/70 py-24 sm:py-28">
      <div className="mx-auto grid max-w-[1200px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Image with floating promise card */}
        <div className="relative order-2 mb-8 lg:order-1 lg:mb-0">
          <div
            aria-hidden="true"
            className="bg-dots absolute -left-5 -top-5 hidden h-28 w-28 opacity-50 sm:block"
          />
          <ImageReveal className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-sage shadow-[0_45px_90px_-50px_rgba(16,35,29,0.65)]">
            <Image
              src={AboutImg}
              alt="A doctor speaking with a patient during a consultation"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover transition-transform duration-[1.6s] ease-out hover:scale-105"
            />
          </ImageReveal>

          <Reveal
            delay={0.35}
            className="absolute -bottom-9 left-5 right-5 sm:left-auto sm:right-6 sm:w-64 lg:-right-5"
          >
            <div className="rounded-3xl bg-pine p-5 text-cream shadow-[0_30px_60px_-30px_rgba(20,61,50,0.8)] sm:p-6">
              <Quote className="h-6 w-6 fill-coral text-coral" />
              <p className="mt-2 font-display text-[1.7rem] leading-[1.1]">
                Care that listens first.
              </p>
              <p className="mt-2 text-xs tracking-wide text-cream/60">
                Our promise since day one
              </p>
            </div>
          </Reveal>
        </div>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-pine">
              <span className="h-px w-6 bg-coral" />
              About E-Sheba
            </span>
          </Reveal>

          <SplitHeading
            text="The future of *quality health.*"
            delay={0.05}
            className="mt-4 font-display text-4xl leading-[1.02] tracking-[-0.01em] text-ink sm:text-5xl lg:text-[3.5rem]"
          />

          <Reveal delay={0.1}>
            <p className="mt-6 text-sm leading-relaxed text-ink/65 sm:text-base">
              E-Sheba began with a simple belief: good health care should feel
              human. So we rebuilt the experience around the person, not the
              paperwork.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-4 text-sm leading-relaxed text-ink/65 sm:text-base">
              Today we connect more than a million patients with 100+ verified
              doctors, partner labs, and pharmacies. Every detail, from booking
              to follow-up, is designed to be calm, clear, and kind.
            </p>
          </Reveal>

          <Stagger className="mt-8 space-y-4" stagger={0.08}>
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.title}>
                  <div className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sage text-pine">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-bold text-ink">
                        {pillar.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-ink/60">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>

          <Reveal delay={0.1} className="mt-9">
            <Magnetic className="inline-flex">
              <a
                href="#why-us"
                className="group inline-flex items-center gap-2 rounded-full bg-pine py-2 pl-5 pr-2 text-sm font-bold text-cream transition-colors duration-300 hover:bg-pine-soft"
              >
                See why members trust us
                <span className="grid h-9 w-9 place-items-center rounded-full bg-cream text-pine">
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </a>
            </Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
