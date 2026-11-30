import Link from "next/link";

export default function Home() {
  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#FFF3E0", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", fontFamily: "sans-serif" }}>
      <div style={{ backgroundColor: "white", padding: "40px", borderRadius: "20px", boxShadow: "0 10px 25px rgba(0,0,0,0.1)", maxWidth: "450px", width: "100%", textAlign: "center" }}>
        <h1 style={{ fontSize: "36px", fontWeight: "900", color: "#F97316", margin: "0 0 10px 0" }}>FOOD DELIVERY</h1>
        <p style={{ color: "#666", marginBottom: "30px" }}>Самая быстрая доставка вкусной еды в городе</p>
        
        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <Link href="/dishes" style={{ backgroundColor: "#F97316", color: "white", padding: "15px", borderRadius: "10px", textDecoration: "none", fontWeight: "bold", fontSize: "18px", boxShadow: "0 4px 10px rgba(249, 115, 22, 0.3)" }}>
            Смотреть меню 🍕
          </Link>
          
          <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "15px" }}>
            <Link href="/about" style={{ color: "#F97316", textDecoration: "none", fontWeight: "bold" }}>О нас</Link>
            <Link href="/contacts" style={{ color: "#F97316", textDecoration: "none", fontWeight: "bold" }}>Контакты</Link>
          </div>
        </div>
      </div>
    </main>
  );
}