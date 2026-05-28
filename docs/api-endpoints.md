# API Endpoint Reference

All requests go through the API Gateway at `http://localhost:8080`.
Swagger UI is available at `http://localhost:8080/api-docs`.

---

## Gateway

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Gateway health check |
| GET | `/api-docs` | Swagger UI (full combined spec) |

---

## Auth Service (`/api/auth`)

| Method | Path | Auth | Role | Description |
|--------|------|------|------|-------------|
| POST | `/api/auth/register` | — | — | Register a new user (role: ADMIN or ATTENDANT, defaults to ATTENDANT) |
| POST | `/api/auth/login` | — | — | Login and receive a JWT token |
| GET | `/api/auth/me` | Bearer | Any | Get the currently authenticated user |

---

## Parking Service (`/api/parkings`)

| Method | Path | Auth | Role | Description |
|--------|------|------|------|-------------|
| GET | `/api/parkings?page=1&limit=10` | Bearer | Any | List all parking locations (paginated) |
| POST | `/api/parkings` | Bearer | ADMIN | Register a new parking location |
| PATCH | `/api/parkings/:id` | Bearer | ADMIN | Update a parking location |

### Parking fields
- `code` — unique parking code (e.g. PK001)
- `name` — parking name
- `totalSpaces` — total number of spaces
- `availableSpaces` — currently available spaces
- `location` — physical location description
- `feePerHour` — charging fee per hour (RWF)

---

## Entry Service (`/api/entries`)

| Method | Path | Auth | Role | Description |
|--------|------|------|------|-------------|
| GET | `/api/entries?page=1&limit=10&status=ENTERED` | Bearer | Any | List car entries (paginated, filterable by status) |
| GET | `/api/entries/:id` | Bearer | Any | Get a single car entry with ticket info |
| POST | `/api/entries` | Bearer | Any | Register a car entry and generate a ticket |
| POST | `/api/entries/:id/exit` | Bearer | Any | Register car exit, compute bill, release parking slot |

### Entry fields
- `plateNumber` — vehicle plate number
- `parkingId` — UUID of the parking location

### Exit response includes
- `entry` — updated car entry record (exit_datetime, charged_amount, status=EXITED)
- `bill` — `{ hours, chargedAmount }` — duration and total charge

---

## Reporting Service (`/api/reports`)

| Method | Path | Auth | Role | Description |
|--------|------|------|------|-------------|
| GET | `/api/reports/summary` | Bearer | Any | Dashboard summary (parking count, vehicles in session, today's revenue) |
| GET | `/api/reports/entries?startDate=&endDate=&page=1&limit=10` | Bearer | Any | Cars entered between two datetimes (paginated) |
| GET | `/api/reports/exits?startDate=&endDate=&page=1&limit=10` | Bearer | Any | Cars exited between two datetimes with charged amounts (paginated) |
| GET | `/api/reports/revenue?startDate=&endDate=` | Bearer | Any | Total revenue from exits between two datetimes |

### Date format
Dates must be ISO 8601 format, e.g. `2026-01-01T00:00:00Z` or `2026-01-01`.

---

## Pagination

All list endpoints return a `pagination` object:

```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 42,
    "totalPages": 5
  }
}
```

---

## Authentication

All protected endpoints require a Bearer token in the `Authorization` header:

```
Authorization: Bearer <jwt_token>
```

Tokens are returned by `/api/auth/register` and `/api/auth/login`.
