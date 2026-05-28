import { Router } from "express";
import { body, param, query } from "express-validator";
import {
  listEntries,
  getEntry,
  registerEntry,
  registerExit,
} from "../controllers/entryController.js";
import { requireAuth } from "../middlewares/auth.js";
import { validateRequest } from "../middlewares/validateRequest.js";

export const entryRoutes = Router();

entryRoutes.get(
  "/",
  requireAuth,
  [
    query("page").optional().isInt({ min: 1 }),
    query("limit").optional().isInt({ min: 1, max: 100 }),
    query("status").optional().isIn(["ENTERED", "EXITED"]),
  ],
  validateRequest,
  listEntries
);

entryRoutes.get(
  "/:id",
  requireAuth,
  [param("id").isUUID()],
  validateRequest,
  getEntry
);

entryRoutes.post(
  "/",
  requireAuth,
  [body("plateNumber").trim().notEmpty(), body("parkingId").isUUID()],
  validateRequest,
  registerEntry
);

entryRoutes.post(
  "/:id/exit",
  requireAuth,
  [param("id").isUUID()],
  validateRequest,
  registerExit
);
