"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Mail, ShieldCheck } from "lucide-react";
import { Reveal } from "./motion";
import { SplitHeading } from "./motion/ScrollEffects";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Subscribe = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!EMAIL_PATTERN.test(email.trim())) {
      setStatus("error");
      return;
    }

    setStatus("success");
  };

  return (
    <section id="newsletter" className="px-5 pb-24 pt-20 sm:px-8 sm:pb-28 sm:pt-24">
      <Reveal className="bg-noise relative mx-auto max-w-[1200px] overflow-hidden rounded-[2.5rem] bg-pine px-6 py-14 text-cream sm:px-12 sm:py-20 lg:px-20">
        {/* Decorative shapes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-coral/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-24 h-72 w-72 rounded-full border border-cream/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-24 top-10 hidden h-24 w-24 rounded-full border border-cream/10 lg:block"
        />
        <div
          aria-hidden="true"
          className="bg-dots absolute bottom-8 left-8 hidden h-28 w-40 opacity-20 lg:block"
        />

        <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
          <div>
            <span className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-cream/70">
              <span className="h-px w-6 bg-coral" />
              Newsletter
            </span>
            <SplitHeading
              text="Health notes, *once a month.*"
              accentClassName="italic text-sage"
              className="mt-5 font-display text-4xl leading-[1.02] tracking-[-0.01em] sm:text-5xl lg:text-[3.4rem]"
            />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/70 sm:text-base">
              Practical tips from our doctors, new features, and gentle health
              reminders. No spam, just care.
            </p>
          </div>

          <div>
            {status === "success" ? (
              <div
                role="status"
                className="flex items-start gap-4 rounded-[1.75rem] bg-cream/10 p-6 ring-1 ring-cream/15"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sage text-pine">
                  <Check className="h-5 w-5" strokeWidth={2.6} />
                </span>
                <div>
                  <p className="font-bold">You&apos;re on the list.</p>
                  <p className="mt-1 text-sm leading-relaxed text-cream/70">
                    Look out for our next issue at{" "}
                    <span className="font-semibold text-cream">
                      {email.trim()}
                    </span>
                    .
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-[1.75rem] bg-cream/10 p-2 ring-1 ring-cream/15 backdrop-blur"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <div className="flex flex-1 items-center gap-3 rounded-full px-4">
                    <Mail className="h-5 w-5 shrink-0 text-cream/60" />
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (status === "error") setStatus("idle");
                      }}
                      aria-invalid={status === "error"}
                      aria-describedby={
                        status === "error" ? "newsletter-error" : undefined
                      }
                      className="h-12 w-full min-w-0 bg-transparent text-sm text-cream outline-none placeholder:text-cream/45"
                    />
                  </div>
                  <button
                    type="submit"
                    className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-coral px-6 text-sm font-bold text-ink transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Subscribe
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
                {status === "error" && (
                  <p
                    id="newsletter-error"
                    role="alert"
                    className="px-4 pb-2 pt-2.5 text-xs font-semibold text-coral-soft"
                  >
                    Please enter a valid email address.
                  </p>
                )}
              </form>
            )}

            <p className="mt-4 flex items-center gap-2 px-2 text-xs text-cream/55">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Subscribe;
