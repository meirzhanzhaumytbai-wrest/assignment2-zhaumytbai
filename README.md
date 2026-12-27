# Expenses API (Assignment 2 — Express MVC)

- **Student:** Meirzhan Zhaumytbai (Жаумытбай Мейржан Бекболатұлы)
- **Group:** SE-2531
- **Variant:** 9 (`Expenses API`)

## How to install and run
```bash
npm install
npm start
# or for development with auto-reload:
npm run dev
```
Server runs on `http://localhost:3000` (or `process.env.PORT`).

## Endpoints
- `GET /` — API info
- `GET /api/expenses` — List all expenses (supports `?category=<value>`)
- `GET /api/expenses/:id` — Get one expense by ID
- `POST /api/expenses` — Create a new expense (201 + `Location` header)
- `PUT /api/expenses/:id` — Replace an expense (all fields validated)
- `PATCH /api/expenses/:id` — Partially update an expense
- `DELETE /api/expenses/:id` — Delete an expense (204)

## Architecture
Every incoming HTTP request first passes through global middleware (`requestId` assigns a UUID and `X-Request-Id` header, `logger` records method/URL/status/duration, and `express.json()` parses the JSON body). Next, the Express router (`src/routes/expenses.routes.js`) matches the URL and HTTP method, runs validation middleware when needed, and delegates to the controller (`src/controllers/expenses.controller.js`). The controller reads `req`, calls the model (`src/models/expenses.model.js`) which handles file I/O with `fs/promises` and validation rules, and sends back the JSON response. Unknown routes hit `notFound` (404), and all synchronous/async errors flow into the centralized four-argument `errorHandler` middleware.

## What Express replaced from Assignment 1
1. Manual URL parsing and `if/else` routing (`router.js`) → replaced by `express.Router()`, `router.route()`, and `req.params` / `req.query`.
2. Manual request body reading from the `req` stream (`data`/`end` events) → replaced by `express.json()`.
3. Manual response headers and status helpers (`res.writeHead`, `JSON.stringify`) → replaced by `res.status()`, `res.json()`, and `res.set()`.
4. Manual error/404 handling across handlers → replaced by Express middleware pipeline, `notFound`, and centralized `(err, req, res, next)` error handler.

## AI usage statement
Gemini was used for structuring the MVC folder layout, reviewing Express 5 middleware ordering, and drafting documentation. All code was run, tested, and verified locally.
