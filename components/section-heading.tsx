import React from "react";

type SectionHeadingProps = {
  children: React.ReactNode;
};

export default function SectionHeading({ children }: SectionHeadingProps) {
  const label = typeof children === "string" ? children.trim() : "";
  const words = label.split(/\s+/).filter(Boolean);
  const last = words.pop() ?? "";
  const rest = words.join(" ");

  return (
    <h2 className="mb-8 text-center text-3xl font-medium tracking-tight sm:text-4xl">
      {rest ? (
        <span className="text-gray-950 dark:text-white">{rest} </span>
      ) : null}
      <span className="text-[#00a86b] dark:text-[#00ff99]">{last || children}</span>
    </h2>
  );
}
