"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Layers, ShieldCheck, Database } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const ICONS = [Layers, ShieldCheck, Database];

export default function StackShowcase() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="relative py-16 sm:py-24 md:py-36 hairline-t overflow-x-clip"
    >
      <div
        className="pointer-events-none absolute top-1/3 left-0 w-[420px] h-[420px] rounded-full bg-[#0F3D2E]/22 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1380px] px-3.5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 sm:gap-14 lg:gap-16 items-start">
          {/* Sticky Editorial Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <p className="font-mono text-[9.5px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#2BB673] mb-3 sm:mb-5">
              {t.stack.eyebrow}
            </p>
            <h2 className="font-serif font-light text-[clamp(2rem,4.6vw,4rem)] leading-[1.03] text-[#EAE3D2] tracking-[-0.02em] mb-4 sm:mb-6">
              {t.stack.title}
            </h2>
            <p className="text-[13px] sm:text-[15px] leading-[1.65] sm:leading-[1.72] text-[#C8B99E]/82 max-w-[440px] mb-5 sm:mb-8">
              {t.stack.subtitle}
            </p>

            {/* Pure JS Ecosystem Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2BB673]/30 bg-[#0F3D2E]/35 px-3 py-1.5 sm:px-4 sm:py-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2BB673]" />
              <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#EAE3D2]">
                {t.stack.noPythonNote}
              </span>
            </div>

            {/* Scroll Progression Indicator */}
            <div className="hidden lg:flex items-center gap-4 mt-12">
              <div className="relative h-24 w-[2px] bg-[#EAE3D2]/12 rounded-full overflow-hidden">
                <motion.div
                  style={{ scaleY, transformOrigin: "top" }}
                  className="absolute inset-0 bg-gradient-to-b from-[#2BB673] to-[#C8B99E]"
                />
              </div>
              <div className="flex flex-col gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C8B99E]/65">
                <span>01 · HTML / React / Next.js</span>
                <span>02 · Node / Express / Auth</span>
                <span>03 · MongoDB / Supabase</span>
              </div>
            </div>
          </div>

          {/* Right Architecture Cards — Vertical Reveal (no horizontal slide-in) */}
          <div className="relative lg:col-span-7 flex flex-col gap-2.5 sm:gap-7">
            {/* Subtle Scroll-Linked Vertical Draw Track */}
            <div
              className="hidden sm:block pointer-events-none absolute left-0 top-2 bottom-2 w-px bg-[#EAE3D2]/08 -translate-x-5"
              aria-hidden="true"
            >
              <motion.div
                style={{ scaleY, transformOrigin: "top" }}
                className="w-full h-full bg-gradient-to-b from-[#2BB673]/70 via-[#C8B99E]/40 to-transparent"
              />
            </div>

            {t.stack.layers.map((layer, idx) => {
              const Icon = ICONS[idx] || Layers;
              return (
                <motion.article
                  key={layer.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="glass-emerald card-gpu group rounded-[16px] sm:rounded-[26px] p-3.5 sm:p-7 md:p-10 transition-[transform,opacity,border-color,background-color] duration-300 hover:border-[#2BB673]/38"
                >
                  <div className="flex items-start justify-between gap-2.5 mb-2.5 sm:mb-6">
                    <div className="flex items-center gap-2.5 sm:gap-4">
                      <div className="flex h-8 w-8 sm:h-11 sm:w-11 items-center justify-center rounded-xl sm:rounded-2xl border border-[#EAE3D2]/16 bg-[#0F3D2E]/50 text-[#2BB673] transition-transform duration-300 group-hover:scale-105 shrink-0">
                        <Icon className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                      </div>
                      <div>
                        <span className="block font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#2BB673]">
                          {layer.step} / {layer.phase}
                        </span>
                      </div>
                    </div>
                    <span className="font-serif italic text-xl sm:text-3xl text-[#EAE3D2]/20 group-hover:text-[#EAE3D2]/40 transition-colors">
                      {layer.step}
                    </span>
                  </div>

                  <h3 className="font-serif text-[17px] sm:text-[28px] md:text-[32px] leading-[1.2] sm:leading-[1.15] text-[#EAE3D2] mb-1.5 sm:mb-4">
                    {layer.title}
                  </h3>
                  <p className="text-[12px] sm:text-[14.5px] leading-[1.52] sm:leading-[1.7] text-[#C8B99E]/80 mb-3.5 sm:mb-7">
                    {layer.description}
                  </p>

                  {/* Tech Stack Pills — Gentle Wave/Pop Stagger + Micro-tilt on Hover */}
                  <div className="flex flex-wrap gap-1 sm:gap-2 pt-3 sm:pt-6 border-t border-[#EAE3D2]/10">
                    {layer.tools.map((tool, toolIdx) => (
                      <motion.span
                        key={tool}
                        initial={{ opacity: 0, scale: 0.9, y: 6 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          duration: 0.35,
                          delay: 0.08 + toolIdx * 0.035,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="rounded-full border border-[#EAE3D2]/14 bg-[#07110D]/55 px-2 py-0.5 sm:px-3.5 sm:py-1.5 font-mono text-[9px] sm:text-[11px] text-[#EAE3D2]/90 transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:rotate-[-1deg] hover:border-[#2BB673]/55 hover:text-[#FFFFFF]"
                      >
                        {tool}
                      </motion.span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
