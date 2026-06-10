# Дом на Южной

Многостраничный сайт для загородного дома «Дом на Южной» в Борисове.

Сайт переделан в многостраничный SPA:

- `/` — главная
- `/about` — о доме
- `/benefits` — преимущества
- `/gallery` — галерея
- `/prices` — цены
- `/reviews` — отзывы
- `/contacts` — контакты и карта
- `/booking` — заявка

## Запуск локально

```bash
npm install
npm run dev
```

Откройте `http://localhost:5173/`.

Если нужно проверить отправку заявок в Telegram локально, сначала создайте `.env.local` по примеру из `.env.example`.

## Production-сборка

```bash
npm run build
```

Готовые файлы появятся в `dist/`.

## Telegram-заявки

Форма на странице `/booking` отправляет заявки в Telegram через API-функцию `/api/telegram`.

Для локальной проверки создайте файл `.env.local` рядом с `package.json`:

```bash
TELEGRAM_BOT_TOKEN=токен_бота_от_BotFather
TELEGRAM_CHAT_ID=ваш_chat_id
```

На Vercel эти же переменные нужно добавить в Project Settings -> Environment Variables:

- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

После изменения переменных на Vercel сделайте новый Deploy, чтобы сайт подхватил настройки.

## Деплой на Vercel

Vercel автоматически определит Vite-проект.

- Build Command: `npm run build`
- Output Directory: `dist`

## Что заменить перед публикацией

- Проверьте актуальность Telegram-ссылки в `src/siteData.js`.
- Добавьте `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID` на Vercel.
- При необходимости обновите фото в `public/images/`.
- Проверьте финальные условия проживания, заезд/выезд и праздничные тарифы.
