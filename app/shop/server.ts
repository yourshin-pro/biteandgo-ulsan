// Server-only helpers for the Ulsan travel mini shop: signed tokens, payment check, voucher, settlement.
// Same checkout design as the Busan shop (biteandgo.kr/shop), kept self-contained here because the
// Ulsan site has no metro pass shop. Test mode only until sellers sign and SHOP_MODE=live is set
// together with the PortOne key and a signing secret.
import { createHmac, randomBytes, timingSafeEqual } from 'crypto';

export type Mode = 'test' | 'live';
export type ShopOrder = {
  id: string; productId: string; qty: number; amount: number; currency: 'KRW';
  email: string; name: string; pickup: number; date: string; createdAt: string; mode: Mode;
};
export type ShopVoucher = {
  order: ShopOrder; paymentId: string; paidAt: string; seller: 'mock'; code: string; qr: string;
  settlement: { gross: number; pgFee: number; pgFeeRate: number; sellerPayable: number | null; margin: number | null; note: string };
};

export function shopMode(): Mode {
  return process.env.SHOP_MODE === 'live' && !!process.env.PORTONE_API_SECRET && !!process.env.SHOP_SIGNING_SECRET ? 'live' : 'test';
}

// Orders and vouchers travel as HMAC-signed tokens, so nobody can change the amount or forge a voucher.
// Before real sales, also store every order in a database for refunds and settlement.
const secret = () => process.env.SHOP_SIGNING_SECRET || 'bite-and-go-ulsan-test-only-secret';
export function sign(obj: unknown): string {
  const body = Buffer.from(JSON.stringify(obj)).toString('base64url');
  return `${body}.${createHmac('sha256', secret()).update(body).digest('base64url')}`;
}
export function verify<T>(token: string | undefined | null): T | null {
  if (!token || typeof token !== 'string') return null;
  const [body, mac] = token.split('.');
  if (!body || !mac) return null;
  const want = createHmac('sha256', secret()).update(body).digest();
  let got: Buffer;
  try { got = Buffer.from(mac, 'base64url'); } catch { return null; }
  if (got.length !== want.length || !timingSafeEqual(got, want)) return null;
  try { return JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as T; } catch { return null; }
}

export const newId = (prefix: string) => `${prefix}_${Date.now().toString(36)}${randomBytes(5).toString('hex')}`;

// Test: any paymentId starting with "test_" counts as paid.
// Live: asks PortOne V2 for the payment and checks it is PAID for exactly the order amount. Untested until keys exist.
export async function checkPayment(paymentId: string, o: ShopOrder): Promise<{ ok: true; paidAt: string } | { ok: false; why: string }> {
  if (o.mode === 'test') {
    return paymentId.startsWith('test_') ? { ok: true, paidAt: new Date().toISOString() } : { ok: false, why: 'test payment id expected' };
  }
  const key = process.env.PORTONE_API_SECRET;
  if (!key) return { ok: false, why: 'PG not configured' };
  const res = await fetch(`https://api.portone.io/payments/${encodeURIComponent(paymentId)}`, { headers: { Authorization: `PortOne ${key}` }, cache: 'no-store' });
  if (!res.ok) return { ok: false, why: `PG lookup failed (${res.status})` };
  const p = await res.json() as { status?: string; amount?: { total?: number }; currency?: string; paidAt?: string };
  if (p.status !== 'PAID') return { ok: false, why: `payment status ${p.status}` };
  if (p.amount?.total !== o.amount || p.currency !== 'KRW') return { ok: false, why: 'amount mismatch' };
  return { ok: true, paidAt: p.paidAt || new Date().toISOString() };
}

// Test vouchers carry a clearly fake QR payload. Live: replace with the seller's order/pickup system.
export function issueVoucher(o: ShopOrder) {
  const code = `${o.mode === 'test' ? 'TEST-' : ''}USHOP-${o.id.slice(-8).toUpperCase()}`;
  return { seller: 'mock' as const, code, qr: `BITEANDGO-ULSAN-SHOP${o.mode === 'test' ? '-TEST|NOT-A-REAL-VOUCHER' : ''}|${o.productId}|x${o.qty}|${o.date}|${code}` };
}

// SHOP_SELLER_RATE = share paid to the seller (from each contract). Unknown until contracts exist.
export function settle(o: ShopOrder): ShopVoucher['settlement'] {
  const pgFeeRate = Number(process.env.PG_FEE_RATE || '0.035');
  const sr = process.env.SHOP_SELLER_RATE ? Number(process.env.SHOP_SELLER_RATE) : null;
  const pgFee = Math.round(o.amount * pgFeeRate);
  const sellerPayable = sr == null ? null : Math.round(o.amount * sr);
  return {
    gross: o.amount, pgFee, pgFeeRate, sellerPayable,
    margin: sellerPayable == null ? null : o.amount - pgFee - sellerPayable,
    note: sr == null ? 'Seller price not agreed yet; PG fee rate is an assumption.' : 'Rates from env settings.',
  };
}
