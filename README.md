# Share Sphere — Mobile App

Share Sphere — мобильное приложение-маркетплейс, где пользователи публикуют объявления, общаются в реальном времени через чат и управляют своим профилем. Приложение написано на React Native + Expo и ориентировано на Android.

---

## Содержание

- [О проекте](#о-проекте)
- [Архитектура и структура](#архитектура-и-структура)
- [Зависимости](#зависимости)
- [Первый запуск после клонирования](#первый-запуск-после-клонирования)
- [Дев-режим в Expo Go](#дев-режим-в-expo-go)
- [Сборка APK для тестирования (preview)](#сборка-apk-для-тестирования-preview)
- [Сборка AAB для продакшена](#сборка-aab-для-продакшена)
- [Настройка eas.json и переменных окружения](#настройка-easjson-и-переменных-окружения)

---

## О проекте

**Share Sphere** создан для того, чтобы пользователи могли:

- Публиковать объявления с фотографиями и описанием
- Просматривать чужие объявления с фильтрацией
- Общаться с продавцами/покупателями через встроенный чат в реальном времени (SignalR)
- Управлять своим профилем и настройками аккаунта

---

## Архитектура и структура

Проект основан на методологии **Feature-Sliced Design (FSD)**, однако из-за использования **Expo Router** (файловая маршрутизация через папку `app/`) стандартный слой `pages` был вынесен в отдельную директорию `page/` — чтобы не конфликтовать с нативной маршрутизацией Expo. Файлы в `app/` остаются тонкими entry-point'ами: они только монтируют соответствующий компонент из `page/`. Все остальные принципы FSD (слои, слайсы, сегменты, однонаправленные зависимости) сохранены.

```
app/           — файловая маршрутизация Expo Router (тонкие entry-points экранов)
page/          — слой pages FSD: логика, модели и UI конкретных экранов
widgets/       — крупные самостоятельные блоки UI (например, фильтр объявлений)
features/      — пользовательские сценарии (логин, регистрация, действия с объявлением и т.д.)
entities/      — бизнес-сущности (users, listings, messages, identity, files)
shared/        — переиспользуемое: api, ui-компоненты, хуки, типы, утилиты
configuration/ — глобальная конфигурация (Redux store); вынесено из shared для удобства
```

### Маршрутизация

Expo Router с группировкой маршрутов:

- `(auth)/login` — экран авторизации/регистрации
- `(main)/` — главная лента объявлений
- `(main)/ads/[id]` — страница конкретного объявления
- `(main)/messages` — список диалогов
- `(main)/chat/[id]` — чат с пользователем
- `(main)/newPublication` — создание объявления
- `(main)/profile` — профиль пользователя

Авторизация реализована через проверку токена в корневом `_layout.tsx`: если токен отсутствует — редирект на `/(auth)/login`, если есть — на `/(main)`.

### API и состояние

- **RTK Query** (`@reduxjs/toolkit/query`) — все HTTP-запросы, кэширование, инвалидация тегов
- **baseQueryWithAuth** — автоматический refresh токена через interceptor; токены хранятся в `expo-secure-store`
- **SignalR** (`@microsoft/signalr`) — WebSocket соединение для real-time чата, реализован как Singleton (`MessageHub`) с автоматическим реконнектом
- **Redux Store** — один редьюсер `api` от RTK Query

### Env-переменные

| Переменная                | Описание                                                      |
| ------------------------- | ------------------------------------------------------------- |
| `EXPO_PUBLIC_GATEWAY_URL` | URL API бэкенда, например `https://api.share-sphere.ru/api`   |
| `EXPO_PUBLIC_ADDRESS`     | Хост бэкенда без схемы и пути, например `api.share-sphere.ru` |

---

## Зависимости

### Основные

| Пакет                           | Для чего                               |
| ------------------------------- | -------------------------------------- |
| `expo` ~54                      | Базовый SDK и тулинг                   |
| `expo-router` ~6                | Файловая маршрутизация                 |
| `react-native` 0.81             | Нативный рантайм                       |
| `@reduxjs/toolkit`              | Стейт-менеджмент + RTK Query           |
| `react-redux`                   | Привязка Redux к компонентам           |
| `@microsoft/signalr`            | WebSocket / real-time чат              |
| `expo-secure-store`             | Безопасное хранение токенов            |
| `expo-image-picker`             | Выбор фото из галереи / камеры         |
| `expo-image`                    | Оптимизированный компонент изображения |
| `react-native-reanimated`       | Анимации                               |
| `react-native-gesture-handler`  | Жесты                                  |
| `react-native-screens`          | Нативная навигация                     |
| `expo-splash-screen`            | Сплэш-экран                            |
| `@react-navigation/bottom-tabs` | Нижняя таб-навигация                   |
| `expo-haptics`                  | Тактильная обратная связь              |

### Dev

| Пакет                           | Для чего            |
| ------------------------------- | ------------------- |
| `typescript` ~5.9               | Типизация           |
| `eslint` + `eslint-config-expo` | Линтер              |
| `babel-plugin-module-resolver`  | Алиасы путей (`@/`) |

---

## Первый запуск после клонирования

### 1. Клонировать репозиторий и установить зависимости

```bash
git clone <repo-url>
cd ReShare-android
npm install
```

### 2. Зарегистрироваться / войти в Expo

Если аккаунта нет — создать на [expo.dev](https://expo.dev), затем авторизоваться локально:

```bash
npx expo login
```

### 3. Связать локальный проект с Expo

```bash
npx eas init --id <project-id>
```

Если нужно создать новый проект на своём аккаунте:

```bash
npx eas init
```

### 4. Установить EAS CLI

```bash
npm install -g eas-cli
```

### 5. Очистить нативную папку Android (на всякий случай)

```powershell
Remove-Item -Recurse -Force .\android\
```

После этого папка будет пересоздана автоматически при сборке через EAS или при `expo prebuild`.

### 6. Настроить переменные окружения

Создать файл `.env.local` в корне проекта:

```env
EXPO_PUBLIC_GATEWAY_URL=https://example.com/api
EXPO_PUBLIC_ADDRESS=example.com
```

> Для локальной разработки можно указать адрес своего бэкенда, например `http://192.168.1.100:5000/api`.

---

## Дев-режим в Expo Go

Самый быстрый способ запустить на телефоне без сборки:

```bash
npm run start-cache
```

Откроется QR-код — отсканировать приложением **Expo Go** ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779)).

Если телефон и компьютер в разных сетях:

```bash
npm run start-tunnel-cache
```

> **Важно:** Expo Go имеет ограничения — нативные модули, которых нет в SDK Expo, работать не будут. Для полноценного тестирования используй Development Build.

---

## Сборка APK для тестирования (preview)

APK устанавливается напрямую на Android-устройство без Play Store.

### 1. Убедиться, что в `eas.json` настроен профиль `preview`

```json
"preview": {
  "distribution": "internal",
  "android": {
    "buildType": "apk"
  },
  "env": {
    "EXPO_PUBLIC_GATEWAY_URL": "https://example.com/api",
    "EXPO_PUBLIC_ADDRESS": "example.com"
  }
}
```

### 2. Запустить сборку

```bash
eas build --profile preview --platform android
```

EAS соберёт APK в облаке. По завершении в терминале появится ссылка для скачивания.

### 3. Установить APK на устройство

Скачать APK по ссылке и установить на Android (нужно разрешить установку из неизвестных источников в настройках).

---

## Сборка AAB для продакшена

AAB (Android App Bundle) — формат для загрузки в Google Play Store.

### 1. Убедиться, что в `eas.json` настроен профиль `production`

```json
"production": {
  "autoIncrement": true,
  "android": {
    "buildType": "apk"
  },
  "env": {
    "EXPO_PUBLIC_GATEWAY_URL": "https://example.com/api",
    "EXPO_PUBLIC_ADDRESS": "example.com"
  }
}
```

Для AAB нужно изменить `buildType` на `"aab"`:

```json
"android": {
  "buildType": "aab"
}
```

### 2. Запустить сборку

```bash
eas build --profile production --platform android
```

### 3. Скачать AAB

По завершении EAS выдаст ссылку — скачать `.aab` файл и загрузить в [Google Play Console](https://play.google.com/console).

> `autoIncrement: true` означает, что EAS автоматически увеличивает `versionCode` при каждой сборке.

---

## Настройка eas.json и переменных окружения

Для разных стендов (dev/staging/prod) можно добавить свои профили в `eas.json`:

```json
"staging": {
  "distribution": "internal",
  "android": {
    "buildType": "apk"
  },
  "env": {
    "EXPO_PUBLIC_GATEWAY_URL": "https://staging.example.com/api",
    "EXPO_PUBLIC_ADDRESS": "staging.example.com"
  }
}
```

Запуск сборки для стейджинга:

```bash
eas build --profile staging --platform android
```

Секретные переменные (например, ключи) лучше хранить в EAS Secrets вместо `eas.json`:

```bash
eas secret:create --scope project --name EXPO_PUBLIC_GATEWAY_URL --value "https://example.com/api"
```
