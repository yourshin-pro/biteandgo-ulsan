// POST /api/shop/confirm — after payment: verify it, issue a signed pickup voucher.
import { NextResponse } from 'next/server';
import { checkPayment, issueVoucher, settle, sign, verify, type ShopOrder, type ShopVoucher } from '../../../shop/server';

export async function POST(req: Request) {
  let b: { orderToken?: string; paymentId?: string };
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'bad json' }, { status: 400 }); }
  const order = verify<ShopOrder>(b.orderToken);
  if (!order || !order.productId) return NextResponse.json({ error: 'invalid order' }, { status: 400 });
  if (Date.now() - Date.parse(order.createdAt) > 60 * 60 * 1000) return NextResponse.json({ error: 'order expired' }, { status: 400 });
  const paymentId = String(b.paymentId || '');
  const paid = await checkPayment(paymentId, order);
  if (!paid.ok) return NextResponse.json({ error: paid.why }, { status: 402 });
  const v: ShopVoucher = { order, paymentId, paidAt: paid.paidAt, ...issueVoucher(order), settlement: settle(order) };
  return NextResponse.json({ voucherToken: sign({ v: 1, shop: v }) });
}
