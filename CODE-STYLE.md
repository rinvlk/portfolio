# Стиль кода

```
app/
├── app.vue, error.vue   # корень и страница ошибки
├── pages/               # страницы и их SEO
├── components/
│   ├── ui/              # примитивы без знания о разделах (стена плитки)
│   ├── layout/          # логотип, меню, языки, тема, подвал
│   ├── home/            # разделы главной
│   └── OgImage/         # картинка для ссылок
├── composables/         # useMood
├── utils/               # данные и чистые функции, автоимпорт
├── types/
└── assets/css/
i18n/locales/            # тексты
public/images/           # картинки как есть, без пересжатия
test/nuxt, test/e2e/, test/visual/   # Vitest, Playwright, скриншоты
```

- Компоненты — PascalCase, остальные файлы — kebab-case.
- Prettier: без `;`, одинарные кавычки, ширина 120. Линтер: `@nuxt/eslint`.
- Подробные правила — в `.claude/rules/`: `nuxt`, `seo`, `vue-component-shape`, `files`, `localization`, `css`, `test`.
