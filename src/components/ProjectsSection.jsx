"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Globe,
  Bot,
  X,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { projectsData } from "@/data/projects";

export default function ProjectsSection() {
  const { lang, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeFilter === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative py-16 sm:py-24 md:py-36 hairline-t overflow-x-clip"
    >
      <div
        className="pointer-events-none absolute top-0 right-1/4 w-[520px] h-[520px] rounded-full bg-[#186A4D]/14 blur-[140px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1380px] px-3.5 sm:px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-8 sm:mb-14">
          <div className="max-w-[680px]">
            <p className="font-mono text-[9.5px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#2BB673] mb-3 sm:mb-5">
              {t.projects.eyebrow}
            </p>
            <h2 className="font-serif font-light text-[clamp(2rem,4.8vw,4.3rem)] leading-[1.02] text-[#EAE3D2] tracking-[-0.02em] mb-3 sm:mb-5">
              {t.projects.title}
            </h2>
            <p className="text-[13px] sm:text-[15px] leading-[1.65] sm:leading-[1.7] text-[#C8B99E]/82">
              {t.projects.subtitle}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {t.projects.filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative rounded-full px-3 py-1.5 sm:px-4 sm:py-2 text-[9.5px] sm:text-[11px] font-mono uppercase tracking-[0.1em] sm:tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "text-[#07110D]"
                      : "border border-[#EAE3D2]/16 text-[#C8B99E]/85 hover:border-[#2BB673]/50 hover:text-[#EAE3D2]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#EAE3D2]"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Bento Grid — Subtle Scale/Lift Entrance & Crisp Hover Elevation (no X-clipping) */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-2.5 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const isBeige = project.theme === "beige";
              const colSpan =
                project.featured && activeFilter === "all"
                  ? idx === 0
                    ? "lg:col-span-7"
                    : idx === 1
                    ? "lg:col-span-5"
                    : idx === 2
                    ? "lg:col-span-5"
                    : idx === 3
                    ? "lg:col-span-7"
                    : "lg:col-span-6"
                  : "lg:col-span-6";

              return (
                <motion.article
                  key={project.id}
                  layout="position"
                  initial={{ opacity: 0, scale: 0.97, y: 14 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.46,
                    delay: Math.min((idx % 3) * 0.055, 0.12),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => setSelectedProject(project)}
                  className={`${colSpan} card-gpu group relative rounded-[16px] sm:rounded-[28px] p-3.5 sm:p-7 md:p-9 cursor-pointer transition-[transform,opacity,border-color,background-color] duration-300 hover:-translate-y-1 flex flex-col justify-between min-h-[210px] sm:min-h-[340px] ${
                    isBeige
                      ? "editorial-beige-card hover:shadow-[0_24px_70px_rgba(234,227,210,0.12)]"
                      : "glass-emerald hover:border-[#2BB673]/42 hover:shadow-[0_24px_70px_rgba(15,61,46,0.35)]"
                  }`}
                >
                  <div>
                    {/* Optional Project Preview Image */}
                    {project.image && (
                      <div className="mb-4 sm:mb-6 overflow-hidden rounded-xl sm:rounded-2xl aspect-[16/9] border border-current/10">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}

                    {/* Top Metadata */}
                    <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 mb-4 sm:mb-7">
                      <div className="flex items-center gap-2 sm:gap-2.5">
                        <span
                          className={`font-mono text-[9.5px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.2em] ${
                            isBeige ? "text-[#0F3D2E]" : "text-[#2BB673]"
                          }`}
                        >
                          {project.index}
                        </span>
                        <span
                          className={`h-px w-4 sm:w-5 ${
                            isBeige ? "bg-[#07110D]/20" : "bg-[#EAE3D2]/20"
                          }`}
                        />
                        <span
                          className={`font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.16em] px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full whitespace-nowrap ${
                            isBeige
                              ? "bg-[#07110D]/08 text-[#07110D]/80"
                              : "bg-[#0F3D2E]/55 text-[#EAE3D2]/85 border border-[#EAE3D2]/12"
                          }`}
                        >
                          {project.status[lang]}
                        </span>
                      </div>

                      {project.domainSlot && (
                        <span
                          className={`inline-flex items-center gap-1 sm:gap-1.5 font-mono text-[9px] sm:text-[10px] tracking-[0.08em] sm:tracking-[0.1em] px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full whitespace-nowrap ${
                            isBeige
                              ? "border border-[#0F3D2E]/25 text-[#0F3D2E] bg-[#0F3D2E]/06"
                              : "border border-[#2BB673]/30 text-[#2BB673] bg-[#0F3D2E]/35"
                          }`}
                        >
                          <Globe className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                          {project.domainSlot}
                        </span>
                      )}
                    </div>

                    {/* Title & Copy */}
                    <h3
                      className={`font-serif text-[17px] sm:text-[32px] md:text-[38px] leading-[1.15] sm:leading-[1.06] tracking-[-0.02em] mb-1.5 sm:mb-3.5 transition-transform duration-500 group-hover:translate-x-0.5 ${
                        isBeige ? "text-[#07110D]" : "text-[#EAE3D2]"
                      }`}
                    >
                      {project.title}
                    </h3>

                    <p
                      className={`text-[12px] sm:text-[14.5px] leading-[1.5] sm:leading-[1.68] max-w-[540px] mb-3 sm:mb-6 ${
                        isBeige ? "text-[#07110D]/74" : "text-[#C8B99E]/82"
                      }`}
                    >
                      {project.tagline[lang]}
                    </p>
                  </div>

                  <div>
                    {/* Stack Chips */}
                    <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-5 sm:mb-7">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className={`rounded-full px-2.5 py-0.5 sm:px-3 sm:py-1 font-mono text-[9px] sm:text-[10px] tracking-[0.04em] sm:tracking-[0.06em] ${
                            isBeige
                              ? "bg-[#07110D]/07 text-[#07110D]/80"
                              : "border border-[#EAE3D2]/12 bg-[#07110D]/45 text-[#EAE3D2]/82"
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Bottom Action Bar */}
                    <div
                      className={`flex flex-wrap items-center justify-between gap-3 sm:gap-4 pt-3.5 sm:pt-5 border-t ${
                        isBeige
                          ? "border-[#07110D]/12"
                          : "border-[#EAE3D2]/12"
                      }`}
                    >
                      <div className="flex items-center gap-3 sm:gap-4">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.12em] sm:tracking-[0.16em] ${
                            isBeige ? "text-[#07110D]" : "text-[#EAE3D2]"
                          }`}
                        >
                          <Sparkles
                            className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${
                              isBeige ? "text-[#0F3D2E]" : "text-[#2BB673]"
                            }`}
                          />
                          {t.projects.caseStudyButton}
                        </span>

                        {project.botHandle && (
                          <span
                            className={`hidden sm:inline-flex items-center gap-1 text-[10px] font-mono ${
                              isBeige
                                ? "text-[#0F3D2E]/85"
                                : "text-[#C8B99E]/80"
                            }`}
                          >
                            <Bot className="w-3 h-3" />
                            {project.botHandle}
                          </span>
                        )}
                      </div>

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className={`inline-flex items-center gap-1 sm:gap-1.5 rounded-full px-3 py-1 sm:px-4 sm:py-1.5 text-[9.5px] sm:text-[10.5px] font-mono uppercase tracking-[0.12em] sm:tracking-[0.16em] transition-all duration-300 whitespace-nowrap ${
                            isBeige
                              ? "bg-[#07110D] text-[#EAE3D2] hover:bg-[#0F3D2E]"
                              : "bg-[#EAE3D2]/10 text-[#EAE3D2] hover:bg-[#EAE3D2] hover:text-[#07110D]"
                          }`}
                        >
                          <span>{t.projects.liveButton}</span>
                          <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        </a>
                      ) : (
                        <span
                          className={`font-mono text-[10px] uppercase tracking-[0.16em] ${
                            isBeige
                              ? "text-[#07110D]/50"
                              : "text-[#C8B99E]/55"
                          }`}
                        >
                          {project.year}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Drawer Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] bg-[#040A07]/82 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[740px] max-h-[88vh] overflow-y-auto rounded-[22px] sm:rounded-[28px] border border-[#EAE3D2]/18 bg-[#0B1A14] p-5 sm:p-7 md:p-11 shadow-[0_40px_120px_rgba(0,0,0,0.75)]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={t.projects.closeModal}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#EAE3D2]/18 text-[#EAE3D2] hover:border-[#2BB673]/60 hover:text-[#2BB673] transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>

              {selectedProject.image && (
                <div className="mb-5 overflow-hidden rounded-xl sm:rounded-2xl aspect-[16/9] border border-[#EAE3D2]/12">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3.5 sm:mb-5 pr-8">
                <span className="font-mono text-[9.5px] sm:text-[11px] text-[#2BB673] tracking-[0.18em] sm:tracking-[0.2em]">
                  CASE {selectedProject.index}
                </span>
                <span className="h-px w-4 sm:w-6 bg-[#EAE3D2]/20" />
                <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#C8B99E]">
                  {selectedProject.status[lang]}
                </span>
              </div>

              <h3 className="font-serif text-[30px] sm:text-[40px] md:text-[50px] leading-[1.02] text-[#EAE3D2] mb-3 sm:mb-4 pr-8 sm:pr-10">
                {selectedProject.title}
              </h3>

              <p className="text-[13.5px] sm:text-[15.5px] leading-[1.65] sm:leading-[1.75] text-[#C8B99E]/88 mb-6 sm:mb-8">
                {selectedProject.description[lang]}
              </p>

              {/* Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 py-6 border-y border-[#EAE3D2]/12 mb-8">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8B99E]/60 mb-1.5">
                    {t.projects.roleLabel}
                  </span>
                  <span className="text-[14px] text-[#EAE3D2]">
                    {selectedProject.role[lang]}
                  </span>
                </div>

                {selectedProject.domainSlot && (
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8B99E]/60 mb-1.5">
                      {t.projects.domainSlotLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[13px] text-[#2BB673]">
                      <Globe className="w-3.5 h-3.5" />
                      {selectedProject.domainSlot}
                    </span>
                  </div>
                )}
              </div>

              {/* Highlights */}
              <div className="mb-8">
                <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#2BB673] mb-4">
                  {t.projects.highlightsLabel}
                </h4>
                <ul className="space-y-3">
                  {selectedProject.highlights[lang].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[14.5px] text-[#EAE3D2]/88"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#2BB673] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack */}
              <div className="mb-9">
                <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C8B99E]/65 mb-3">
                  {t.projects.stackLabel}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#EAE3D2]/16 bg-[#07110D]/70 px-3.5 py-1.5 font-mono text-[11px] text-[#EAE3D2]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-3">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#EAE3D2] text-[#07110D] hover:bg-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors"
                  >
                    {t.projects.liveButton}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}

                {selectedProject.botUrl && (
                  <a
                    href={selectedProject.botUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#2BB673]/40 bg-[#0F3D2E]/50 text-[#EAE3D2] hover:bg-[#186A4D] px-6 py-3 text-[11px] font-mono uppercase tracking-[0.16em] transition-colors"
                  >
                    <Bot className="w-4 h-4 text-[#2BB673]" />
                    {selectedProject.botHandle}
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
