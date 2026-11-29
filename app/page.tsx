import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Сервис доставки еды</h1>
      <p>Обзорная работа по Next.js</p>
      <nav>
        <ul>
          <li>
            <Link href="/about">О приложении</Link>
          </li>
          <li>
            <Link href="/dishes">Меню блюд</Link>
          </li>
          <li>
            <Link href="/contacts">Контакты</Link>
          </li>
        </ul>
      </nav>
    </main>
  );
}