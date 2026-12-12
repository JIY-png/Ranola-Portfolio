import Image from "next/image";
import { GraduationCap, Sparkles } from "lucide-react";
import { PORTFOLIO_INFO } from "@/data/portfolio";
import TypingText from "./TypingText";

export default function About() {
  return (
    <section id="about" className="bg-white py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#1974d2]">
            Who I Am
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900">
            About Me
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-brand-gradient" />
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Portrait */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-2xl bg-brand-gradient opacity-20 blur-xl"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-2xl shadow-slate-900/10">
                <Image
                  src="/images/profile-1.png"
                  alt={`${PORTFOLIO_INFO.name} portrait`}
                  fill
                  quality={85}
                  sizes="(max-width: 1024px) 90vw, 400px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Bio & Skills */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              I&apos;m {PORTFOLIO_INFO.name} and I&apos;m a{" "}
              <TypingText
                words={PORTFOLIO_INFO.roles}
                className="text-brand-gradient font-bold"
              />
            </h3>

            {/* Program Badge */}
            <div className="mt-5 inline-flex items-center gap-3 rounded-xl border border-[#1974d2]/20 bg-blue-50/70 px-4 py-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-gradient text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Program
                </p>
                <p className="text-sm sm:text-base font-semibold text-[#002868]">
                  {PORTFOLIO_INFO.program}
                </p>
              </div>
            </div>

            {/* Bio Paragraphs */}
            <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-slate-600 text-justify">
              {PORTFOLIO_INFO.bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <hr className="my-8 border-slate-200" />

            {/* Skills */}
            <div>
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-800">
                <Sparkles className="h-4 w-4 text-[#1974d2]" />
                Skills &amp; Topics Learned
              </div>
              <div className="flex flex-wrap gap-2.5">
                {PORTFOLIO_INFO.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs sm:text-sm font-medium text-slate-700 transition-all duration-200 hover:border-transparent hover:bg-brand-gradient hover:text-white hover:shadow-md cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
