"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const logger_js_1 = require("../utils/logger.js");
function errorHandler(err, _req, res, _next) {
    logger_js_1.logger.error("Auth service error", { message: err.message, stack: err.stack });
    res.status(500).json({ message: "Internal server error" });
}
