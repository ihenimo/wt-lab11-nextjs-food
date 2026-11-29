const dishes = [
  { id: 1, name: "Пицца Маргарита", price: 450 },
  { id: 2, name: "Бургер Классический", price: 320 },
  { id: 3, name: "Салат Цезарь", price: 280 },
  { id: 4, name: "Картофель фри", price: 150 },
];

export async function GET() {
  return Response.json(dishes);
}