"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRoutes = void 0;
const express_1 = require("express");
const express_validator_1 = require("express-validator");
const authController_js_1 = require("../controllers/authController.js");
const validateRequest_js_1 = require("../middlewares/validateRequest.js");
const auth_js_1 = require("../middlewares/auth.js");
exports.authRoutes = (0, express_1.Router)();
exports.authRoutes.post("/register", [
    (0, express_validator_1.body)("firstName").trim().notEmpty(),
    (0, express_validator_1.body)("lastName").trim().notEmpty(),
    (0, express_validator_1.body)("email").isEmail(),
    (0, express_validator_1.body)("password").isLength({ min: 6 }),
    (0, express_validator_1.body)("role").optional().isIn(["ADMIN", "ATTENDANT"]),
], validateRequest_js_1.validateRequest, authController_js_1.register);
exports.authRoutes.post("/login", [(0, express_validator_1.body)("email").isEmail(), (0, express_validator_1.body)("password").notEmpty()], validateRequest_js_1.validateRequest, authController_js_1.login);
exports.authRoutes.get("/me", auth_js_1.requireAuth, (req, res) => {
    res.json({ user: req.user });
});
