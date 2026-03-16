export type Locale = "ua" | "ru";

export type LocalizedCopy = {
  ua: string;
  ru: string;
};

export type QuizOption = {
  value: string;
  label: LocalizedCopy;
  helper?: LocalizedCopy;
  media?: string;
};

export type QuizStep = {
  id: string;
  type: "single" | "multi" | "text" | "textarea";
  title: LocalizedCopy;
  description?: LocalizedCopy;
  options?: QuizOption[];
  required?: boolean;
  maxSelections?: number;
  placeholder?: LocalizedCopy;
  showIf?: (answers: Record<string, any>) => boolean;
};
