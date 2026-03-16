"use client";

import { useMemo, useState } from "react";
import { storyQuizSteps } from "@/data/story-quiz";
import { t } from "@/lib/i18n";
import type { Locale } from "@/types/quiz";

const RESULT_KEY = "meal-ritual-quiz-b";

type Props = {
  locale: Locale;
};

type AnswerMap = Record<string, any>;

export function StoryQuiz({ locale }: Props) {
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [stepIndex, setStepIndex] = useState(0);
  const [complete, setComplete] = useState(false);

  const steps = useMemo(() => storyQuizSteps.filter((step) => !step.showIf || step.showIf(answers)), [answers]);
  const step = steps[stepIndex];

  const saveAnswer = (value: any) => {
    if (!step) return;
    setAnswers((prev) => ({ ...prev, [step.id]: value }));
  };

  const toggleMulti = (value: string) => {
    if (!step) return;
    const prev = Array.isArray(answers[step.id]) ? answers[step.id] : [];
    const next = prev.includes(value) ? prev.filter((item: string) => item !== value) : [...prev, value];
    setAnswers((p) => ({ ...p, [step.id]: next }));
  };

  const canNext = () => {
    if (!step) return false;
    if (step.type === "multi") {
      return Array.isArray(answers[step.id]) && answers[step.id].length > 0;
    }
    if (step.type === "single") {
      return Boolean(answers[step.id]);
    }
    if (step.type === "textarea" || step.type === "text") {
      return Boolean(answers[step.id] && String(answers[step.id]).trim().length);
    }
    return false;
  };

  const nextStep = () => {
    if (!step) return;
    if (stepIndex === steps.length - 1) {
      setComplete(true);
      if (typeof window !== "undefined") {
        const payload = { ...answers, locale, completedAt: new Date().toISOString() };
        const stored = window.localStorage.getItem(RESULT_KEY);
        const list = stored ? JSON.parse(stored) : [];
        list.unshift(payload);
        window.localStorage.setItem(RESULT_KEY, JSON.stringify(list.slice(0, 5)));
      }
      return;
    }
    setStepIndex((prev) => prev + 1);
  };

  const prevStep = () => {
    setStepIndex((prev) => Math.max(prev - 1, 0));
  };

  if (!step) return null;

  if (complete) {
    return (
      <div className="space-y-4 rounded-3xl bg-white/90 p-8 shadow-xl">
        <h3 className="text-3xl font-semibold text-[#4b2c20]">
          {locale === "ua" ? "Твоя історія готова" : "Твоя история готова"}
        </h3>
        <p className="text-slate-600">
          {locale === "ua"
            ? "Ми зібрали настрій твого тижня. Зустрінемося в Telegram, щоб надіслати сценарій і список покупок."
            : "Мы собрали настроение твоей недели. Встретимся в Telegram, чтобы отправить сценарий и список покупок."}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white/90 p-6 shadow-xl">
      <div className="mb-4 flex items-center justify-between text-sm text-[#b66846]">
        <span>
          {locale === "ua" ? "Крок" : "Шаг"} {stepIndex + 1}/{steps.length}
        </span>
      </div>
      <h3 className="text-2xl font-semibold text-[#4b2c20]">{t(step.title, locale)}</h3>

      {step.type === "single" && step.options && (
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {step.options.map((option) => (
            <button
              key={option.value}
              onClick={() => saveAnswer(option.value)}
              className={`rounded-2xl border px-4 py-6 text-left transition ${
                answers[step.id] === option.value
                  ? "border-[#d88b64] bg-[#fff4ec]"
                  : "border-[#f4dfd1] hover:border-[#e5c0a4]"
              }`}
            >
              <span className="font-semibold text-[#5c2c1f]">{t(option.label, locale)}</span>
            </button>
          ))}
        </div>
      )}

      {step.type === "multi" && step.options && (
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {step.options.map((option) => (
            <button
              key={option.value}
              onClick={() => toggleMulti(option.value)}
              className={`rounded-2xl border px-4 py-5 text-left transition ${
                (answers[step.id] || []).includes(option.value)
                  ? "border-[#d88b64] bg-[#fff4ec]"
                  : "border-[#f4dfd1] hover:border-[#e5c0a4]"
              }`}
            >
              <span className="font-semibold text-[#5c2c1f]">{t(option.label, locale)}</span>
            </button>
          ))}
        </div>
      )}

      {step.type === "textarea" && (
        <textarea
          value={answers[step.id] || ""}
          onChange={(e) => saveAnswer(e.target.value)}
          placeholder={step.placeholder ? t(step.placeholder, locale) : ""}
          className="mt-6 w-full rounded-2xl border border-[#f0d4c2] bg-[#fff9f4] px-4 py-3"
          rows={4}
        />
      )}

      {step.type === "text" && (
        <input
          type="text"
          value={answers[step.id] || ""}
          onChange={(e) => saveAnswer(e.target.value)}
          placeholder={step.placeholder ? t(step.placeholder, locale) : ""}
          className="mt-6 w-full rounded-2xl border border-[#f0d4c2] bg-[#fff9f4] px-4 py-3"
        />
      )}

      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={prevStep}
          disabled={stepIndex === 0}
          className="rounded-full border border-[#edc9b6] px-5 py-2 text-sm font-semibold text-[#8c5338] disabled:opacity-30"
        >
          {locale === "ua" ? "Назад" : "Назад"}
        </button>
        <button
          type="button"
          onClick={nextStep}
          disabled={!canNext()}
          className="flex-1 rounded-full bg-[#8c5338] px-6 py-3 text-sm font-semibold text-white disabled:bg-slate-200"
        >
          {stepIndex === steps.length - 1
            ? locale === "ua" ? "Завершити" : "Завершить"
            : locale === "ua" ? "Далі" : "Дальше"}
        </button>
      </div>
    </div>
  );
}
