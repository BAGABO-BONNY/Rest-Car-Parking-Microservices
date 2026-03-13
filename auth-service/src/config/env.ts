import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: Number(process.env.PORT ?? 8081),
  nodeEnv: process.env.NODE_ENV ?? "development",
  databaseUrl:
    process.env.DATABASE_URL ??
    "postgresql://postgres:postgres@localhost:5432/parking_system",
  jwtSecret: process.env.JWT_SECRET ?? "super-secret-key",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? "1d",
  allowedOrigin: process.env.ALLOWED_ORIGIN ?? "http://localhost:5173",
};
