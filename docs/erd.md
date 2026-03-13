# ERD Diagram

```mermaid
erDiagram
  USERS {
    uuid id PK
    varchar first_name
    varchar last_name
    varchar email UK
    varchar password
    varchar role
    timestamp created_at
  }

  PARKINGS {
    uuid id PK
    varchar code UK
    varchar name
    int total_spaces
    int available_spaces
    varchar location
    decimal fee_per_hour
    timestamp created_at
  }

  CAR_ENTRIES {
    uuid id PK
    varchar plate_number
    uuid parking_id FK
    timestamp entry_datetime
    timestamp exit_datetime
    decimal charged_amount
    varchar status
  }

  TICKETS {
    uuid id PK
    uuid car_entry_id FK
    varchar ticket_number UK
    timestamp generated_at
  }

  PARKINGS ||--o{ CAR_ENTRIES : contains
  CAR_ENTRIES ||--o| TICKETS : generates
```
