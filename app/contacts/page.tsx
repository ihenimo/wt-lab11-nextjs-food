import Link from "next/link";

export default function Contacts() {
  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#F9FAFB", padding: "40px 20px", fontFamily: "sans-serif", display: "flex", justifyContent: "center" }}>
      <div style={{ backgroundColor: "white", padding: "40px", borderRadius: "15px", boxShadow: "0 4px 20px rgba(0,0,0,0.05)", maxWidth: "600px", width: "100%", height: "fit-content" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #eee", paddingBottom: "20px", marginBottom: "20px" }}>
          <h1 style={{ fontSize: "28px", margin: 0, color: "#111" }}>Контакты</h1>
          <Link href="/" style={{ color: "#F97316", textDecoration: "none", fontWeight: "bold", backgroundColor: "#FFF3E0", padding: "8px 15px", borderRadius: "8px" }}>← На главную</Link>
        </div>
        
        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <div style={{ backgroundColor: "#F9FAFB", padding: "15px", borderRadius: "10px", border: "1px solid #eee" }}>
            <p style={{ margin: "0 0 5px 0", fontSize: "12px", color: "#888", fontWeight: "bold", textTransform: "uppercase" }}>📍 Адрес</p>
            <p style={{ margin: 0, fontSize: "16px", color: "#333", fontWeight: "bold" }}>г. Минск, ул. Вкусная, д. 10</p>
          </div>

          <div style={{ backgroundColor: "#F9FAFB", padding: "15px", borderRadius: "10px", border: "1px solid #eee" }}>
            <p style={{ margin: "0 0 5px 0", fontSize: "12px", color: "#888", fontWeight: "bold", textTransform: "uppercase" }}>📞 Телефон</p>
            <p style={{ margin: 0, fontSize: "16px", color: "#333", fontWeight: "bold" }}>+375 (29) 123-45-67</p>
          </div>

          <div style={{ backgroundColor: "#F9FAFB", padding: "15px", borderRadius: "10px", border: "1px solid #eee" }}>
            <p style={{ margin: "0 0 5px 0", fontSize: "12px", color: "#888", fontWeight: "bold", textTransform: "uppercase" }}>✉️ Почта</p>
            <p style={{ margin: 0, fontSize: "16px", color: "#333", fontWeight: "bold" }}>info@food-delivery.by</p>
          </div>
        </div>
      </div>
    </main>
  );
}