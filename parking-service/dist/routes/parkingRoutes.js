"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parkingRoutes = void 0;
const express_1 = require("express");
const express_validator_1 = require("express-validator");
const parkingController_js_1 = require("../controllers/parkingController.js");
const auth_js_1 = require("../middlewares/auth.js");
const validateRequest_js_1 = require("../middlewares/validateRequest.js");
exports.parkingRoutes = (0, express_1.Router)();
exports.parkingRoutes.get("/", auth_js_1.requireAuth, [(0, express_validator_1.query)("page").optional().isInt({ min: 1 }), (0, express_validator_1.query)("limit").optional().isInt({ min: 1, max: 100 })], validateRequest_js_1.validateRequest, parkingController_js_1.listParkings);
exports.parkingRoutes.post("/", auth_js_1.requireAuth, (0, auth_js_1.requireRole)("ADMIN"), [
    (0, express_validator_1.body)("code").trim().notEmpty(),
    (0, express_validator_1.body)("name").trim().notEmpty(),
    (0, express_validator_1.body)("totalSpaces").isInt({ min: 1 }),
    (0, express_validator_1.body)("availableSpaces").isInt({ min: 0 }),
    (0, express_validator_1.body)("location").trim().notEmpty(),
    (0, express_validator_1.body)("feePerHour").isFloat({ min: 0 }),
], validateRequest_js_1.validateRequest, parkingController_js_1.createParking);
exports.parkingRoutes.patch("/:id", auth_js_1.requireAuth, (0, auth_js_1.requireRole)("ADMIN"), [(0, express_validator_1.param)("id").isUUID()], validateRequest_js_1.validateRequest, parkingController_js_1.updateParking);
