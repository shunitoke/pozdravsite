import { site } from "@/lib/site";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { ExampleCard } from "@/components/ExampleCard";
import { OrderForm } from "@/components/OrderForm";

export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="pointer-events-none fixed inset-0 opacity-60">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:28px_28px]" />
      </div>

      <main className="relative">
        <div className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6">
          <a
            href="#order"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-zinc-200 backdrop-blur-xl hover:border-white/20"
          >
            <span className="text-zinc-100">Нужно быстро?</span>
            <span className="text-zinc-300">Сделаю сайт и дам ссылку через 1 час</span>
          </a>
        </div>

        <Landing />
      </main>
    </div>
  );
}

function Landing() {
  return (
    <>
      <Hero />

      <Section
        id="what"
        title="Что это такое"
        subtitle="Это не открытка и не видео. Это личный сайт‑поздравление, который открывается по ссылке, листается как история и остаётся навсегда."
      >
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="text-2xl">📱</div>
            <div className="mt-3 text-sm font-semibold text-white">Открывается на телефоне</div>
            <div className="mt-1 text-sm leading-6 text-zinc-300">
              Без приложений. Просто ссылка.
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="text-2xl">🔗</div>
            <div className="mt-3 text-sm font-semibold text-white">Одна ссылка</div>
            <div className="mt-1 text-sm leading-6 text-zinc-300">
              Удобно отправить в Telegram или WhatsApp.
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="text-2xl">⏱</div>
            <div className="mt-3 text-sm font-semibold text-white">Готово через 1 час</div>
            <div className="mt-1 text-sm leading-6 text-zinc-300">
              Если материалы уже под рукой.
            </div>
          </div>
        </div>
      </Section>

      <Section id="examples" title="Примеры">
        <div className="grid gap-4 md:grid-cols-2">
          <ExampleCard
            title="День рождения"
            description="Минимализм, фото, музыка, анимации"
            href="/examples/birthday"
            badges={["✨ оживлённые фото", "🎭 голосовое поздравление"]}
          />
          <ExampleCard
            title="Свадьба / годовщина"
            description="Романтичный стиль, история пары"
            href="/examples/love"
            badges={["✨ оживлённые фото", "🎭 голосовое поздравление"]}
          />
          <ExampleCard
            title="Праздники / Новый год"
            description="Семейный или корпоративный формат"
            href="/examples/holiday"
            badges={["✨ оживлённые фото", "🎭 голосовое поздравление"]}
          />
          <ExampleCard
            title="Кринж‑поздравление 😬"
            description="Максимально нелепо, но смешно"
            href="/examples/cringe"
            badges={["✨ оживлённые фото", "🎭 голосовое поздравление"]}
          />
        </div>
      </Section>

      <Section id="options" title="Дополнительные опции">
        <div className="grid gap-3">
          <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="mt-0.5 text-lg">☐</div>
            <div>
              <div className="text-sm font-semibold text-white">Оживить фотографии</div>
              <div className="mt-1 text-sm leading-6 text-zinc-300">
                лёгкое движение, эффект «живого» фото
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="mt-0.5 text-lg">☐</div>
            <div>
              <div className="text-sm font-semibold text-white">Голосовое поздравление от «звезды»</div>
              <div className="mt-1 text-sm leading-6 text-zinc-300">озвучка выбранным голосом</div>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="mt-0.5 text-lg">☐</div>
            <div>
              <div className="text-sm font-semibold text-white">Музыка</div>
              <div className="mt-1 text-sm leading-6 text-zinc-300">ваша или подберу под настроение</div>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="mt-0.5 text-lg">☐</div>
            <div>
              <div className="text-sm font-semibold text-white">Видео</div>
              <div className="mt-1 text-sm leading-6 text-zinc-300">объединяю ваши видео в одну историю</div>
            </div>
          </div>
        </div>
      </Section>

      <Section id="how" title="Как это работает">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="text-sm font-semibold text-white">1. Вы оставляете заявку и оплачиваете</div>
            <div className="mt-2 text-sm leading-6 text-zinc-300">Сразу понятно, что делать дальше.</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="text-sm font-semibold text-white">2. Присылаете материалы и пожелания</div>
            <div className="mt-2 text-sm leading-6 text-zinc-300">Фото/видео, текст, музыка — что есть.</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="text-sm font-semibold text-white">3. Через 1 час получаете готовую ссылку</div>
            <div className="mt-2 text-sm leading-6 text-zinc-300">Можно сразу отправлять адресату.</div>
          </div>
        </div>
      </Section>

      <Section
        id="pricing"
        title="Цены"
        subtitle="Без подписок. Один заказ — один готовый сайт."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <div className="text-sm font-semibold text-white">БАЗОВЫЙ</div>
            <div className="mt-3 text-3xl font-semibold tracking-tight text-white">
              {site.pricing.basicRub} ₽
            </div>
            <ul className="mt-4 grid gap-2 text-sm leading-6 text-zinc-200">
              <li>сайт‑поздравление</li>
              <li>фото + текст</li>
              <li>музыка</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-6 backdrop-blur-xl">
            <div className="text-sm font-semibold text-white">ПРЕМИУМ</div>
            <div className="mt-3 text-3xl font-semibold tracking-tight text-white">
              {site.pricing.premiumRub} ₽
            </div>
            <ul className="mt-4 grid gap-2 text-sm leading-6 text-zinc-200">
              <li>всё из базового</li>
              <li>оживление до 3 фото</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <div className="text-sm font-semibold text-white">VIP</div>
            <div className="mt-3 text-3xl font-semibold tracking-tight text-white">
              {site.pricing.vipRub} ₽
            </div>
            <ul className="mt-4 grid gap-2 text-sm leading-6 text-zinc-200">
              <li>всё из премиума</li>
              <li>голосовое поздравление</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section id="order" title="Форма заказа" subtitle="Заполните пару строк — и поехали.">
        <OrderForm />
      </Section>

      <Section id="faq" title="FAQ">
        <div className="grid gap-3">
          <details className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <summary className="cursor-pointer list-none text-sm font-semibold text-white">
              Это видео или сайт?
            </summary>
            <div className="mt-3 text-sm leading-6 text-zinc-300">
              Это сайт по ссылке. Внутри может быть и видео, и музыка, и фото — но открывается как страница и
              листается как история.
            </div>
          </details>

          <details className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <summary className="cursor-pointer list-none text-sm font-semibold text-white">
              Откроется ли у родителей?
            </summary>
            <div className="mt-3 text-sm leading-6 text-zinc-300">
              Да. Нужен обычный браузер на телефоне. Никаких установок.
            </div>
          </details>

          <details className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <summary className="cursor-pointer list-none text-sm font-semibold text-white">
              Можно ли внести правки?
            </summary>
            <div className="mt-3 text-sm leading-6 text-zinc-300">
              Да. По мелочам — без проблем (опечатки, порядок, заменить фото). Если правок много, просто
              договоримся заранее.
            </div>
          </details>

          <details className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <summary className="cursor-pointer list-none text-sm font-semibold text-white">
              Сколько хранится ссылка?
            </summary>
            <div className="mt-3 text-sm leading-6 text-zinc-300">
              Долго. Это не «ссылка на сутки». Если нужно — сделаю так, чтобы она жила годами.
            </div>
          </details>
        </div>
      </Section>

      <footer className="border-t border-white/10 py-12">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 sm:items-end">
            <div>
              <div className="text-sm font-semibold text-white">Контакты</div>
              <div className="mt-3 grid gap-2 text-sm text-zinc-300">
                <a
                  className="underline decoration-white/25 underline-offset-4 hover:decoration-white/60"
                  href={site.contact.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Telegram
                </a>
                <a
                  className="underline decoration-white/25 underline-offset-4 hover:decoration-white/60"
                  href={site.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </div>
            </div>
            <div className="text-sm text-zinc-500 sm:text-right">
              © {new Date().getFullYear()} {site.brand}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
