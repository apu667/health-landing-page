import Image from "next/image";
import { ChevronRight, Mail, Phone } from "lucide-react";
import MapImg from "@/public/GoogleMapTA.jpg";
import { BrandMark } from "./Navbar";
import { ScrollTop } from "./ScrollTop";
import { ParallaxWordmark } from "./motion/ScrollEffects";

const exploreLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "Why us", href: "#why-us" },
  { name: "Stories", href: "#testimonials" },
  { name: "About", href: "#about" },
];

const companyLinks = [
  { name: "Our mission", href: "#about" },
  { name: "Our team", href: "#about" },
  { name: "Newsletter", href: "#newsletter" },
  { name: "Careers", href: "#newsletter" },
  { name: "Privacy policy", href: "#contact" },
];

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C21.4 8.65 22 11 22 14.1V21h-4v-6.1c0-1.45-.03-3.3-2-3.3s-2.3 1.57-2.3 3.2V21h-4V9Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M17.7 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.3-8.3L2 3h6.4l4.4 5.9L17.7 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11 14.5Z" />
    </svg>
  );
}

const socialLinks = [
  { name: "Instagram", icon: InstagramIcon, href: "#contact" },
  { name: "LinkedIn", icon: LinkedInIcon, href: "#contact" },
  { name: "X", icon: XIcon, href: "#contact" },
];

const Footer = () => {
  return (
    <footer id="contact" className="relative overflow-hidden bg-ink text-cream">
      <div className="mx-auto max-w-[1200px] px-5 pt-16 sm:px-8 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5">
            <BrandMark inverted />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/60">
              E-Sheba makes quality health care simple. Book verified doctors,
              get lab results, and manage your family&apos;s health in one calm
              place.
            </p>

            <div className="mt-6 flex gap-2.5">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="grid h-10 w-10 place-items-center rounded-full bg-cream/10 text-cream/80 ring-1 ring-cream/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-coral hover:text-ink"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>

            <div className="mt-7 space-y-2.5 text-sm text-cream/70">
              <a
                href="tel:+15550123456"
                className="flex items-center gap-2.5 transition-colors hover:text-cream"
              >
                <Phone className="h-4 w-4 text-coral" />
                +1 (555) 012-3456
              </a>
              <a
                href="mailto:hello@e-sheba.com"
                className="flex items-center gap-2.5 transition-colors hover:text-cream"
              >
                <Mail className="h-4 w-4 text-coral" />
                hello@e-sheba.com
              </a>
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-cream/45">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              {exploreLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1 transition-colors hover:text-cream"
                  >
                    <ChevronRight className="h-3.5 w-3.5 -translate-x-1 text-coral opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                    <span className="-ml-3.5 transition-all duration-300 group-hover:ml-0">
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-cream/45">
              Company
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1 transition-colors hover:text-cream"
                  >
                    <ChevronRight className="h-3.5 w-3.5 -translate-x-1 text-coral opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                    <span className="-ml-3.5 transition-all duration-300 group-hover:ml-0">
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-cream/45">
              Find us
            </h3>
            <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-2xl bg-cream/5 ring-1 ring-cream/10">
              <Image
                src={MapImg}
                alt="Map showing the area around the E-Sheba clinic"
                fill
                sizes="(min-width: 1024px) 280px, 100vw"
                className="object-cover opacity-90 transition-transform duration-700 hover:scale-105"
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-cream/55">
              128 Wellness Avenue, Suite 210
              <br />
              New York, NY 10001
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-4 border-t border-cream/10 py-6 text-xs text-cream/50 sm:flex-row sm:items-center">
          <p>© 2026 E-Sheba Health, Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#contact" className="transition-colors hover:text-cream">
              Privacy
            </a>
            <a href="#contact" className="transition-colors hover:text-cream">
              Terms
            </a>
            <a href="#contact" className="transition-colors hover:text-cream">
              Accessibility
            </a>
          </div>
        </div>
      </div>

      {/* Oversized wordmark */}
      <ParallaxWordmark />

      <ScrollTop />
    </footer>
  );
};

export default Footer;
