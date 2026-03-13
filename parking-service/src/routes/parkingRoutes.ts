import { Router } from "express";
import { body, param, query } from "express-validator";
import {
  createParking,
  listParkings,
  updateParking,
} from "../controllers/parkingController.js";
import { requireAuth, requireRole } from "../middlewares/auth.js";
import { validateRequest } from "../middlewares/validateRequest.js";

export const parkingRoutes = Router();

parkingRoutes.get(
  "/",
  requireAuth,
  [query("page").optional().isInt({ min: 1 }), query("limit").optional().isInt({ min: 1, max: 100 })],
  validateRequest,
  listParkings
);

parkingRoutes.post(
  "/",
  requireAuth,
  requireRole("ADMIN"),
  [
    body("code").trim().notEmpty(),
    body("name").trim().notEmpty(),
    body("totalSpaces").isInt({ min: 1 }),
    body("availableSpaces").isInt({ min: 0 }),
    body("location").trim().notEmpty(),
    body("feePerHour").isFloat({ min: 0 }),
  ],
  validateRequest,
  createParking
);

parkingRoutes.patch(
  "/:id",
  requireAuth,
  requireRole("ADMIN"),
  [param("id").isUUID()],
  validateRequest,
  updateParking
);
