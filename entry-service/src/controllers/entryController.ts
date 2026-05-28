import { Request, Response } from "express";
import { randomUUID } from "crypto";
import { pool } from "../config/db.js";
import { calculateBilling } from "../utils/billing.js";

export async function getEntry(req: Request, res: Response) {
  const { id } = req.params;

  const result = await pool.query(
    `SELECT ce.*, p.name AS parking_name, p.fee_per_hour,
            t.ticket_number, t.generated_at AS ticket_generated_at
     FROM car_entries ce
     JOIN parkings p ON p.id = ce.parking_id
     LEFT JOIN tickets t ON t.car_entry_id = ce.id
     WHERE ce.id = $1`,
    [id]
  );

  if (!result.rowCount) {
    return res.status(404).json({ message: "Car entry not found" });
  }

  return res.json({ entry: result.rows[0] });
}

export async function registerEntry(req: Request, res: Response) {
  const { plateNumber, parkingId } = req.body;
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const parkingResult = await client.query(
      `SELECT * FROM parkings WHERE id = $1 FOR UPDATE`,
      [parkingId]
    );

    if (!parkingResult.rowCount) {
      await client.query("ROLLBACK");
      return res.status(404).json({ message: "Parking not found" });
    }

    const parking = parkingResult.rows[0];
    if (parking.available_spaces <= 0) {
      await client.query("ROLLBACK");
      return res.status(400).json({ message: "No available spaces" });
    }

    const entryResult = await client.query(
      `INSERT INTO car_entries(plate_number, parking_id)
       VALUES($1, $2)
       RETURNING *`,
      [plateNumber, parkingId]
    );

    const ticketResult = await client.query(
      `INSERT INTO tickets(car_entry_id, ticket_number)
       VALUES($1, $2)
       RETURNING *`,
      [entryResult.rows[0].id, `TKT-${Date.now()}-${randomUUID().slice(0, 8)}`]
    );

    await client.query(
      `UPDATE parkings SET available_spaces = available_spaces - 1 WHERE id = $1`,
      [parkingId]
    );

    await client.query("COMMIT");

    return res.status(201).json({
      message: "Car entry registered",
      entry: entryResult.rows[0],
      ticket: ticketResult.rows[0],
    });
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function registerExit(req: Request, res: Response) {
  const { id } = req.params;
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const entryResult = await client.query(
      `SELECT ce.*, p.fee_per_hour FROM car_entries ce
       JOIN parkings p ON p.id = ce.parking_id
       WHERE ce.id = $1 FOR UPDATE`,
      [id]
    );

    if (!entryResult.rowCount) {
      await client.query("ROLLBACK");
      return res.status(404).json({ message: "Car entry not found" });
    }

    const entry = entryResult.rows[0];
    if (entry.status === "EXITED") {
      await client.query("ROLLBACK");
      return res.status(400).json({ message: "Car already exited" });
    }

    const exitTime = new Date();
    const entryTime = new Date(entry.entry_datetime);
    const billing = calculateBilling(entryTime, exitTime, Number(entry.fee_per_hour));

    const updatedResult = await client.query(
      `UPDATE car_entries
       SET exit_datetime = $1,
           charged_amount = $2,
           status = 'EXITED'
       WHERE id = $3
       RETURNING *`,
      [exitTime.toISOString(), billing.chargedAmount, id]
    );

    await client.query(
      `UPDATE parkings SET available_spaces = available_spaces + 1 WHERE id = $1`,
      [entry.parking_id]
    );

    await client.query("COMMIT");

    return res.json({
      message: "Car exit registered",
      entry: updatedResult.rows[0],
      bill: billing,
    });
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function listEntries(req: Request, res: Response) {
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 10);
  const status = req.query.status as string | undefined;
  const offset = (page - 1) * limit;

  const values: Array<string | number> = [];
  let whereClause = "";

  if (status) {
    values.push(status);
    whereClause = `WHERE ce.status = $${values.length}`;
  }

  values.push(limit, offset);

  const dataResult = await pool.query(
    `SELECT ce.*, p.name as parking_name
     FROM car_entries ce
     JOIN parkings p ON p.id = ce.parking_id
     ${whereClause}
     ORDER BY ce.entry_datetime DESC
     LIMIT $${values.length - 1} OFFSET $${values.length}`,
    values
  );

  const countResult = await pool.query(
    `SELECT COUNT(*)::int AS total FROM car_entries ce ${whereClause}`,
    status ? [status] : []
  );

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
