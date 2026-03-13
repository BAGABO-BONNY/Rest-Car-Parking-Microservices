"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const morgan_1 = __importDefault(require("morgan"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const env_js_1 = require("./config/env.js");
const proxyRoutes_js_1 = require("./routes/proxyRoutes.js");
const errorHandler_js_1 = require("./middlewares/errorHandler.js");
const swagger_js_1 = require("./swagger.js");
const logger_js_1 = require("./utils/logger.js");
const app = (0, express_1.default)();
app.set("trust proxy", 1);
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)({
    origin: env_js_1.env.allowedOrigin,
    credentials: true,
}));
app.use((0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
}));
app.use((0, morgan_1.default)("combined"));
app.get("/health", (_req, res) => {
    res.json({ service: "api-gateway", status: "ok" });
});
app.use("/api-docs", swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_js_1.gatewaySwaggerSpec));
app.use("/api", proxyRoutes_js_1.proxyRoutes);
app.use(express_1.default.json({ limit: "1mb" }));
app.use(errorHandler_js_1.errorHandler);
app.listen(env_js_1.env.port, () => {
    logger_js_1.logger.info(`API Gateway running on port ${env_js_1.env.port}`);
});
