type DishCardProps = {
  name: string;
  price: number;
};

export default function DishCard({ name, price }: DishCardProps) {
  return (
    <article style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0", borderRadius: "5px" }}>
      <h2>{name}</h2>
      <p>Цена: {price} BYN</p>
    </article>
  );
}