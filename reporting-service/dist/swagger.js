"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reportingSwaggerSpec = void 0;
exports.reportingSwaggerSpec = {
    openapi: "3.0.3",
    info: {
        title: "Reporting Service API",
        version: "1.0.0",
    },
    servers: [{ url: "http://localhost:8084" }],
    paths: {
        "/reports/entries": {
            get: { summary: "Cars entered report", security: [{ bearerAuth: [] }] },
        },
        "/reports/exits": {
            get: { summary: "Cars exited report", security: [{ bearerAuth: [] }] },
        },
        "/reports/revenue": {
            get: { summary: "Total revenue report", security: [{ bearerAuth: [] }] },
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
