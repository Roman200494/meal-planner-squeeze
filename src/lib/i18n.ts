import type { LocalizedCopy, Locale } from "@/types/quiz";

export function t(copy: LocalizedCopy, locale: Locale) {
  return copy[locale];
}
