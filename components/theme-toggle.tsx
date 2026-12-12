"use client";

import { useTheme } from "@/context/theme-context";
import { BsMoon, BsSun } from "react-icons/bs";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="fixed bottom-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/90 text-gray-800 shadow-lg backdrop-blur transition hover:border-[#00a86b] hover:text-[#00a86b] dark:border-white/15 dark:bg-[#14141c]/90 dark:text-white dark:hover:border-[#00ff99] dark:hover:text-[#00ff99]"
      onClick={toggleTheme}
      aria-label={theme === "light" ? "Dark mode" : "Light mode"}
    >
      {theme === "light" ? <BsMoon /> : <BsSun />}
    </button>
  );
}
