import DishCard from "../components/DishCard";
import Link from "next/link";
import pool from "@/db"; // Подключаем базу напрямую

type Dish = {
  Id: number;
  Name: string;
  Price: string;
};

async function getDishes(): Promise<Dish[]> {
  // Берем данные прямо из базы, без fetch!
  const result = await pool.query('SELECT * FROM "Dishes" ORDER BY "Id"');
  return result.rows;
}

export default async function Dishes() {
  const dishes = await getDishes();

  return (
    <main style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Меню блюд</h1>
      <p><Link href="/">← Вернуться на главную</Link></p>
      
      <div>
        {dishes.map((dish) => (
          <DishCard 
            key={dish.Id} 
            name={dish.Name} 
            price={Number(dish.Price)} 
          />
        ))}
      </div>
    </main>
  );
}