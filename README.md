# LimitKit Monorepo

Этот монорепозиторий использует Turborepo для управления пакетами и приложениями.

## Структура проекта

### Приложения и пакеты

- `apps/demo`: демонстрационное [Next.js](https://nextjs.org/) приложение
- `packages/limitkit`: основная библиотека компонентов React
- `packages/oxlint-config`: конфигурации для линтинга (oxlint и ESLint для обратной совместимости)
- `packages/typescript-config`: общие конфигурации `tsconfig.json`

Каждый пакет и приложение на 100% использует [TypeScript](https://www.typescriptlang.org/).

### Инструменты

В этом монорепозитории уже настроены следующие инструменты:

- [TypeScript](https://www.typescriptlang.org/) для статической типизации
- [Oxlint](https://oxc.rs/) для быстрой проверки кода (основной линтер)
- [ESLint](https://eslint.org/) для обратной совместимости
- [Prettier](https://prettier.io) для форматирования кода
- [Turborepo](https://turbo.build/) для управления задачами

## Начало работы

### Установка зависимостей

```bash
bun install
```

### Разработка

Запуск всех приложений в режиме разработки:

```bash
bun run dev
```

Запуск конкретного приложения:

```bash
bun run dev --filter=demo
```

### Сборка

Сборка всех пакетов и приложений:

```bash
bun run build
```

Сборка конкретного пакета:

```bash
bun run build --filter=demo
```

### Проверка кода

Запуск линтинга (используется oxlint):

```bash
bun run lint
```

Запуск линтинга с автоисправлением:

```bash
bun run lint:fix
```

Проверка типов TypeScript:

```bash
bun run check-types
```

Форматирование кода с помощью Prettier:

```bash
bun run format
```

## Конфигурация линтинга

Проект использует `@limitkit/oxlint-config` для конфигурации линтинга. Oxlint - это быстрый линтер на Rust, который работает в 50-100 раз быстрее ESLint.

### Использование oxlint

1. Добавьте зависимость в ваш проект:

```json
{
  "devDependencies": {
    "@limitkit/oxlint-config": "*",
    "oxlint": "^0.15.0"
  }
}
```

2. Создайте файл конфигурации `oxlint.config.js`:

```javascript
import { config } from "@limitkit/oxlint-config/oxlint-next";

export default config;
```

3. Добавьте скрипты в `package.json`:

```json
{
  "scripts": {
    "lint": "oxlint",
    "lint:fix": "oxlint --fix"
  }
}
```

### Доступные конфигурации

- `@limitkit/oxlint-config/oxlint-base` - базовая конфигурация
- `@limitkit/oxlint-config/oxlint-next` - для Next.js проектов
- `@limitkit/oxlint-config/oxlint-react` - для React проектов

Для обратной совместимости также доступны ESLint конфигурации:

- `@limitkit/oxlint-config/base` - базовая ESLint конфигурация
- `@limitkit/oxlint-config/next-js` - для Next.js проектов
- `@limitkit/oxlint-config/react-internal` - для React проектов

## Удаленное кэширование

> [!TIP]
> Vercel Remote Cache бесплатен для всех планов. Начните работу на [vercel.com](https://vercel.com/signup?utm_source=remote-cache-sdk&utm_campaign=free_remote_cache).

Turborepo может использовать [удаленное кэширование](https://turborepo.dev/docs/core-concepts/remote-caching) для обмена артефактами кэша между машинами, что позволяет делиться кэшем сборок с вашей командой и CI/CD пайплайнами.

По умолчанию Turborepo кэширует локально. Чтобы включить удаленное кэширование, вам понадобится аккаунт Vercel.

### Аутентификация

```bash
npx turbo login
```

### Привязка проекта

```bash
npx turbo link
```

## Полезные ссылки

Узнайте больше о возможностях Turborepo:

- [Задачи](https://turborepo.dev/docs/crafting-your-repository/running-tasks)
- [Кэширование](https://turborepo.dev/docs/crafting-your-repository/caching)
- [Удаленное кэширование](https://turborepo.dev/docs/core-concepts/remote-caching)
- [Фильтрация](https://turborepo.dev/docs/crafting-your-repository/running-tasks#using-filters)
- [Опции конфигурации](https://turborepo.dev/docs/reference/configuration)
- [Использование CLI](https://turborepo.dev/docs/reference/command-line-reference)
