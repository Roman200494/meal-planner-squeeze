"use client";

import Image from "next/image";
import { useState } from "react";
import { StoryQuiz } from "@/components/StoryQuiz";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import type { Locale } from "@/types/quiz";

const copy = {
  ua: {
    title: "Відчуй тиждень без хаосу",
    subtitle: "Лайт-історія з 15 кроків: ти вибираєш настрої, ми готуємо сценарій харчування.",
  },
  ru: {
    title: "Почувствуй неделю без хаоса",
    subtitle: "Лайт-история из 15 шагов: ты выбираешь настроения, мы готовим сценарий питания.",
  },
};

export default function StoryPage() {
  const [locale, setLocale] = useState<Locale>("ua");

  return (
    <main className="min-h-screen bg-[#fef5ee]">
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="rounded-4xl bg-white/90 p-8 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="rounded-full bg-[#f2dcca] px-4 py-1 text-sm font-semibold text-[#8c5338]">
              Meal Ritual • quiz B
            </span>
            <LanguageSwitch locale={locale} onChange={setLocale} />
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div>
              <h1 className="text-5xl font-semibold text-[#4b2c20]">{copy[locale].title}</h1>
              <p className="mt-4 text-lg text-slate-600">{copy[locale].subtitle}</p>
              <ul className="mt-6 space-y-3 text-slate-600">
                <li>• {locale === "ua" ? "Героїні 20-50 років, які вже готові інвестувати в комфорт" : "Героини 20-50 лет, готовые инвестировать в комфорт"}</li>
                <li>• {locale === "ua" ? "Болючі точки: час, ідеї, бюджет" : "Болевые точки: время, идеи, бюджет"}</li>
                <li>• {locale === "ua" ? "Фініш — Telegram + готовність платити" : "Финиш — Telegram + готовность платить"}</li>
              </ul>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src="https://images.pexels.com/photos/3771839/pexels-photo-3771839.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="story"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <section className="mt-10">
          <StoryQuiz locale={locale} />
        </section>
      </div>
    </main>
  );
}
