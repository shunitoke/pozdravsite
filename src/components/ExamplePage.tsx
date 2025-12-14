"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function ExamplePage({
  title,
  subtitle,
  vibe,
}: {
  title: string;
  subtitle: string;
  vibe: string;
}) {
  return (
    <div className="min-h-screen">
      <div className="pointer-events-none fixed inset-0 opacity-60">
        <div className="absolute inset-0 bg-[radial-gradient(800px_500px_at_10%_20%,rgba(34,211,238,0.16),transparent),radial-gradient(900px_600px_at_90%_-10%,rgba(236,72,153,0.18),transparent)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:28px_28px]" />
      </div>

      <main className="relative mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 text-sm font-semibold text-white backdrop-blur-xl hover:border-white/20"
          >
            ← На главную
          </Link>
          <Link
            href="/#order"
            className="inline-flex h-10 items-center justify-center rounded-full bg-white px-4 text-sm font-semibold text-zinc-950 transition hover:bg-white/90"
          >
            Заказать
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-10"
        >
          <div className="text-xs font-medium uppercase tracking-wide text-zinc-300">Пример</div>
          <h1 className="mt-3 text-pretty text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-pretty text-base leading-7 text-zinc-200 sm:text-lg">{subtitle}</p>

          <div className="mt-8 grid gap-3">
            <div className="rounded-2xl border border-white/10 bg-black/10 p-5">
              <div className="text-sm font-semibold text-white">Настроение</div>
              <div className="mt-2 text-sm leading-6 text-zinc-300">{vibe}</div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/10 p-5">
              <div className="text-sm font-semibold text-white">Что обычно внутри</div>
              <ul className="mt-2 grid gap-2 text-sm leading-6 text-zinc-300">
                <li>обложка + короткий заголовок</li>
                <li>фото/видео блоками, как история</li>
                <li>музыка (встроенная)</li>
                <li>финальный экран с пожеланием</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#order"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-zinc-950 transition hover:bg-white/90"
            >
              Хочу такое
            </Link>
            <Link
              href="/"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 bg-white/0 px-6 text-sm font-semibold text-white transition hover:bg-white/5"
            >
              Вернуться к примерам
            </Link>
          </div>

          <p className="mt-6 text-xs leading-5 text-zinc-400">
            Это демо-страница, чтобы показать стиль. Ваш сайт будет с вашими фото, текстом и музыкой.
          </p>
        </motion.div>
      </main>
    </div>
  );
}
