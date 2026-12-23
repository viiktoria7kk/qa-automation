# Автоматизація тестування

Лабораторні роботи № 1–10. Костак Вікторія, 4 курс, УжНУ. Варіант 7.

Тестовий фреймворк на трьох рівнях: модульні тести, API та інтерфейс.

## Структура

| Каталог          | Вміст                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------------ |
| `src/`, `tests/` | модулі та модульні тести Vitest, MSW (лаб. 1–4, 10)                                        |
| `api/`           | навчальний сервіс замовлень, Supertest, JSON Schema, колекція Postman (лаб. 5)             |
| `ui/`            | Playwright для Swag Labs: сторінкові об'єкти, компоненти, фікстури, фабрики (лаб. 6, 8–10) |
| `ui-internet/`   | Playwright для The Internet (лаб. 7)                                                       |

Рівень обрано за пірамідою: розрахунки й межові значення перевіряють модульні
тести, контракт і права доступу – тести API, а інтерфейс – лише ключові шляхи
користувача.

## Запуск

```bash
npm ci
npm test
npm run coverage
npm run lint

cd api && npm ci && npm test

cd ui && npm ci && npx playwright install chromium firefox
npx playwright test
npx playwright test --grep @smoke
```

### У контейнері

```bash
cd ui
docker build -t shop-tests .
docker run --rm -v "$PWD/playwright-report:/app/playwright-report" shop-tests
```

Візуальні тести порівнюються з еталонами, створеними в цьому образі:

```bash
docker run --rm -e VISUAL=1 shop-tests npx playwright test --grep @visual --project=chromium
```

## Конвеєр

`quick` (лінтер, типи, модульні та API-тести) → `smoke` → `regression`
(4 шарди) → `report` (об'єднаний звіт). Для запитів на злиття додатково
працює `changed`: лише тести, яких торкнулися зміни.

## Засоби ШІ

Код розроблено за допомогою асистента Claude. Набір `tests/discount.test.ts`
і `ui/tests/generated-cart.spec.ts` згенеровано в межах лабораторної № 10 та
прийнято після аудиту.
