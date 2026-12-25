"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function PackagesSection({ onSelectScope }) {
  const { t } = useLanguage();

  return (
    <section
      id="packages"
      className="relative py-24 md:py-36 hairline-t overflow-hidden"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="max-w-[680px] mb-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#2BB673] mb-5">
            {t.packages.eyebrow}
          </p>
          <h2 className="font-serif font-light text-[clamp(2.4rem,4.6vw,4.1rem)] leading-[1.03] text-[#EAE3D2] tracking-[-0.02em] mb-4">
            {t.packages.title}
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#C8B99E]/82">
            {t.packages.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {t.packages.items.map((pkg, idx) => {
            const isHighlighted = Boolean(pkg.highlighted);
            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`rounded-[28px] p-8 md:p-9 flex flex-col justify-between transition-all duration-500 ${
                  isHighlighted
                    ? "editorial-beige-card shadow-[0_24px_80px_rgba(234,227,210,0.12)]"
                    : "glass-emerald hover:border-[#2BB673]/38"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-7">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.22em] px-3 py-1 rounded-full ${
                        isHighlighted
                          ? "bg-[#07110D] text-[#EAE3D2]"
                          : "bg-[#0F3D2E]/55 text-[#2BB673] border border-[#2BB673]/25"
                      }`}
                    >
                      {pkg.tag}
                    </span>
                    <span
                      className={`font-mono text-[11px] ${
                        isHighlighted ? "text-[#07110D]/55" : "text-[#C8B99E]/60"
                      }`}
                    >
                      {pkg.timeline}
                    </span>
                  </div>

                  <h3
                    className={`font-serif text-[32px] leading-[1.1] mb-3.5 ${
                      isHighlighted ? "text-[#07110D]" : "text-[#EAE3D2]"
                    }`}
                  >
                    {pkg.name}
                  </h3>

                  <p
                    className={`text-[14.5px] leading-[1.68] mb-8 ${
                      isHighlighted ? "text-[#07110D]/74" : "text-[#C8B99E]/80"
                    }`}
                  >
                    {pkg.description}
                  </p>

                  <ul className="space-y-3.5 mb-9">
                    {pkg.deliverables.map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-3 text-[13.5px] leading-[1.55] ${
                          isHighlighted
                            ? "text-[#07110D]/86"
                            : "text-[#EAE3D2]/85"
                        }`}
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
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
                  className={`inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-6 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                    isHighlighted
                      ? "bg-[#07110D] text-[#EAE3D2] hover:bg-[#0F3D2E]"
                      : "border border-[#EAE3D2]/22 text-[#EAE3D2] hover:bg-[#EAE3D2] hover:text-[#07110D]"
                  }`}
                >
                  <span>{t.packages.selectCta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
