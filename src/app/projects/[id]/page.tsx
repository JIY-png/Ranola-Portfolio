import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Lightbulb,
  Target,
  UserCheck,
} from "lucide-react";
import { GALLERY_PROJECTS, PORTFOLIO_INFO } from "@/data/portfolio";
import { SocialIcon } from "@/components/SocialLinks";
import Footer from "@/components/Footer";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return GALLERY_PROJECTS.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = GALLERY_PROJECTS.find((p) => p.id === id);

  if (!project) {
    return { title: `Project Not Found | ${PORTFOLIO_INFO.name}` };
  }

  return {
    title: `${project.title} — Case Study | ${PORTFOLIO_INFO.name}`,
    description: project.description,
    openGraph: {
      title: `${project.title} | ${PORTFOLIO_INFO.name}`,
      description: project.description,
      images: [project.image],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectPageProps) {
  const { id } = await params;
  const projectIndex = GALLERY_PROJECTS.findIndex((p) => p.id === id);

  if (projectIndex === -1) {
    notFound();
  }

  const project = GALLERY_PROJECTS[projectIndex];
  const prevProject =
    GALLERY_PROJECTS[
      (projectIndex - 1 + GALLERY_PROJECTS.length) % GALLERY_PROJECTS.length
    ];
  const nextProject =
    GALLERY_PROJECTS[(projectIndex + 1) % GALLERY_PROJECTS.length];

  return (
    <div className="min-h-screen bg-[#080d19] text-white flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080d19]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-10">
          <Link
            href="/#gallery"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portfolio</span>
          </Link>

          <Link
            href="/"
            className="font-display text-lg font-bold tracking-tight text-white"
          >
            Portfo<span className="text-sky-400">lio</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-14 lg:px-10 lg:py-20">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-sky-400/30 bg-sky-500/15 px-3.5 py-1 text-xs font-semibold text-sky-300">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
              <UserCheck className="h-3.5 w-3.5 text-sky-400" />
              {project.role}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {project.title}
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300">
            {project.description}
          </p>

          {/* Action Links */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-sky-400/60 hover:bg-white/15"
              >
                <SocialIcon name="GitHub" className="h-4 w-4" />
                <span>View on GitHub</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#1974d2]/30 transition hover:opacity-95"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>

        {/* Hero Screenshot */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-slate-950 p-2 sm:p-4 shadow-2xl">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-900">
            <Image
              src={project.image}
              alt={`${project.title} showcase`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1100px"
              className="object-contain"
            />
          </div>
        </div>

        {/* Problem & Solution */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-white/10 bg-slate-900/70 p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-300">
                <Target className="h-5 w-5" />
              </div>
              <h2 className="font-display text-xl font-bold text-white">
                The Problem
              </h2>
            </div>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
              {project.problem}
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-slate-900/70 p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300">
                <Lightbulb className="h-5 w-5" />
              </div>
              <h2 className="font-display text-xl font-bold text-white">
                The Solution
              </h2>
            </div>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
              {project.solution}
            </p>
          </section>
        </div>

        {/* Highlights & Tech Stack */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
          <section className="md:col-span-7 rounded-2xl border border-white/10 bg-slate-900/70 p-7">
            <h2 className="font-display text-xl font-bold text-white">
              Key Features &amp; Highlights
            </h2>
            <ul className="mt-5 space-y-3">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="md:col-span-5 rounded-2xl border border-white/10 bg-slate-900/70 p-7">
            <div className="flex items-center gap-2.5">
              <Layers className="h-5 w-5 text-sky-400" />
              <h2 className="font-display text-xl font-bold text-white">
                Tech Stack
              </h2>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-sky-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Other projects"
          className="mt-14 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.id}`}
            className="group flex flex-col rounded-2xl border border-white/10 bg-slate-900/60 p-5 transition hover:border-sky-400/50 hover:bg-slate-900"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
              <ArrowLeft className="h-3.5 w-3.5" />
              Previous Project
            </span>
            <span className="mt-1 font-display text-lg font-semibold text-white group-hover:text-sky-300 transition">
              {prevProject.title}
            </span>
          </Link>

          <Link
            href={`/projects/${nextProject.id}`}
            className="group flex flex-col items-end rounded-2xl border border-white/10 bg-slate-900/60 p-5 text-right transition hover:border-sky-400/50 hover:bg-slate-900"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
              Next Project
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <span className="mt-1 font-display text-lg font-semibold text-white group-hover:text-sky-300 transition">
              {nextProject.title}
            </span>
          </Link>
        </nav>
      </main>

      <Footer />
    </div>
  );
}
