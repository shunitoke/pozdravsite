"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-fuchsia-500/25 blur-3xl" />
        <div className="absolute -bottom-40 left-8 h-[520px] w-[520px] rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(1000px_600px_at_50%_-10%,rgba(99,102,241,0.30),transparent),radial-gradient(800px_500px_at_20%_110%,rgba(236,72,153,0.20),transparent)]" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_30px_120px_-60px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-10"
        >
          <h1 className="text-pretty text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Персональный сайт-поздравление за 1 час
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-base leading-7 text-zinc-200 sm:text-lg">
            Фото, видео, музыка и текст — в красивом сайте по одной ссылке
          </p>

          <div className="mt-5 text-sm leading-6 text-zinc-200/90 sm:text-base">
            Под любой праздник · Открывается на телефоне · Можно отправить в WhatsApp и Telegram
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="#order"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-zinc-950 transition hover:bg-white/90"
            >
              Заказать поздравление
            </Link>
            <Link
              href="#examples"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 bg-white/0 px-6 text-sm font-semibold text-white transition hover:bg-white/5"
            >
              Посмотреть примеры
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
