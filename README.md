# Developer Landing

Лендинг-презентация разработчика с формой обратной связи.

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

## Environment variables

Backend requires a `.env` file in `backend/`:

```env
# SMTP for contact form emails
SMTP_HOST=smtp.yandex.ru
SMTP_PORT=587
SMTP_USER=your@email.com
SMTP_PASS=your-app-password
CONTACT_TO=owner@email.com

# DeepSeek API for AI assistant
DEEPSEEK_API_KEY=sk-your-deepseek-key
```

## Contact form implementation

- **Validation**: shared Zod schema (`backend/src/shared/contactSchema.ts`) used by both frontend and backend — ensures consistent validation rules. Frontend uses `@hookform/resolvers/zod` with `react-hook-form`.
- **Fields**: name, phone (optional, digits only), email (required), comment
- **UX**: errors shown on blur for most fields, on-change for phone format validation. AI helper button placed under comment field.
- **Backend**: Express route with Zod `safeParse`, Nodemailer sends email to owner and confirmation to user.

## AI integration

The contact form includes an AI helper that improves draft messages before submission.

1. User types a short draft in the comment field
2. Clicks «Улучшить с AI»
3. Backend sends the text to DeepSeek API (`deepseek-chat`) with a system prompt
4. Improved text replaces the draft
5. Irrelevant queries (jokes, games, spam) are detected and rejected with 422

The API key is used only on the backend — never exposed to the browser.

### What was done with AI vs manually

**AI-assisted (copilot/chat tools used to speed up boilerplate and drafts):**
- Initial project scaffolding and boilerplate
- CSS base styles and layout structure
- Zod schema outlines and validation logic patterns
- Draft text generation for landing content sections

**Manually reviewed, corrected or rewritten:**
- All project section texts (hero, stack, cases, contacts) — rewritten to match real experience
- Contact form validation logic — migrated from hand-written to shared Zod + react-hook-form
- AI assistant endpoint — DeepSeek integration, irrelevance filter, error handling
- SMTP/Nodemailer configuration and diagnostics
- Project structure decisions (shared schema placement, alias setup, splitting backend routes)
- SVG illustrations for project cards
- Every commit message and README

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
