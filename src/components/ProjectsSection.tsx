"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FolderOpen,
  X,
} from "lucide-react";
import {
  PROJECTS,
  type ProjectItem,
  type ProjectStatus,
} from "@/data/projects";
import { Reveal } from "./Reveal";

const CATEGORIES: { label: string; status: ProjectStatus }[] = [
  { label: "Ongoing Projects", status: "Ongoing" },
  { label: "Coming Soon", status: "Coming Soon" },
];

const STATUS_BADGE_CLASSES: Record<ProjectStatus, string> = {
  Ongoing: "border-blue-400/40 bg-blue-500/20 text-blue-200",
  Completed: "border-emerald-400/40 bg-emerald-500/20 text-emerald-200",
  "Coming Soon": "border-amber-400/35 bg-amber-500/15 text-amber-200",
};

const AUTO_SCROLL_PX_PER_SEC = 38;

interface ProjectCardProps {
  project: ProjectItem;
  isDuplicate: boolean;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({ project, isDuplicate, onSelect }: ProjectCardProps) {
  return (
    <article
      aria-hidden={isDuplicate || undefined}
      className="group flex w-[82vw] shrink-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0A1020]/85 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:shadow-[0_12px_36px_rgba(37,99,235,0.16)] sm:w-[380px] lg:w-[400px]"
    >
      <button
        type="button"
        tabIndex={isDuplicate ? -1 : 0}
        onClick={() => onSelect(project)}
        aria-label={`View details for ${project.name}`}
        className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-400"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#050814]">
          <Image
            src={project.image}
            alt={isDuplicate ? "" : project.imageAlt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1020] via-transparent to-transparent" />
          <span
            className={`absolute top-4 left-4 rounded-md border px-2.5 py-1 font-mono text-[11px] tracking-wider uppercase backdrop-blur-md ${STATUS_BADGE_CLASSES[project.status]}`}
          >
            {project.status}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <span className="font-mono text-xs tracking-wider text-slate-400 uppercase">
            {project.category}
          </span>
          <h3 className="mt-2 font-heading text-xl font-semibold text-white transition-colors group-hover:text-blue-200">
            {project.name}
          </h3>
          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
            {project.description}
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-wider text-blue-400 uppercase transition-colors group-hover:text-blue-300">
              <span>View Project Details</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}

interface ProjectDetailsModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  prefersReducedMotion: boolean | null;
}

function ProjectDetailsModal({
  project,
  onClose,
  prefersReducedMotion,
}: ProjectDetailsModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!project) return;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [project]);

  const isPointerOutside = (
    e: React.PointerEvent<HTMLDialogElement>,
    dialog: HTMLDialogElement
  ) => {
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  const externalHref = project?.href?.trim();

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="project-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onPointerDown={(e) => {
        if (dialogRef.current) {
          pressedOutsideRef.current = isPointerOutside(e, dialogRef.current);
        }
      }}
      onPointerUp={(e) => {
        if (
          pressedOutsideRef.current &&
          dialogRef.current &&
          isPointerOutside(e, dialogRef.current)
        ) {
          onClose();
        }
        pressedOutsideRef.current = false;
      }}
      className="m-auto max-h-[90vh] w-[min(94vw,54rem)] overflow-y-auto rounded-2xl border border-white/15 bg-[#0A1020] p-0 text-slate-100 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
    >
      <AnimatePresence
        onExitComplete={() => {
          if (dialogRef.current?.open) {
            dialogRef.current.close();
          }
        }}
      >
        {project && (
          <motion.div
            key={project.id}
            initial={
              prefersReducedMotion ? false : { opacity: 0, scale: 0.98, y: 10 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.98, y: 8 }
            }
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col"
          >
            {/* Cover Image Banner */}
            <div className="relative h-56 w-full overflow-hidden border-b border-white/10 bg-[#050814] sm:h-72">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1020] via-[#0A1020]/45 to-[#050711]/35" />

              <span
                className={`absolute top-4 left-4 rounded-md border px-2.5 py-1 font-mono text-[11px] tracking-wider uppercase backdrop-blur-md ${STATUS_BADGE_CLASSES[project.status]}`}
              >
                {project.status}
              </span>

              <button
                type="button"
                onClick={onClose}
                autoFocus
                aria-label="Close project details modal"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-[#050711]/80 text-slate-200 backdrop-blur-md transition-colors hover:border-white/40 hover:bg-[#050711]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="absolute right-6 bottom-5 left-6">
                <span className="font-mono text-xs tracking-[0.2em] text-blue-400 uppercase">
                  {project.category}
                </span>
                <h2
                  id="project-modal-title"
                  className="mt-1 font-heading text-2xl font-bold text-white sm:text-3xl"
                >
                  {project.name}
                </h2>
              </div>
            </div>

            {/* Modal Body */}
            <div className="space-y-6 p-6 sm:p-8">
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.fullDescription ?? project.description}
              </p>

              {project.objectives && project.objectives.length > 0 && (
                <div className="border-t border-white/10 pt-5">
                  <h3 className="font-mono text-xs tracking-[0.2em] text-blue-400 uppercase">
                    Mission Objectives
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.objectives.map((objective) => (
                      <li
                        key={objective}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.gallery && project.gallery.length > 0 && (
                <div className="border-t border-white/10 pt-5">
                  <h3 className="font-mono text-xs tracking-[0.2em] text-blue-400 uppercase">
                    Project Gallery
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {project.gallery.map((item) => (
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
                    className="inline-flex items-center gap-2 rounded-xl border border-blue-400/40 bg-blue-600/20 px-4 py-2.5 font-mono text-xs font-medium tracking-wider text-blue-200 uppercase transition-colors hover:border-blue-400 hover:bg-blue-600/30 hover:text-white"
                  >
                    <span>Visit Project</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}

export function ProjectsSection() {
  const [activeStatus, setActiveStatus] = useState<ProjectStatus>("Ongoing");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [isHovered, setIsHovered] = useState(false);
  const [isTouching, setIsTouching] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const scrollPosRef = useRef(0);
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects = useMemo(
    () => PROJECTS.filter((p) => p.status === activeStatus),
    [activeStatus]
  );

  // Repeat the base list enough times per half so each half exceeds wide desktop viewports,
  // then duplicate the half-sequence for a seamless 50% infinite loop.
  const loopItems = useMemo(() => {
    if (filteredProjects.length === 0) return [];
    const repeatsPerHalf = Math.max(1, Math.ceil(4 / filteredProjects.length));
    const halfSequence: {
      project: ProjectItem;
      key: string;
      isDuplicate: boolean;
    }[] = [];

    for (let r = 0; r < repeatsPerHalf; r++) {
      for (const project of filteredProjects) {
        halfSequence.push({
          project,
          key: `a-${r}-${project.id}`,
          isDuplicate: r > 0,
        });
      }
    }

    const secondHalf = halfSequence.map((item, idx) => ({
      project: item.project,
      key: `b-${idx}-${item.project.id}`,
      isDuplicate: true,
    }));

    return [...halfSequence, ...secondHalf];
  }, [filteredProjects]);

  const isPaused =
    isHovered ||
    isTouching ||
    selectedProject !== null ||
    Boolean(prefersReducedMotion);

  // Reset scroll position when switching categories
  useEffect(() => {
    scrollPosRef.current = 0;
    if (trackRef.current) {
      trackRef.current.scrollLeft = 0;
    }
  }, [activeStatus]);

  // Continuous right-to-left auto-scroll via requestAnimationFrame
  useEffect(() => {
    if (isPaused || filteredProjects.length === 0) return;

    let frameId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const track = trackRef.current;
      if (track) {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          scrollPosRef.current += AUTO_SCROLL_PX_PER_SEC * dt;
          if (scrollPosRef.current >= halfWidth) {
            scrollPosRef.current -= halfWidth;
          }
          track.scrollLeft = scrollPosRef.current;
        }
      } else {
        lastTime = now;
      }
      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isPaused, filteredProjects.length]);

  // Keep scrollPosRef synced during manual touch swiping / scrolling and wrap seamlessly
  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const halfWidth = track.scrollWidth / 2;
    if (halfWidth > 0 && track.scrollLeft >= halfWidth) {
      const wrapped = track.scrollLeft - halfWidth;
      track.scrollLeft = wrapped;
      scrollPosRef.current = wrapped;
    } else if (isTouching || isPaused) {
      scrollPosRef.current = track.scrollLeft;
    }
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <section
      id="projects"
      className="relative z-10 border-t border-white/5 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.22em] text-blue-400 uppercase">
                03 / MISSIONS & INITIATIVES
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Projects &amp; Missions
              </h2>
            </div>

            {/* Category Switcher */}
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Project status categories"
                className="inline-flex rounded-xl border border-white/10 bg-[#0A1020] p-1"
              >
                {CATEGORIES.map((cat) => {
                  const isSelected = activeStatus === cat.status;
                  return (
                    <button
                      key={cat.status}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveStatus(cat.status)}
                      className={`rounded-lg px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                        isSelected
                          ? "bg-blue-600 text-white shadow-[0_0_16px_rgba(59,130,246,0.3)]"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Infinite Auto-Scroll Carousel */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            {filteredProjects.length === 0 ? (
              <motion.div
                key={`empty-${activeStatus}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#0A1020]/50 px-6 py-16 text-center"
              >
                <FolderOpen className="h-8 w-8 text-slate-500" />
                <h3 className="mt-3 font-heading text-lg font-semibold text-white">
                  No {activeStatus.toLowerCase()} projects listed yet
                </h3>
                <p className="mt-1 max-w-md text-sm text-slate-400">
                  Add entries to{" "}
                  <code className="font-mono text-xs text-blue-300">
                    src/data/projects.ts
                  </code>{" "}
                  to populate this category.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={activeStatus}
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="relative"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onTouchStart={() => setIsTouching(true)}
                onTouchEnd={() => setIsTouching(false)}
                onTouchCancel={() => setIsTouching(false)}
              >
                {/* Subtle left/right edge fades */}
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-12 bg-gradient-to-r from-[#050711] to-transparent sm:block" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-12 bg-gradient-to-l from-[#050711] to-transparent sm:block" />

                <div
                  ref={trackRef}
                  onScroll={handleTrackScroll}
                  className="no-scrollbar flex gap-6 overflow-x-auto py-2 pr-6"
                >
                  {loopItems.map(({ project, key, isDuplicate }) => (
                    <ProjectCard
                      key={key}
                      project={project}
                      isDuplicate={isDuplicate}
                      onSelect={setSelectedProject}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <ProjectDetailsModal
        project={selectedProject}
        onClose={handleCloseModal}
        prefersReducedMotion={prefersReducedMotion}
      />
    </section>
  );
}
