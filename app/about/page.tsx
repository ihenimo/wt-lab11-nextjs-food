import Link from "next/link";

export default function About() {
  return (
    <main style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>О приложении</h1>
      <p><Link href="/">← Вернуться на главную</Link></p>
      
      <p>Это учебное приложение по дисциплине Web-технологии.</p>
      <p>Приложение разработано с использованием Next.js для сервиса доставки еды.</p>
    </main>
  );
}