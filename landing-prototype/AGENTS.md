<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Контроль блоков по ТЗ

- Перед сборкой страницы сверяй количество пунктов, обязательные поля и типы медиа каждого блока с его спецификацией.
- Если контент из ТЗ не подходит компоненту, сообщи об этом пользователю и предложи конкретную адаптацию. Не скрывай блок без предупреждения и не сокращай контент молча.
- Компонент, который уже добавлен на страницу, не должен возвращать `null` из-за неподходящего количества пунктов или отсутствующих обязательных данных. Для пустых обязательных данных выдавай явную ошибку с названием блока; необязательный блок просто не подключай, если его нет в ТЗ.
- После сборки проверь в браузере, что каждый заявленный блок присутствует на странице, а его пункты и изображения доступны.
