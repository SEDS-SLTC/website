"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderOpen,
  X,
} from "lucide-react";
import {
  PROJECTS,
  type ProjectItem,
  type ProjectStatus,
} from "@/data/projects";
import { ModalDialog } from "@/components/ui/ModalDialog";
import { SectionHeader } from "@/components/ui/SectionHeader";

const CATEGORIES: { label: string; status: ProjectStatus }[] = [
  { label: "Ongoing Projects", status: "Ongoing" },
  { label: "Coming Soon", status: "Coming Soon" },
];

const STATUS_BADGE_CLASSES: Record<ProjectStatus, string> = {
  Ongoing: "border-[#7DD3FC]/35 bg-[#4F9CF9]/15 text-[#BAE6FD]",
  Completed: "border-emerald-400/35 bg-emerald-500/15 text-emerald-200",
  "Coming Soon": "border-[#E6B86A]/40 bg-[#E6B86A]/15 text-[#F6D8A4]",
};

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  isRailItem?: boolean;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  index,
  isRailItem = false,
  onSelect,
}: ProjectCardProps) {
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#080D1A]/85 transition-all duration-300 hover:border-[#7DD3FC]/40 hover:bg-[#0B1224] ${
        isRailItem
          ? "w-[85vw] shrink-0 snap-start sm:w-[390px] lg:w-[410px]"
          : "h-full w-full"
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`View details for ${project.name}`}
        className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#7DD3FC]"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#050814]">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes={
              isRailItem
                ? "(max-width: 640px) 85vw, 410px"
                : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            }
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A] via-[#080D1A]/20 to-transparent" />

          {/* Top Telemetry Overlay */}
          <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2">
            <span
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] tracking-wider uppercase backdrop-blur-md ${STATUS_BADGE_CLASSES[project.status]}`}
            >
              {project.status}
            </span>
            <span className="rounded-md border border-white/12 bg-[#03050B]/75 px-2 py-1 font-mono text-[11px] tracking-wider text-[#9FB0C8] tabular-nums backdrop-blur-md">
              M-{String(index + 1).padStart(2, "0")}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <span className="font-mono text-[11px] tracking-[0.18em] text-[#9FB0C8] uppercase">
            {project.category}
          </span>

          <h3 className="mt-2 font-heading text-xl font-semibold text-[#F4F7FB] transition-colors group-hover:text-white">
            {project.name}
          </h3>

          <p className="mt-2.5 flex-1 text-sm leading-[1.7] text-[#9FB0C8]">
            {project.description}
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.14em] text-[#7DD3FC] uppercase transition-colors group-hover:text-white">
              <span>View Mission Brief</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}

export function ProjectsSection() {
  const [activeStatus, setActiveStatus] = useState<ProjectStatus>("Ongoing");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const railRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects = useMemo(
    () => PROJECTS.filter((p) => p.status === activeStatus),
    [activeStatus]
  );

  const countsByStatus = useMemo(() => {
    return {
      Ongoing: PROJECTS.filter((p) => p.status === "Ongoing").length,
      "Coming Soon": PROJECTS.filter((p) => p.status === "Coming Soon").length,
    };
  }, []);

  const useRailLayout = filteredProjects.length > 3;

  const scrollRail = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({
      left: direction * 420,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const externalHref = selectedProject?.href?.trim();

  return (
    <section
      id="projects"
      className="relative z-10 border-t border-white/[0.08] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          label="MISSIONS & INITIATIVES"
          title="Projects & Missions"
          action={
            <div
              role="tablist"
              aria-label="Project status categories"
              className="inline-flex rounded-xl border border-white/12 bg-[#080D1A] p-1"
            >
              {CATEGORIES.map((cat) => {
                const isSelected = activeStatus === cat.status;
                const count =
                  cat.status === "Ongoing"
                    ? countsByStatus.Ongoing
                    : countsByStatus["Coming Soon"];

                return (
                  <button
                    key={cat.status}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveStatus(cat.status)}
                    className={`relative rounded-lg px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC] sm:text-sm ${
                      isSelected
                        ? "text-[#03050B]"
                        : "text-[#9FB0C8] hover:text-[#F4F7FB]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="projects-active-tab"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 400, damping: 34 }
                        }
                        className="absolute inset-0 rounded-lg bg-[#F4F7FB]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <span>{cat.label}</span>
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isSelected ? "text-[#03050B]/70" : "text-[#9FB0C8]"
                        }`}
                      >
                        {String(count).padStart(2, "0")}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          }
        />

        {/* Curated Mission Showcase (Adaptive Grid / Snap Rail when > 3) */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            {filteredProjects.length === 0 ? (
              <motion.div
                key={`empty-${activeStatus}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#080D1A]/60 px-6 py-16 text-center"
              >
                <FolderOpen className="h-8 w-8 text-[#9FB0C8]" />
                <h3 className="mt-3 font-heading text-lg font-semibold text-[#F4F7FB]">
                  No {activeStatus.toLowerCase()} projects listed yet
                </h3>
                <p className="mt-1 max-w-md text-sm text-[#9FB0C8]">
                  Add entries to{" "}
                  <code className="font-mono text-xs text-[#7DD3FC]">
                    src/data/projects.ts
                  </code>{" "}
                  to populate this category.
                </p>
              </motion.div>
            ) : useRailLayout ? (
              <motion.div
                key={`rail-${activeStatus}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-4 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => scrollRail(-1)}
                    aria-label="Scroll projects left"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#080D1A] text-[#F4F7FB] transition-colors hover:border-[#7DD3FC]/50 hover:text-[#7DD3FC]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollRail(1)}
                    aria-label="Scroll projects right"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#080D1A] text-[#F4F7FB] transition-colors hover:border-[#7DD3FC]/50 hover:text-[#7DD3FC]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div
                  ref={railRef}
                  className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
                >
                  {filteredProjects.map((project, idx) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={idx}
                      isRailItem
                      onSelect={setSelectedProject}
                    />
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={`grid-${activeStatus}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className={`grid grid-cols-1 gap-6 ${
                  filteredProjects.length === 1
                    ? "max-w-2xl"
                    : filteredProjects.length === 2
                      ? "md:grid-cols-2"
                      : "md:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {filteredProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={idx}
                    onSelect={setSelectedProject}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Unified Mission Briefing Modal */}
      <ModalDialog
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        ariaLabelledBy="project-modal-title"
        contentKey={selectedProject?.id ?? "project-modal"}
        maxWidthClass="w-[min(94vw,54rem)]"
      >
        {selectedProject && (
          <div className="flex flex-col">
            {/* Cover Banner */}
            <div className="relative h-56 w-full overflow-hidden border-b border-white/10 bg-[#050814] sm:h-72">
              <Image
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A] via-[#080D1A]/50 to-[#03050B]/35" />

              <span
                className={`absolute top-4 left-4 rounded-md border px-2.5 py-1 font-mono text-[11px] tracking-wider uppercase backdrop-blur-md ${STATUS_BADGE_CLASSES[selectedProject.status]}`}
              >
                {selectedProject.status}
              </span>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                autoFocus
                aria-label="Close project details modal"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-[#03050B]/80 text-[#F4F7FB] backdrop-blur-md transition-colors hover:border-white/40 hover:bg-[#03050B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="absolute right-6 bottom-5 left-6">
                <span className="font-mono text-xs tracking-[0.2em] text-[#7DD3FC] uppercase">
                  {selectedProject.category}
                </span>
                <h2
                  id="project-modal-title"
                  className="mt-1 font-heading text-2xl font-bold text-[#F4F7FB] sm:text-3xl"
                >
                  {selectedProject.name}
                </h2>
              </div>
            </div>

            {/* Modal Body */}
            <div className="space-y-6 p-6 sm:p-8">
              <p className="text-[15px] leading-[1.75] text-[#CBD5E1] sm:text-base">
                {selectedProject.fullDescription ?? selectedProject.description}
              </p>

              {selectedProject.objectives &&
                selectedProject.objectives.length > 0 && (
                  <div className="border-t border-white/10 pt-5">
                    <h3 className="font-mono text-xs tracking-[0.2em] text-[#7DD3FC] uppercase">
                      Mission Objectives
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {selectedProject.objectives.map((objective) => (
                        <li
                          key={objective}
                          className="flex items-start gap-2.5 text-sm text-[#CBD5E1]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7DD3FC]" />
                          <span>{objective}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              {selectedProject.gallery &&
                selectedProject.gallery.length > 0 && (
                  <div className="border-t border-white/10 pt-5">
                    <h3 className="font-mono text-xs tracking-[0.2em] text-[#7DD3FC] uppercase">
                      Project Gallery
                    </h3>
                    <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {selectedProject.gallery.map((item) => (
                        <div
                          key={item.src}
                          className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-[#050814]"
                        >
                          <Image
                            src={item.src}
                            alt={item.alt}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              {externalHref && (
                <div className="flex flex-wrap items-center justify-end border-t border-white/10 pt-5">
                  <a
                    href={externalHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#F4F7FB] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#03050B] uppercase transition-colors hover:bg-[#DBEAFE]"
                  >
                    <span>Visit Project</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        )}
      </ModalDialog>
    </section>
  );
}
