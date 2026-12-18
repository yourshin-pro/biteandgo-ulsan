// POST /api/shop/order — create a mini-shop order (price is decided here, never by the browser).
import { NextResponse } from 'next/server';
import { MAX_QTY, productById } from '../../../shop/products';
import { newId, shopMode, sign, type ShopOrder } from '../../../shop/server';

export async function POST(req: Request) {
  let b: { productId?: string; qty?: number; email?: string; name?: string; pickup?: number; date?: string };
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'bad json' }, { status: 400 }); }
  const p = productById(String(b.productId || ''));
  if (!p || !p.sell) return NextResponse.json({ error: 'not for sale' }, { status: 400 });
  const qty = Math.floor(Number(b.qty));
  const pickup = Math.floor(Number(b.pickup ?? 0));
  const date = String(b.date || '');
  const email = String(b.email || '').trim().slice(0, 120);
  const name = String(b.name || '').trim().slice(0, 80);
  if (!(qty >= 1 && qty <= MAX_QTY)) return NextResponse.json({ error: 'qty' }, { status: 400 });
  if (!(pickup >= 0 && pickup < (p.pickups?.length ?? 1))) return NextResponse.json({ error: 'pickup' }, { status: 400 });
  const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today) return NextResponse.json({ error: 'date' }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: 'email' }, { status: 400 });
  if (!name) return NextResponse.json({ error: 'name' }, { status: 400 });
  const order: ShopOrder = {
    id: newId('bgs'), productId: p.id, qty, amount: p.price * qty, currency: 'KRW',
    email, name, pickup, date, createdAt: new Date().toISOString(), mode: shopMode(),
  };
  return NextResponse.json({ order, orderToken: sign(order) });
}
