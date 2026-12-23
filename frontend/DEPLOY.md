# Публикация сайта Balqantau

Сайт — React-приложение со статическими файлами и API каталога на Cloudflare Worker. Исходный код остаётся в GitHub, сборка создаёт папку `frontend/dist`.

## Cloudflare Workers Builds

Подходит, если Cloudflare запускает `npx wrangler preview`, как в логах сборки. В `frontend/wrangler.jsonc` уже указаны статические файлы из `dist` и обязательный блок `previews`.

В настройках Worker задайте:

- Root directory: `frontend`
- Build command: `npm run build`
- Preview deploy command: `npx wrangler preview`
- Production deploy command: `npx wrangler deploy`

Команда `wrangler preview` создаёт адрес для просмотра изменений; постоянный production-адрес публикует `wrangler deploy`. После изменения настроек запустите сборку заново.

Для Google Sheets опубликуйте лист как CSV и задайте Worker variable `GOOGLE_SHEETS_CSV_URL` со ссылкой CSV (Settings → Variables and Secrets). Worker читает её только на сервере, а `/api/products` кэширует ответ на 5 минут. Если переменная не задана или таблица недоступна, API отдаёт встроенный каталог.

## Cloudflare Workers Builds

Подходит, если Cloudflare запускает `npx wrangler preview`, как в логах сборки. В `frontend/wrangler.jsonc` указаны статические файлы из `dist` и обязательный блок `previews`.

В настройках Worker задайте:

- Root directory: `frontend`
- Build command: `npm run build`
- Preview deploy command: `npx wrangler preview`
- Production deploy command: `npx wrangler deploy`

Команда `wrangler preview` создаёт адрес для просмотра изменений; постоянный production-адрес публикует `wrangler deploy`. После изменения настроек запустите сборку заново.

## Вариант через Cloudflare Pages

1. В Cloudflare откройте **Workers & Pages → Create application → Pages → Connect to Git** и выберите репозиторий `MAGI-System`.
2. Укажите production branch `main`.
3. В настройках сборки укажите:
   - Root directory: `frontend`
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Интеграция `/api/products` рассчитана на Cloudflare Worker из раздела выше; для Pages потребуется отдельная Pages Function. На Pages без функции фронтенд сохранит встроенный каталог.
5. Запустите первое production-развёртывание. Cloudflare выдаст адрес вида `имя.pages.dev`.

## Свой домен

Домен покупать необязательно: адрес `*.pages.dev` уже работает. Для короткого адреса бренда купите свободный домен у регистратора, затем в Cloudflare Pages откройте **Custom domains → Set up a domain** и следуйте подсказкам. Если DNS обслуживается у другого регистратора, добавьте там записи, которые покажет Cloudflare. После подключения хостинг сам выдаёт HTTPS.

При каждом push в production branch Cloudflare Pages заново соберёт и опубликует сайт. Сам домен можно оставить у текущего регистратора и направить только DNS на выбранный хостинг.
