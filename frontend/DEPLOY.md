# Публикация сайта Balqantau

Сайт — статическое React-приложение. Для работы каталога и отправки заказа в WhatsApp отдельный сервер не требуется. Исходный код остаётся в GitHub, а хостинг собирает папку `frontend`.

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
4. Если каталог подключён к Google Sheets, добавьте переменную `VITE_CATALOG_CSV_URL` со ссылкой CSV. Если переменная не задана, сайт использует каталог из проекта.
5. Запустите первое production-развёртывание. Cloudflare выдаст адрес вида `имя.pages.dev`.

## Свой домен

Домен покупать необязательно: адрес `*.pages.dev` уже работает. Для короткого адреса бренда купите свободный домен у регистратора, затем в Cloudflare Pages откройте **Custom domains → Set up a domain** и следуйте подсказкам. Если DNS обслуживается у другого регистратора, добавьте там записи, которые покажет Cloudflare. После подключения хостинг сам выдаёт HTTPS.

При каждом push в production branch Cloudflare Pages заново соберёт и опубликует сайт. Сам домен можно оставить у текущего регистратора и направить только DNS на выбранный хостинг.
