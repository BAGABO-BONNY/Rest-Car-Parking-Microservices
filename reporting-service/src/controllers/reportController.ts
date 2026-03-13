import { Request, Response } from "express";
import { pool } from "../config/db.js";

function pagination(query: Request["query"]) {
  const page = Number(query.page ?? 1);
  const limit = Number(query.limit ?? 10);
  const offset = (page - 1) * limit;
  return { page, limit, offset };
}

export async function enteredCarsReport(req: Request, res: Response) {
  const { startDate, endDate } = req.query;
  const { page, limit, offset } = pagination(req.query);

  const dataResult = await pool.query(
    `SELECT ce.*, p.name AS parking_name
     FROM car_entries ce
     JOIN parkings p ON p.id = ce.parking_id
     WHERE ce.entry_datetime BETWEEN $1 AND $2
     ORDER BY ce.entry_datetime DESC
     LIMIT $3 OFFSET $4`,
    [startDate, endDate, limit, offset]
  );

  const countResult = await pool.query(
    `SELECT COUNT(*)::int AS total
     FROM car_entries
     WHERE entry_datetime BETWEEN $1 AND $2`,
    [startDate, endDate]
  );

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

export async function exitedCarsReport(req: Request, res: Response) {
  const { startDate, endDate } = req.query;
  const { page, limit, offset } = pagination(req.query);

  const dataResult = await pool.query(
    `SELECT ce.*, p.name AS parking_name
     FROM car_entries ce
     JOIN parkings p ON p.id = ce.parking_id
     WHERE ce.exit_datetime BETWEEN $1 AND $2
     ORDER BY ce.exit_datetime DESC
     LIMIT $3 OFFSET $4`,
    [startDate, endDate, limit, offset]
  );

  const countResult = await pool.query(
    `SELECT COUNT(*)::int AS total
     FROM car_entries
     WHERE exit_datetime BETWEEN $1 AND $2`,
    [startDate, endDate]
  );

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

export async function totalRevenueReport(req: Request, res: Response) {
  const { startDate, endDate } = req.query;

  const result = await pool.query(
    `SELECT COALESCE(SUM(charged_amount), 0)::numeric(10,2) AS total_revenue
     FROM car_entries
     WHERE exit_datetime BETWEEN $1 AND $2`,
    [startDate, endDate]
  );

  res.json({
    totalRevenue: Number(result.rows[0].total_revenue),
  });
}
