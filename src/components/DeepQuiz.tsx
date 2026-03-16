"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { deepQuizSteps } from "@/data/deep-quiz";
import { t } from "@/lib/i18n";
import type { Locale } from "@/types/quiz";
import type { QuizOption, QuizStep } from "@/types/quiz";

const RESULT_KEY = "meal-ritual-quiz-a";

type Props = {
  locale: Locale;
};

type AnswerValue = string | string[] | undefined;
 type AnswerMap = Record<string, AnswerValue>;
 type QuizResult = AnswerMap & { locale: Locale; completedAt: string };
 
 export function DeepQuiz({ locale }: Props) {
   const [answers, setAnswers] = useState<AnswerMap>({ priorities: [] });
   const [stepIndex, setStepIndex] = useState(0);
   const [completed, setCompleted] = useState(false);
   const [storedResults, setStoredResults] = useState<QuizResult[]>(() => {
     if (typeof window === "undefined") return [];
     const stored = window.localStorage.getItem(RESULT_KEY);
     if (!stored) return [];
     try {
       return JSON.parse(stored);
     } catch {
       return [];
     }
   });

  const steps = useMemo(() => deepQuizSteps.filter((step) => !step.showIf || step.showIf(answers)), [answers]);
  const currentStep: QuizStep | undefined = steps[stepIndex];
  const totalSteps = steps.length;

  const updateAnswer = (value: AnswerValue) => {
    if (!currentStep) return;
    setAnswers((prev) => ({ ...prev, [currentStep.id]: value }));
  };

  const toggleMulti = (option: string) => {
    if (!currentStep) return;
    const prev = Array.isArray(answers[currentStep.id]) ? (answers[currentStep.id] as string[]) : [];
    let next = prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option];
    if (currentStep.maxSelections && next.length > currentStep.maxSelections) {
      next = next.slice(0, currentStep.maxSelections);
    }
    setAnswers((prev) => ({ ...prev, [currentStep.id]: next }));
  };

  const canProceed = () => {
    if (!currentStep) return false;
    const value = answers[currentStep.id];
    if (!currentStep.required) return true;
    if (currentStep.type === "multi") {
      return Array.isArray(value) && value.length > 0;
    }
    return Boolean(value && String(value).trim().length);
  };

  const goNext = () => {
    if (!currentStep) return;
    if (stepIndex === totalSteps - 1) {
      setCompleted(true);
      const payload = { ...answers, locale, completedAt: new Date().toISOString() };
      setStoredResults((prev) => {
        const next = [payload, ...prev].slice(0, 5);
        if (typeof window !== "undefined") {
          window.localStorage.setItem(RESULT_KEY, JSON.stringify(next));
        }
        return next;
      });
      return;
    }
    setStepIndex((prev) => Math.min(prev + 1, totalSteps - 1));
  };

  const goBack = () => {
    setStepIndex((prev) => Math.max(prev - 1, 0));
  };

  if (!currentStep) {
    return null;
  }

  if (completed) {
    return (
      <div className="rounded-3xl bg-white/90 p-8 shadow-xl">
        <p className="text-sm uppercase tracking-wide text-emerald-600">{locale === "ua" ? "Готово" : "Готово"}</p>
        <h3 className="mt-3 text-3xl font-semibold text-[#5c2c1f]">
          {locale === "ua"
            ? "Ми зібрали для тебе персональний ритм"
            : "Мы собрали для тебя персональный ритм"}
        </h3>
        <p className="mt-2 text-base text-slate-600">
          {locale === "ua"
            ? "Усі відповіді збережені. Після підключення Google Sheets ти побачиш їх у таблиці, а поки — нижче короткий прев'ю."
            : "Все ответы сохранены. После подключения Google Sheets увидишь их в таблице, а пока — ниже превью."}
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <InsightCard
            label={locale === "ua" ? "Економія часу" : "Экономия времени"}
            value={Array.isArray(answers.timeGoal) ? answers.timeGoal[0] : (answers.timeGoal || "3h")}
            locale={locale}
          />
          <InsightCard
            label={locale === "ua" ? "Витрати" : "Траты"}
            value={Array.isArray(answers.currentSpending) ? answers.currentSpending[0] : (answers.currentSpending ?? "₴1200")}
            locale={locale}
          />
          <InsightCard
            label={locale === "ua" ? "Улюблені страви" : "Любимые блюда"}
            value={Array.isArray(answers.favoritePalette) ? answers.favoritePalette.length : 0}
            locale={locale}
          />
        </div>
        <AdminPanel results={storedResults} locale={locale} />
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white/90 p-6 shadow-xl">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-semibold text-[#b66846]">
          {locale === "ua" ? "Крок" : "Шаг"} {stepIndex + 1}/{totalSteps}
        </p>
        <div className="h-1 flex-1 rounded-full bg-slate-100 ml-4">
          <div
            className="h-1 rounded-full bg-[#de8f5f] transition-all"
            style={{ width: `${((stepIndex + 1) / totalSteps) * 100}%` }}
          />
        </div>
      </div>
      <h3 className="text-2xl font-semibold text-[#4b2c20]">{t(currentStep.title, locale)}</h3>
      {currentStep.description && (
        <p className="mt-2 text-base text-slate-600">{t(currentStep.description, locale)}</p>
      )}

      {currentStep.type === "multi" && currentStep.options && (
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {currentStep.options.map((option) => (
            <OptionCard
              key={option.value}
              option={option}
              locale={locale}
              isActive={(answers[currentStep.id] || []).includes(option.value)}
              onClick={() => toggleMulti(option.value)}
            />
          ))}
        </div>
      )}

      {currentStep.type === "single" && currentStep.options && (
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {currentStep.options.map((option) => (
            <OptionCard
              key={option.value}
              option={option}
              locale={locale}
              isActive={answers[currentStep.id] === option.value}
              onClick={() => updateAnswer(option.value)}
            />
          ))}
        </div>
      )}

      {currentStep.type === "text" && (
        <input
          type="text"
          value={answers[currentStep.id] || ""}
          onChange={(e) => updateAnswer(e.target.value)}
          placeholder={currentStep.placeholder ? t(currentStep.placeholder, locale) : ""}
          className="mt-6 w-full rounded-2xl border border-[#f0d4c2] bg-[#fff9f4] px-4 py-3 text-base focus:border-[#c77b57] focus:outline-none"
        />
      )}

      {currentStep.type === "textarea" && (
        <textarea
          value={answers[currentStep.id] || ""}
          onChange={(e) => updateAnswer(e.target.value)}
          placeholder={currentStep.placeholder ? t(currentStep.placeholder, locale) : ""}
          className="mt-6 w-full rounded-2xl border border-[#f0d4c2] bg-[#fff9f4] px-4 py-3 text-base focus:border-[#c77b57] focus:outline-none"
          rows={4}
        />
      )}

      <div className="mt-6 flex items-center gap-3">
        <button
          type="button"
          onClick={goBack}
          disabled={stepIndex === 0}
          className="rounded-full border border-[#edc9b6] px-5 py-2 text-sm font-semibold text-[#8c5338] disabled:opacity-30"
        >
          {locale === "ua" ? "Назад" : "Назад"}
        </button>
        <button
          type="button"
          onClick={goNext}
          disabled={!canProceed()}
          className="flex-1 rounded-full bg-[#8c5338] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#733b27] disabled:bg-slate-200"
        >
          {stepIndex === totalSteps - 1
            ? locale === "ua"
              ? "Показати результат"
              : "Показать результат"
            : locale === "ua"
              ? "Далі"
              : "Дальше"}
        </button>
      </div>
    </div>
  );
}

type OptionCardProps = {
  option: QuizOption;
  locale: Locale;
  isActive: boolean;
  onClick: () => void;
};

function OptionCard({ option, locale, isActive, onClick }: OptionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex flex-col rounded-2xl border px-4 py-3 text-left transition ${
        isActive ? "border-[#c77b57] bg-[#fff4ec]" : "border-[#f2e0d4] bg-white hover:border-[#e5c7b4]"
      }`}
    >
      {option.media && (
        <div className="mb-3 h-28 w-full overflow-hidden rounded-xl">
          <Image
            src={option.media}
            alt={option.value}
            width={400}
            height={200}
            className="h-full w-full object-cover"
          />
        </div>
      )}
      <span className="font-semibold text-[#4b2c20]">{t(option.label, locale)}</span>
      {option.helper && <span className="text-sm text-slate-500">{t(option.helper, locale)}</span>}
    </button>
  );
}

type InsightProps = {
  label: string;
  value: string | number | undefined;
  locale: Locale;
};

function InsightCard({ label, value, locale }: InsightProps) {
  return (
    <div className="rounded-2xl border border-[#f0d4c2] bg-white/80 p-4">
      <p className="text-xs uppercase tracking-wide text-[#b66846]">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-[#4b2c20]">{String(value || "–")}</p>
      <p className="text-xs text-slate-500">
        {locale === "ua" ? "Ці дані потраплять у підсумок" : "Эти данные попадут в итог"}
      </p>
    </div>
  );
}

type AdminProps = {
  results: QuizResult[];
  locale: Locale;
};

function AdminPanel({ results, locale }: AdminProps) {
  if (!results.length) return null;
  return (
    <div className="mt-8 rounded-2xl border border-dashed border-[#edc9b6] bg-[#fffdf9] p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-[#8c5338]">
          {locale === "ua" ? "Останні 5 проходжень" : "Последние 5 прохождений"}
        </p>
        <span className="text-xs text-slate-500">localStorage → {RESULT_KEY}</span>
      </div>
      <pre className="mt-3 max-h-72 overflow-auto rounded-xl bg-[#1f1b17] p-3 text-xs text-[#f7e4d6]">
        {JSON.stringify(results, null, 2)}
      </pre>
    </div>
  );
}
