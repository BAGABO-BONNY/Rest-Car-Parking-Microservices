"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authSwaggerSpec = void 0;
exports.authSwaggerSpec = {
    openapi: "3.0.3",
    info: {
        title: "Auth Service API",
        version: "1.0.0",
        description: "Authentication and user management",
    },
    servers: [{ url: "http://localhost:8081" }],
    paths: {
        "/auth/register": {
            post: {
                summary: "Register user",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    firstName: { type: "string" },
                                    lastName: { type: "string" },
                                    email: { type: "string" },
                                    password: { type: "string" },
                                    role: { type: "string", enum: ["ADMIN", "ATTENDANT"] },
                                },
                            },
                        },
                    },
                },
                responses: {
                    201: { description: "Created" },
                    409: { description: "Email exists" },
                },
            },
        },
        "/auth/login": {
            post: {
                summary: "Login",
                responses: { 200: { description: "Success" } },
            },
        },
        "/auth/me": {
            get: {
                summary: "Get current user",
                security: [{ bearerAuth: [] }],
            },
        },
    },
    components: {
        securitySchemes: {
            bearerAuth: {
                type: "http",
                scheme: "bearer",
                bearerFormat: "JWT",
            },
        },
    },
};
