import { NextResponse } from "next/server";

import { getOrder } from "@/lib/orders";

const STATUS_LABELS: Record<string, string> = {
  pending_payment: "ממתינה להשלמת תשלום",
  paid: "שולמה — בהכנה למשלוח",
  fulfilled: "נשלחה",
  cancelled: "בוטלה",
};

export async function POST(request: Request) {
  const { id, email } = (await request.json().catch(() => ({}))) as { id?: string; email?: string };
  const order = id ? await getOrder(id.trim().toUpperCase()) : undefined;

  if (!order || order.customer.email.toLowerCase() !== (email ?? "").trim().toLowerCase()) {
    return NextResponse.json({ error: "לא נמצאה הזמנה התואמת למספר ולאימייל שהוזנו" }, { status: 404 });
  }

  return NextResponse.json({
    id: order.id,
    createdAt: order.createdAt,
    status: STATUS_LABELS[order.status] ?? order.status,
    total: order.total,
    items: order.items.map((i) => ({ name: i.name, color: i.color, qty: i.qty })),
  });
}
