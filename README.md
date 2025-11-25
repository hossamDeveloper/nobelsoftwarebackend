# Nobel Server (Node.js + TypeScript)

A production-ready Express API for the Nobel project, written in TypeScript and backed by MongoDB.

## Prerequisites
- Node.js 18+ and npm
- A MongoDB connection string (Atlas or self-hosted)

## Quick Start
1) Install dependencies
```bash
npm install
```

2) Create an environment file at the project root named `.env.local`
Use this template and adjust values as needed:
```bash
# Server
NODE_ENV=development
PORT=8000

# Database
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<db>?retryWrites=true&w=majority

# Auth / Security
BCRYPT_SALT_ROUNDS=10
ACCESS_TOKEN_SECRET=replace-with-32+char-secret
REFRESH_TOKEN_SECRET=replace-with-32+char-secret
ACCESS_TOKEN_EXPIRY=900      # seconds (15 minutes)
REFRESH_TOKEN_EXPIRY=1209600 # seconds (14 days)
```

3) Run in development (with auto-reload)
```bash
npm run dev
```

4) Build and run in production
```bash
npm run build
npm start
```

The server listens on `0.0.0.0` at `http://localhost:<PORT>`.

## First Run
On first startup, an admin user is created automatically if it does not exist:
- Username: `admin`
- Password: `Aa12345#`

Change this password immediately in production.

## API Base URL
- Base path: `http://localhost:<PORT>/api/v1`
- Root check: `GET /` returns a welcome message

Key route groups (mounted under `/api/v1`):
- `/auth`
- `/user`
- `/admin`
- `/model`
- `/point`
- `/history`
- `/search`

## Scripts
- `npm run dev`: Start development server with Nodemon (`src/index.ts`)
- `npm run build`: Compile TypeScript to JavaScript (`dist/`)
- `npm start`: Run compiled server (`dist/index.js`)

## Logs
Application logs are written to:
- `logs/all.log`
- `logs/errors.log`

## Troubleshooting
- **MongoDB connection errors**: verify `MONGODB_URI` and network access (IP allowlist on Atlas).
- **Env variables missing**: ensure `.env.local` exists at the project root (the app loads env from this file).
- **Port in use**: change `PORT` in `.env.local` or stop the conflicting process.
- **Windows PowerShell**: run commands in a PowerShell terminal with project directory set to the repo root.

## Tech Stack
- Runtime: Node.js 18+
- Framework: Express 5
- Language: TypeScript 5
- Database: MongoDB (Mongoose 8)
- Auth: JWT (access/refresh tokens)

## Project Structure (high-level)
```
src/
  app.ts            # Express app setup and startup
  index.ts          # Entry point (boots the server)
  config/           # Env and server config
  routes/           # Route definitions (mounted at /api/v1)
  controllers/      # Request handlers
  services/         # Business logic
  repositories/     # Data access (Mongoose)
  models/           # Mongoose models
  middlewares/      # Express middlewares
  utils/            # Helpers (logger, db connection, etc.)
```

## Notes for Deployment
- Set `NODE_ENV=production` and provide strong `ACCESS_TOKEN_SECRET`/`REFRESH_TOKEN_SECRET`.
- Ensure `.env.local` (or environment variables) are configured on the target environment.
- Build artifacts are emitted to `dist/` via `npm run build`.
