"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import MagneticButton from "./MagneticButton";

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { href: "#projects", label: t.nav.projects },
    { href: "#stack", label: t.nav.stack },
    { href: "#bots", label: t.nav.bots },
    { href: "#contact", label: t.nav.contact },
  ];

  const langs = ["uz", "ru", "en"];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 overflow-x-clip transition-all duration-500 h-[50px] sm:h-auto flex items-center ${
          scrolled
            ? "bg-[#07110D]/80 backdrop-blur-xl border-b border-[#EAE3D2]/12 sm:py-3.5"
            : "bg-transparent border-b border-transparent sm:py-6"
        }`}
      >
        <div className="mx-auto w-full max-w-[1380px] px-3 sm:px-6 md:px-10 flex items-center justify-between gap-1.5 sm:gap-6">
          {/* Brand Mark */}
          <a
            href="#top"
            className="group flex items-center gap-1.5 sm:gap-2.5 text-[#EAE3D2] text-[10px] sm:text-xs font-mono uppercase whitespace-nowrap shrink-0"
          >
            <span className="h-[6px] w-[6px] sm:h-2 sm:w-2 rounded-full bg-[#2BB673] shadow-[0_0_12px_rgba(43,182,115,0.8)] transition-transform duration-300 group-hover:scale-125 shrink-0" />
            <span className="font-medium tracking-[0.14em] sm:tracking-[0.24em]">ABDUQODIR.</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-9" aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative text-[12px] uppercase tracking-[0.18em] text-[#C8B99E]/85 hover:text-[#EAE3D2] transition-colors duration-300 group"
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-[#2BB673] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-1.5 sm:gap-3 md:gap-4 shrink-0">
            {/* Language Switcher */}
            <div
              className="flex items-center rounded-full border border-[#EAE3D2]/16 bg-[#0B1A14]/70 p-0.5 backdrop-blur-md shrink-0 whitespace-nowrap"
              role="group"
              aria-label="Language switcher"
            >
              {langs.map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`relative px-1.5 py-0.5 sm:px-2.5 sm:py-1 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.08em] sm:tracking-[0.14em] rounded-full transition-colors duration-300 cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? "text-[#07110D]"
                        : "text-[#C8B99E]/80 hover:text-[#EAE3D2]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="lang-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-[#EAE3D2]"
                      />
                    )}
                    <span className="relative z-10">{code}</span>
                  </button>
                );
              })}
            </div>

            {/* Primary CTA */}
            <MagneticButton
              href="#contact"
              className="inline-flex gap-1 sm:gap-2 rounded-full border border-[#EAE3D2]/25 bg-[#0F3D2E]/55 hover:bg-[#186A4D] hover:border-[#2BB673]/60 px-2.5 py-1 sm:px-4.5 sm:py-2 text-[9px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#EAE3D2] transition-all duration-300 whitespace-nowrap shrink-0"
            >
              <span className="sm:hidden">BOSHLASH</span>
              <span className="hidden sm:inline">{t.nav.cta}</span>
              <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#2BB673]" />
            </MagneticButton>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="lg:hidden inline-flex items-center justify-center w-7 h-7 sm:w-9 sm:h-9 rounded-full border border-[#EAE3D2]/18 text-[#EAE3D2] hover:border-[#2BB673]/60 transition-colors cursor-pointer shrink-0"
            >
              {menuOpen ? <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Menu className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[50px] sm:top-[68px] z-40 lg:hidden bg-[#07110D]/95 backdrop-blur-2xl border-b border-[#EAE3D2]/14 px-3.5 py-4 sm:px-6 sm:py-8"
          >
            <nav className="flex flex-col gap-3 sm:gap-5">
              {navItems.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-1.5 sm:py-2 border-b border-[#EAE3D2]/10 text-[#EAE3D2] font-serif text-2xl sm:text-3xl"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[10px] sm:text-[11px] text-[#2BB673]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 sm:mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#EAE3D2] text-[#07110D] py-2.5 sm:py-3.5 text-[10.5px] sm:text-xs font-medium uppercase tracking-[0.18em] sm:tracking-[0.2em]"
              >
                {t.nav.cta}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
