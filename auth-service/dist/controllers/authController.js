"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = register;
exports.login = login;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const db_js_1 = require("../config/db.js");
const tokenService_js_1 = require("../services/tokenService.js");
let hasRoleColumnCache = null;
async function hasRoleColumn() {
    if (hasRoleColumnCache !== null) {
        return hasRoleColumnCache;
    }
    const result = await db_js_1.pool.query(`SELECT EXISTS (
      SELECT 1
      FROM information_schema.columns
      WHERE table_schema = 'public'
        AND table_name = 'users'
        AND column_name = 'role'
    ) AS exists`);
    hasRoleColumnCache = Boolean(result.rows[0]?.exists);
    return hasRoleColumnCache;
}
function mapDatabaseError(error) {
    const databaseError = error;
    if (databaseError?.code === "28P01") {
        return {
            status: 503,
            message: "Database authentication failed. Update DATABASE_URL in auth-service/.env with your real PostgreSQL username and password.",
        };
    }
    return {
        status: 500,
        message: databaseError?.message ?? "Internal server error",
    };
}
async function register(req, res, next) {
    try {
        const { firstName, lastName, email, password, role } = req.body;
        const roleExists = await hasRoleColumn();
        const existing = await db_js_1.pool.query("SELECT id FROM users WHERE email = $1", [
            email,
        ]);
        if (existing.rowCount) {
            return res.status(409).json({ message: "Email already exists" });
        }
        const hash = await bcryptjs_1.default.hash(password, 12);
        const result = roleExists
            ? await db_js_1.pool.query(`INSERT INTO users(first_name, last_name, email, password, role)
           VALUES($1, $2, $3, $4, $5)
           RETURNING id, first_name, last_name, email, role, created_at`, [firstName, lastName, email, hash, role ?? "ATTENDANT"])
            : await db_js_1.pool.query(`INSERT INTO users(first_name, last_name, email, password)
           VALUES($1, $2, $3, $4)
           RETURNING id, first_name, last_name, email, created_at`, [firstName, lastName, email, hash]);
        const user = result.rows[0];
        const safeRole = roleExists ? user.role : "ATTENDANT";
        const token = (0, tokenService_js_1.signToken)({
            userId: user.id,
            email: user.email,
            role: safeRole,
        });
        return res.status(201).json({
            message: "User registered successfully",
            token,
            user: {
                ...user,
                role: safeRole,
            },
        });
    }
    catch (error) {
        const mapped = mapDatabaseError(error);
        if (mapped.status === 503) {
            return res.status(mapped.status).json({ message: mapped.message });
        }
        next(error);
    }
}
async function login(req, res, next) {
    try {
        const { email, password } = req.body;
        const roleExists = await hasRoleColumn();
        const result = await db_js_1.pool.query("SELECT * FROM users WHERE email = $1", [email]);
        if (!result.rowCount) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        const user = result.rows[0];
        const isMatch = await bcryptjs_1.default.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        const token = (0, tokenService_js_1.signToken)({
            userId: user.id,
            email: user.email,
            role: roleExists ? user.role : "ATTENDANT",
        });
        return res.json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                first_name: user.first_name,
                last_name: user.last_name,
                email: user.email,
                role: roleExists ? user.role : "ATTENDANT",
            },
        });
    }
    catch (error) {
        const mapped = mapDatabaseError(error);
        if (mapped.status === 503) {
            return res.status(mapped.status).json({ message: mapped.message });
        }
        next(error);
    }
}
