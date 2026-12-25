"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check } from "lucide-react";

export default function CustomSelect({
  value,
  onChange,
  options = [],
  ariaLabel,
}) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="relative w-full">
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 sm:px-4 sm:py-3 text-[13px] sm:text-[14px] text-[#EAE3D2] bg-[#07110D]/75 transition-all duration-200 cursor-pointer ${
          open
            ? "border-[#2BB673]/70 ring-1 ring-[#2BB673]/25"
            : "border-[#EAE3D2]/15 hover:border-[#EAE3D2]/30"
        }`}
      >
        <span className="truncate text-left">{value}</span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 text-[#C8B99E] transition-transform duration-200 ${
            open ? "rotate-180 text-[#2BB673]" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 rounded-xl border border-[#EAE3D2]/18 bg-[#0B1A14]/98 backdrop-blur-xl p-1.5 shadow-[0_20px_55px_rgba(0,0,0,0.72)] max-h-[240px] overflow-y-auto"
          >
            {options.map((opt) => {
              const selected = opt === value;
              return (
                <li key={opt} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-3 rounded-lg px-3 py-2 sm:py-2.5 text-left text-[12.5px] sm:text-[13.5px] transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#0F3D2E]/85 text-[#EAE3D2] font-medium"
                        : "text-[#C8B99E] hover:bg-[#EAE3D2]/08 hover:text-[#EAE3D2]"
                    }`}
                  >
                    <span className="truncate">{opt}</span>
                    {selected && (
                      <Check className="w-3.5 h-3.5 shrink-0 text-[#2BB673]" />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
