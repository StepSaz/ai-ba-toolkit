# Промпт: PRD draft в user stories

Используй после ревью PRD draft. Цель - маленький набор пригодных stories, а не свалка backlog items.

---

Прочитай `context.md`, `decisions.md`, `formats.md`, PRD draft и структурированные заметки.

Создай 3-5 user stories для MVP-флоу.

Правила:
- Используй формат User Story из `formats.md`.
- Добавь acceptance criteria в Given-When-Then.
- Не выдумывай NFR на каждую story. Ссылайся на глобальное нефункциональное требование из PRD draft только когда оно напрямую влияет на acceptance criteria именно этой story. В большинстве stories NFR-ссылка не нужна.
- Не добавляй детали реализации.
- Не добавляй тест-кейсы.
- Где возможно, каждая story должна иметь самостоятельную ценность.
- Явно помечай зависимости и открытые вопросы.
- После stories сделай INVEST self-review.

**После генерации stories:** запусти source review gate перед финальным проходом BA. Проверь stories против отревьюенного PRD draft. Исправь находки, затем делай финальный проход BA.

Формат выхода:

1. `User stories`
2. `Зависимости и порядок`
3. `Открытые вопросы`
4. `INVEST self-review`

===== ВСТАВЬ PRD DRAFT НИЖЕ =====
<вставь PRD draft сюда>

===== ВСТАВЬ СТРУКТУРИРОВАННЫЕ ЗАМЕТКИ НИЖЕ =====
<вставь структурированные заметки сюда>

---
Канонический источник: [AI BA/PO Playbook](https://sazanavets.cc/toolkit/)
Автор: [Степан Сазанавец](https://sazanavets.cc/)
Больше практики AI для BA/PO: [@psyreq](https://t.me/psyreq)
