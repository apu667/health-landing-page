import { HeartPulse } from "lucide-react";
import { CountUp, Reveal } from "./motion";

const stats = [
  { value: 24, suffix: "/7", label: "Online support", detail: "Real people, day or night" },
  { value: 100, suffix: "+", label: "Verified doctors", detail: "Across 14 specialities" },
  { value: 1, suffix: "M+", label: "Patients cared for", detail: "And their families" },
  { value: 98, suffix: "%", label: "Satisfaction rate", detail: "From post-visit surveys" },
];

const Status = () => {
  return (
    <section aria-label="E-Sheba in numbers" className="relative z-20 -mt-10 px-5 sm:px-8">
      <Reveal className="mx-auto max-w-[1200px]">
        <div className="bg-noise relative overflow-hidden rounded-[2rem] bg-pine px-6 py-10 text-cream sm:px-10 sm:py-12">
          {/* Decorative light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-coral/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-sage/15 blur-3xl"
          />

          <div className="relative flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-cream/60">
            <HeartPulse className="h-4 w-4 text-coral" />
            E-Sheba in numbers
          </div>

          <div className="relative mt-8 grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={
                  index > 0
                    ? "lg:border-l lg:border-cream/10 lg:pl-8"
                    : undefined
                }
              >
                <p className="font-display text-5xl leading-none sm:text-6xl">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-3 text-sm font-semibold sm:text-base">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-cream/55 sm:text-sm">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Status;
