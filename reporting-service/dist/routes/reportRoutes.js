"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reportRoutes = void 0;
const express_1 = require("express");
const express_validator_1 = require("express-validator");
const reportController_js_1 = require("../controllers/reportController.js");
const auth_js_1 = require("../middlewares/auth.js");
const validateRequest_js_1 = require("../middlewares/validateRequest.js");
exports.reportRoutes = (0, express_1.Router)();
const reportValidators = [
    (0, express_validator_1.query)("startDate").isISO8601(),
    (0, express_validator_1.query)("endDate").isISO8601(),
    (0, express_validator_1.query)("page").optional().isInt({ min: 1 }),
    (0, express_validator_1.query)("limit").optional().isInt({ min: 1, max: 100 }),
];
exports.reportRoutes.get("/entries", auth_js_1.requireAuth, reportValidators, validateRequest_js_1.validateRequest, reportController_js_1.enteredCarsReport);
exports.reportRoutes.get("/exits", auth_js_1.requireAuth, reportValidators, validateRequest_js_1.validateRequest, reportController_js_1.exitedCarsReport);
exports.reportRoutes.get("/revenue", auth_js_1.requireAuth, [(0, express_validator_1.query)("startDate").isISO8601(), (0, express_validator_1.query)("endDate").isISO8601()], validateRequest_js_1.validateRequest, reportController_js_1.totalRevenueReport);
