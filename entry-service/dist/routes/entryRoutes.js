"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.entryRoutes = void 0;
const express_1 = require("express");
const express_validator_1 = require("express-validator");
const entryController_js_1 = require("../controllers/entryController.js");
const auth_js_1 = require("../middlewares/auth.js");
const validateRequest_js_1 = require("../middlewares/validateRequest.js");
exports.entryRoutes = (0, express_1.Router)();
exports.entryRoutes.get("/", auth_js_1.requireAuth, [
    (0, express_validator_1.query)("page").optional().isInt({ min: 1 }),
    (0, express_validator_1.query)("limit").optional().isInt({ min: 1, max: 100 }),
    (0, express_validator_1.query)("status").optional().isIn(["ENTERED", "EXITED"]),
], validateRequest_js_1.validateRequest, entryController_js_1.listEntries);
exports.entryRoutes.post("/", auth_js_1.requireAuth, [(0, express_validator_1.body)("plateNumber").trim().notEmpty(), (0, express_validator_1.body)("parkingId").isUUID()], validateRequest_js_1.validateRequest, entryController_js_1.registerEntry);
exports.entryRoutes.post("/:id/exit", auth_js_1.requireAuth, [(0, express_validator_1.param)("id").isUUID()], validateRequest_js_1.validateRequest, entryController_js_1.registerExit);
