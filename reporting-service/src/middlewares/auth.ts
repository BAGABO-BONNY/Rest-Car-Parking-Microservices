import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Missing or invalid token" });
  }

  try {
    req.user = jwt.verify(authHeader.split(" ")[1], env.jwtSecret) as {
      userId: string;
      email: string;
      role: "ADMIN" | "ATTENDANT";
    };
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}
