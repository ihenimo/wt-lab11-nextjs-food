import DishCard from "../components/DishCard";

type Dish = {
  id: number;
  name: string;
  price: number;
};

async function getDishes(): Promise<Dish[]> {
  const response = await fetch("http://localhost:3000/api/dishes", {
    cache: "no-store",
  });
  return response.json();
}

export default async function Dishes() {
  const dishes = await getDishes();

  return (
    <main style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Меню блюд</h1>
      <div>
        {dishes.map((dish) => (
          <DishCard key={dish.id} name={dish.name} price={dish.price} />
        ))}
      </div>
    </main>
  );
}