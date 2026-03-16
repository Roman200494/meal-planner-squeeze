"use client";

import Image from "next/image";
import { useState } from "react";
import { DeepQuiz } from "@/components/DeepQuiz";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import type { Locale } from "@/types/quiz";

const localeCopy = {
  ua: {
    heroTitle: "Meal Ritual: перестань думати, що готувати",
    heroSubtitle:
      "25 теплих питань, щоб ми склали тижневий план, який економить час, гроші й зберігає форму.",
    cta: "Почати квіз",
    valueTitle: "Що отримаєш після квіза",
    values: [
      {
        title: "65+ ресторанних страв",
        text: "З фотографіями та описами, які можна міксувати під твій ритм.",
      },
      {
        title: "Розумні закупи",
        text: "Списки покупок без зайвих витрат і простій плейбук підготовки.",
      },
      {
        title: "Контроль форми",
        text: "Баланс макросів і нагадування, щоб не злітати з курсу.",
      },
    ],
  },
  ru: {
    heroTitle: "Meal Ritual: живи без хаосу на кухне",
    heroSubtitle:
      "25 тёплых вопросов, чтобы мы собрали недельный план, экономящий время, деньги и поддерживающий форму.",
    cta: "Начать квиз",
    valueTitle: "Что получишь после квиза",
    values: [
      {
        title: "65+ ресторанных блюд",
        text: "С фото и описаниями, которые можно миксовать под твой ритм.",
      },
      {
        title: "Умные закупки",
        text: "Списки покупок без лишних трат и простой плейбук подготовки.",
      },
      {
        title: "Контроль формы",
        text: "Баланс макросов и напоминания, чтобы не слетать с курса.",
      },
    ],
  },
};

export default function Home() {
  const [locale, setLocale] = useState<Locale>("ua");
  const copy = localeCopy[locale];

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#fff4eb] to-[#ffe8d9]">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col gap-6 rounded-4xl bg-white/80 p-8 shadow-2xl lg:flex-row">
          <div className="flex-1 space-y-6">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#f2dcca] px-4 py-1 text-sm font-semibold text-[#8c5338]">
                Meal Ritual • quiz A
              </span>
              <LanguageSwitch locale={locale} onChange={setLocale} />
            </div>
            <h1 className="text-5xl font-semibold text-[#4b2c20]">{copy.heroTitle}</h1>
            <p className="text-lg text-slate-600">{copy.heroSubtitle}</p>
            <div className="flex flex-wrap gap-4">
              {copy.values.map((value) => (
                <div key={value.title} className="w-full rounded-3xl bg-[#fff7f0] p-4 shadow-inner md:w-auto">
                  <p className="text-lg font-semibold text-[#5c2c1f]">{value.title}</p>
                  <p className="text-sm text-slate-500">{value.text}</p>
                </div>
              ))}
            </div>
            <button className="rounded-full bg-[#8c5338] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#8c5338]/30">
              {copy.cta}
            </button>
          </div>
          <div className="flex-1">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src="https://images.pexels.com/photos/5591668/pexels-photo-5591668.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="kitchen"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <section className="mt-12 space-y-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#b66846]">
              {locale === "ua" ? "Глибокий квіз" : "Глубокий квиз"}
            </p>
            <h2 className="text-4xl font-semibold text-[#4b2c20]">{copy.valueTitle}</h2>
            <p className="text-base text-slate-600">
              {locale === "ua"
                ? "Відповідай на 25+ теплих запитань — ми одразу покажемо резюме та збережемо відповідь."
                : "Ответь на 25+ тёплых вопросов — мы сразу покажем резюме и сохраним ответ."}
            </p>
          </div>
          <DeepQuiz key={locale} locale={locale} />
        </section>
      </div>
    </main>
  );
}
