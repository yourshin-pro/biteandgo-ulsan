// POST /api/shop/voucher — check a voucher token and return it (for the QR page).
import { NextResponse } from 'next/server';
import { verify, type ShopVoucher } from '../../../shop/server';

export async function POST(req: Request) {
  let b: { t?: string };
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'bad json' }, { status: 400 }); }
  const v = verify<{ v: 1; shop: ShopVoucher }>(b.t);
  if (!v || !v.shop) return NextResponse.json({ error: 'invalid voucher' }, { status: 400 });
  return NextResponse.json({ voucher: v.shop });
}
