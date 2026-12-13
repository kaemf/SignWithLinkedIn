**English** | [Українська](README.uk.md)

# SignWithLinkedIn

A Node.js (Express) proof-of-concept demonstrating the LinkedIn OAuth 2.0 OpenID Connect sign-in flow (`openid profile email`), fetching the user profile via `/v2/userinfo` and rendering the result page. Includes a Dockerfile for containerized startup.

## Features

- OAuth 2.0 authorization redirect (`GET /auth/linkedin`)
- Callback token exchange and `/v2/userinfo` fetch (`GET /auth/linkedin/callback`)
- Session handling with `express-session` and random per-process secret
- Request/error logging (`src/logger.js`)
- Static frontend served from `src/public/`
- Dockerfile based on `node:18`

## Environment Variables

Create a `.env` file with your LinkedIn app credentials:

```env
PORT=3000
CLIENT_ID=your_linkedin_client_id
CLIENT_SECRET=your_linkedin_client_secret
REDIRECT_URI=http://localhost:3000/auth/linkedin/callback
```

## Getting Started

```bash
npm install
node src/main.js
```

Or with Docker:

```bash
docker build -t sign-with-linkedin .
docker run -p 3000:3000 --env-file .env sign-with-linkedin
```

## License

[MIT](LICENSE) © 2026 Yaroslav Volkivskyi
