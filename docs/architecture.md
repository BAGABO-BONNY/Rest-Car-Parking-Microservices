# Architecture Diagram

```mermaid
flowchart LR
  U[Frontend React App]
  G[API Gateway :8080]
  A[Auth Service :8081]
  P[Parking Service :8082]
  E[Entry Service :8083]
  R[Reporting Service :8084]
  DB[(PostgreSQL)]

  U --> G
  G --> A
  G --> P
  G --> E
  G --> R

  A --> DB
  P --> DB
  E --> DB
  R --> DB
```

## Notes

- API Gateway is the single entry point.
- Each microservice is independently deployable.
- Shared database schema with service-level ownership of endpoints.
