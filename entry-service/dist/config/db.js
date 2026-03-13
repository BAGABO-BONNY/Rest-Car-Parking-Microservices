"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pool = void 0;
const pg_1 = require("pg");
const env_js_1 = require("./env.js");
exports.pool = new pg_1.Pool({
    connectionString: env_js_1.env.databaseUrl,
    max: 10,
    idleTimeoutMillis: 30000,
    ssl: env_js_1.env.nodeEnv === "production" ? { rejectUnauthorized: false } : false,
});
