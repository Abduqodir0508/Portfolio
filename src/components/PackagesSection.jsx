"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function PackagesSection({ onSelectScope }) {
  const { t } = useLanguage();

  return (
    <section
      id="packages"
      className="relative py-16 sm:py-24 md:py-36 hairline-t overflow-x-clip"
    >
      <div className="mx-auto max-w-[1380px] px-3.5 sm:px-6 md:px-10">
        <div className="max-w-[680px] mb-8 sm:mb-14">
          <p className="font-mono text-[9.5px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#2BB673] mb-3 sm:mb-5">
            {t.packages.eyebrow}
          </p>
          <h2 className="font-serif font-light text-[clamp(2rem,4.6vw,4.1rem)] leading-[1.03] text-[#EAE3D2] tracking-[-0.02em] mb-3 sm:mb-4">
            {t.packages.title}
          </h2>
          <p className="text-[13px] sm:text-[15px] leading-[1.65] sm:leading-[1.7] text-[#C8B99E]/82">
            {t.packages.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5 sm:gap-6">
          {t.packages.items.map((pkg, idx) => {
            const isHighlighted = Boolean(pkg.highlighted);
            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.44,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`card-gpu rounded-[16px] sm:rounded-[28px] p-3.5 sm:p-8 md:p-9 flex flex-col justify-between transition-[transform,opacity,border-color,background-color] duration-300 ${
                  isHighlighted
                    ? "editorial-beige-card shadow-[0_24px_80px_rgba(234,227,210,0.12)]"
                    : "glass-emerald hover:border-[#2BB673]/38"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 sm:gap-3 mb-4 sm:mb-7">
                    <span
                      className={`font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.22em] px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full whitespace-nowrap ${
                        isHighlighted
                          ? "bg-[#07110D] text-[#EAE3D2]"
                          : "bg-[#0F3D2E]/55 text-[#2BB673] border border-[#2BB673]/25"
                      }`}
                    >
                      {pkg.tag}
                    </span>
                    <span
                      className={`font-mono text-[10px] sm:text-[11px] whitespace-nowrap ${
                        isHighlighted ? "text-[#07110D]/55" : "text-[#C8B99E]/60"
                      }`}
                    >
                      {pkg.timeline}
                    </span>
                  </div>

                  <h3
                    className={`font-serif text-[17px] sm:text-[32px] leading-[1.15] sm:leading-[1.1] mb-1.5 sm:mb-3.5 ${
                      isHighlighted ? "text-[#07110D]" : "text-[#EAE3D2]"
                    }`}
                  >
                    {pkg.name}
                  </h3>

                  <p
                    className={`text-[12px] sm:text-[14.5px] leading-[1.5] sm:leading-[1.68] mb-3.5 sm:mb-8 ${
                      isHighlighted ? "text-[#07110D]/74" : "text-[#C8B99E]/80"
                    }`}
                  >
                    {pkg.description}
                  </p>

                  <ul className="space-y-2.5 sm:space-y-3.5 mb-6 sm:mb-9">
                    {pkg.deliverables.map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-2.5 sm:gap-3 text-[12.5px] sm:text-[13.5px] leading-[1.5] sm:leading-[1.55] ${
                          isHighlighted
                            ? "text-[#07110D]/86"
                            : "text-[#EAE3D2]/85"
                        }`}
                      >
                        <Check
                          className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 mt-0.5 ${
                            isHighlighted ? "text-[#0F3D2E]" : "text-[#2BB673]"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  onClick={() => onSelectScope && onSelectScope(pkg.name)}
                  className={`inline-flex items-center justify-center gap-2 rounded-full py-2.5 sm:py-3.5 px-5 sm:px-6 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] sm:tracking-[0.18em] transition-all duration-300 whitespace-nowrap ${
                    isHighlighted
                      ? "bg-[#07110D] text-[#EAE3D2] hover:bg-[#0F3D2E]"
                      : "border border-[#EAE3D2]/22 text-[#EAE3D2] hover:bg-[#EAE3D2] hover:text-[#07110D]"
                  }`}
                >
                  <span>{t.packages.selectCta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
