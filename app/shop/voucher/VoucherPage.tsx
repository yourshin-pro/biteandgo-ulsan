'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import QRCode from 'qrcode';
import { Footer, Header } from '../../Chrome';
import { tx } from '../../tx';
import { useLang } from '../../useLang';
import { sc } from '../copy';
import { productById } from '../products';
import '../../bite/bite.css';
import '../checkout.css';

type V = {
  order: { id: string; productId: string; qty: number; amount: number; pickup: number; date: string; mode: 'test' | 'live' };
  paymentId: string; paidAt: string; seller: string; code: string; qr: string;
  settlement: { gross: number; pgFee: number; pgFeeRate: number; sellerPayable: number | null; margin: number | null; note: string };
};
const won = (n: number | null) => (n == null ? '—' : '₩' + n.toLocaleString('en-US'));

export default function VoucherPage() {
  const [lang, setLang] = useLang();
  const c = sc[lang];
  const t = useSearchParams().get('t');
  const [v, setV] = useState<V | null>(null);
  const [bad, setBad] = useState(false);
  const [img, setImg] = useState('');

  useEffect(() => {
    if (!t) { setBad(true); return; }
    fetch('/api/shop/voucher', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ t }) })
      .then(async (r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then((j) => setV(j.voucher))
      .catch(() => setBad(true));
  }, [t]);
  useEffect(() => { if (v) QRCode.toDataURL(v.qr, { errorCorrectionLevel: 'M', margin: 2, width: 560 }).then(setImg); }, [v]);

  const test = !v || v.order.mode === 'test';
  const p = v ? productById(v.order.productId) : undefined;
  const where = p?.pickups?.[v?.order.pickup ?? 0];
  return (
    <>
      <Header lang={lang} setLang={setLang} />
      {test && <p className="mp-test" role="status">{c.test}</p>}
      <main id="top">
        <section className="band">
          <div className="mp-v">
            <h1 style={{ margin: 0 }}>🎁 {c.vT}</h1>
            {bad && <p className="mp-err">{c.bad}</p>}
            {!bad && !v && <p>{c.loading}</p>}
            {v && <>
              <p className="note" style={{ margin: 0 }}>{c.vLead}</p>
              <div className="mp-qr">
                {test && <span className="fake">{c.fake}</span>}
                {img ? <img src={img} alt={`QR ${v.code}`} /> : <p>{c.loading}</p>}
                <b>{p ? `${p.icon} ${tx(p.name, lang)}` : v.order.productId} ×{v.order.qty}</b>
                <small>{v.code}</small>
              </div>
              <div className="mp-box">
                <dl className="mp-dl">
                  {where && <><dt>{c.at}</dt><dd>{tx(where, lang)}</dd></>}
                  <dt>{c.on}</dt><dd>{v.order.date}</dd>
                  <dt>{c.paid}</dt><dd>{won(v.order.amount)} · {new Date(v.paidAt).toLocaleString()}</dd>
                  <dt>{c.order}</dt><dd>{v.order.id}</dd>
                </dl>
                <p className="note" style={{ margin: 0 }}>{c.save}</p>
                {test && (
                  <details className="mp-int">
                    <summary>{c.settleT}</summary>
                    <dl className="mp-dl" style={{ marginTop: 8 }}>
                      <dt>Gross</dt><dd>{won(v.settlement.gross)}</dd>
                      <dt>PG fee ({(v.settlement.pgFeeRate * 100).toFixed(1)}%, assumed)</dt><dd>−{won(v.settlement.pgFee)}</dd>
                      <dt>Pay to seller</dt><dd>{won(v.settlement.sellerPayable)}</dd>
                      <dt>BITE &amp; GO margin</dt><dd>{won(v.settlement.margin)}</dd>
                      <dt>Seller</dt><dd>{v.seller} · {v.paymentId}</dd>
                    </dl>
                    <p className="note">{v.settlement.note}</p>
                  </details>
                )}
              </div>
            </>}
            <a className="btn ghost" href="/shop">← {c.back}</a>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
