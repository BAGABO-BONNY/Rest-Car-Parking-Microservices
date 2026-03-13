"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.entrySwaggerSpec = void 0;
exports.entrySwaggerSpec = {
    openapi: "3.0.3",
    info: {
        title: "Entry Service API",
        version: "1.0.0",
    },
    servers: [{ url: "http://localhost:8083" }],
    paths: {
        "/entries": {
            get: { summary: "List entries", security: [{ bearerAuth: [] }] },
            post: { summary: "Register car entry", security: [{ bearerAuth: [] }] },
        },
        "/entries/{id}/exit": {
            post: { summary: "Register car exit", security: [{ bearerAuth: [] }] },
        },
    },
    components: {
        securitySchemes: {
            bearerAuth: {
                type: "http",
                scheme: "bearer",
            },
        },
    },
};
