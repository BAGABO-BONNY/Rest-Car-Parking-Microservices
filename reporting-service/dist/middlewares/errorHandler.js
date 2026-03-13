"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
function errorHandler(err, _req, res, _next) {
    res.status(500).json({ message: "Reporting service internal server error", error: err.message });
}
