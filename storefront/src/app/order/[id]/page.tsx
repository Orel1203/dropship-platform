import Link from "next/link";
import { notFound } from "next/navigation";

import { store } from "@/data/store";
import { formatPrice } from "@/lib/format";
import { getOrder, updateOrder } from "@/lib/orders";
import { isSessionPaid, paymentsEnabled } from "@/lib/stripe";

export const dynamic = "force-dynamic";

export const metadata = { title: "אישור הזמנה", robots: { index: false, follow: false } };

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { id } = await params;
  const { session_id: sessionId } = await searchParams;

  let order = await getOrder(id);
  if (!order) notFound();

  if (sessionId && order.status === "pending_payment" && (await isSessionPaid(sessionId))) {
    order = (await updateOrder(id, { status: "paid" })) ?? order;
  }

  const paid = order.status !== "pending_payment";

  return (
    <div className="mx-auto max-w-2xl px-4 py-14">
      <p className="text-sm text-ink/50">מספר הזמנה</p>
      <h1 className="mt-1 text-3xl font-bold text-ink">{order.id}</h1>
      <p className="mt-4 text-ink/70">
        {paid
          ? "התשלום התקבל. ההזמנה נכנסה לטיפול ותישלח בימים הקרובים."
          : "ההזמנה נקלטה במערכת. ניצור איתך קשר לאישור ולהשלמת התשלום."}
      </p>

      <div className="mt-8 rounded-xl bg-sand p-6">
        <h2 className="text-lg font-semibold text-ink">פרטי ההזמנה</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {order.items.map((item) => (
            <li key={`${item.slug}-${item.color}`} className="flex justify-between gap-4">
              <span className="text-ink/70">
                {item.name} · {item.color} × {item.qty}
              </span>
              <span>{formatPrice(item.unitPrice * item.qty)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-2 border-t border-black/10 pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-ink/60">משלוח</dt>
            <dd>{order.shipping === 0 ? "חינם" : formatPrice(order.shipping)}</dd>
          </div>
          <div className="flex justify-between text-base font-semibold">
            <dt>סה״כ</dt>
            <dd>{formatPrice(order.total)}</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm text-ink/60">
          משלוח אל: {order.customer.fullName}, {order.customer.address}, {order.customer.city}
          {order.customer.zip ? ` ${order.customer.zip}` : ""}
        </p>
        <p className="mt-1 text-sm text-ink/60">זמן אספקה משוער: {store.deliveryDays}</p>
      </div>

      {!paid && !paymentsEnabled() && (
        <p className="mt-6 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900">
          סליקה מקוונת עדיין לא הופעלה בחנות. נציג יחזור אליך לתיאום תשלום.
        </p>
      )}

      <Link href="/shop" className="mt-8 inline-block rounded-full bg-ink px-8 py-3 font-semibold text-white">
        המשך קנייה
      </Link>
    </div>
  );
}
