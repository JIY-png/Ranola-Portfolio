import { Award, Briefcase, CheckCircle2, GraduationCap } from "lucide-react";
import { TIMELINE_ITEMS, TimelineItem } from "@/data/portfolio";

function TimelineIcon({ type }: { type: TimelineItem["type"] }) {
  switch (type) {
    case "Education":
      return <GraduationCap className="h-5 w-5" />;
    case "Experience":
      return <Briefcase className="h-5 w-5" />;
    case "Certification":
      return <Award className="h-5 w-5" />;
  }
}

export default function Timeline() {
  return (
    <section id="journey" className="border-t border-slate-200 bg-slate-50 py-24 lg:py-28">
      <div className="mx-auto max-w-5xl px-6 lg:px-12">
        {/* Heading */}
        <div className="mb-16 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#1974d2]">
            Background
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900">
            Education &amp; Experience
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-brand-gradient" />
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-slate-600">
            Academic foundation, hands-on development initiatives, and technical
            labs shaping my path as a software engineer.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-5 before:w-0.5 before:bg-gradient-to-b before:from-[#1974d2] before:via-[#3e62ad] before:to-slate-200 sm:before:left-6">
          {TIMELINE_ITEMS.map((item) => (
            <article key={item.id} className="relative pl-14 sm:pl-16">
              {/* Node Icon */}
              <div className="absolute top-1 left-0 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-md shadow-[#002868]/25 sm:h-12 sm:w-12">
                <TimelineIcon type={item.type} />
              </div>

              {/* Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm transition-all duration-300 hover:border-[#1974d2]/40 hover:shadow-lg hover:shadow-slate-900/5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#002868]">
                    {item.type}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#1974d2]">
                  {item.organization}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1974d2]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
