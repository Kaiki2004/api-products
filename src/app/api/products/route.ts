import { Console } from "console";
import { NextRequest } from "next/server";

function getMockProducts() {
  return [
    {
      id: "1",
      name: "Teclado Mecânico",
      price: 299.9,
      stock: 12,
      status: "ACTIVE",
      createdAt: new Date().toISOString(),
    },
    {
      id: "2",
      name: "Mouse Gamer",
      price: 159.9,
      stock: 0,
      status: "INACTIVE",
      createdAt: new Date().toISOString(),
    },
    {
      id: "3",
      name: "Computador",
      price: 1509.9,
      stock: 10,
      status: "ACTIVE",
      createdAt: new Date().toISOString(),
    },
  ];
}

export async function GET() {
  const data = getMockProducts();
  return Response.json({ data });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, status, price } = body ?? {};

    if (typeof name !== "string" || !["ACTIVE", "INACTIVE"].includes(status) || typeof price !== "number") {
      return Response.json(
        console.log("Error: JSON inválido"),
      );
    }

    const created = {
      id: crypto.randomUUID(),
      name,
      status,
      price,
      createdAt: new Date().toISOString(),
    };

    return Response.json(created);
  } catch {
    return console.log("Error: JSON inválido");
  }
}
