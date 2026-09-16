/**
 * Single place for every business detail that appears across the site and the
 * legal pages. Values marked PLACEHOLDER must be replaced with the real
 * registered business details before the store starts selling.
 */
export const store = {
  name: "ZMANIX",
  nameHe: "זמניקס",
  tagline: "שעונים שנבחרו בקפידה. משלוח לכל הארץ.",
  legalName: "PLACEHOLDER — שם העוסק/החברה",
  businessId: "PLACEHOLDER — ח.פ. / מספר עוסק",
  address: "PLACEHOLDER — כתובת העסק",
  email: "hello@example.com",
  phone: "PLACEHOLDER — טלפון",
  supportHours: "ימים א׳–ה׳, 09:00–17:00",
  currency: "ILS",
  freeShippingOver: 249,
  shippingFlat: 19,
  vatIncluded: true,
  returnDays: 14,
  warrantyMonths: 24,
  handlingDays: "1–2 ימי עסקים",
  deliveryDays: "9–18 ימי עסקים",
  url: "https://example.com",
} as const;
