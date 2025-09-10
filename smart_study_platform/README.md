# Smart Study Platform

Simple Node/Express + MongoDB backend with a static frontend to fetch and email study materials to students.

## Requirements

- Node.js 18+
- MongoDB connection string
- Email sender credentials (recommended: Gmail App Password or SMTP provider)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file at the project root (see `.env.example`).

3. Seed sample data (optional):

```bash
npm run seed
```

4. Start the server:

```bash
npm start
```

The API runs on `http://localhost:9000`. Open `frontend/index.html` in a browser (or serve it statically).

## Environment Variables

See `.env.example` for all variables. Minimum required:

- `MONGO_URI` – your MongoDB connection string
- `EMAIL_USER` – email sender address
- `EMAIL_PASS` – password or App Password for the sender
- Optional: `SMTP_HOST`, `SMTP_PORT` – use a custom SMTP instead of Gmail
- Optional: `DRIVE_KEYFILE` or `GOOGLE_APPLICATION_CREDENTIALS` – path to Google service account JSON if using Drive streaming route

## Notes

- Ensure the provided `email` matches the student record; otherwise the request is rejected.
- With Gmail, enable 2FA and create an App Password; use it as `EMAIL_PASS`.

