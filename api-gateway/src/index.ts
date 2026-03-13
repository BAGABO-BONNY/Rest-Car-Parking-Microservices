import cors from "cors";
import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import morgan from "morgan";
import swaggerUi from "swagger-ui-express";
import { env } from "./config/env.js";
import { proxyRoutes } from "./routes/proxyRoutes.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { gatewaySwaggerSpec } from "./swagger.js";
import { logger } from "./utils/logger.js";

const app = express();
app.set("trust proxy", 1);

app.use(helmet());
app.use(
  cors({
    origin: env.allowedOrigin,
    credentials: true,
  })
);
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
  })
);
app.use(morgan("combined"));

app.get("/health", (_req, res) => {
  res.json({ service: "api-gateway", status: "ok" });
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(gatewaySwaggerSpec));
app.use("/api", proxyRoutes);
app.use(express.json({ limit: "1mb" }));

app.use(errorHandler);

app.listen(env.port, () => {
  logger.info(`API Gateway running on port ${env.port}`);
});
