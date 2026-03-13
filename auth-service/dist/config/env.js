"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.env = {
    port: Number(process.env.PORT ?? 8081),
    nodeEnv: process.env.NODE_ENV ?? "development",
    databaseUrl: process.env.DATABASE_URL ??
        "postgresql://postgres:postgres@localhost:5432/parking_system",
    jwtSecret: process.env.JWT_SECRET ?? "super-secret-key",
    jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? "1d",
    allowedOrigin: process.env.ALLOWED_ORIGIN ?? "http://localhost:5173",
};
