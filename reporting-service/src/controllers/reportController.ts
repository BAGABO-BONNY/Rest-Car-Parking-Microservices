import { Request, Response } from "express";
import { pool } from "../config/db.js";

/**
 * Normalize a date string from the frontend.
 * - A date-only string like "2026-05-28" becomes "2026-05-28T00:00:00.000Z"
 * - An existing datetime string is returned as-is.
 */
function normalizeStart(date: string): string {
  // If it's just a date (YYYY-MM-DD), append start of day
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return `${date}T00:00:00.000Z`;
  }
  return date;
}

function normalizeEnd(date: string): string {
  // If it's just a date (YYYY-MM-DD), append end of day so the full day is included
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return `${date}T23:59:59.999Z`;
  }
  return date;
}

export async function dashboardSummary(_req: Request, res: Response) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const [parkingCount, vehiclesInSession, revenueToday, totalEntriesToday] =
    await Promise.all([
      pool.query(`SELECT COUNT(*)::int AS total FROM parkings`),
      pool.query(
        `SELECT COUNT(*)::int AS total FROM car_entries WHERE status = 'ENTERED'`
      ),
      pool.query(
        `SELECT COALESCE(SUM(charged_amount), 0)::numeric(10,2) AS total
         FROM car_entries
         WHERE exit_datetime >= $1 AND exit_datetime < $2`,
        [today.toISOString(), tomorrow.toISOString()]
      ),
      pool.query(
        `SELECT COUNT(*)::int AS total FROM car_entries
         WHERE entry_datetime >= $1 AND entry_datetime < $2`,
        [today.toISOString(), tomorrow.toISOString()]
      ),
    ]);

  res.json({
    parkingLocations: parkingCount.rows[0].total,
    vehiclesInSession: vehiclesInSession.rows[0].total,
    revenueToday: Number(revenueToday.rows[0].total),
    totalEntriesToday: totalEntriesToday.rows[0].total,
  });
}

function pagination(query: Request["query"]) {
  const page = Number(query.page ?? 1);
  const limit = Number(query.limit ?? 10);
  const offset = (page - 1) * limit;
  return { page, limit, offset };
}

export async function enteredCarsReport(req: Request, res: Response) {
  const start = normalizeStart(req.query.startDate as string);
  const end = normalizeEnd(req.query.endDate as string);
  const { page, limit, offset } = pagination(req.query);

  const dataResult = await pool.query(
    `SELECT ce.*, p.name AS parking_name
     FROM car_entries ce
     JOIN parkings p ON p.id = ce.parking_id
     WHERE ce.entry_datetime BETWEEN $1 AND $2
     ORDER BY ce.entry_datetime DESC
     LIMIT $3 OFFSET $4`,
    [start, end, limit, offset]
  );

  const countResult = await pool.query(
    `SELECT COUNT(*)::int AS total
     FROM car_entries
     WHERE entry_datetime BETWEEN $1 AND $2`,
    [start, end]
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
  const start = normalizeStart(req.query.startDate as string);
  const end = normalizeEnd(req.query.endDate as string);
  const { page, limit, offset } = pagination(req.query);

  const dataResult = await pool.query(
    `SELECT ce.*, p.name AS parking_name
     FROM car_entries ce
     JOIN parkings p ON p.id = ce.parking_id
     WHERE ce.exit_datetime BETWEEN $1 AND $2
     ORDER BY ce.exit_datetime DESC
     LIMIT $3 OFFSET $4`,
    [start, end, limit, offset]
  );

  const countResult = await pool.query(
    `SELECT COUNT(*)::int AS total
     FROM car_entries
     WHERE exit_datetime BETWEEN $1 AND $2`,
    [start, end]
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
  const start = normalizeStart(req.query.startDate as string);
  const end = normalizeEnd(req.query.endDate as string);

  const result = await pool.query(
    `SELECT COALESCE(SUM(charged_amount), 0)::numeric(10,2) AS total_revenue
     FROM car_entries
     WHERE exit_datetime BETWEEN $1 AND $2`,
    [start, end]
  );

  res.json({
    totalRevenue: Number(result.rows[0].total_revenue),
  });
}
