import {
  ArrowUpRight,
  FlaskConical,
  HeartPulse,
  Stethoscope,
  Video,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { Magnetic, SplitHeading } from "./motion/ScrollEffects";

const secondaryServices = [
  {
    index: "02",
    icon: FlaskConical,
    title: "Lab tests & diagnostics",
    description:
      "Book blood work, scans, and health screenings at partner labs. Results appear in your dashboard within 24 hours, explained in plain language.",
    tag: "Results in 24h",
  },
  {
    index: "03",
    icon: HeartPulse,
    title: "Chronic & preventive care",
    description:
      "Personal care plans for diabetes, blood pressure, and heart health, with gentle reminders and regular check-ins from your care team.",
    tag: "Personal care plans",
  },
];

const onlineSteps = [
  "Choose a doctor",
  "Meet by video",
  "Get medicine delivered",
];

const Services = () => {
  return (
    <section id="services" className="bg-cream py-24 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-pine">
                <span className="h-px w-6 bg-coral" />
                What we offer
              </span>
            </Reveal>
            <SplitHeading
              text="Care for every *chapter* of life."
              className="mt-4 font-display text-4xl leading-[1.02] tracking-[-0.01em] text-ink sm:text-5xl lg:text-[3.6rem]"
            />
          </div>

          <Reveal delay={0.1} className="max-w-sm md:pb-1">
            <p className="text-sm leading-relaxed text-ink/60 sm:text-base">
              From a quick question about a cough to long-term specialist care,
              our consulting specialists cover the whole journey.
            </p>
            <a
              href="#newsletter"
              className="group mt-4 inline-flex items-center gap-2 text-sm font-bold text-pine transition-colors hover:text-pine-soft"
            >
              Talk to our care team
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        {/* Bento grid */}
        <Stagger className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12" stagger={0.1}>
          {/* Featured: general consultation */}
          <StaggerItem className="md:col-span-2 lg:col-span-5 lg:row-span-2">
            <article className="group relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden rounded-[2rem] bg-pine p-8 text-cream transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_40px_80px_-40px_rgba(20,61,50,0.75)] lg:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-coral/25 blur-3xl transition-transform duration-700 group-hover:scale-125"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 -left-16 h-64 w-64 rounded-full border border-cream/10"
              />

              <div className="relative">
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-coral text-ink transition-transform duration-500 group-hover:-rotate-6">
                    <Stethoscope className="h-7 w-7" />
                  </span>
                  <span className="font-display text-xl text-cream/40">01</span>
                </div>

                <h3 className="mt-8 font-display text-[2.1rem] leading-[1.05] sm:text-[2.5rem]">
                  General consultation
                </h3>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/70 sm:text-base">
                  Talk to a licensed doctor by video or in person about everyday
                  symptoms, prescriptions, and second opinions. Most visits are
                  confirmed in minutes.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full bg-cream/10 px-3.5 py-1.5 text-xs font-semibold text-cream/85 ring-1 ring-cream/15">
                    From $25
                  </span>
                  <span className="rounded-full bg-cream/10 px-3.5 py-1.5 text-xs font-semibold text-cream/85 ring-1 ring-cream/15">
                    Avg. wait 4 min
                  </span>
                  <span className="rounded-full bg-cream/10 px-3.5 py-1.5 text-xs font-semibold text-cream/85 ring-1 ring-cream/15">
                    Video or in person
                  </span>
                </div>
              </div>

              <div className="relative mt-10 flex flex-wrap items-center justify-between gap-4">
                <Magnetic className="inline-flex">
                  <a
                    href="#newsletter"
                    className="group inline-flex items-center gap-2 rounded-full bg-cream py-2 pl-5 pr-2 text-sm font-bold text-ink transition-colors duration-300 hover:bg-sage"
                  >
                    Book a consultation
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-pine text-cream">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                </Magnetic>

                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5" aria-hidden="true">
                    {[
                      { initials: "AR", tone: "bg-coral text-ink" },
                      { initials: "JT", tone: "bg-sage text-pine" },
                      { initials: "SL", tone: "bg-gold text-ink" },
                    ].map((person) => (
                      <span
                        key={person.initials}
                        className={`grid h-8 w-8 place-items-center rounded-full border-2 border-pine text-[10px] font-bold ${person.tone}`}
                      >
                        {person.initials}
                      </span>
                    ))}
                  </div>
                  <p className="flex items-center gap-2 text-xs font-medium text-cream/70">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-70" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-coral" />
                    </span>
                    12 doctors online now
                  </p>
                </div>
              </div>
            </article>
          </StaggerItem>

          {/* Secondary services */}
          {secondaryServices.map((service, index) => {
            const Icon = service.icon;
            const isSage = index === 1;
            return (
              <StaggerItem key={service.title} className="lg:col-span-7">
                <article
                  className={`group flex h-full flex-col gap-5 rounded-[2rem] p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-35px_rgba(16,35,29,0.4)] sm:flex-row sm:items-start sm:gap-6 sm:p-8 ${
                    isSage
                      ? "bg-sage-soft ring-1 ring-pine/10"
                      : "bg-white ring-1 ring-ink/10"
                  }`}
                >
                  <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-sage text-pine transition-colors duration-500 group-hover:bg-pine group-hover:text-cream">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                        {service.title}
                      </h3>
                      <span className="font-display text-lg text-pine/40">
                        {service.index}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink/60 sm:text-[15px]">
                      {service.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-pine/5 px-3 py-1 text-xs font-semibold text-pine">
                      {service.tag}
                    </span>
                  </div>
                </article>
              </StaggerItem>
            );
          })}

          {/* Wide card: online visits */}
          <StaggerItem className="md:col-span-2 lg:col-span-12">
            <article className="group relative overflow-hidden rounded-[2rem] bg-coral-soft p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-35px_rgba(240,106,74,0.55)] sm:p-8 lg:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-coral/20 blur-3xl"
              />
              <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
                  <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-cream text-ink transition-colors duration-500 group-hover:bg-pine group-hover:text-cream">
                    <Video className="h-6 w-6" />
                  </span>
                  <div className="max-w-xl">
                    <div className="flex items-baseline gap-3">
                      <h3 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                        Online visits, anywhere
                      </h3>
                      <span className="font-display text-lg text-ink/40">04</span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink/70 sm:text-[15px]">
                      No clinic queue. Meet a specialist from home, get a digital
                      prescription, and have medicine sent to your door.
                    </p>
                  </div>
                </div>

                <ol className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap lg:shrink-0 lg:flex-col">
                  {onlineSteps.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-center gap-3 rounded-full bg-cream/70 py-2 pl-2 pr-4 text-sm font-semibold text-ink ring-1 ring-ink/5"
                    >
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-pine text-[11px] font-bold text-cream">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
};

export default Services;
