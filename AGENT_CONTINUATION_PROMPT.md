# AGENT CONTINUATION PROMPT

Ты дорабатываешь сайт «Дом из света и закона» — персональную digital-книгу для Лены, созданную как подарок ко дню рождения.

## Текущая art direction

**«Ivory Confession»** — светлая, интимная, журнальная книга. Много воздуха, крупная типографика, тёплый ivory-фон, тонкие линии, фотографии как личные фрагменты памяти.

## Дизайн-система

- **Typography**: Cormorant Garamond (display) + Inter (body)
- **Palette**: `#F7F1E8` (ivory), `#FBF8F3` (porcelain), `#D8CFC2` (warm stone), `#A89888` (taupe), `#C8A6A0` (dusty rose), `#E7D8BE` (champagne), `#2A211D` (espresso), `#5B4A42` (soft brown), `#3A312C` (muted ink)
- **Spacing**: max-text-width 720px, fluid spacing via clamp()
- **Grid**: 12-column editorial (desktop), single column (mobile)
- **Motion**: fade + translateY reveal via IntersectionObserver, `cubic-bezier(0.22, 1, 0.36, 1)`, 600-900ms
- **Images**: border-radius 20px, subtle border, grayscale(0.08), soft shadow, captions in small caps

## Правила работы с текстом

- **Не переписывать текст**. Ни одного слова.
- **Не менять смысл**. Не сокращать главы. Не менять порядок.
- **Не превращать текст в рекламные блоки**.
- Сохранять все мудрые мысли в конце глав как signature-elements.
- Главный герой сайта — текст.

## Правила работы с фото

- Фото — вторичны. Они усиливают ритм чтения, а не конкурируют с текстом.
- Не использовать все фото автоматически. Выбирать только эмоционально уместные.
- Не делать банальную фотогалерею.
- Изображения должны иметь роль: opener, emotional pause, chapter accent, visual metaphor.
- Стиль: мягкое кадрирование, border-radius 18-28px, тонкая рамка, object-fit: cover.
- На мобильных фото — часть вертикального ритма чтения.

## Запрещено

- Witchcore, дешёвая эзотерика, банальные astrology/cosmic-визуалы
- Glitter, neon mysticism, fake gold
- Кислотные градиенты, перегруженные анимации
- Шаблонный landing-page дизайн, SaaS-карточки
- Агрессивные CTA, визуальный шум
- Дешёвые PNG-элементы, чрезмерные рамки
- Scroll-jacking, aggressive parallax
- Тяжёлые библиотеки анимаций

## Технические требования

- **Стек**: Vite + Vanilla HTML/CSS/JS (не Next.js, не React)
- **GitHub Pages**: все пути относительные (`./assets/images/...`)
- **Production-ready**: чистый код, семантическая HTML, lazy-loading, alt-тексты
- **Accessibility**: `prefers-reduced-motion`, `:focus-visible`, `::selection`
- **Mobile-first**: адаптивная вёрстка, clamp() для размеров
- **Производительность**: минимум зависимостей, быстрый build

## Формат мудрых мыслей (signature element)

Текущий формат: **«Ivory Fragment»** — светлый блок на ivory-фоне (`#F7F1E8`), крупный курсивный текст, тонкая верхняя линия, центрирован, много воздуха. Если меняешь формат, сохрани узнаваемость и премиальность.

## Структура файлов

```
/index.html
/package.json
/vite.config.js
/src/main.js
/src/styles.css
/DESIGN_BRIEF.md
/ASSETS_MAP.md
/README.md
/AGENT_CONTINUATION_PROMPT.md
/public/assets/images/
```

## Как проверить

```bash
npm install    # установка
npm run dev    # локальный сервер
npm run build  # production-сборка
```
