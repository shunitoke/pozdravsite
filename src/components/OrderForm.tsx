"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { site } from "@/lib/site";

const extraOptions = [
  {
    id: "animatePhotos",
    label: "Оживить фотографии",
    hint: "лёгкое движение, эффект «живого» фото",
  },
  {
    id: "voice",
    label: "Голосовое поздравление от «звезды»",
    hint: "озвучка выбранным голосом",
  },
  {
    id: "music",
    label: "Музыка",
    hint: "ваша или подберу под настроение",
  },
  {
    id: "video",
    label: "Видео",
    hint: "объединяю ваши видео в одну историю",
  },
] as const;

type ExtrasState = Record<(typeof extraOptions)[number]["id"], boolean>;

function encodeText(text: string) {
  return encodeURIComponent(text);
}

export function OrderForm() {
  const [name, setName] = useState("");
  const [who, setWho] = useState("");
  const [occasion, setOccasion] = useState("");
  const [contact, setContact] = useState("");
  const [comment, setComment] = useState("");
  const [extras, setExtras] = useState<ExtrasState>({
    animatePhotos: false,
    voice: false,
    music: false,
    video: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const selectedExtras = useMemo(() => {
    return extraOptions
      .filter((o) => extras[o.id])
      .map((o) => `- ${o.label}`)
      .join("\n");
  }, [extras]);

  const message = useMemo(() => {
    const extrasBlock = selectedExtras ? `\n\nДоп. опции:\n${selectedExtras}` : "";

    return [
      "Заявка на сайт-поздравление",
      "",
      `Имя: ${name || "—"}`,
      `Кого поздравляем: ${who || "—"}`,
      `Повод: ${occasion || "—"}`,
      `Контакт: ${contact || "—"}`,
      comment ? `Комментарий: ${comment}` : "",
      extrasBlock,
    ]
      .filter(Boolean)
      .join("\n");
  }, [name, who, occasion, contact, comment, selectedExtras]);

  const telegramShareUrl = `${site.contact.telegramUrl}?text=${encodeText(message)}`;
  const whatsappShareUrl = `${site.contact.whatsappUrl}?text=${encodeText(message)}`;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form
        className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
          void navigator.clipboard?.writeText(message);
        }}
      >
        <div className="grid gap-4">
          <div>
            <label className="text-sm font-medium text-white" htmlFor="name">
              Имя
            </label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-black/20 px-4 text-sm text-white outline-none ring-0 placeholder:text-zinc-500 focus:border-white/20"
              placeholder="Как к вам обращаться"
              autoComplete="name"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-white" htmlFor="who">
              Кого поздравляем
            </label>
            <input
              id="who"
              value={who}
              onChange={(e) => setWho(e.target.value)}
              className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-black/20 px-4 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-white/20"
              placeholder="Мама, друг, коллега..."
            />
          </div>

          <div>
            <label className="text-sm font-medium text-white" htmlFor="occasion">
              Повод
            </label>
            <input
              id="occasion"
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-black/20 px-4 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-white/20"
              placeholder="День рождения, свадьба, Новый год..."
            />
          </div>

          <div>
            <label className="text-sm font-medium text-white" htmlFor="contact">
              Контакт (Telegram / WhatsApp)
            </label>
            <input
              id="contact"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-black/20 px-4 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-white/20"
              placeholder="@username или +7..."
            />
          </div>

          <fieldset className="mt-2">
            <legend className="text-sm font-medium text-white">Дополнительные опции</legend>
            <div className="mt-3 grid gap-3">
              {extraOptions.map((o) => (
                <label
                  key={o.id}
                  className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-black/10 px-4 py-3 hover:border-white/20"
                >
                  <input
                    type="checkbox"
                    checked={extras[o.id]}
                    onChange={(e) => setExtras((prev) => ({ ...prev, [o.id]: e.target.checked }))}
                    className="mt-1 h-4 w-4 accent-white"
                  />
                  <span>
                    <span className="block text-sm font-medium text-white">{o.label}</span>
                    <span className="block text-sm text-zinc-400">({o.hint})</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label className="text-sm font-medium text-white" htmlFor="comment">
              Комментарий
            </label>
            <textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="mt-2 min-h-28 w-full resize-y rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-white/20"
              placeholder="Что важно учесть: тон, стиль, имена, даты..."
            />
          </div>

          <button
            type="submit"
            className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-zinc-950 transition hover:bg-white/90"
          >
            Сделать поздравление
          </button>

          <p className="text-xs leading-5 text-zinc-400">
            Нажимая кнопку, вы копируете текст заявки в буфер. Дальше — отправляете его мне в мессенджер.
          </p>
        </div>
      </form>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
        <h3 className="text-lg font-semibold text-white">Дальше — просто</h3>
        <ol className="mt-4 grid gap-3 text-sm leading-6 text-zinc-200">
          <li className="rounded-xl border border-white/10 bg-black/10 px-4 py-3">
            1) Оплачиваете заказ
          </li>
          <li className="rounded-xl border border-white/10 bg-black/10 px-4 py-3">
            2) Отправляете материалы и пожелания
          </li>
          <li className="rounded-xl border border-white/10 bg-black/10 px-4 py-3">
            3) Через 1 час получаете готовую ссылку
          </li>
        </ol>

        <div className="mt-6 grid gap-3">
          <a
            href={site.paymentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-zinc-950 transition hover:bg-white/90"
          >
            Перейти к оплате
          </a>

          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={telegramShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 bg-white/0 px-6 text-sm font-semibold text-white transition hover:bg-white/5"
            >
              Написать в Telegram
            </a>
            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 bg-white/0 px-6 text-sm font-semibold text-white transition hover:bg-white/5"
            >
              Написать в WhatsApp
            </a>
          </div>

          {submitted && (
            <div className="rounded-xl border border-white/10 bg-black/10 p-4 text-sm text-zinc-200">
              Текст заявки скопирован. Если нужно — можете открыть мессенджер кнопкой выше и просто вставить.
            </div>
          )}

          <p className="text-xs leading-5 text-zinc-400">
            Если ссылки не настроены, откройте файл <code className="text-zinc-200">src/lib/site.ts</code> и
            укажите ваши контакты и ссылку на оплату.
          </p>

          <p className="text-xs leading-5 text-zinc-500">
            <Link className="underline underline-offset-4" href="#faq">
              Вопросы и ответы
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
