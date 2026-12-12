"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
  ZoomIn,
} from "lucide-react";
import { GALLERY_PROJECTS, GalleryProject } from "@/data/portfolio";
import { SocialIcon } from "./SocialLinks";

const CATEGORIES = ["All", "Mobile", "Web", "Data & Systems"] as const;

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [activeProject, setActiveProject] = useState<GalleryProject | null>(
    null
  );

  const filteredProjects =
    selectedCategory === "All"
      ? GALLERY_PROJECTS
      : GALLERY_PROJECTS.filter((p) => p.category === selectedCategory);

  const currentIndex = activeProject
    ? filteredProjects.findIndex((p) => p.id === activeProject.id)
    : -1;

  const handlePrev = () => {
    if (currentIndex === -1 || filteredProjects.length === 0) return;
    const prevIdx =
      (currentIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setActiveProject(filteredProjects[prevIdx]);
  };

  const handleNext = () => {
    if (currentIndex === -1 || filteredProjects.length === 0) return;
    const nextIdx = (currentIndex + 1) % filteredProjects.length;
    setActiveProject(filteredProjects[nextIdx]);
  };

  useEffect(() => {
    if (!activeProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  return (
    <section
      id="gallery"
      className="border-t border-white/10 bg-[#080d19] py-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Heading */}
        <div className="mb-10 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
            Project Showcase
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
            Photo Gallery &amp; Case Studies
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-brand-gradient" />
          <p className="mt-4 text-sm sm:text-base text-slate-400">
            Explore screenshots, tech stacks, and full case studies for my
            academic and personal software projects.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-2.5">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-brand-gradient text-white shadow-lg shadow-[#1974d2]/30"
                    : "border border-white/10 bg-white/5 text-slate-300 hover:border-sky-400/40 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/90 text-left shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/50 hover:shadow-2xl hover:shadow-[#1974d2]/20"
            >
              {/* Clickable Preview Image */}
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                aria-label={`Preview ${project.title}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950 cursor-pointer focus:outline-none"
              >
                <Image
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-[#002868]/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                    <ZoomIn className="h-4 w-4" />
                    Quick Preview
                  </span>
                </div>
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-white group-hover:text-sky-300 transition-colors">
                      {project.title}
                    </h3>
                    <span className="shrink-0 rounded-md bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-medium text-sky-300">
                      {project.category}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs sm:text-sm text-slate-400">
                    {project.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/10 pt-4">
                  <Link
                    href={`/projects/${project.id}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-sky-300 hover:text-white transition"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} on GitHub`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:border-sky-400/50 hover:text-white transition"
                      >
                        <SocialIcon name="GitHub" className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live demo`}
                        className="inline-flex items-center gap-1 rounded-lg bg-sky-500/20 px-2.5 py-1.5 text-xs font-medium text-sky-200 hover:bg-sky-500/35 hover:text-white transition"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#0f172a] text-white shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <h3
                  id="gallery-modal-title"
                  className="font-display text-xl font-bold text-white"
                >
                  {activeProject.title}
                </h3>
                <p className="text-xs text-sky-300">
                  {activeProject.category} &middot; {activeProject.role}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white transition cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-950">
                <Image
                  src={activeProject.image}
                  alt={activeProject.title}
                  fill
                  sizes="(max-width: 768px) 95vw, 768px"
                  className="object-contain"
                />
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                {activeProject.description}
              </p>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-200 hover:bg-white/15 transition cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-200 hover:bg-white/15 transition cursor-pointer"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-2.5">
                <Link
                  href={`/projects/${activeProject.id}`}
                  onClick={() => setActiveProject(null)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-brand-gradient px-4 py-1.5 text-xs sm:text-sm font-semibold text-white hover:opacity-95 transition"
                >
                  <span>Full Case Study</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-lg bg-white/15 px-4 py-1.5 text-xs sm:text-sm font-medium text-white hover:bg-white/25 transition cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
