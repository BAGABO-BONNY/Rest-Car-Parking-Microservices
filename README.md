# Car Parking Management System (Microservices)

XWZ LTD parking platform redesigned from monolith to microservices.

## Project Structure

- `api-gateway/`
- `auth-service/`
- `parking-service/`
- `entry-service/`
- `reporting-service/`
- `frontend/frontend/`
- `database/`
- `docs/`

## Tech Stack

- Frontend: React + TypeScript + Vite + TailwindCSS + Axios + React Router + React Hook Form
- Backend: Node.js + Express + TypeScript + PostgreSQL + JWT + bcrypt
- Security and Ops: Helmet, Rate Limit, CORS, Morgan, Winston, dotenv, Swagger

## Setup

1. Create and migrate DB using `database/schema.sql`.
2. Seed base data using `database/seed.sql`.
3. For each service (`api-gateway`, `auth-service`, `parking-service`, `entry-service`, `reporting-service`):

- Copy `.env.example` to `.env`.
- Run `npm install`.
- Run `npm run dev`.

4. Frontend:

- Go to `frontend/frontend`.
- Copy `.env.example` to `.env`.
- Run `npm install`.
- Run `npm run dev`.

## Service Ports

- Gateway: `8080`
- Auth: `8081`
- Parking: `8082`
- Entry: `8083`
- Reporting: `8084`
- Frontend: `5173`

## Swagger URLs

- Gateway: `http://localhost:8080/api-docs`
- Auth: `http://localhost:8081/api-docs`
- Parking: `http://localhost:8082/api-docs`
- Entry: `http://localhost:8083/api-docs`
- Reporting: `http://localhost:8084/api-docs`

## Assignment Evidence

- Architecture diagram: `docs/architecture.md`
- ERD diagram: `docs/erd.md`
- API endpoint list: `docs/api-endpoints.md`
- Security explanation: `docs/security.md`
- Pagination: implemented in parkings, entries, and report endpoints and frontend tables.
