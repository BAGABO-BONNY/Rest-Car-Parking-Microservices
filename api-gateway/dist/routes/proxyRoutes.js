"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.proxyRoutes = void 0;
const express_1 = require("express");
const http_proxy_middleware_1 = require("http-proxy-middleware");
const env_js_1 = require("../config/env.js");
const logger_js_1 = require("../utils/logger.js");
exports.proxyRoutes = (0, express_1.Router)();
const proxyConfig = {
    changeOrigin: true,
    xfwd: true,
    timeout: 20000,
    on: {
        error: (err, req, res) => {
            logger_js_1.logger.error("Proxy upstream error", {
                path: req?.originalUrl,
                message: err.message,
            });
            if (!res.headersSent) {
                res.status(502).json({
                    message: "Upstream service unavailable",
                    detail: err.message,
                });
            }
        },
    },
};
exports.proxyRoutes.use("/auth", (0, http_proxy_middleware_1.createProxyMiddleware)({
    ...proxyConfig,
    target: `${env_js_1.env.authServiceUrl}/auth`,
}));
exports.proxyRoutes.use("/parkings", (0, http_proxy_middleware_1.createProxyMiddleware)({
    ...proxyConfig,
    target: `${env_js_1.env.parkingServiceUrl}/parkings`,
}));
exports.proxyRoutes.use("/entries", (0, http_proxy_middleware_1.createProxyMiddleware)({
    ...proxyConfig,
    target: `${env_js_1.env.entryServiceUrl}/entries`,
}));
exports.proxyRoutes.use("/reports", (0, http_proxy_middleware_1.createProxyMiddleware)({
    ...proxyConfig,
    target: `${env_js_1.env.reportingServiceUrl}/reports`,
}));
