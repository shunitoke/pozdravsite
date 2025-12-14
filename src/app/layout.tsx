import type { Metadata } from "next";
import "./globals.css";
import "@fontsource-variable/inter";
import "@fontsource/jetbrains-mono";

export const metadata: Metadata = {
  title: "Персональный сайт-поздравление за 1 час",
  description:
    "Фото, видео, музыка и текст — в красивом сайте по одной ссылке. Под любой праздник. Открывается на телефоне. Можно отправить в WhatsApp и Telegram.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className="antialiased bg-zinc-950 text-zinc-50"
      >
        {children}
      </body>
    </html>
  );
}
