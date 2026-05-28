export const gatewaySwaggerSpec = {
  openapi: "3.0.3",
  info: {
    title: "XWZ LTD Car Parking Management – API Gateway",
    version: "1.0.0",
    description:
      "Unified API gateway for the XWZ LTD car parking microservices. All requests are proxied to the appropriate downstream service.",
  },
  servers: [{ url: "http://localhost:8080" }],
  components: {
    securitySchemes: {
      bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
    },
    schemas: {
      User: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          first_name: { type: "string" },
          last_name: { type: "string" },
          email: { type: "string", format: "email" },
          role: { type: "string", enum: ["ADMIN", "ATTENDANT"] },
          created_at: { type: "string", format: "date-time" },
        },
      },
      Parking: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          code: { type: "string" },
          name: { type: "string" },
          total_spaces: { type: "integer" },
          available_spaces: { type: "integer" },
          location: { type: "string" },
          fee_per_hour: { type: "number" },
          created_at: { type: "string", format: "date-time" },
        },
      },
      CarEntry: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          plate_number: { type: "string" },
          parking_id: { type: "string", format: "uuid" },
          parking_name: { type: "string" },
          entry_datetime: { type: "string", format: "date-time" },
          exit_datetime: { type: "string", format: "date-time", nullable: true },
          charged_amount: { type: "number" },
          status: { type: "string", enum: ["ENTERED", "EXITED"] },
        },
      },
      Ticket: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          car_entry_id: { type: "string", format: "uuid" },
          ticket_number: { type: "string" },
          generated_at: { type: "string", format: "date-time" },
        },
      },
      Pagination: {
        type: "object",
        properties: {
          page: { type: "integer" },
          limit: { type: "integer" },
          total: { type: "integer" },
          totalPages: { type: "integer" },
        },
      },
      Error: {
        type: "object",
        properties: { message: { type: "string" } },
      },
    },
  },
  paths: {
    // ── Auth ──────────────────────────────────────────────────────────────────
    "/api/auth/register": {
      post: {
        tags: ["Auth"],
        summary: "Register a new user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  firstName: { type: "string", example: "Jane" },
                  lastName: { type: "string", example: "Doe" },
                  email: { type: "string", format: "email", example: "jane@example.com" },
                  password: { type: "string", minLength: 6, example: "secret123" },
                  role: { type: "string", enum: ["ADMIN", "ATTENDANT"], default: "ATTENDANT" },
                },
                required: ["firstName", "lastName", "email", "password"],
              },
            },
          },
        },
        responses: {
          201: {
            description: "User registered successfully",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: { type: "string" },
                    token: { type: "string" },
                    user: { $ref: "#/components/schemas/User" },
                  },
                },
              },
            },
          },
          409: { description: "Email already exists", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
          422: { description: "Validation error", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
        },
      },
    },
    "/api/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Login and receive a JWT token",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  email: { type: "string", format: "email" },
                  password: { type: "string" },
                },
                required: ["email", "password"],
              },
            },
          },
        },
        responses: {
          200: {
            description: "Login successful",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: { type: "string" },
                    token: { type: "string" },
                    user: { $ref: "#/components/schemas/User" },
                  },
                },
              },
            },
          },
          401: { description: "Invalid credentials", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
        },
      },
    },
    "/api/auth/me": {
      get: {
        tags: ["Auth"],
        summary: "Get the currently authenticated user",
        security: [{ bearerAuth: [] }],
        responses: {
          200: {
            description: "Current user",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { user: { $ref: "#/components/schemas/User" } },
                },
              },
            },
          },
          401: { description: "Unauthorized", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
        },
      },
    },
    // ── Parkings ──────────────────────────────────────────────────────────────
    "/api/parkings": {
      get: {
        tags: ["Parkings"],
        summary: "List all parking locations (paginated)",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "page", in: "query", schema: { type: "integer", default: 1 } },
          { name: "limit", in: "query", schema: { type: "integer", default: 10 } },
        ],
        responses: {
          200: {
            description: "Paginated parking list",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    data: { type: "array", items: { $ref: "#/components/schemas/Parking" } },
                    pagination: { $ref: "#/components/schemas/Pagination" },
                  },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["Parkings"],
        summary: "Create a parking location (Admin only)",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  code: { type: "string", example: "PK002" },
                  name: { type: "string", example: "Nyarugenge Parking" },
                  totalSpaces: { type: "integer", example: 50 },
                  availableSpaces: { type: "integer", example: 50 },
                  location: { type: "string", example: "Nyarugenge, Kigali" },
                  feePerHour: { type: "number", example: 300 },
                },
                required: ["code", "name", "totalSpaces", "availableSpaces", "location", "feePerHour"],
              },
            },
          },
        },
        responses: {
          201: {
            description: "Parking created",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: { type: "string" },
                    parking: { $ref: "#/components/schemas/Parking" },
                  },
                },
              },
            },
          },
          403: { description: "Forbidden – Admin only", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
        },
      },
    },
    "/api/parkings/{id}": {
      patch: {
        tags: ["Parkings"],
        summary: "Update a parking location (Admin only)",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  location: { type: "string" },
                  totalSpaces: { type: "integer" },
                  availableSpaces: { type: "integer" },
                  feePerHour: { type: "number" },
                },
              },
            },
          },
        },
        responses: {
          200: {
            description: "Parking updated",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: { type: "string" },
                    parking: { $ref: "#/components/schemas/Parking" },
                  },
                },
              },
            },
          },
          404: { description: "Parking not found", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
        },
      },
    },
    // ── Entries ───────────────────────────────────────────────────────────────
    "/api/entries": {
      get: {
        tags: ["Entries"],
        summary: "List car entries (paginated, filterable by status)",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "page", in: "query", schema: { type: "integer", default: 1 } },
          { name: "limit", in: "query", schema: { type: "integer", default: 10 } },
          { name: "status", in: "query", schema: { type: "string", enum: ["ENTERED", "EXITED"] } },
        ],
        responses: {
          200: {
            description: "Paginated car entries",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    data: { type: "array", items: { $ref: "#/components/schemas/CarEntry" } },
                    pagination: { $ref: "#/components/schemas/Pagination" },
                  },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["Entries"],
        summary: "Register a car entry and generate a ticket",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  plateNumber: { type: "string", example: "RAB 123 A" },
                  parkingId: { type: "string", format: "uuid" },
                },
                required: ["plateNumber", "parkingId"],
              },
            },
          },
        },
        responses: {
          201: {
            description: "Car entry registered with ticket",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: { type: "string" },
                    entry: { $ref: "#/components/schemas/CarEntry" },
                    ticket: { $ref: "#/components/schemas/Ticket" },
                  },
                },
              },
            },
          },
          400: { description: "No available spaces", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
          404: { description: "Parking not found", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
        },
      },
    },
    "/api/entries/{id}": {
      get: {
        tags: ["Entries"],
        summary: "Get a single car entry with ticket info",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } },
        ],
        responses: {
          200: {
            description: "Car entry details",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { entry: { $ref: "#/components/schemas/CarEntry" } },
                },
              },
            },
          },
          404: { description: "Not found", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
        },
      },
    },
    "/api/entries/{id}/exit": {
      post: {
        tags: ["Entries"],
        summary: "Register car exit, compute bill, and release parking slot",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } },
        ],
        responses: {
          200: {
            description: "Car exit registered with bill",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: { type: "string" },
                    entry: { $ref: "#/components/schemas/CarEntry" },
                    bill: {
                      type: "object",
                      properties: {
                        hours: { type: "integer" },
                        chargedAmount: { type: "number" },
                      },
                    },
                  },
                },
              },
            },
          },
          400: { description: "Car already exited", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
          404: { description: "Car entry not found", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
        },
      },
    },
    // ── Reports ───────────────────────────────────────────────────────────────
    "/api/reports/summary": {
      get: {
        tags: ["Reports"],
        summary: "Dashboard summary stats",
        security: [{ bearerAuth: [] }],
        responses: {
          200: {
            description: "Summary stats",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    parkingLocations: { type: "integer" },
                    vehiclesInSession: { type: "integer" },
                    revenueToday: { type: "number" },
                    totalEntriesToday: { type: "integer" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/reports/entries": {
      get: {
        tags: ["Reports"],
        summary: "All cars entered between two datetimes (paginated)",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "startDate", in: "query", required: true, schema: { type: "string", format: "date-time" } },
          { name: "endDate", in: "query", required: true, schema: { type: "string", format: "date-time" } },
          { name: "page", in: "query", schema: { type: "integer", default: 1 } },
          { name: "limit", in: "query", schema: { type: "integer", default: 10 } },
        ],
        responses: {
          200: {
            description: "Paginated entries report",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    data: { type: "array", items: { $ref: "#/components/schemas/CarEntry" } },
                    pagination: { $ref: "#/components/schemas/Pagination" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/reports/exits": {
      get: {
        tags: ["Reports"],
        summary: "All cars exited between two datetimes with total charged amount (paginated)",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "startDate", in: "query", required: true, schema: { type: "string", format: "date-time" } },
          { name: "endDate", in: "query", required: true, schema: { type: "string", format: "date-time" } },
          { name: "page", in: "query", schema: { type: "integer", default: 1 } },
          { name: "limit", in: "query", schema: { type: "integer", default: 10 } },
        ],
        responses: {
          200: {
            description: "Paginated exits report",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    data: { type: "array", items: { $ref: "#/components/schemas/CarEntry" } },
                    pagination: { $ref: "#/components/schemas/Pagination" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/reports/revenue": {
      get: {
        tags: ["Reports"],
        summary: "Total revenue from exits between two datetimes",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "startDate", in: "query", required: true, schema: { type: "string", format: "date-time" } },
          { name: "endDate", in: "query", required: true, schema: { type: "string", format: "date-time" } },
        ],
        responses: {
          200: {
            description: "Total revenue",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { totalRevenue: { type: "number" } },
                },
              },
            },
          },
        },
      },
    },
  },
};
