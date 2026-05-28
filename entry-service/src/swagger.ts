export const entrySwaggerSpec = {
  openapi: "3.0.3",
  info: {
    title: "Entry Service API",
    version: "1.0.0",
    description: "Car entry, exit, ticket generation and billing",
  },
  servers: [{ url: "http://localhost:8083" }],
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
    "/entries": {
      get: {
        summary: "List car entries (paginated)",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "page", in: "query", schema: { type: "integer", default: 1 } },
          { name: "limit", in: "query", schema: { type: "integer", default: 10 } },
          { name: "status", in: "query", schema: { type: "string", enum: ["ENTERED", "EXITED"] } },
        ],
        responses: {
          200: {
            description: "Paginated list of car entries",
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
          401: { description: "Unauthorized", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
        },
      },
      post: {
        summary: "Register car entry and generate ticket",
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
          401: { description: "Unauthorized", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
          404: { description: "Parking not found", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
        },
      },
    },
    "/entries/{id}": {
      get: {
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
    "/entries/{id}/exit": {
      post: {
        summary: "Register car exit and generate bill",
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
  },
};
