"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Send } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { SOCIAL_LINKS } from "@/lib/translations";
import EmeraldPrismCanvas from "./EmeraldPrismCanvas";
import MagneticButton from "./MagneticButton";

export default function Hero() {
  const { t } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const frameRef = useRef(null);
  const sectionRef = useRef(null);

  // Subtle parallax ONLY on background ambient accents
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const glowYTop = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const glowYBottom = useTransform(scrollYProgress, [0, 1], [0, -60]);

  // Subtle 3D tilt parallax for the portrait frame
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [4, -4]);

  const handlePointerMove = (e) => {
    if (!frameRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = frameRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[auto] sm:min-h-screen flex flex-col justify-between pt-[66px] sm:pt-28 md:pt-32 overflow-x-clip architectural-grid"
    >
      {/* Ambient Obsidian-Emerald Radial Lighting (subtle scroll parallax only) */}
      <motion.div
        style={{ y: glowYTop }}
        className="pointer-events-none absolute -top-40 right-[8%] w-[640px] h-[640px] rounded-full bg-[#186A4D]/22 blur-[130px] ambient-pulse"
        aria-hidden="true"
      />
      <motion.div
        style={{ y: glowYBottom }}
        className="pointer-events-none absolute bottom-0 -left-40 w-[520px] h-[520px] rounded-full bg-[#0F3D2E]/30 blur-[120px]"
        aria-hidden="true"
      />

      {/* Main Split Grid */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-3.5 sm:px-6 md:px-10 flex-1 flex items-center py-4 sm:py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-12 lg:gap-8 items-center w-full">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-1.5 sm:gap-3 rounded-full border border-[#EAE3D2]/16 bg-[#0B1A14]/75 px-2.5 py-1 sm:px-4 sm:py-1.5 backdrop-blur-md mb-4 sm:mb-8 max-w-full"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2BB673] shadow-[0_0_8px_#2BB673]" />
              <span className="font-mono text-[9px] sm:text-[11px] tracking-[0.06em] sm:tracking-[0.2em] text-[#C8B99E] uppercase truncate">
                {t.hero.eyebrow}
              </span>
            </motion.div>

            {/* Staggered Fade + Upward Settle Headline */}
            <h1 className="font-serif font-light text-[#EAE3D2] tracking-[-0.025em] leading-[1.05] sm:leading-[0.94] mb-3.5 sm:mb-7">
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="block text-[clamp(2.1rem,9.5vw,2.75rem)] sm:text-[clamp(3.4rem,8vw,6.9rem)]"
              >
                {t.hero.firstName}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.58, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="block italic text-[#C8B99E] text-[clamp(2.1rem,9.5vw,2.75rem)] sm:text-[clamp(3.4rem,8vw,6.9rem)]"
              >
                {t.hero.lastName}
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[540px] text-[13px] sm:text-[15px] md:text-[17px] leading-[1.5] sm:leading-[1.68] text-[#EAE3D2]/76 font-light mb-5 sm:mb-10"
            >
              {t.hero.tagline}
            </motion.p>

            {/* Conversion CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-2 sm:gap-3.5"
            >
              <MagneticButton
                href="#contact"
                className="gap-1.5 sm:gap-2.5 rounded-full bg-[#EAE3D2] hover:bg-[#FFFFFF] text-[#07110D] px-[14px] py-[9px] sm:px-7 sm:py-3.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em] transition-colors duration-300 shadow-[0_12px_36px_rgba(43,182,115,0.14)] whitespace-nowrap"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </MagneticButton>

              <MagneticButton
                href="#projects"
                className="gap-1.5 sm:gap-2 rounded-full border border-[#EAE3D2]/22 hover:border-[#2BB673]/70 bg-[#0B1A14]/65 text-[#EAE3D2] px-[14px] py-[9px] sm:px-6 sm:py-3.5 text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.2em] transition-colors duration-300 whitespace-nowrap"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowDownRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2BB673]" />
              </MagneticButton>

              <a
                href={SOCIAL_LINKS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-[14px] py-[9px] sm:px-4 sm:py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#C8B99E] hover:text-[#2BB673] transition-colors whitespace-nowrap"
              >
                <Send className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>{t.hero.tertiaryCta}</span>
              </a>
            </motion.div>
          </div>

          {/* Right Portrait + Interactive 3D Prism Stage */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            {/* Subtle Three.js Emerald Glassmorphic Prism behind portrait */}
            <EmeraldPrismCanvas className="absolute -inset-12 sm:-inset-16 md:-inset-24 opacity-65 z-0" />

            <motion.div
              ref={frameRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              style={{
                rotateX,
                rotateY,
                transformPerspective: 1100,
              }}
              className="portrait-frame relative z-10 w-full max-w-[260px] sm:max-w-[350px] lg:max-w-[390px] max-h-[290px] sm:max-h-none aspect-[3/4] rounded-[16px] sm:rounded-[28px] p-[1px] bg-gradient-to-b from-[#EAE3D2]/30 via-[#2BB673]/25 to-[#EAE3D2]/08 shadow-[0_30px_90px_rgba(0,0,0,0.68)]"
            >
              <div className="relative w-full h-full rounded-[15px] sm:rounded-[27px] overflow-hidden bg-[#0B1A14]">
                {!imgError ? (
                  <img
                    src="/images/abduqodir-portrait.jpg"
                    alt="Abduqodir Husanboyev — Full-Stack Developer"
                    onError={() => setImgError(true)}
                    className="portrait-editorial w-full h-full object-cover object-top"
                  />
                ) : (
                  /* Editorial fallback when the user hasn't dropped the portrait file yet */
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0F3D2E]/55 via-[#0B1A14] to-[#07110D]">
                    <div className="w-28 h-28 rounded-full border border-[#EAE3D2]/22 flex items-center justify-center mb-6 bg-[#07110D]/60 shadow-[0_0_50px_rgba(43,182,115,0.18)]">
                      <span className="font-serif text-4xl italic text-[#EAE3D2]">
                        AH
                      </span>
                    </div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#2BB673] mb-2">
                      {t.hero.portraitMissingTitle}
                    </p>
                    <p className="font-mono text-[11px] text-[#C8B99E]/75 max-w-[240px] leading-relaxed">
                      {t.hero.portraitMissingHint}
                    </p>
                  </div>
                )}

                {/* Dramatic Studio Rim Lighting & Emerald Duotone Blending */}
                <div className="portrait-duotone-overlay absolute inset-0" />
                <div className="portrait-vignette absolute inset-0" />

                {/* Top Corner Rim Spec */}
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between z-10">
                  <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#EAE3D2]/85 bg-[#07110D]/55 backdrop-blur-md px-3 py-1 rounded-full border border-[#EAE3D2]/16">
                    {t.hero.portraitBadge}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#2BB673] shadow-[0_0_12px_rgba(43,182,115,0.9)]" />
                </div>

                {/* Bottom Editorial Caption */}
                <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between border-t border-[#EAE3D2]/14 pt-3.5">
                  <div>
                    <p className="font-serif text-xl text-[#EAE3D2] leading-tight">
                      Abduqodir H.
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C8B99E]/85 mt-0.5">
                      {t.hero.portraitCaption}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-[#2BB673]">
                    01 / 05
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Metrics Strip */}
      <div className="relative z-10 border-t border-[#EAE3D2]/12 bg-[#07110D]/55 backdrop-blur-md">
        <div className="mx-auto max-w-[1380px] px-3.5 sm:px-6 md:px-10 py-3 sm:py-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {t.hero.metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.45 + idx * 0.08 }}
              className="flex flex-col lg:border-r last:border-r-0 border-[#EAE3D2]/10 lg:pr-6"
            >
              <span className="font-serif text-xl sm:text-2xl md:text-3xl text-[#EAE3D2] tracking-[-0.01em]">
                {metric.value}
              </span>
              <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#C8B99E]/75 mt-0.5 sm:mt-1">
                {metric.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
