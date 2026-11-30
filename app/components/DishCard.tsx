type DishCardProps = {
  name: string;
  price: number;
};

export default function DishCard({ name, price }: DishCardProps) {
  return (
    <div style={{ backgroundColor: "white", borderRadius: "15px", overflow: "hidden", boxShadow: "0 4px 15px rgba(0,0,0,0.05)", border: "1px solid #f0f0f0", display: "flex", flexDirection: "column" }}>
      {/* Имитация картинки блюда */}
      <div style={{ height: "120px", backgroundColor: "#FFEDD5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "40px" }}>
        🍽️
      </div>
      
      <div style={{ padding: "20px", display: "flex", flexDirection: "column", flexGrow: 1 }}>
        <h2 style={{ fontSize: "20px", fontWeight: "bold", color: "#333", margin: "0 0 5px 0" }}>{name}</h2>
        <p style={{ fontSize: "14px", color: "#888", margin: "0 0 20px 0" }}>Свежие ингредиенты, безупречный вкус.</p>
        
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto", paddingTop: "15px", borderTop: "1px solid #eee" }}>
          <span style={{ fontSize: "22px", fontWeight: "900", color: "#333" }}>{price} <span style={{ fontSize: "14px", color: "#888", fontWeight: "normal" }}>BYN</span></span>
          <button style={{ backgroundColor: "#FFEDD5", color: "#F97316", border: "none", padding: "10px 15px", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
}