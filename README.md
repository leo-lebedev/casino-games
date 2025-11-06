# Casino Games Application

Веб-приложение для казино игр, построенное на Vue 3 с использованием Composition API.

## Быстрый старт

### Установка зависимостей
```bash
npm install
```

### Запуск в режиме разработки
```bash
npm run dev
```
Приложение будет доступно по адресу: http://localhost:5173

### Сборка для production
```bash
npm run build
```

### Линтинг и форматирование
```bash
# Проверка и автоисправление с ESLint
npm run lint

# Только проверка без исправлений
npm run lint:check

# Форматирование кода с Prettier
npm run format

# Проверка форматирования
npm run format:check
```

## Тестовые данные

```
Логин: richard
Пароль: poker
```

## Основной функционал

- Авторизация - вход/выход из системы
- Автообновление токена - каждые 800 секунд
- Баланс пользователя - отображение и автообновление каждые 30 секунд
- Каталог игр - 1754 игры с пагинацией (20 на страницу)
- Запуск игр - открытие игры в новом окне
- Адаптивный дизайн - полная поддержка мобильных устройств

## Технологический стек

- Vue 3.5.13 - Progressive JavaScript Framework
- Vite 5.4.11 - Next generation frontend tooling
- Vue Router 4.4.5 - Официальный роутер
- Pinia 2.2.6 - State management
- Axios 1.7.7 - HTTP client
- TailwindCSS 3.4.15 - Utility-first CSS framework

## Документация

Подробная документация доступна в файле [DOCUMENTATION.md](./DOCUMENTATION.md)

Включает:
- Полное описание архитектуры
- API интеграция
- Описание всех компонентов
- Stores (Pinia)
- Конфигурация и настройка

## Структура проекта

```
src/
├── components/     # Vue компоненты
├── views/          # Страницы приложения
├── stores/         # Pinia stores (auth, user, games)
├── services/       # API сервисы
├── router/         # Конфигурация маршрутов
└── assets/         # Статические ресурсы
```

## API Endpoints

- POST `/v2/login` - Авторизация
- POST `/auth/token` - Обновление токена
- GET `/v2/users/me/balance` - Получение баланса
- GET `/v2/casino/games` - Список игр
- POST `/v2/casino/games/{id}/session` - Открытие игры

## Адаптивность

- Мобильные (< 1024px): Скрываемый sidebar, 1-2 колонки игр
- Десктоп (≥ 1024px): Фиксированный sidebar, 3-5 колонок игр

## Компоненты

### Страницы
- `LoginView` - Страница входа
- `HomeView` - Главная страница с играми

### Компоненты
- `LoginForm` - Форма авторизации
- `Sidebar` - Боковая панель (десктоп)
- `MobileMenu` - Мобильное меню
- `UserProfile` - Профиль пользователя
- `BalanceInfo` / `BalanceItem` - Отображение баланса
- `GamesGrid` - Сетка игр
- `GameCard` - Карточка игры
- `Pagination` - Навигация по страницам
- `LogoutButton` - Кнопка выхода

## Автоматические процессы

- Обновление токена: каждые 800 секунд (13 мин 20 сек)
- Обновление баланса: каждые 30 секунд
- Автоматический выход: при ошибке обновления токена

## Безопасность

- Токены хранятся в localStorage
- Защита маршрутов через navigation guards
- Автоматическое обновление токенов
- HTTPS соединение с API

## Лицензия

Проект создан для демонстрационных целей.

## Технологии

- Vue 3 (Composition API)
- Vue Router
- Pinia (State Management)
- Axios (HTTP Client)
- TailwindCSS (Styling)
- Vite (Build Tool)
