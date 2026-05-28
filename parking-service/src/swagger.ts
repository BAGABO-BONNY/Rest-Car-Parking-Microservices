export const parkingSwaggerSpec = {
  openapi: "3.0.3",
  info: {
    title: "Parking Service API",
    version: "1.0.0",
    description: "Parking location management",
  },
  servers: [{ url: "http://localhost:8082" }],
  components: {
    securitySchemes: {
      bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
    },
    schemas: {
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
    "/parkings": {
      get: {
        summary: "List all parking locations (paginated)",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "page", in: "query", schema: { type: "integer", default: 1 } },
          { name: "limit", in: "query", schema: { type: "integer", default: 10 } },
        ],
        responses: {
          200: {
            description: "Paginated list of parking locations",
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
          401: { description: "Unauthorized", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
        },
      },
      post: {
        summary: "Create a new parking location (Admin only)",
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
          401: { description: "Unauthorized", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
          403: { description: "Forbidden – Admin only", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
        },
      },
    },
    "/parkings/{id}": {
      patch: {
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
  },
};
