"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Send, Terminal } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { botsData } from "@/lib/translations";

export default function BotsSection() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="bots"
      className="relative py-16 sm:py-24 md:py-32 hairline-t bg-[#091611]"
    >
      <div className="mx-auto max-w-[1380px] px-3.5 sm:px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-14">
          <div className="max-w-[640px]">
            <p className="font-mono text-[9.5px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#2BB673] mb-3 sm:mb-5">
              {t.bots.eyebrow}
            </p>
            <h2 className="font-serif font-light text-[clamp(2rem,4.5vw,3.9rem)] leading-[1.04] text-[#EAE3D2] tracking-[-0.02em] mb-3 sm:mb-4">
              {t.bots.title}
            </h2>
            <p className="text-[13px] sm:text-[15px] leading-[1.65] sm:leading-[1.7] text-[#C8B99E]/82">
              {t.bots.subtitle}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#EAE3D2]/16 bg-[#07110D]/60 px-3 py-1.5 sm:px-4 sm:py-2 font-mono text-[9px] sm:text-[10.5px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#C8B99E] whitespace-nowrap">
            <Terminal className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#2BB673]" />
            <span>{t.bots.builtWith}</span>
          </div>
        </div>

        {/* Precision Editorial Ledger — Calm Vertical Row Reveal */}
        <div className="border-t border-[#EAE3D2]/14 overflow-x-clip">
          {botsData.map((bot, idx) => (
            <motion.a
              key={bot.id}
              href={bot.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.4,
                delay: idx * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="card-gpu group grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-5 lg:gap-8 items-center py-5 sm:py-8 md:py-9 border-b border-[#EAE3D2]/14 hover:bg-[#0F3D2E]/18 px-3 md:px-5 rounded-2xl transition-[transform,opacity,border-color,background-color] duration-300"
            >
              {/* Index & Tag */}
              <div className="lg:col-span-3 flex items-center gap-3 sm:gap-4">
                <span className="font-mono text-[10px] sm:text-[11px] text-[#2BB673] tracking-[0.18em] sm:tracking-[0.2em]">
                  {bot.index}
                </span>
                <div>
                  <span className="block font-mono text-[12px] sm:text-[13px] text-[#EAE3D2] group-hover:text-[#2BB673] transition-colors">
                    {bot.handle}
                  </span>
                  <span className="font-mono text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#C8B99E]/65">
                    {bot.tag}
                  </span>
                </div>
              </div>

              {/* Title & Description */}
              <div className="lg:col-span-5">
                <h3 className="font-serif text-[22px] sm:text-[26px] md:text-[28px] text-[#EAE3D2] leading-tight mb-1 sm:mb-1.5">
                  {bot.title[lang]}
                </h3>
                <p className="text-[12.5px] sm:text-[14px] leading-[1.58] sm:leading-[1.62] text-[#C8B99E]/78">
                  {bot.description[lang]}
                </p>
              </div>

              {/* Tech Stack */}
              <div className="lg:col-span-2 flex flex-wrap gap-1 sm:gap-1.5">
                {bot.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#EAE3D2]/12 bg-[#07110D]/55 px-2 py-0.5 sm:px-2.5 sm:py-1 font-mono text-[8.5px] sm:text-[9.5px] text-[#C8B99E]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Deep Link Arrow */}
              <div className="lg:col-span-2 flex items-center lg:justify-end gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#EAE3D2]/85 group-hover:text-[#2BB673] transition-colors whitespace-nowrap">
                <Send className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>{t.bots.openTelegram}</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
