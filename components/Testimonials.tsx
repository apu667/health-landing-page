import { Quote, Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { SplitHeading } from "./motion/ScrollEffects";

const featuredReview = {
  quote:
    "I booked a video visit at 9 pm, spoke to a doctor by 9:12, and had my prescription at the pharmacy the next morning. E-Sheba made something stressful feel simple.",
  name: "Jane Cooper",
  meta: "Member since 2023 · New York",
  initials: "JC",
  avatarTone: "bg-pine text-cream",
};

const reviews = [
  {
    quote:
      "The follow-up messages after my check-up were thoughtful. I never felt like just another file number.",
    name: "Marcus Bennett",
    meta: "Father of two · Chicago",
    initials: "MB",
    avatarTone: "bg-coral text-ink",
  },
  {
    quote:
      "Managing my diabetes is easier now. My care plan, reminders, and lab results all live in one calm place.",
    name: "Amara Okafor",
    meta: "Member since 2022 · Atlanta",
    initials: "AO",
    avatarTone: "bg-sage text-pine",
  },
];

function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <>
      <span className="sr-only">Rated 5 out of 5</span>
      <span className="flex items-center gap-0.5 text-gold" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} className={`${className} fill-current`} />
        ))}
      </span>
    </>
  );
}

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-cream py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-sage/60 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Intro */}
          <div className="lg:col-span-4">
            <Reveal>
              <span className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-pine">
                <span className="h-px w-6 bg-coral" />
                Patient stories
              </span>
            </Reveal>
            <SplitHeading
              text="The people behind *every number.*"
              delay={0.05}
              className="mt-4 font-display text-4xl leading-[1.02] tracking-[-0.01em] text-ink sm:text-5xl lg:text-[3.5rem]"
            />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/60 sm:text-base">
                Real notes from members who let us be part of their health
                journey. We are proud of every single one.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mt-8">
              <div className="inline-flex items-center gap-5 rounded-3xl border border-ink/10 bg-cream-deep/60 p-5">
                <p className="font-display text-6xl leading-none text-ink">
                  4.9
                </p>
                <div>
                  <Stars />
                  <p className="mt-2 text-xs font-medium text-ink/60">
                    Average from 12,000+ reviews
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Reviews */}
          <div className="lg:col-span-8">
            <Stagger className="grid gap-5 sm:grid-cols-2" stagger={0.1}>
              <StaggerItem className="sm:col-span-2">
                <figure className="group relative overflow-hidden rounded-[2rem] bg-pine p-7 text-cream shadow-[0_35px_70px_-40px_rgba(20,61,50,0.7)] transition-transform duration-500 hover:-translate-y-1 sm:p-9">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-coral/20 blur-3xl"
                  />
                  <div className="relative flex items-center justify-between">
                    <Quote className="h-8 w-8 fill-coral text-coral" />
                    <Stars />
                  </div>
                  <blockquote className="relative mt-5 font-display text-2xl leading-snug sm:text-[1.8rem]">
                    &ldquo;{featuredReview.quote}&rdquo;
                  </blockquote>
                  <figcaption className="relative mt-7 flex items-center gap-3 border-t border-cream/10 pt-5">
                    <Avatar className="h-11 w-11 after:hidden">
                      <AvatarFallback className="bg-cream text-xs font-bold text-pine">
                        {featuredReview.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-bold">{featuredReview.name}</p>
                      <p className="text-xs text-cream/60">
                        {featuredReview.meta}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </StaggerItem>

              {reviews.map((review) => (
                <StaggerItem key={review.name}>
                  <figure className="flex h-full flex-col rounded-[2rem] border border-ink/10 bg-white p-7 shadow-[0_25px_50px_-40px_rgba(16,35,29,0.55)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_35px_60px_-35px_rgba(16,35,29,0.4)]">
                    <Stars className="h-3.5 w-3.5" />
                    <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/75">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3">
                      <Avatar className="h-10 w-10 after:hidden">
                        <AvatarFallback
                          className={`text-xs font-bold ${review.avatarTone}`}
                        >
                          {review.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-bold text-ink">
                          {review.name}
                        </p>
                        <p className="text-xs text-ink/55">{review.meta}</p>
                      </div>
                    </figcaption>
                  </figure>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
