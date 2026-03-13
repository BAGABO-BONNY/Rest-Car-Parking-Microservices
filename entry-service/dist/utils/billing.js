"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateBilling = calculateBilling;
function calculateBilling(entryTime, exitTime, feePerHour) {
    const durationMs = exitTime.getTime() - entryTime.getTime();
    const hours = Math.ceil(durationMs / (1000 * 60 * 60));
    return {
        hours,
        chargedAmount: Number((hours * feePerHour).toFixed(2)),
    };
}
