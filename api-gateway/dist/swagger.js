"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gatewaySwaggerSpec = void 0;
exports.gatewaySwaggerSpec = {
    openapi: "3.0.3",
    info: {
        title: "API Gateway - Car Parking Management",
        version: "1.0.0",
        description: "Gateway for XWZ LTD car parking microservices",
    },
    servers: [{ url: "http://localhost:8080" }],
    paths: {
        "/api/auth/register": { post: { summary: "Register user" } },
        "/api/auth/login": { post: { summary: "Login user" } },
        "/api/parkings": {
            get: { summary: "List parkings" },
            post: { summary: "Create parking (Admin)" },
        },
        "/api/entries": {
            get: { summary: "List car entries" },
            post: { summary: "Register car entry" },
        },
        "/api/entries/{id}/exit": {
            post: { summary: "Register car exit" },
        },
        "/api/reports/revenue": { get: { summary: "Get total revenue" } },
    },
};
