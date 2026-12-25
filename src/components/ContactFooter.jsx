"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Copy,
  Check,
  Github,
  Send,
  Instagram,
  MapPin,
} from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { SOCIAL_LINKS } from "@/lib/translations";
import MagneticButton from "./MagneticButton";

export default function ContactFooter({ preselectedScope = "" }) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [budget, setBudget] = useState(t.contact.form.budgetOptions[1]);
  const [timeline, setTimeline] = useState(t.contact.form.timelineOptions[1]);
  const [scope, setScope] = useState(t.contact.form.stackOptions[1]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  useEffect(() => {
    setBudget(t.contact.form.budgetOptions[1]);
    setTimeline(t.contact.form.timelineOptions[1]);
    setScope(preselectedScope || t.contact.form.stackOptions[1]);
  }, [t, preselectedScope]);

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  const buildTelegramBriefUrl = () => {
    const text = [
      "New Project Brief — ABDUQODIR.",
      `Name: ${name || "-"}`,
      `Contact: ${contact || "-"}`,
      `Scope: ${scope}`,
      `Budget: ${budget}`,
      `Timeline: ${timeline}`,
      `Brief: ${message || "-"}`,
    ].join("\n");
    return `${SOCIAL_LINKS.telegram}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          contact,
          scope,
          budget,
          timeline,
          message,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Xatolik yuz berdi");
      }
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(err.message || "Buyurtma yuborishda xatolik yuz berdi.");
    } finally {
      setSubmitting(false);
    }
  };

  const directChannels = [
    {
      key: "telegram",
      label: "Telegram",
      value: SOCIAL_LINKS.telegramHandle,
      href: SOCIAL_LINKS.telegram,
      icon: Send,
    },
    {
      key: "instagram",
      label: "Instagram",
      value: SOCIAL_LINKS.instagramHandle,
      href: SOCIAL_LINKS.instagram,
      icon: Instagram,
    },
    {
      key: "github",
      label: "GitHub",
      value: `github.com/${SOCIAL_LINKS.githubHandle}`,
      href: SOCIAL_LINKS.github,
      icon: Github,
    },
  ];

  return (
    <footer
      id="contact"
      className="relative pt-24 md:pt-36 pb-12 hairline-t bg-[#060E0B] overflow-hidden"
    >
      <div
        className="pointer-events-none absolute bottom-0 right-0 w-[560px] h-[560px] rounded-full bg-[#0F3D2E]/35 blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 pb-20 border-b border-[#EAE3D2]/12">
          {/* Left Conversion Copy & Direct Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#2BB673] mb-5">
                {t.contact.eyebrow}
              </p>
              <h2 className="font-serif font-light text-[clamp(2.5rem,4.8vw,4.3rem)] leading-[1.02] text-[#EAE3D2] tracking-[-0.02em] mb-6">
                {t.contact.title}
              </h2>
              <p className="text-[15px] leading-[1.72] text-[#C8B99E]/82 max-w-[440px] mb-10">
                {t.contact.subtitle}
              </p>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C8B99E]/60 mb-4">
                {t.contact.directTitle}
              </p>

              <div className="space-y-3">
                {directChannels.map((item) => {
                  const Icon = item.icon;
                  const isCopied = copiedKey === item.key;
                  return (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#EAE3D2]/12 bg-[#0B1A14]/65 px-4 py-3.5 hover:border-[#2BB673]/38 transition-colors"
                    >
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3.5 min-w-0 flex-1 group"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F3D2E]/60 text-[#2BB673]">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <span className="block font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#C8B99E]/65">
                            {item.label}
                          </span>
                          <span className="block text-[13.5px] text-[#EAE3D2] truncate group-hover:text-[#2BB673] transition-colors">
                            {item.value}
                          </span>
                        </div>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopy(item.key, item.value)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE3D2]/14 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#C8B99E] hover:text-[#EAE3D2] hover:border-[#EAE3D2]/30 transition-colors cursor-pointer shrink-0"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3 h-3 text-[#2BB673]" />
                            <span className="text-[#2BB673]">{t.contact.copied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>{t.contact.copy}</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Interactive Project Brief Form */}
          <div className="lg:col-span-7">
            <div className="glass-emerald rounded-[28px] p-7 md:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-10 text-center flex flex-col items-center"
                >
                  <div className="h-14 w-14 rounded-full bg-[#0F3D2E]/80 border border-[#2BB673]/50 flex items-center justify-center mb-6">
                    <Check className="w-6 h-6 text-[#2BB673]" />
                  </div>
                  <h3 className="font-serif text-3xl text-[#EAE3D2] mb-3">
                    {t.contact.form.successTitle}
                  </h3>
                  <p className="text-[14.5px] leading-[1.7] text-[#C8B99E]/85 max-w-[440px] mb-8">
                    {t.contact.form.successText}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <a
                      href={buildTelegramBriefUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#EAE3D2] text-[#07110D] hover:bg-white px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      {t.contact.form.openInTelegram}
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex items-center gap-2 rounded-full border border-[#EAE3D2]/20 text-[#EAE3D2] hover:border-[#2BB673]/60 px-6 py-3.5 text-[11px] font-mono uppercase tracking-[0.16em] transition-colors cursor-pointer"
                    >
                      {t.contact.form.sendAnother}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8B99E]/80 mb-2">
                        {t.contact.form.name}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.contact.form.namePlaceholder}
                        className="w-full rounded-xl border border-[#EAE3D2]/15 bg-[#07110D]/65 px-4 py-3 text-[14px] text-[#EAE3D2] placeholder:text-[#C8B99E]/35 focus:outline-none focus:border-[#2BB673]/70 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8B99E]/80 mb-2">
                        {t.contact.form.contact}
                      </label>
                      <input
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder={t.contact.form.contactPlaceholder}
                        className="w-full rounded-xl border border-[#EAE3D2]/15 bg-[#07110D]/65 px-4 py-3 text-[14px] text-[#EAE3D2] placeholder:text-[#C8B99E]/35 focus:outline-none focus:border-[#2BB673]/70 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Scope Chips */}
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8B99E]/80 mb-2.5">
                      {t.contact.form.stackLabel}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {t.contact.form.stackOptions.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setScope(option)}
                          className={`rounded-full px-3.5 py-1.5 text-[11px] font-mono transition-colors cursor-pointer ${
                            scope === option
                              ? "bg-[#EAE3D2] text-[#07110D] font-medium"
                              : "border border-[#EAE3D2]/15 text-[#C8B99E] hover:border-[#2BB673]/50"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget & Timeline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8B99E]/80 mb-2">
                        {t.contact.form.budget}
                      </label>
                      <select
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full rounded-xl border border-[#EAE3D2]/15 bg-[#07110D] px-4 py-3 text-[14px] text-[#EAE3D2] focus:outline-none focus:border-[#2BB673]/70 transition-colors"
                      >
                        {t.contact.form.budgetOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8B99E]/80 mb-2">
                        {t.contact.form.timeline}
                      </label>
                      <select
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full rounded-xl border border-[#EAE3D2]/15 bg-[#07110D] px-4 py-3 text-[14px] text-[#EAE3D2] focus:outline-none focus:border-[#2BB673]/70 transition-colors"
                      >
                        {t.contact.form.timelineOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8B99E]/80 mb-2">
                      {t.contact.form.message}
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.contact.form.messagePlaceholder}
                      className="w-full rounded-xl border border-[#EAE3D2]/15 bg-[#07110D]/65 px-4 py-3 text-[14px] text-[#EAE3D2] placeholder:text-[#C8B99E]/35 focus:outline-none focus:border-[#2BB673]/70 transition-colors resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-[12.5px] font-mono text-red-400">
                      {errorMsg}
                    </p>
                  )}

                  <MagneticButton
                    type="submit"
                    className={`w-full gap-2.5 rounded-full bg-[#EAE3D2] hover:bg-white text-[#07110D] py-4 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors ${
                      submitting ? "opacity-70 pointer-events-none" : ""
                    }`}
                  >
                    <span>
                      {submitting ? "..." : t.contact.form.submit}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </MagneticButton>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Legal / Brand Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#C8B99E]/60">
          <div className="flex items-center gap-3">
            <span className="text-[#EAE3D2] tracking-[0.24em]">ABDUQODIR.</span>
            <span>© {new Date().getFullYear()}</span>
            <span className="hidden md:inline">· {t.contact.rights}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-[#2BB673]" />
            <span>{t.contact.city}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
