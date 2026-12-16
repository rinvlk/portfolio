# julia-kupina-portfolio — agent instructions

Сайт-портфолио графического дизайнера Юлии Купиной на Nuxt 4 + TypeScript + Tailwind 4: сертификаты, полиграфия, сайты.
Три языка (EN, RU, SR), две темы («дерзкая» и «нежная»), статическая сборка на GitHub Pages.

## Правила и навыки

- `.claude/rules/<name>.md` — правила. С `paths:` правило подключается для этих файлов, без него действует всегда.
- `.claude/skills/<name>/SKILL.md` — навыки, все сторонние.

## Команды

- `npm run dev` — http://localhost:5190
- `npm run check` — lint, типы, Vitest, статическая сборка, Playwright, скриншоты
- `npm run generate` — сайт для публикации в `.output/public`, нужен `NUXT_SITE_URL` (см. `.env.example`)
- `npm run preview` — готовая сборка на http://localhost:5191
- `npm run test:visual` — сравнение со скриншотами-эталонами в Docker-образе Playwright
- `npm run og-images` — перерисовать превью для чатов в `public/images/og/`
- `npm run format` — Prettier

## Сторонние навыки

- `vue-best-practices` — vuejs-ai/skills, коммит `198f0cd`, MIT
- `nuxtjs-seo` — nuxtseo.com, от автора модулей Nuxt SEO, MIT

Главный источник стиля — `.specify/memory/DESIGN.md`: если навык спорит с ним, прав `DESIGN.md`.
Готика, хромовые заголовки, кружево и бордовый сделаны намеренно, это не слоп.
