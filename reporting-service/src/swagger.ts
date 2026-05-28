export const reportingSwaggerSpec = {
  openapi: "3.0.3",
  info: {
    title: "Reporting Service API",
    version: "1.0.0",
    description: "Date-range reports for car entries, exits, and revenue",
  },
  servers: [{ url: "http://localhost:8084" }],
  components: {
    securitySchemes: {
      bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
    },
    schemas: {
      CarEntry: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          plate_number: { type: "string" },
          parking_name: { type: "string" },
          entry_datetime: { type: "string", format: "date-time" },
          exit_datetime: { type: "string", format: "date-time", nullable: true },
          charged_amount: { type: "number" },
          status: { type: "string", enum: ["ENTERED", "EXITED"] },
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
    "/reports/summary": {
      get: {
        summary: "Dashboard summary (parking count, vehicles in session, today's revenue)",
        security: [{ bearerAuth: [] }],
        responses: {
          200: {
            description: "Dashboard summary stats",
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
    "/reports/entries": {
      get: {
        summary: "Cars entered between two datetimes (paginated)",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "startDate", in: "query", required: true, schema: { type: "string", format: "date-time" }, example: "2026-01-01T00:00:00Z" },
          { name: "endDate", in: "query", required: true, schema: { type: "string", format: "date-time" }, example: "2026-12-31T23:59:59Z" },
          { name: "page", in: "query", schema: { type: "integer", default: 1 } },
          { name: "limit", in: "query", schema: { type: "integer", default: 10 } },
        ],
        responses: {
          200: {
            description: "Paginated list of car entries in the date range",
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
          400: { description: "Invalid date parameters", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
        },
      },
    },
    "/reports/exits": {
      get: {
        summary: "Cars exited between two datetimes with total charged amount (paginated)",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "startDate", in: "query", required: true, schema: { type: "string", format: "date-time" } },
          { name: "endDate", in: "query", required: true, schema: { type: "string", format: "date-time" } },
          { name: "page", in: "query", schema: { type: "integer", default: 1 } },
          { name: "limit", in: "query", schema: { type: "integer", default: 10 } },
        ],
        responses: {
          200: {
            description: "Paginated list of car exits with charged amounts",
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
    "/reports/revenue": {
      get: {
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
