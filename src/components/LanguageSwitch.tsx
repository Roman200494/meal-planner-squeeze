"use client";

import type { Locale } from "@/types/quiz";

const labels: Record<Locale, string> = {
  ua: "UA",
  ru: "RU",
};

type Props = {
  locale: Locale;
  onChange: (locale: Locale) => void;
};

export function LanguageSwitch({ locale, onChange }: Props) {
  return (
    <div className="inline-flex overflow-hidden rounded-full border border-[#edc9b6] bg-white text-sm font-semibold shadow-sm">
      {(Object.keys(labels) as Locale[]).map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => onChange(item)}
          className={`px-4 py-1 transition ${
            locale === item ? "bg-[#f2dcca] text-[#8c5338]" : "text-slate-500 hover:bg-[#f7ede5]"
          }`}
        >
          {labels[item]}
        </button>
      ))}
    </div>
  );
}
