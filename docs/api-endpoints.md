# API Endpoint List

## Gateway

- `GET /health`
- `GET /api-docs`
- Proxies:
- `/api/auth/*` -> auth-service
- `/api/parkings/*` -> parking-service
- `/api/entries/*` -> entry-service
- `/api/reports/*` -> reporting-service

## Auth Service

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`

## Parking Service

- `GET /parkings?page=1&limit=10`
- `POST /parkings` (ADMIN)
- `PATCH /parkings/:id` (ADMIN)

## Entry Service

- `GET /entries?page=1&limit=10&status=ENTERED|EXITED`
- `POST /entries`
- `POST /entries/:id/exit`

## Reporting Service

- `GET /reports/entries?startDate=...&endDate=...&page=1&limit=10`
- `GET /reports/exits?startDate=...&endDate=...&page=1&limit=10`
- `GET /reports/revenue?startDate=...&endDate=...`
