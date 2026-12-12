"use client";

import Image from "next/image";

type ProjectProps = {
  title: string;
  description: string;
  tags: readonly string[];
  imageUrl: string;
  link: string;
};

export default function Project({ title, description, tags, imageUrl, link }: ProjectProps) {
  const isRemote = /^https?:\/\//i.test(imageUrl);
  const hasLink = link.trim().length > 0;

  const card = (
    <article className="group overflow-hidden rounded-3xl border border-black/10 bg-white text-left transition hover:border-[#00a86b] dark:border-white/10 dark:bg-[#14141f] dark:hover:border-[#00ff99]/70">
      <div className="overflow-hidden border-b border-black/5 bg-black/5 dark:border-white/10 dark:bg-black/20">
        {isRemote ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imageUrl} alt={title} className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
        ) : (
          <Image
            src={imageUrl}
            alt={title}
            quality={95}
            width={900}
            height={520}
            className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        )}
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold text-gray-950 dark:text-white">{title}</h3>
          {hasLink ? (
            <span className="shrink-0 text-sm text-[#00a86b] dark:text-[#00ff99]">Site ↗</span>
          ) : null}
        </div>
        <p className="mt-3 whitespace-pre-line leading-7 text-gray-600 dark:text-white/70">{description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-black/10 px-3 py-1 text-xs uppercase tracking-wide text-gray-600 dark:border-white/15 dark:text-white/70"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );

  if (hasLink) {
    return (
      <a href={link} target="_blank" rel="noopener noreferrer" className="block">
        {card}
      </a>
    );
  }

  return card;
}
