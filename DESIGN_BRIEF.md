# DESIGN BRIEF — «Дом из света и закона»

## 1. Анализ текста

### Emotional Arc
Книга построена как эмоциональная дуга от света имени через дом, профессию, любовь, дружбу, внутреннюю силу — к принятию себя и новому этапу. Тон: нежный, уважительный, взрослый, без инфантильности. Ощущение: тёплое зеркало, а не анализ.

### Themes
- Свет, имя, идентичность
- Дом как состояние, а не место
- Руки как язык заботы (медицина)
- Молодость и солнце (студенчество)
- Любовь как повседневность
- Маленькие радости (Лаки)
- Внутренний закон и зрелая сила
- Барс — тихая достоинственность
- Лесная женственность
- Кристаллы — символы ясности
- Новый год жизни
- Письмо от подруг — финальное принятие

### Chapter Structure
1. **Имя, в котором есть свет** — нумерология, имя, свет
2. **Дом, который ты носишь внутри** — Рак, семья, ESFJ
3. **Руки, которые лечат** — медицина, массаж, призвание
4. **Студенческое солнце** — танцы, вожатство, радость
5. **Любовь, в которой можно быть собой** — Стас, отношения
6. **Лаки и маленькие радости жизни** — собака, уют
7. **Внутренний закон** — 8, ответственность, сила
8. **Барс под мягким светом** — тотем, границы, достоинство
9. **Лесной типаж** — эстетика, стиль, soft beauty
10. **Кристаллы твоего света** — горный хрусталь, амазонит, розовый кварц
11. **Твой новый год жизни** — поздравление, напутствие
12. **Письмо от подруг** — финальное письмо

### Мудрые мысли (Signature Elements)
Каждая глава завершается wisdom-moment. Все выписаны и будут оформлены как единый editorial-мотив.

### Pull Quotes
Выбраны ключевые фразы для акцентов (см. разметку в HTML).

---

## 2. Art Directions

### Direction A: «Ivory Confession» (выбран)
**UX Feeling**: Интимный journal, дорогой блокнот, личный подарок.
**Typography**: Cormorant Garamond (display) + Inter (body).
**Layout**: Асимметричная editorial-сетка, много воздуха, широкие поля.
**Palette**: Ivory, porcelain, warm stone, taupe, dusty rose, espresso.
**Decorative Language**: Тонкие линии, номера глав как editorial-заголовки, минимум декора.
**Chapter Transitions**: Fade + мягкий vertical rhythm.
**Image System**: Фото как личные фрагменты памяти, разный масштаб, мягкие углы.
**Mobile**: Одна колонка, адаптивный rhythm, компактная навигация.
**Luxury Cues**: Whitespace, крупная типографика, paper-текстура, тонкие разделители.
**Почему подходит**: Текст — интимный, личный. Этот стиль не конкурирует с ним, а усиливает.

### Direction B: «Soft Animal / Stone Archetypes»
**UX Feeling**: Символическая глубина, природные мотивы.
**Typography**: Playfair Display + Manrope.
**Layout**: Более свободная композиция, врезки.
**Palette**: Добавлены серо-зелёные, хвойные оттенки.
**Decorative Language**: Минеральные и растительные акценты.
**Не выбран**: Перегружает текст символизмом, снижает читаемость.

### Direction C: «Vogue Psychology Journal»
**UX Feeling**: Плотный журнальный ритм, высокая editorial-драматургия.
**Typography**: Fraunces + Inter.
**Layout**: Асимметричные развороты, плотная сетка.
**Palette**: Контрастная, более графичная.
**Не выбран**: Слишком холодно для такого тёплого текста.

---

## 3. Выбор концепции

Выбрана **«Ivory Confession»**.

**Почему:**
- Текст — главный герой. Этот стиль ставит текст в центр.
- Ощущение личного подарка, а не журнального артефакта.
- Тёплая палитра совпадает с тоном книги.
- Whitespace + крупная типографика = премиум-чтение.
- Фото — эмоциональные акценты, а не галерея.

---

## 4. Narrative Scroll Map

1. **Cover** — full-viewport, заголовок, подзаголовок, opener photo
2. **Как читать** — короткая секция-инструкция
3. **Глава 1** — имя + фото (портрет)
4. **Emotional Pause** — pull quote
5. **Глава 2** — дом + фото семьи/сестры
6. **Глава 3** — руки + фото медицинское
7. **Emotional Pause** — pull quote
8. **Глава 4** — студенчество + фото танцы/вожатство
9. **Глава 5** — любовь + фото со Стасом
10. **Глава 6** — Лаки + фото Лаки
11. **Emotional Pause** — pull quote
12. **Глава 7** — внутренний закон (без фото, текст)
13. **Глава 8** — барс + портрет Лены
14. **Глава 9** — лесной типаж (без фото)
15. **Глава 10** — кристаллы (декоративно)
16. **Глава 11** — новый год (без фото)
17. **Emotional Pause** — pull quote
18. **Глава 12** — письмо + групповое фото
19. **Closing** — финальный разворот

---

## 5. Design System

### Typography
- **Display**: `Cormorant Garamond` — заголовки, cover, pull quotes
- **Body**: `Inter` — основной текст, навигация, подписи
- Размеры через `clamp()` для fluid typography

### Palette (CSS Variables)
```css
--color-ivory: #F7F1E8;
--color-porcelain: #FBF8F3;
--color-warm-stone: #D8CFC2;
--color-taupe: #A89888;
--color-dusty-rose: #C8A6A0;
--color-champagne: #E7D8BE;
--color-espresso: #2A211D;
--color-soft-brown: #5B4A42;
--color-muted-ink: #3A312C;
```

### Spacing
- Body max-width: 720px
- Vertical rhythm: `clamp(3rem, 6vw, 8rem)` между главами
- Padding: `clamp(1.5rem, 4vw, 4rem)`

### Grid
- 12-column editorial grid (desktop)
- Single column (mobile)
- Text column: 6-8 cols centered or offset

### Section Rhythm
- Cover: 100vh
- Chapters: variable height
- Emotional pauses: 40-60vh

### Signature Element (Мудрые мысли)
Формат: **«Ivory Fragment»** — светлый блок на ivory-фоне, крупный курсивный текст, тонкая верхняя линия, центрирован, много воздуха.

### Image Styling
- `border-radius: 20px`
- `object-fit: cover`
- Soft shadow
- Subtle border: 1px solid rgba(168, 152, 136, 0.2)
- `filter: grayscale(0.1) contrast(0.95)`
- Captions: small, muted, uppercase

### Motion
- IntersectionObserver + CSS transitions
- `cubic-bezier(0.22, 1, 0.36, 1)`
- Duration: 600-900ms
- `prefers-reduced-motion` respect

### Navigation
- Sticky top progress bar (thin line)
- Floating chapter dots (desktop right)
- Mobile: compact bottom nav

### Accessibility
- Semantic HTML
- Alt texts
- Focus styles
- Font size readability
- Sufficient contrast
