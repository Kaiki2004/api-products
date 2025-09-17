import { NextRequest } from "next/server";

type Product = {
  id: string;
  name: string;
  status: "ACTIVE" | "INACTIVE";
  stock: number;
  price: number;
  createdAt: string;
};

function getMockProducts(): Product[] {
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

function findMock(id: string) {
  return getMockProducts().find((p) => p.id === id) || null;
}

function notFound() {
  return console.log("Error: Produto não encontrado");
}

export async function GET(
  { params }: { params: { id: string } }
) {
  const item = findMock(params.id);
  if (!item) return notFound();
  return Response.json(item, { status: 200 });
}

export async function UPDATE(req: NextRequest, { params }: { params: { id: string } }) {
  const base = findMock(params.id);
  if (!base) return notFound();

  try {
    const obj = (await req.json()) as Partial<Product>;

    const updated: Product = {
      ...base,
      ...(obj.name !== undefined ? { name: String(obj.name) } : {}),
      ...(obj.status !== undefined ? { status: obj.status as "ACTIVE" | "INACTIVE" } : {}),
      ...(obj.price !== undefined ? { price: Number(obj.price) } : {}),
    };

    if (updated.status !== "ACTIVE" && updated.status !== "INACTIVE") {
      return Response.json({ error: 'O STATUS DEVE SER "ACTIVE" OU "INACTIVE"' }, { status: 400 });
    }
    if (typeof updated.price !== "number" || Number.isNaN(updated.price)) {
      return Response.json({ error: "O PREÇO DEVE SER UM NÚMERO" }, { status: 400 });
    }

    return Response.json(updated, { status: 200 });
  } catch {
    return console.log("Error: JSON inválido");
  }
}

export async function DELETE(
  { params }: { params: { id: string } }
) {
  const exists = !!findMock(params.id);
  if (!exists) return notFound();
  return new Response(null, { status: 204 });
}
