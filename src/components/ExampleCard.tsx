"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function ExampleCard({
  title,
  description,
  href,
  badges,
}: {
  title: string;
  description: string;
  href: string;
  badges: string[];
}) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 280, damping: 22 }}>
      <Link
        href={href}
        className="group block h-full rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition hover:border-white/20 hover:bg-white/[0.07]"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-white sm:text-lg">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-300">{description}</p>
          </div>
          <div className="shrink-0 rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-xs font-medium text-zinc-200">
            Пример
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {badges.map((b) => (
            <span
              key={b}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200"
            >
              {b}
            </span>
          ))}
        </div>

        <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
          <span className="underline decoration-white/30 underline-offset-4 transition group-hover:decoration-white/60">
            Посмотреть пример
          </span>
          <span aria-hidden className="transition group-hover:translate-x-0.5">
            →
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
