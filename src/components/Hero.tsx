import Image from "next/image";
import { ArrowDown, ArrowRight, FileDown, Mail } from "lucide-react";
import { PORTFOLIO_INFO } from "@/data/portfolio";
import TypingText from "./TypingText";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#060b14] text-white"
    >
      {/* Optimized Background Image */}
      <Image
        src="/images/banner.png"
        alt="Portfolio Hero Background"
        fill
        priority
        quality={80}
        sizes="100vw"
        className="object-cover object-center opacity-55"
      />

      {/* Gradient Overlays for readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#040914]/90 via-[#040914]/70 to-[#002868]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#040914] via-transparent to-black/30"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 pb-20 lg:px-12">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-sky-200 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
            {PORTFOLIO_INFO.program}
          </div>

          <p className="font-display text-lg sm:text-2xl text-slate-300">
            Hello, my name is
          </p>

          <h1 className="mt-2 font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
            {PORTFOLIO_INFO.name}
          </h1>

          <div className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl font-medium text-slate-200">
            And I&apos;m a{" "}
            <TypingText
              words={PORTFOLIO_INFO.roles}
              className="text-brand-gradient-light font-semibold"
            />
          </div>

          <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-slate-300">
            Focused on designing and building scalable, reliable software
            solutions that bridge technical implementation with real-world
            impact.
          </p>

          {/* Primary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-xl bg-brand-gradient px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#002868]/40 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#1974d2]/40"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>

            <a
              href={PORTFOLIO_INFO.cvUrl}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/15 px-6 py-3.5 text-sm sm:text-base font-semibold text-sky-100 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-500/25"
            >
              <FileDown className="h-4 w-4" />
              Download CV
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-sky-300/60 hover:bg-white/10"
            >
              Projects
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center gap-4">
            <span className="text-xs font-medium uppercase tracking-widest text-slate-400">
              Find me on
            </span>
            <SocialLinks variant="dark" showLabels />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-1.5 text-xs uppercase tracking-widest text-slate-300/80 hover:text-white transition"
      >
        <span>Scroll</span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
