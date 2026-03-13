# Security Implementation

- JWT authentication with bearer tokens across protected endpoints.
- Password hashing with `bcryptjs` (12 salt rounds in auth service).
- Helmet enabled in all services for secure HTTP headers.
- CORS restricted to configured frontend origin.
- Rate limiting configured in gateway and each microservice.
- Input validation via `express-validator` for request payloads/params/query.
- SQL injection protection by using parameterized PostgreSQL queries (`$1`, `$2`, ...).
- Centralized error handlers avoid leaking sensitive stack traces.
