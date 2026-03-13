"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAuth = requireAuth;
const tokenService_js_1 = require("../services/tokenService.js");
function requireAuth(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Missing or invalid token" });
    }
    const token = authHeader.split(" ")[1];
    try {
        req.user = (0, tokenService_js_1.verifyToken)(token);
        next();
    }
    catch {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}
