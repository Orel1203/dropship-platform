import Stripe from "stripe";

import { store } from "@/data/store";
import type { Order } from "@/lib/types";

export function stripeClient(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  return key ? new Stripe(key) : null;
}

export function paymentsEnabled(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

/** Returns a hosted Stripe Checkout URL, or null when payments are not configured yet. */
export async function createCheckoutSession(order: Order, origin: string): Promise<string | null> {
  const stripe = stripeClient();
  if (!stripe) return null;

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: order.customer.email,
    client_reference_id: order.id,
    success_url: `${origin}/order/${order.id}?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/cart`,
    line_items: [
      ...order.items.map((item) => ({
        quantity: item.qty,
        price_data: {
          currency: store.currency.toLowerCase(),
          unit_amount: item.unitPrice * 100,
          product_data: { name: `${item.name} · ${item.color}` },
        },
      })),
      ...(order.shipping > 0
        ? [
            {
              quantity: 1,
              price_data: {
                currency: store.currency.toLowerCase(),
                unit_amount: order.shipping * 100,
                product_data: { name: "משלוח" },
              },
            },
          ]
        : []),
    ],
    metadata: { orderId: order.id },
  });

  return session.url;
}

export async function isSessionPaid(sessionId: string): Promise<boolean> {
  const stripe = stripeClient();
  if (!stripe) return false;
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  return session.payment_status === "paid";
}
