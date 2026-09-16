export type Category = "classic" | "diver" | "minimal" | "chrono" | "women" | "automatic";

export type ImageCredit = {
  src: string;
  alt: string;
  creator: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  category: Category;
  price: number;
  compareAt?: number;
  images: ImageCredit[];
  description: string[];
  specs: Record<string, string>;
  colors: string[];
  badge?: string;
  featured?: boolean;
};

export type CartLine = {
  slug: string;
  color: string;
  qty: number;
};

export type OrderItem = {
  slug: string;
  name: string;
  color: string;
  qty: number;
  unitPrice: number;
};

export type Order = {
  id: string;
  createdAt: string;
  status: "pending_payment" | "paid" | "fulfilled" | "cancelled";
  customer: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    zip: string;
    notes?: string;
  };
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
};
