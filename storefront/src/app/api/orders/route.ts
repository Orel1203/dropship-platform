import { NextResponse } from "next/server";

import { getProduct } from "@/data/products";
import { store } from "@/data/store";
import { newOrderId, saveOrder } from "@/lib/orders";
import { createCheckoutSession } from "@/lib/stripe";
import type { Order, OrderItem } from "@/lib/types";

type Payload = {
  customer?: Record<string, string>;
  items?: { slug: string; color: string; qty: number }[];
};

const REQUIRED = ["fullName", "email", "phone", "address", "city"] as const;

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "בקשה לא תקינה" }, { status: 400 });
  }

  const customer = body.customer ?? {};
  const missing = REQUIRED.filter((field) => !customer[field]?.trim());
  if (missing.length > 0) {
    return NextResponse.json({ error: "חסרים פרטי משלוח", fields: missing }, { status: 400 });
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(customer.email ?? "")) {
    return NextResponse.json({ error: "כתובת אימייל לא תקינה", fields: ["email"] }, { status: 400 });
  }

  const items: OrderItem[] = [];
  for (const line of body.items ?? []) {
    const product = getProduct(line.slug);
    const qty = Math.min(10, Math.max(1, Math.floor(Number(line.qty) || 0)));
    if (!product) continue;
    items.push({
      slug: product.slug,
      name: product.name,
      color: product.colors.includes(line.color) ? line.color : product.colors[0],
      qty,
      unitPrice: product.price,
    });
  }
  if (items.length === 0) {
    return NextResponse.json({ error: "העגלה ריקה" }, { status: 400 });
  }

  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
  const shipping = subtotal >= store.freeShippingOver ? 0 : store.shippingFlat;

  const order: Order = {
    id: newOrderId(),
    createdAt: new Date().toISOString(),
    status: "pending_payment",
    customer: {
      fullName: customer.fullName!.trim(),
      email: customer.email!.trim(),
      phone: customer.phone!.trim(),
      address: customer.address!.trim(),
      city: customer.city!.trim(),
      zip: (customer.zip ?? "").trim(),
      notes: (customer.notes ?? "").trim() || undefined,
    },
    items,
    subtotal,
    shipping,
    total: subtotal + shipping,
  };

  await saveOrder(order);

  const origin = new URL(request.url).origin;
  const checkoutUrl = await createCheckoutSession(order, origin);

  return NextResponse.json({ id: order.id, checkoutUrl });
}
