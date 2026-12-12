import { Code2, ExternalLink, Globe, Network } from "lucide-react";
import { DELIVERABLES, ProjectDeliverable } from "@/data/portfolio";

function DeliverableIcon({ icon }: { icon: ProjectDeliverable["icon"] }) {
  switch (icon) {
    case "globe":
      return <Globe className="h-6 w-6" />;
    case "network":
      return <Network className="h-6 w-6" />;
    default:
      return <Code2 className="h-6 w-6" />;
  }
}

export default function Projects() {
  return (
    <section id="projects" className="bg-[#0b1120] text-white">
      {/* Accent Banner Separator (replaces missing banner2.jpg) */}
      <div className="relative overflow-hidden border-y border-white/10 bg-gradient-to-r from-[#002868] via-[#1974d2]/80 to-[#0b1120] py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-10 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-6 text-center lg:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-200">
            Academic &amp; Technical Work
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Course Deliverables &amp; Archives
          </h2>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12">
        <div className="mb-16 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
            What I Created
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
            My Projects
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-brand-gradient" />
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {DELIVERABLES.map((project) => (
            <article
              key={project.id}
              className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/80 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-400/50 hover:bg-gradient-to-br hover:from-[#002868]/90 hover:to-[#1974d2]/80 hover:shadow-2xl hover:shadow-[#1974d2]/20"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400 transition-colors duration-300 group-hover:bg-white/20 group-hover:text-white">
                    <DeliverableIcon icon={project.icon} />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300 group-hover:border-white/25 group-hover:text-white">
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300 group-hover:text-white/90">
                  {project.description}
                </p>
              </div>

              <div className="mt-7 pt-4 border-t border-white/10">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 group-hover:border-white group-hover:bg-white group-hover:text-[#002868]"
                >
                  <span>{project.linkLabel}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
