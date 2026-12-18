'use client';
// Mini-shop vouchers bought on this phone (localStorage), so travellers can reopen the QR at pickup.
export type MyOrder = { t: string; productId: string; qty: number; date: string; at: string; test: boolean };
const KEY = 'bg-shop-orders';
export function loadOrders(): MyOrder[] {
  try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
}
export function addOrder(m: MyOrder) {
  try { localStorage.setItem(KEY, JSON.stringify([m, ...loadOrders().filter((x) => x.t !== m.t)].slice(0, 20))); } catch {}
}
