# Developer Landing

Лендинг-презентация разработчика с формой обратной связи.

## Ветки и деплой

- **`main`** — продакшн, с него Vercel деплоит фронтенд и serverless API.
- Демо: https://dev-landing-pearl.vercel.app/
- **`dev`** — рабочая ветка для локальной разработки. Мёржится в `main` когда готово.

## Стек

| Часть    | Технологии                                     |
| -------- | ---------------------------------------------- |
| Frontend | React 18, TypeScript, Vite, react-hook-form, Zod |
| Backend  | Node.js, Express, TypeScript, Nodemailer, Zod   |
| AI       | DeepSeek API (deepseek-chat), OpenAI SDK        |
| Deploy   | Docker, Docker Compose                          |

## Структура проекта

```
dev-landing/
├── docker-compose.yml
├── README.md
├── backend/
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── index.ts
│       ├── routes/
│       │   ├── health.routes.ts
│       │   ├── contact.routes.ts
│       │   └── assistant.routes.ts
│       ├── schemas/
│       │   ├── contact.schema.ts
│       │   └── assistant.schema.ts
│       ├── shared/
│       │   └── contactSchema.ts          ← shared with frontend via alias
│       ├── services/
│       │   └── ai.service.ts
│       └── mail/
│           └── mail.service.ts
└── frontend/
    ├── package.json
    ├── vite.config.ts
    ├── tsconfig.json
    └── src/
        ├── api/
        │   └── contactApi.ts
        ├── components/
        │   ├── ContactForm.tsx
        │   └── InfoCard.tsx
        ├── data/
        │   └── landingContent.ts        ← all strings/constants
        ├── types/
        │   └── contact.ts               ← re-exports from shared schema
        ├── App.tsx
        ├── main.tsx
        └── index.css
```

## Запуск проекта

```bash
docker-compose up --build
```

| Сервис       | URL                              |
| ------------ | -------------------------------- |
| Frontend     | http://localhost:5173            |
| Backend API  | http://localhost:3001            |
| Health check | http://localhost:3001/api/health |

## Локальный запуск

**Backend:**
```bash
cd backend
npm install
npm run dev          # http://localhost:3001
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev          # http://localhost:5173
```

## Переменные окружения

Бэкенду нужен `.env` файл в `backend/`:

```env
# SMTP для отправки писем из формы обратной связи
SMTP_HOST=smtp.yandex.ru
SMTP_PORT=587
SMTP_USER=your@email.com
SMTP_PASS=пароль-приложения
CONTACT_TO=owner@email.com

# DeepSeek API для AI-помощника
DEEPSEEK_API_KEY=sk-твой-ключ
```

## Как реализована форма обратной связи

- **Валидация**: общая Zod-схема (`backend/src/shared/contactSchema.ts`) используется и фронтендом, и бэкендом — правила валидации не расходятся. Фронтенд использует `@hookform/resolvers/zod` вместе с `react-hook-form`.
- **Поля**: имя, телефон (необязательное, только цифры), email (обязательное), комментарий
- **UX**: ошибки показываются при потере фокуса для большинства полей, для телефона — сразу при вводе. Кнопка AI-помощника под полем комментария.
- **Бэкенд**: Express-роут с `safeParse` от Zod, Nodemailer отправляет письмо владельцу и копию пользователю.

## AI-интеграция

В форме обратной связи есть AI-помощник, который улучшает черновик сообщения перед отправкой.

1. Пользователь пишет короткий черновик в поле комментария
2. Нажимает «Улучшить с AI»
3. Бэкенд отправляет текст в DeepSeek API (`deepseek-chat`) с системным промтом
4. Улучшенный текст подставляется обратно в поле
5. Нерелевантные запросы (шутки, игры, спам) определяются и отклоняются с кодом 422

API-ключ используется только на бэкенде — в браузер не попадает.

### Что делалось с помощью AI, а что вручную

**С помощью AI (copilot/чат-инструменты для ускорения бойлерплейта и драфтов):**
- Первичное scaffolding проекта и boilerplate
- CSS-стили и структура лейаута
- Контуры Zod-схем и логика валидации
- Черновики текстов для секций лендинга

**Проверено, исправлено или переписано вручную:**
- Все тексты секций (hero, стек, кейсы, контакты) — переписаны под реальный опыт
- Валидация формы — миграция с ручной на общую Zod + react-hook-form
- AI-эндпоинт — интеграция с DeepSeek, фильтр нерелевантных запросов, обработка ошибок
- SMTP/Nodemailer — настройка и диагностика
- Архитектурные решения (размещение общей схемы, алиасы, разделение бэкенд-роутов)
- SVG-иллюстрации для карточек проектов
- Все коммиты и README

<details>
<summary>Тестовое задание</summary>

## Задача
Сделать небольшой лендинг-презентацию себя как разработчика.
Нам важно увидеть:
- как вы пишете frontend
- как работаете с API
- как используете AI-инструменты
- как организуете проект

## Что должно быть
1. **Информация о себе**: стек, опыт, направления разработки
2. **Как вы работаете**: подход к задачам, как используете AI в работе
3. **Кейсы / опыт**: реальные или учебные проекты, что делали лично
4. **Контакты**

## Форма обратной связи
- Поля: имя, телефон, email, комментарий
- После отправки: письмо владельцу, копия пользователю, обработка ошибок и успешной отправки

## Требования к реализации
- JS/TS, HTML, SCSS/CSS
- Адаптивность, аккуратная структура проекта, валидная верстка
- Обработка ошибок, loading/success/error состояния

## API часть
Минимальная backend/API часть для формы (PHP/Symfony/Node.js/serverless/аналог).

## Дополнительно
Плюс: AI-интеграция (генерация текста, AI helper, AI summary, OpenAI API, tool calling). Сложность не важна, важен подход.

## Что предоставить
- GitHub репозиторий
- Ссылка на деплой
- README (как запустить, стек, как реализована форма, AI-инструменты, что делалось с ИИ, что исправлялось вручную)

## Критерии оценки
- Качество frontend
- Понимание API
- Структура проекта
- Использование AI-инструментов
- Самостоятельность
- Адекватность решений
- Умение объяснить свои решения

> Важно: красивый frontend без логики — не засчитывается. Рабочая форма без нормального frontend — тоже. Нужен полный цикл: frontend → API → обработка ошибок → результат.

</details>
