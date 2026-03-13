"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parkingSwaggerSpec = void 0;
exports.parkingSwaggerSpec = {
    openapi: "3.0.3",
    info: {
        title: "Parking Service API",
        version: "1.0.0",
    },
    servers: [{ url: "http://localhost:8082" }],
    paths: {
        "/parkings": {
            get: { summary: "List parkings (paginated)", security: [{ bearerAuth: [] }] },
            post: { summary: "Create parking (Admin)", security: [{ bearerAuth: [] }] },
        },
        "/parkings/{id}": {
            patch: { summary: "Update parking (Admin)", security: [{ bearerAuth: [] }] },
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
