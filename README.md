# Julia Kupina — портфолио

Сайт-портфолио графического дизайнера: подарочные сертификаты, полиграфия, сайты.
Nuxt 4, TypeScript, Tailwind 4. Три языка: английский (`/`), русский (`/ru`), сербский (`/sr`).

- Две темы: «дерзкая» (тёмная) и «нежная», переключатель в правом нижнем углу.
- Стол с работами: карточки можно двигать, открывать крупно и переворачивать.

## Работа

```bash
npm install
npm run dev        # http://localhost:5190
npm run check      # линтер, типы, Vitest, сборка, e2e в 5 браузерах, скриншоты
```

Работы — `app/utils/works.ts` и подписи в `i18n/locales/*.ts`, картинки — `public/images/works/`.

## Скриншоты

Вид страницы охраняют эталонные скриншоты (`test/visual/`) в Chrome, Firefox, Safari, Pixel и iPhone.
Они снимаются в Docker-образе Playwright, как в CI, поэтому нужен запущенный Docker.

- `npm run test:visual` — сравнить с эталоном
- `npm run test:visual -- --update-snapshots=changed` — принять намеренное изменение вида

## Превью ссылки

Картинки, которые видны, когда ссылку присылают в Telegram, WhatsApp и соцсети, — `public/images/og/{en,ru,sr}.jpg`.
Они рисуются шрифтами сайта: `npm run og-images`. Перерисуй после правки заголовка первого экрана или подвала.

## Публикация

Push в `main` → GitHub Actions прогоняет `npm run check` и выкладывает сайт на GitHub Pages.

Один раз в репозитории на GitHub:

1. Settings → Pages → Source: **GitHub Actions**.
2. Settings → Pages → Custom domain: домен сайта, затем **Enforce HTTPS**.
   У регистратора домена: для `example.com` — A-записи на `185.199.108.153`, `185.199.109.153`,
   `185.199.110.153`, `185.199.111.153`; для `www` — CNAME на `<user>.github.io`.
3. Settings → Secrets and variables → Actions → Variables: `SITE_URL` = `https://домен` без `/` в конце.
   Из него собираются canonical, hreflang, карта сайта и адрес превью. Без него сборка падает.
