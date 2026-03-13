import { Router } from "express";
import { body } from "express-validator";
import { login, register } from "../controllers/authController.js";
import { validateRequest } from "../middlewares/validateRequest.js";
import { requireAuth } from "../middlewares/auth.js";

export const authRoutes = Router();

authRoutes.post(
  "/register",
  [
    body("firstName").trim().notEmpty(),
    body("lastName").trim().notEmpty(),
    body("email").isEmail(),
    body("password").isLength({ min: 6 }),
    body("role").optional().isIn(["ADMIN", "ATTENDANT"]),
  ],
  validateRequest,
  register
);

authRoutes.post(
  "/login",
  [body("email").isEmail(), body("password").notEmpty()],
  validateRequest,
  login
);

authRoutes.get("/me", requireAuth, (req, res) => {
  res.json({ user: req.user });
});
