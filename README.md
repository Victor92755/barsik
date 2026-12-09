# Капитошка — сайт магазина

Исходный HTML восстановлен из текущей версии Cloudflare Worker и сохранён в `public/index.html`.

## Архитектура
- Хостинг: Cloudflare Workers (не Pages).
- Статические файлы: `public/`.
- Обработчик: `src/worker.js`.
- Конфигурация: `wrangler.jsonc`.

## Локальный просмотр
```bash
npx wrangler dev
```

## Публикация
GitHub Actions публикует Worker при push в `main`. Добавьте секрет репозитория `CLOUDFLARE_API_TOKEN` — API-токен Cloudflare с правом редактирования Worker Scripts для аккаунта. Workflow использует существующий Worker `kapitoshka-kurgan`.

## Фотографии
Пять согласованных замен должны быть помещены в `public/images/`. До получения исходных фотографий текущие изображения не подменяются случайными заглушками.
