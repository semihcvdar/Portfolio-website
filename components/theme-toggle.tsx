"use client";

import { useTheme } from "@/context/theme-context";
import { BsMoon, BsSun } from "react-icons/bs";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-gray-800 transition hover:border-[#00a86b] hover:text-[#00a86b] dark:border-white/15 dark:text-white dark:hover:border-[#00ff99] dark:hover:text-[#00ff99]"
      onClick={toggleTheme}
      aria-label={theme === "light" ? "Dark mode" : "Light mode"}
    >
      {theme === "light" ? <BsMoon /> : <BsSun />}
    </button>
  );
}
