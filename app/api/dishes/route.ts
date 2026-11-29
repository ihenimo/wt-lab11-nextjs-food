import pool from "../../../db";
import { connection } from "next/server"; // <--- ДОБАВИТЬ ИМПОРТ

export async function GET() {
  await connection(); // <--- ДОБАВИТЬ ЭТО
  
  try {
    // @ts-ignore
    const result = await pool.query('SELECT * FROM "Dishes" ORDER BY "Id"');
    return Response.json(result.rows);
  } catch (error: any) {
    console.error("Ошибка базы:", error);
    return Response.json({ error: "Ошибка подключения" }, { status: 500 });
  }
}