# Правила проекта

## Взаимодействие и hover
- Никогда не использовать эффект приподнятия элемента при наведении (translateY / «подъём») — нигде.
- Если элемент не кликабельный, у него не должно быть никаких hover-эффектов.

## Типографика
- Не использовать длинные тире «—». Всегда заменять их на короткие «–».

## Иконки
- Не использовать текстовый символ стрелки «→». Всегда заменять его на иконку-стрелку (inline SVG), например:
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="width:1.2rem;height:1.2rem;vertical-align:-.1em;"><path d="M5 12h13"/><path d="M12 5l7 7-7 7"/></svg>`
- Иконки категорий (A, B, C, D, E) всегда брать те же, что на странице «Услуги и цены»: `главная/images/cat-a-icon.png`, `cat-b-icon.png`, `cat-c-icon.png`, `cat-d-icon.png`, `cat-e-icon.png` (img внутри `.cat-badge`, `style="width:100%;height:100%;object-fit:contain;display:block;"`).
