import React from "react";

type SectionHeadingProps = {
  children: React.ReactNode;
};

export default function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <h2 className="mb-8 text-center text-3xl font-semibold">
      <span className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 bg-clip-text text-transparent dark:from-violet-300 dark:via-fuchsia-300 dark:to-cyan-300">
        {children}
      </span>
      <span className="mx-auto mt-3 block h-1 w-16 rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400" />
    </h2>
  );
}
