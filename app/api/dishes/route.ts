import pool from "../../../db";

export const dynamic = "force-dynamic"; // <--- ДОБАВИТЬ ЭТО

export async function GET() {
  try {
    // @ts-ignore
    const result = await pool.query('SELECT * FROM "Dishes" ORDER BY "Id"');
    return Response.json(result.rows);
  } catch (error: any) {
    console.error("Ошибка базы:", error);
    return Response.json({ error: "Ошибка подключения" }, { status: 500 });
  }
}