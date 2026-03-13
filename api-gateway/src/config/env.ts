import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: Number(process.env.PORT ?? 8080),
  nodeEnv: process.env.NODE_ENV ?? "development",
  allowedOrigin: process.env.ALLOWED_ORIGIN ?? "http://localhost:5173",
  authServiceUrl: process.env.AUTH_SERVICE_URL ?? "http://localhost:8081",
  parkingServiceUrl: process.env.PARKING_SERVICE_URL ?? "http://localhost:8082",
  entryServiceUrl: process.env.ENTRY_SERVICE_URL ?? "http://localhost:8083",
  reportingServiceUrl:
    process.env.REPORTING_SERVICE_URL ?? "http://localhost:8084",
};
