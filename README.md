# Developer Landing

Лендинг-презентация разработчика с формой обратной связи.

## Стек

| Часть    | Технологии                  |
| -------- | --------------------------- |
| Frontend | React, TypeScript, Vite     |
| Backend  | Node.js, Express, TypeScript |
| Deploy   | Docker, Docker Compose      |

## Структура проекта

```
dev-landing/
├── docker-compose.yml
├── README.md
├── backend/
│   ├── package.json
│   └── src/
│       ├── index.ts
│       └── routes/
│           ├── health.routes.ts
│           └── contact.routes.ts
└── frontend/
    ├── package.json
    ├── vite.config.ts
    └── src/
        ├── api/
        │   └── contactApi.ts
        ├── components/
        ├── types/
        │   └── contact.ts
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

## AI integration

The project includes an AI helper for the contact form. It improves the user's draft message before sending the request. The OpenAI API is called only from the backend, so the API key is not exposed in the browser.

**How it works:**
1. User types a short draft in the comment field
2. Clicks «Улучшить с AI»
3. Backend sends the text to OpenAI (gpt-4o-mini) with a system prompt
4. Improved text replaces the draft in the comment field

**Environment:**
```env
OPENAI_API_KEY=your_openai_api_key
```

Without the key, the endpoint returns a 503 — the rest of the form works normally.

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
