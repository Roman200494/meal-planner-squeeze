import type { QuizStep } from "@/types/quiz";

export const storyQuizSteps: QuizStep[] = [
  {
    id: "morningMood",
    type: "single",
    title: { ua: "Твій ранок виглядає як...", ru: "Твоё утро похоже на..." },
    options: [
      { value: "rush", label: { ua: "Швидкий капучино і побігла", ru: "Быстрый капучино и побежала" } },
      { value: "slow", label: { ua: "Релакс і сніданок за столом", ru: "Релакс и завтрак за столом" } },
      { value: "family", label: { ua: "Буджу всіх та збираю ланчі", ru: "Бужу всех и собираю ланчи" } },
    ],
  },
  {
    id: "midday",
    type: "multi",
    title: { ua: "Опівдні найчастіше...", ru: "Днём чаще всего..." },
    options: [
      { value: "office", label: { ua: "Їм щось в офісі", ru: "Ем что-то в офисе" } },
      { value: "home", label: { ua: "Повертаюсь додому", ru: "Возвращаюсь домой" } },
      { value: "skip", label: { ua: "Пропускаю/перекус", ru: "Пропускаю/перекус" } },
    ],
  },
  {
    id: "evening",
    type: "single",
    title: { ua: "Вечір — це", ru: "Вечер — это" },
    options: [
      { value: "family", label: { ua: "Сімейний стіл", ru: "Семейный стол" } },
      { value: "meTime", label: { ua: "Час для себе", ru: "Время для себя" } },
      { value: "events", label: { ua: "Зустрічі/події", ru: "Встречи/события" } },
    ],
  },
  {
    id: "feelings",
    type: "multi",
    title: { ua: "Що хочеш відчути завдяки плану?", ru: "Что хочешь почувствовать благодаря плану?" },
    options: [
      { value: "calm", label: { ua: "Спокій, що все під контролем", ru: "Спокойствие, что всё под контролем" } },
      { value: "joy", label: { ua: "Радість від смачної їжі", ru: "Радость от вкусной еды" } },
      { value: "freedom", label: { ua: "Більше свободи", ru: "Больше свободы" } },
    ],
  },
  {
    id: "budgetRange",
    type: "single",
    required: true,
    title: { ua: "Який бюджет готова інвестувати?", ru: "Какой бюджет готова инвестировать?" },
    options: [
      { value: "0-100", label: { ua: "0–100 грн/місяць", ru: "0–100 грн/месяц" } },
      { value: "100-300", label: { ua: "100–300 грн", ru: "100–300 грн" } },
      { value: "300-500", label: { ua: "300–500 грн", ru: "300–500 грн" } },
      { value: "500-1000", label: { ua: "500–1000 грн", ru: "500–1000 грн" } },
      { value: "1000+", label: { ua: "1000+ грн", ru: "1000+ грн" } },
    ],
  },
  {
    id: "treat",
    type: "single",
    title: { ua: "Солодке — це...?", ru: "Сладкое — это...?" },
    options: [
      { value: "must", label: { ua: "Щоденний ритуал", ru: "Ежедневный ритуал" } },
      { value: "weekend", label: { ua: "Лише на вихідні", ru: "Только на выходных" } },
      { value: "rare", label: { ua: "Не тягне", ru: "Не тянет" } },
    ],
  },
  {
    id: "market",
    type: "single",
    title: { ua: "Де любиш закуповуватися?", ru: "Где любишь закупаться?" },
    options: [
      { value: "farmers", label: { ua: "Фермерські ринки", ru: "Фермерские рынки" } },
      { value: "supermarket", label: { ua: "Супермаркет біля дому", ru: "Супермаркет рядом" } },
      { value: "online", label: { ua: "Онлайн-доставка", ru: "Онлайн-доставка" } },
    ],
  },
  {
    id: "joy",
    type: "multi",
    title: { ua: "Що приносить найбільше радості на кухні?", ru: "Что приносит радость на кухне?" },
    options: [
      { value: "aroma", label: { ua: "Запах свіжої випічки", ru: "Запах свежей выпечки" } },
      { value: "colors", label: { ua: "Яскраві тарілки", ru: "Яркие тарелки" } },
      { value: "silence", label: { ua: "Тиша й медитація", ru: "Тишина и медитация" } },
    ],
  },
  {
    id: "painPoints",
    type: "multi",
    title: { ua: "Що заважає жити смачно зараз?", ru: "Что мешает жить вкусно сейчас?" },
    options: [
      { value: "time", label: { ua: "Немає часу планувати", ru: "Нет времени планировать" } },
      { value: "ideas", label: { ua: "Немає ідей", ru: "Нет идей" } },
      { value: "money", label: { ua: "Занадто дорого виходить", ru: "Слишком дорого выходит" } },
      { value: "energy", label: { ua: "Немає сил після роботи", ru: "Нет сил после работы" } },
    ],
  },
  {
    id: "priorities",
    type: "multi",
    title: { ua: "Які три речі хочеш контролювати?", ru: "Какие три вещи хочешь контролировать?" },
    options: [
      { value: "shape", label: { ua: "Фігуру", ru: "Фигуру" } },
      { value: "time", label: { ua: "Час", ru: "Время" } },
      { value: "money", label: { ua: "Бюджет", ru: "Бюджет" } },
      { value: "joy", label: { ua: "Радість від їжі", ru: "Радость от еды" } },
    ],
  },
  {
    id: "soundtrack",
    type: "single",
    title: { ua: "Який саундтрек у твоєї кухні?", ru: "Какой саундтрек у твоей кухни?" },
    options: [
      { value: "jazz", label: { ua: "Джазові плейлисти", ru: "Джазовые плейлисты" } },
      { value: "podcast", label: { ua: "Подкасти/аудіокниги", ru: "Подкасты/аудиокниги" } },
      { value: "silence", label: { ua: "Тиша", ru: "Тишина" } },
    ],
  },
  {
    id: "weekend",
    type: "single",
    title: { ua: "Вихідні — це про...", ru: "Выходные — это про..." },
    options: [
      { value: "friends", label: { ua: "Друзі та довгі вечері", ru: "Друзья и долгие ужины" } },
      { value: "nature", label: { ua: "Втекти на природу", ru: "Сбежать на природу" } },
      { value: "rest", label: { ua: "Відпочити вдома", ru: "Отдохнуть дома" } },
    ],
  },
  {
    id: "kitchenMood",
    type: "multi",
    title: { ua: "Яка атмосфера тобі близька?", ru: "Какая атмосфера тебе близка?" },
    options: [
      { value: "minimal", label: { ua: "Спокійний мінімалізм", ru: "Спокойный минимализм" } },
      { value: "boho", label: { ua: "Затишний boho", ru: "Уютный boho" } },
      { value: "modern", label: { ua: "Сучасний loft", ru: "Современный loft" } },
    ],
  },
  {
    id: "support",
    type: "multi",
    title: { ua: "Що допоможе тримати ритм?", ru: "Что поможет держать ритм?" },
    options: [
      { value: "reminders", label: { ua: "Нагадування", ru: "Напоминания" } },
      { value: "lists", label: { ua: "Готові списки покупок", ru: "Готовые списки покупок" } },
      { value: "voice", label: { ua: "Голосові підказки", ru: "Голосовые подсказки" } },
    ],
  },
  {
    id: "wishlist",
    type: "textarea",
    title: { ua: "Твій ідеальний тиждень — опиши трьома реченнями", ru: "Опиши идеальную неделю в трёх фразах" },
    placeholder: { ua: "Хочу...", ru: "Хочу..." },
  },
  {
    id: "telegram",
    type: "text",
    required: true,
    title: { ua: "Telegram, куди відправити історію", ru: "Telegram, куда отправить историю" },
    placeholder: { ua: "@username", ru: "@username" },
  },
];
