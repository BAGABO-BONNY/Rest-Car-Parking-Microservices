"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.enteredCarsReport = enteredCarsReport;
exports.exitedCarsReport = exitedCarsReport;
exports.totalRevenueReport = totalRevenueReport;
const db_js_1 = require("../config/db.js");
function pagination(query) {
    const page = Number(query.page ?? 1);
    const limit = Number(query.limit ?? 10);
    const offset = (page - 1) * limit;
    return { page, limit, offset };
}
async function enteredCarsReport(req, res) {
    const { startDate, endDate } = req.query;
    const { page, limit, offset } = pagination(req.query);
    const dataResult = await db_js_1.pool.query(`SELECT ce.*, p.name AS parking_name
     FROM car_entries ce
     JOIN parkings p ON p.id = ce.parking_id
     WHERE ce.entry_datetime BETWEEN $1 AND $2
     ORDER BY ce.entry_datetime DESC
     LIMIT $3 OFFSET $4`, [startDate, endDate, limit, offset]);
    const countResult = await db_js_1.pool.query(`SELECT COUNT(*)::int AS total
     FROM car_entries
     WHERE entry_datetime BETWEEN $1 AND $2`, [startDate, endDate]);
    res.json({
        data: dataResult.rows,
        pagination: {
            page,
            limit,
            total: countResult.rows[0].total,
            totalPages: Math.ceil(countResult.rows[0].total / limit),
        },
    });
}
async function exitedCarsReport(req, res) {
    const { startDate, endDate } = req.query;
    const { page, limit, offset } = pagination(req.query);
    const dataResult = await db_js_1.pool.query(`SELECT ce.*, p.name AS parking_name
     FROM car_entries ce
     JOIN parkings p ON p.id = ce.parking_id
     WHERE ce.exit_datetime BETWEEN $1 AND $2
     ORDER BY ce.exit_datetime DESC
     LIMIT $3 OFFSET $4`, [startDate, endDate, limit, offset]);
    const countResult = await db_js_1.pool.query(`SELECT COUNT(*)::int AS total
     FROM car_entries
     WHERE exit_datetime BETWEEN $1 AND $2`, [startDate, endDate]);
    res.json({
        data: dataResult.rows,
        pagination: {
            page,
            limit,
            total: countResult.rows[0].total,
            totalPages: Math.ceil(countResult.rows[0].total / limit),
        },
    });
}
async function totalRevenueReport(req, res) {
    const { startDate, endDate } = req.query;
    const result = await db_js_1.pool.query(`SELECT COALESCE(SUM(charged_amount), 0)::numeric(10,2) AS total_revenue
     FROM car_entries
     WHERE exit_datetime BETWEEN $1 AND $2`, [startDate, endDate]);
    res.json({
        totalRevenue: Number(result.rows[0].total_revenue),
    });
}
