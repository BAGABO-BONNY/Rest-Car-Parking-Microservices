import { Router } from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import { env } from "../config/env.js";
import { logger } from "../utils/logger.js";

export const proxyRoutes = Router();

const proxyConfig = {
  changeOrigin: true,
  xfwd: true,
  timeout: 20000,
  on: {
    error: (err: Error, req: any, res: any) => {
      logger.error("Proxy upstream error", {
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
} as const;

proxyRoutes.use(
  "/auth",
  createProxyMiddleware({
    ...proxyConfig,
    target: `${env.authServiceUrl}/auth`,
  })
);

proxyRoutes.use(
  "/parkings",
  createProxyMiddleware({
    ...proxyConfig,
    target: `${env.parkingServiceUrl}/parkings`,
  })
);

proxyRoutes.use(
  "/entries",
  createProxyMiddleware({
    ...proxyConfig,
    target: `${env.entryServiceUrl}/entries`,
  })
);

proxyRoutes.use(
  "/reports",
  createProxyMiddleware({
    ...proxyConfig,
    target: `${env.reportingServiceUrl}/reports`,
  })
);
