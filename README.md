# Дом из света и закона

Персональная digital-книга для Лены. Премиальный одностраничный editorial-сайт, созданный как подарок ко дню рождения.

## Стек

- **Vite** — сборщик (требуется Node.js)
- **Vanilla HTML/CSS/JS** — без фреймворков
- **Google Fonts**: Cormorant Garamond + Inter

## Требования

- **Node.js** (v18+) — для сборки через Vite
- Либо любой HTTP-сервер для статической раздачи

## Установка и запуск

```bash
# 1. Установить зависимости
npm install

# 2. Запустить локально
npm run dev

# 3. Собрать production-сборку
npm run build

# 4. Предпросмотр сборки
npm run preview
```

## Публикация на GitHub Pages

### Если репозиторий — корневой домен (username.github.io)

```bash
npm run build
cd dist
git init
git add -A
git commit -m "deploy"
git push -f https://github.com/username/username.github.io.git main
```

### Быстрый просмотр без сборки

Просто открой `index.html` через любой локальный HTTP-сервер:

```bash
# Python
python -m http.server 8080

# npx (если есть Node.js)
npx serve .
```

### Если репозиторий — проект (username.github.io/repo-name)

1. В `vite.config.js` base нужно заменить на `'/repo-name/'`
2. Собрать: `npm run build`
3. Залить папку `dist` на GitHub Pages через Actions или вручную:

```bash
npm run build
npx gh-pages -d dist
```

Либо настроить деплой через GitHub Actions (см. [Vite Guide: GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages)).

## Структура проекта

```
site/
├── index.html              — основной HTML
├── package.json            — зависимости
├── vite.config.js          — конфигурация Vite
├── DESIGN_BRIEF.md         — дизайн-документация
├── ASSETS_MAP.md           — карта изображений
├── AGENT_CONTINUATION_PROMPT.md — промт для доработки
├── README.md               — этот файл
├── src/
│   ├── main.js             — JS (навигация, анимации, прогресс)
│   └── styles.css          — вся стилизация
└── public/
    └── assets/
        └── images/         — изображения (13 файлов)
```

## Важно

- Не используйте абсолютные пути. Все ассеты подключаются относительными путями (`./assets/images/...`).
- Текст из книги сохранён полностью, без изменений смысла.
- Дизайн: «Ivory Confession» — светлый, editorial, с акцентом на текст.
