[English](README.md) | **Українська**

# SignWithLinkedIn

Невеликий проєкт на Node.js (Express), що демонструє авторизацію через LinkedIn OAuth 2.0 / OpenID Connect (`openid profile email`), отримання профілю через `/v2/userinfo` та рендер сторінки з результатом. Містить `Dockerfile` для запуску в контейнері.

## Можливості

- Редирект на авторизацію OAuth 2.0 (`GET /auth/linkedin`)
- Обробка callback, обмін коду на токен і запит до `/v2/userinfo` (`GET /auth/linkedin/callback`)
- Сесії через `express-session`
- Логування подій та помилок (`src/logger.js`)
- Статичний фронтенд у `src/public/`
- `Dockerfile` на базі `node:18`

## Змінні оточення

Створіть файл `.env` з даними вашого LinkedIn-застосунку:

```env
PORT=3000
CLIENT_ID=your_linkedin_client_id
CLIENT_SECRET=your_linkedin_client_secret
REDIRECT_URI=http://localhost:3000/auth/linkedin/callback
```

## Запуск

```bash
npm install
node src/main.js
```

Або через Docker:

```bash
docker build -t sign-with-linkedin .
docker run -p 3000:3000 --env-file .env sign-with-linkedin
```

## Ліцензія

[MIT](LICENSE) © 2026 Yaroslav Volkivskyi
