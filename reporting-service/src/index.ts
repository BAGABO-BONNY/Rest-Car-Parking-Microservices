import cors from "cors";
import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import morgan from "morgan";
import swaggerUi from "swagger-ui-express";
import { env } from "./config/env.js";
import { reportRoutes } from "./routes/reportRoutes.js";
import { reportingSwaggerSpec } from "./swagger.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();
app.set("trust proxy", 1);

app.use(helmet());
app.use(cors({ origin: env.allowedOrigin, credentials: true }));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    standardHeaders: true,
    legacyHeaders: false,
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(morgan("combined"));

app.get("/health", (_req, res) => {
  res.json({ service: "reporting-service", status: "ok" });
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(reportingSwaggerSpec));
app.use("/reports", reportRoutes);

app.use(errorHandler);

app.listen(env.port, () => {
  console.log(`Reporting service running on port ${env.port}`);
});
