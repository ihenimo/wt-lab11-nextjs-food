import Link from "next/link";

export default function Contacts() {
  return (
    <main style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Контакты</h1>
      <p><Link href="/">← Вернуться на главную</Link></p>
      
      <p>Адрес: г. Минск, ул. Вкусная, д. 10</p>
      <p>Телефон: +375 (29) 123-45-67</p>
      <p>Электронная почта: info@food-delivery.by</p>
    </main>
  );
}