'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Footer, Header } from '../Chrome';
import { Listen } from '../Phrases';
import { photo } from '../i18n';
import { fmt, useCur } from '../money';
import { tx } from '../tx';
import { useLang } from '../useLang';
import { sc } from './copy';
import { addOrder } from './mine';
import { MAX_QTY, productById, products } from './products';
import '../bite/bite.css';
import '../tours.css';
import './checkout.css';
import './shop.css';

type Order = { id: string; amount: number; productId: string; qty: number; date: string; mode: 'test' | 'live' };
const kstDate = (plusDays = 0) => new Date(Date.now() + 9 * 3600e3 + plusDays * 864e5).toISOString().slice(0, 10);

export default function ShopItem({ id }: { id: string }) {
  const [lang, setLang] = useLang();
  const [cur] = useCur();
  const c = sc[lang];
  const router = useRouter();
  const p = productById(id)!;
  const [qty, setQty] = useState(1);
  const [pickup, setPickup] = useState(0);
  const [date, setDate] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [pending, setPending] = useState<{ order: Order; orderToken: string } | null>(null);
  useEffect(() => setDate(kstDate(1)), []);
  const total = p.price * qty;
  const more = products.filter((x) => x.kind === p.kind && x.id !== p.id).slice(0, 3);

  async function start(e: React.FormEvent) {
    e.preventDefault();
    setErr(''); setBusy(true);
    try {
      const r = await fetch('/api/shop/order', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ productId: p.id, qty, pickup, date, name, email }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error);
      setPending(j); // live PortOne checkout is added once sellers sign (see metro PassPage.payLive)
    } catch { setErr(c.err); } finally { setBusy(false); }
  }

  async function payTest() {
    if (!pending) return;
    setBusy(true); setErr('');
    try {
      const r = await fetch('/api/shop/confirm', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ orderToken: pending.orderToken, paymentId: 'test_' + Math.random().toString(36).slice(2, 12) }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error);
      addOrder({ t: j.voucherToken, productId: p.id, qty: pending.order.qty, date: pending.order.date, at: new Date().toISOString(), test: pending.order.mode === 'test' });
      router.push('/shop/voucher?t=' + encodeURIComponent(j.voucherToken));
    } catch { setErr(c.err); setPending(null); } finally { setBusy(false); }
  }

  const priceText = p.kind === 'help'
    ? `${fmt(p.price, cur)}${p.priceTo ? `–${fmt(p.priceTo, cur).replace('≈ ', '')}` : ''}`
    : fmt(p.price, cur);

  return (
    <>
      <Header lang={lang} setLang={setLang} />
      <p className="mp-test" role="status">{c.test}</p>
      <main id="top">
        <section className="tour-hero">
          <img src={photo(p.img, 2000)} alt="" />
          <div>
            <p className="kicker"><Link href={`/shop#${p.kind}`} style={{ color: 'inherit' }}>{c.title} · {c.tabs[p.kind].t}</Link></p>
            <h1>{p.icon} {tx(p.name, lang)}</h1>
            <p className="lead">{tx(p.sum, lang)}</p>
          </div>
        </section>
        <section className="band">
          <div className="mp-wrap">
            <div className="mp-box">
              <h2>{p.kind === 'help' ? c.tabs.help.t : c.view}</h2>
              <dl className="sh-facts">
                <div><dt>{c.showKo}</dt><dd lang="ko" className="sh-big-ko">{p.ko} <Listen ko={p.ko} lang={lang} /></dd></div>
                <div><dt>{p.kind === 'help' ? c.typical : c.price}</dt><dd>{priceText} <small>· {tx(p.unit, lang)}</small></dd></div>
                {p.includes && <div><dt>{c.incl}</dt><dd><ul>{p.includes.map((x) => <li key={x.en}>{tx(x, lang)}</li>)}</ul></dd></div>}
                <div><dt>{c.where}</dt><dd>{tx(p.where, lang)}</dd></div>
                <div><dt>⚠️ {c.allergy}</dt><dd>{tx(p.allergy, lang)}</dd></div>
                <div><dt>🧊 {c.keep}</dt><dd>{tx(p.keep, lang)}</dd></div>
                <div><dt>{c.seller}</dt><dd>{tx(p.seller, lang)}</dd></div>
              </dl>
              {p.ask && (
                <div className="sh-ask">
                  <small>{c.ask}</small>
                  <p lang="ko">{p.ask.ko}</p>
                  <span>{lang === 'ko' ? p.ask.tr.en : tx(p.ask.tr, lang)}</span>
                  <Listen ko={p.ask.ko} lang={lang} />
                </div>
              )}
            </div>
            {p.sell ? (
              <form className="mp-box" onSubmit={start}>
                <h2>{c.reserve}</h2>
                {p.pickups && p.pickups.length > 0 && (
                  <div className="mp-opts" role="group" aria-label={c.pickup}>
                    {p.pickups.map((x, i) => (
                      <button type="button" key={x.en} className="mp-opt" aria-pressed={i === pickup} onClick={() => setPickup(i)}>
                        <b>📍 {tx(x, lang)}</b>
                      </button>
                    ))}
                  </div>
                )}
                <label className="mp-f">{c.date}<input type="date" required value={date} min={kstDate(0)} onChange={(e) => setDate(e.target.value)} /></label>
                <label className="mp-f">{c.qty}
                  <select value={qty} onChange={(e) => setQty(Number(e.target.value))}>
                    {Array.from({ length: MAX_QTY }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </label>
                <label className="mp-f">{c.name}<input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={80} /></label>
                <label className="mp-f">{c.email}<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" maxLength={120} /></label>
                <div className="mp-total"><span>{c.total}</span><span>{fmt(total, cur)}{cur !== 'KRW' && <small> (₩{total.toLocaleString('en-US')})</small>}</span></div>
                {err && <p className="mp-err" role="alert">{err}</p>}
                <button className="btn go" disabled={busy}>{busy ? c.busy : `${c.buy} · ₩${total.toLocaleString('en-US')}`}</button>
                <ul className="mp-rules">{c.rules.map((r) => <li key={r}>{r}</li>)}</ul>
              </form>
            ) : p.link ? (
              <div className="mp-box"><Link className="btn go" href={p.link}>{c.goPass} →</Link></div>
            ) : null}
          </div>
        </section>
        {more.length > 0 && (
          <section className="band">
            <h2>{c.tabs[p.kind].t}</h2>
            <div className="sh-grid">
              {more.map((x) => (
                <Link key={x.id} className="sh-card" href={x.link ?? `/shop/${x.id}`}>
                  <span className="sh-ph"><img src={photo(x.img, 600)} alt="" loading="lazy" /></span>
                  <span className="sh-body"><b>{x.icon} {tx(x.name, lang)}</b><span className="sh-cta">{c.view} →</span></span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer lang={lang} />
      {pending && (
        <div className="mp-modal" role="dialog" aria-modal="true" aria-label={c.payT}>
          <div>
            <h3>🧪 {c.payT}</h3>
            <p className="note" style={{ margin: 0 }}>{c.payL}</p>
            <label className="mp-f">{c.card}<input readOnly value="4242 4242 4242 4242 · 12/30 · 123" /></label>
            <div className="mp-total"><span>{c.total}</span><span>₩{pending.order.amount.toLocaleString('en-US')}</span></div>
            <div className="mp-row">
              <button className="btn go" onClick={payTest} disabled={busy}>{busy ? c.busy : c.pay}</button>
              <button className="btn ghost" onClick={() => setPending(null)} disabled={busy}>{c.cancel}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
