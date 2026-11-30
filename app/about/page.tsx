import Link from "next/link";

export default function About() {
  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#F9FAFB", padding: "40px 20px", fontFamily: "sans-serif", display: "flex", justifyContent: "center" }}>
      <div style={{ backgroundColor: "white", padding: "40px", borderRadius: "15px", boxShadow: "0 4px 20px rgba(0,0,0,0.05)", maxWidth: "600px", width: "100%", height: "fit-content" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #eee", paddingBottom: "20px", marginBottom: "20px" }}>
          <h1 style={{ fontSize: "28px", margin: 0, color: "#111" }}>О приложении</h1>
          <Link href="/" style={{ color: "#F97316", textDecoration: "none", fontWeight: "bold", backgroundColor: "#FFF3E0", padding: "8px 15px", borderRadius: "8px" }}>← На главную</Link>
        </div>
        <p style={{ color: "#444", lineHeight: "1.6", fontSize: "16px" }}>
          Добро пожаловать в наш сервис доставки еды! Это учебное приложение по дисциплине <strong>Web-технологии</strong>.
        </p>
        <p style={{ color: "#444", lineHeight: "1.6", fontSize: "16px" }}>
          Приложение разработано с использованием современного фреймворка <strong>Next.js</strong> и подключено к базе данных <strong>PostgreSQL</strong>.
        </p>
        <div style={{ backgroundColor: "#FFF3E0", color: "#D84315", padding: "15px", borderRadius: "10px", marginTop: "20px", fontWeight: "bold" }}>
          Мы готовим только из свежих продуктов и доставляем заказы максимально быстро!
        </div>
      </div>
    </main>
  );
}