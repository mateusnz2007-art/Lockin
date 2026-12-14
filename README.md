# Lockin

A digital student planner. It keeps classes, homework, projects and exams in one place.

## Features

- Task tracking for homework, projects and study sessions
- Due dates and priorities, so you see what matters first
- An overview of upcoming work, to lower last-minute stress
- Timetable with subjects, rooms and time slots
- Notes per subject, with an optional image
- An AI study assistant that answers questions about your own tasks and timetable
- Simple, student-friendly interface built for clarity and speed

## Why I built this

School work spreads over different apps, paper notes and email, and that gets messy fast.
Lockin puts everything in one planner, so it is easier to remember deadlines and plan ahead.

## Tech stack

- Front end: React 18, TypeScript, Vite, Tailwind CSS, lucide-react icons
- Back end: Node.js, Express 5
- Database: SQLite (file based, through better-sqlite3)
- Auth: JSON Web Tokens and bcrypt password hashing
- AI: a local Ollama server

## Requirements

- Node.js 20 or newer (tested with Node 24) and npm
- [Ollama](https://ollama.com) for the AI assistant page (optional; the rest of the app works without it)

## Setup

### 1. Get the code

```bash
git clone https://github.com/mateusnz2007-art/Lockin.git
cd Lockin
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create your environment file

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

| Variable | Default | What it does |
| --- | --- | --- |
| `PORT` | `3001` | Port of the API server |
| `JWT_SECRET` | `lockin-dev-secret-2026` | Signing key for login tokens. **Set your own value.** |
| `DB_FILE` | `lockin.db` | SQLite file name, stored in `server/` |
| `OLLAMA_URL` | `http://localhost:11434` | Address of your Ollama server |
| `OLLAMA_MODEL` | `llama3` | Model the AI assistant uses |

The database file and its tables are created on first start. You do not need to install a database.

### 4. Start the API server

Open a terminal in the project folder and run:

```bash
node server/index.js
```

Keep this terminal open. It prints `Lockin server running on port 3001`.

### 5. Start the web app

Open a second terminal in the same folder and run:

```bash
npm run dev
```

Vite prints a local address (usually `http://localhost:5173`). Open it in your browser.
Vite forwards `/api` and `/uploads` to the API server on port 3001, so both must run.

### 6. (Optional) Start the AI assistant

```bash
ollama pull llama3
ollama serve
```

Without Ollama, the AI page shows a connection error and the other pages keep working.

## Other commands

```bash
npm run build       # production build of the front end
npm run typecheck   # TypeScript check
npm run lint        # ESLint
npm run preview     # serve the production build
```

## API

All routes start with `/api`. Routes other than `auth` need an `Authorization: Bearer <token>` header.

| Route | Methods |
| --- | --- |
| `/api/auth/register`, `/api/auth/login` | `POST` |
| `/api/assignments` | `GET`, `POST`, `PATCH /:id`, `DELETE /:id` |
| `/api/timetable` | `GET`, `POST`, `DELETE /:id`, `DELETE` (clear all) |
| `/api/notes` | `GET`, `POST` (multipart with optional image), `DELETE /:id` |
| `/api/dashboard` | `GET` |
| `/api/ai/chat` | `POST` |

## Project structure

```
src/           React front end (pages, components, API client)
server/        Express API, SQLite schema, routes
```

## Notes

- `.env` and the SQLite files are ignored by Git. Do not commit user data or secrets.
- The default `JWT_SECRET` is only for local development.
- Uploaded note images are served from `/uploads`.

## Roadmap

- [ ] Subject tags on each task
- [ ] Weekly and monthly views
- [ ] Reminders for upcoming deadlines
- [ ] Export or backup of planner data

## Contributing

If you have ideas or find bugs, open an issue or send a pull request.

## License

This project has no license file yet.
