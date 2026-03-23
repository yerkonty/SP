# Smart School Meal

Система безналичной оплаты школьного питания для Узбекистана.

## О проекте

Smart School Meal — веб-платформа, позволяющая родителям пополнять счёт ребёнка онлайн и контролировать расходы на школьное питание. Дети оплачивают еду картой или смартфоном в школьной столовой.

## Функции

- 💳 Пополнение баланса через Payme/Click
- 📱 Личный кабинет родителя
- 🏫 Панель управления для школ
- 📊 Отчёты по транзакциям
- 🔐 Безопасная авторизация по SMS

## Технологии

### Frontend
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui

### Backend
- Node.js
- Express
- Prisma ORM
- PostgreSQL

## Быстрый старт

### Требования
- Node.js 18+
- PostgreSQL 14+
- Docker (опционально)

### Установка

```bash
# Клонирование репозитория
git clone https://github.com/YOUR_USERNAME/smart-school-meal.git
cd smart-school-meal

# Настройка backend
cd backend
cp .env.example .env
npm install

# Настройка базы данных
npx prisma migrate dev

# Запуск backend
npm run dev

# Настройка frontend (новый терминал)
cd ../frontend
cp .env.example .env.local
npm install
npm run dev
```

### Docker

```bash
docker-compose up -d
```

## Структура проекта

```
smart-school-meal/
├── frontend/          # Next.js приложение
├── backend/           # Node.js API
├── docs/             # Документация
└── docker-compose.yml
```

## Разработка

| Команда | Описание |
|---------|----------|
| `npm run dev` | Запуск dev-сервера |
| `npm run build` | Продакшн сборка |
| `npm run lint` | Проверка линтера |
| `npm run test` | Запуск тестов |

## Лицензия

MIT

## Контакты

- Email: info@smartschool.uz
- Телефон: +998 XX XXX XX XX
