import DishCard from "../components/DishCard";
import Link from "next/link";
import pool from "@/db"; 

type Dish = {
  Id: number;
  Name: string;
  Price: string;
};

async function getDishes(): Promise<Dish[]> {
  const result = await pool.query('SELECT * FROM "Dishes" ORDER BY "Id"');
  return result.rows;
}

export default async function Dishes() {
  const dishes = await getDishes();

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#F9FAFB", fontFamily: "sans-serif" }}>
      {/* Шапка */}
      <header style={{ backgroundColor: "white", boxShadow: "0 2px 10px rgba(0,0,0,0.05)", padding: "20px 0" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Link href="/" style={{ fontSize: "24px", fontWeight: "900", color: "#F97316", textDecoration: "none" }}>
            FOOD DELIVERY
          </Link>
          <nav style={{ display: "flex", gap: "20px" }}>
            <Link href="/" style={{ color: "#555", textDecoration: "none", fontWeight: "bold" }}>Главная</Link>
            <Link href="/about" style={{ color: "#555", textDecoration: "none", fontWeight: "bold" }}>О нас</Link>
            <Link href="/contacts" style={{ color: "#555", textDecoration: "none", fontWeight: "bold" }}>Контакты</Link>
          </nav>
        </div>
      </header>

      {/* Контент */}
      <main style={{ maxWidth: "1000px", margin: "40px auto", padding: "0 20px" }}>
        <h1 style={{ fontSize: "36px", color: "#111", margin: "0 0 10px 0" }}>Меню</h1>
        <p style={{ color: "#666", marginBottom: "30px", fontSize: "18px" }}>Выберите блюдо — доставим за 30 минут</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
          {dishes.map((dish) => (
            <DishCard 
              key={dish.Id} 
              name={dish.Name} 
              price={Number(dish.Price)} 
            />
          ))}
        </div>
      </main>
    </div>
  );
}