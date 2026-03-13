import { Request, Response } from "express";
import { pool } from "../config/db.js";

export async function createParking(req: Request, res: Response) {
  const { code, name, totalSpaces, availableSpaces, location, feePerHour } = req.body;

  const result = await pool.query(
    `INSERT INTO parkings(code, name, total_spaces, available_spaces, location, fee_per_hour)
     VALUES($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [code, name, totalSpaces, availableSpaces, location, feePerHour]
  );

  return res.status(201).json({ message: "Parking created", parking: result.rows[0] });
}

export async function listParkings(req: Request, res: Response) {
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 10);
  const offset = (page - 1) * limit;

  const [dataResult, countResult] = await Promise.all([
    pool.query(
      `SELECT * FROM parkings ORDER BY created_at DESC LIMIT $1 OFFSET $2`,
      [limit, offset]
    ),
    pool.query(`SELECT COUNT(*)::int AS total FROM parkings`),
  ]);

  return res.json({
    data: dataResult.rows,
    pagination: {
      page,
      limit,
      total: countResult.rows[0].total,
      totalPages: Math.ceil(countResult.rows[0].total / limit),
    },
  });
}

export async function updateParking(req: Request, res: Response) {
  const { id } = req.params;
  const { availableSpaces, feePerHour, name, location, totalSpaces } = req.body;

  const result = await pool.query(
    `UPDATE parkings
     SET available_spaces = COALESCE($1, available_spaces),
         fee_per_hour = COALESCE($2, fee_per_hour),
         name = COALESCE($3, name),
         location = COALESCE($4, location),
         total_spaces = COALESCE($5, total_spaces)
     WHERE id = $6
     RETURNING *`,
    [availableSpaces, feePerHour, name, location, totalSpaces, id]
  );

  if (!result.rowCount) {
    return res.status(404).json({ message: "Parking not found" });
  }

  return res.json({ message: "Parking updated", parking: result.rows[0] });
}
