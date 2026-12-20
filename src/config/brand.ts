export const brand = {
  id: 'abilka',
  names: { ru: 'Абилка', en: 'ABility' },
  wordmarks: { ru: 'А/Билка', en: 'A/Bility' },
  marks: { ru: 'А/Б', en: 'A/B' },
  slogans: { ru: 'Прокачивай навыки аналитика.', en: 'Level up your data skills.' },
  descriptions: {
    ru: 'Персональный тренажёр аналитических навыков: повторяй, практикуйся и расти.',
    en: 'Your personal trainer for data skills. Practice, review, and level up.'
  },
  shortDescriptions: { ru: 'Прокачивай навыки аналитика.', en: 'Level up your data skills.' },
  urls: { repository: 'https://github.com/xstassy/Agents', research: 'docs/research/market-research.md' },
  metadata: { themeColor: '#f7f8fa', locale: { ru: 'ru_RU', en: 'en_US' }, version: '0.2.0' }
} as const;
export type BrandLocale = keyof typeof brand.names;
