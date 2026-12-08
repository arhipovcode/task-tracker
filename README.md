# Task Tracker (Mini-Linear)

Учебный таск-трекер в духе Linear: доска задач, список, командная палитра, оптимистичные обновления. Проект нужен для практики React на уровне senior: от настройки инструментов и CI до производительности, доступности и миграции на Next.js.

## Статус

Основа проекта готова: Vite, TypeScript в строгом режиме, ESLint, Prettier, Vitest и git-хуки. Само приложение пока заглушка с заголовком. Дальше по плану: CI, данные и мок-API, доска задач.
Демо: https://task-tracker.arhipovmia.workers.dev

## Стек

- React 19 и TypeScript (strict)
- Vite 8
- ESLint (typescript-eslint, react-hooks) и Prettier
- Vitest и Testing Library
- husky и lint-staged: проверки перед коммитом и перед отправкой в GitHub

Установлены и будут подключены по плану: React Router (маршруты), TanStack Query (серверное состояние), Zustand (клиентское состояние), React Hook Form и Zod (формы и схемы), MSW (мок-API).

## Быстрый старт

Нужны Node.js 22 (подойдёт 20.19 и новее) и npm. Если установлен nvm, выполни `nvm use`: версия берётся из `.nvmrc`. На неподходящей версии `npm install` остановится с ошибкой.

```bash
git clone <адрес-репозитория>
cd task-tracker
npm install
npm run dev
```

Приложение откроется на http://localhost:5173.

## Скрипты

- `npm run dev`: сервер разработки с HMR
- `npm run build`: проверка типов и сборка в `dist/`
- `npm run preview`: локальный просмотр собранной версии
- `npm run lint`: ESLint
- `npm run typecheck`: проверка типов (`tsc -b`)
- `npm test`: Vitest в режиме наблюдения
- `npm run test:run`: разовый запуск тестов, его же вызывает CI
- `npm run format`: форматирование Prettier
- `npm run format:check`: проверка форматирования без изменений

Полная проверка перед pull request:

```bash
npm run lint && npm run format:check && npm run typecheck && npm run test:run && npm run build
```

## Структура

```text
src/
  App.tsx          корневой компонент
  main.tsx         точка входа
  test/setup.ts    настройка тестов: jest-dom и очистка после каждого теста
```

По мере роста проекта появятся папки `app/` (роутер и провайдеры), `features/` (код по функциональным областям), `shared/` (общие компоненты и утилиты) и `mocks/` (MSW).

## Соглашения

- Алиас `@` указывает на `src`: `import { x } from '@/shared/lib/x'`.
- Тесты лежат рядом с кодом: `Component.tsx` и `Component.test.tsx`. Сквозные тесты Playwright будут в папке `e2e/`.
- Код форматирует Prettier: одинарные кавычки, без точек с запятой.
- Git-хуки (husky) ставятся сами после `npm install`:
  - перед коммитом (`pre-commit`) lint-staged запускает ESLint и Prettier по изменённым файлам;
  - перед `git push` (`pre-push`) выполняются `npm run typecheck` и `npm run test:run`.
  - если проверка не проходит, коммит или отправка отменяются; те же проверки повторяет CI.
- Менеджер пакетов один, npm. Файл `package-lock.json` коммитится, в CI зависимости ставятся командой `npm ci`.
- Изменения попадают в `main` через pull request из веток вида `feat/...`, `fix/...`, `chore/...`.

## План работ

- [x] Настройка проекта: Vite, TypeScript strict, ESLint, Prettier, Vitest, husky
- [ ] CI в GitHub Actions, защита ветки `main`, деплой с превью
- [ ] Данные: схемы Zod, мок-API на MSW, список задач на TanStack Query
- [ ] Доска, создание задачи, тесты компонентов и e2e
- [ ] Drag-and-drop, оптимистичные обновления, виртуализация, фильтры в адресе
- [ ] Командная палитра, доступность, дизайн-система и Storybook
- [ ] Роли и права, обработка ошибок, мониторинг
- [ ] Realtime, редактор с упоминаниями, undo и redo
- [ ] Бюджет бандла, миграция на Next.js, офлайн-режим и локализация
