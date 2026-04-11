# `@limitkit/oxlint-config`

Коллекция конфигураций для линтинга (oxlint и ESLint для обратной совместимости).

## Конфигурации

### Oxlint (рекомендуется)

- `@limitkit/oxlint-config/oxlint-base` - базовая конфигурация oxlint
- `@limitkit/oxlint-config/oxlint-next` - конфигурация для Next.js проектов
- `@limitkit/oxlint-config/oxlint-react` - конфигурация для React проектов

### ESLint (устаревшие, но поддерживаются для обратной совместимости)

- `@limitkit/oxlint-config/base` - базовая конфигурация ESLint
- `@limitkit/oxlint-config/next-js` - конфигурация для Next.js проектов
- `@limitkit/oxlint-config/react-internal` - конфигурация для React проектов

## Использование oxlint

### Установка

Добавьте зависимость в ваш проект:

```json
{
  "devDependencies": {
    "@limitkit/oxlint-config": "*",
    "oxlint": "^0.15.0"
  }
}
```

### Настройка

Для Next.js проектов создайте файл `oxlint.config.js`:

```javascript
import { config } from "@limitkit/oxlint-config/oxlint-next";

export default config;
```

Для React проектов:

```javascript
import { config } from "@limitkit/oxlint-config/oxlint-react";

export default config;
```

Для базовых проектов:

```javascript
import { config } from "@limitkit/oxlint-config/oxlint-base";

export default config;
```

### Скрипты в package.json

```json
{
  "scripts": {
    "lint": "oxlint",
    "lint:fix": "oxlint --fix"
  }
}
```

## Использование ESLint (для обратной совместимости)

Если вам нужно использовать ESLint для совместимости с существующими проектами:

```json
{
  "devDependencies": {
    "@limitkit/oxlint-config": "*",
    "eslint": "^9.0.0"
  }
}
```

Создайте файл `eslint.config.js`:

```javascript
import { nextJsConfig } from "@limitkit/oxlint-config/next-js";

export default nextJsConfig;
```

## Преимущества oxlint

- **Скорость**: Oxlint написан на Rust и работает в 50-100 раз быстрее ESLint
- **Совместимость**: Поддерживает большинство правил ESLint
- **Простота**: Не требует установки множества плагинов
- **Безопасность памяти**: Не использует Node.js для анализа кода

## Миграция с ESLint на oxlint

1. Замените `eslint` на `oxlint` в devDependencies
2. Замените скрипт `lint` с `eslint` на `oxlint`
3. Создайте `oxlint.config.js` вместо `eslint.config.js`
4. Используйте соответствующий пресет из `@limitkit/oxlint-config`

## Правила

Конфигурации включают правила для:

- Базового JavaScript/TypeScript
- React и React Hooks
- Next.js специфичные правила
- Стилевые правила (совместимые с Prettier)

## Игнорируемые файлы

По умолчанию игнорируются:

- `node_modules/`
- `dist/`, `build/`, `.next/`, `out/`
- `next-env.d.ts` (для Next.js проектов)

## Разработка

### Добавление новых правил

1. Отредактируйте соответствующий файл конфигурации в `packages/oxlint-config/`
2. Протестируйте изменения в демо-приложении
3. Убедитесь, что правила совместимы с Prettier

### Тестирование

```bash
# Запустите линтинг в демо-приложении
cd apps/demo
bun run lint

# Запустите линтинг с автоисправлением
bun run lint:fix
```

## Лицензия

MIT
