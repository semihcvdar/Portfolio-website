"use client";

import { useEffect, useRef, useState } from "react";
import { HiChevronDown, HiOutlineGlobeAlt } from "react-icons/hi";
import { useLanguage } from "@/context/language-context";

const options = [
  { id: "en" as const, label: "English" },
  { id: "tr" as const, label: "Türkçe" },
];

export default function LanguageToggle() {
  const { language, selectLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const current = options.find((option) => option.id === language) ?? options[0];

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("mousedown", onPointerDown);
    return () => window.removeEventListener("mousedown", onPointerDown);
  }, []);

  return (
    <div className="relative" ref={rootRef}>
      <button
        className="flex items-center gap-2 rounded-full bg-[#00a86b] py-2.5 pl-4 pr-4 text-base font-medium text-[#0f0e1a] transition hover:bg-[#00c973] dark:bg-[#00ff99]"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <HiOutlineGlobeAlt className="text-lg" />
        {current.label}
        <HiChevronDown className={`text-base transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open ? (
        <ul
          className="absolute right-0 z-50 mt-2 min-w-[9.5rem] overflow-hidden rounded-2xl border border-black/10 bg-white py-1 shadow-xl dark:border-white/10 dark:bg-[#16161f]"
          role="listbox"
        >
          {options.map((option) => (
            <li key={option.id}>
              <button
                className={`flex w-full px-4 py-2 text-left text-sm ${
                  option.id === language
                    ? "text-[#00a86b] dark:text-[#00ff99]"
                    : "text-gray-800 hover:bg-black/5 dark:text-white dark:hover:bg-white/5"
                }`}
                role="option"
                aria-selected={option.id === language}
                onClick={() => {
                  selectLanguage(option.id);
                  setOpen(false);
                }}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
