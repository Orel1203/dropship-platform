import { promises as fs } from "node:fs";
import path from "node:path";

import type { Order } from "@/lib/types";

const DATA_DIR = process.env.ORDERS_DIR ?? path.join(process.cwd(), ".data");
const FILE = path.join(DATA_DIR, "orders.json");

async function readAll(): Promise<Order[]> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8")) as Order[];
  } catch {
    return [];
  }
}

async function writeAll(orders: Order[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(orders, null, 2), "utf8");
}

export function newOrderId(): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `ZX-${stamp}-${rand}`;
}

export async function saveOrder(order: Order): Promise<void> {
  const orders = await readAll();
  orders.push(order);
  await writeAll(orders);
}

export async function getOrder(id: string): Promise<Order | undefined> {
  return (await readAll()).find((o) => o.id === id);
}

export async function updateOrder(id: string, patch: Partial<Order>): Promise<Order | undefined> {
  const orders = await readAll();
  const index = orders.findIndex((o) => o.id === id);
  if (index === -1) return undefined;
  orders[index] = { ...orders[index], ...patch };
  await writeAll(orders);
  return orders[index];
}

export async function listOrders(): Promise<Order[]> {
  return (await readAll()).slice().reverse();
}
