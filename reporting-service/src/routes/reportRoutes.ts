import { Router } from "express";
import { query } from "express-validator";
import {
  enteredCarsReport,
  exitedCarsReport,
  totalRevenueReport,
  dashboardSummary,
} from "../controllers/reportController.js";
import { requireAuth } from "../middlewares/auth.js";
import { validateRequest } from "../middlewares/validateRequest.js";

export const reportRoutes = Router();

const reportValidators = [
  query("startDate").isISO8601({ strict: false }),
  query("endDate").isISO8601({ strict: false }),
  query("page").optional().isInt({ min: 1 }),
  query("limit").optional().isInt({ min: 1, max: 100 }),
];

reportRoutes.get("/entries", requireAuth, reportValidators, validateRequest, enteredCarsReport);
reportRoutes.get("/exits", requireAuth, reportValidators, validateRequest, exitedCarsReport);
reportRoutes.get(
  "/revenue",
  requireAuth,
  [query("startDate").isISO8601({ strict: false }), query("endDate").isISO8601({ strict: false })],
  validateRequest,
  totalRevenueReport
);
reportRoutes.get("/summary", requireAuth, dashboardSummary);
