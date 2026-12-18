'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Footer, Header } from '../Chrome';
import { photo } from '../i18n';
import { fmt, useCur } from '../money';
import { tx } from '../tx';
import { useLang } from '../useLang';
import { sc } from './copy';
import { loadOrders, type MyOrder } from './mine';
import { productById, products, type Kind } from './products';
import { farms, markets, specialties, ULJU_FARM_SRC, ULJU_MARKET_SRC, ULJU_SHOP_SRC, uljuCopy } from './ulju';
import { naverSearch } from '../naver';
import '../bite/bite.css';
import '../tours.css';
import './checkout.css';
import './shop.css';

const kinds: { k: Kind; icon: string }[] = [{ k: 'gift', icon: '🎁' }, { k: 'help', icon: '🛍️' }, { k: 'pre', icon: '✈️' }];

export default function ShopPage() {
  const [lang, setLang] = useLang();
  const [cur] = useCur();
  const c = sc[lang];
  const [mine, setMine] = useState<MyOrder[]>([]);
  useEffect(() => setMine(loadOrders()), []);

  return (
    <>
      <Header lang={lang} setLang={setLang} />
      <p className="mp-test" role="status">{c.test}</p>
      <main id="top">
        <section className="tour-hero">
          <img src={photo('photo-1647221598398-934ed5cb0e4f', 2000)} alt="" />
          <div>
            <p className="kicker">{c.kicker}</p>
            <h1>{c.title}</h1>
            <p className="lead">{c.lead}</p>
            <ul className="trust">{c.trust.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </section>
        <nav className="band sh-jump" aria-label={c.title}>
          {kinds.map(({ k, icon }) => <a key={k} href={`#${k}`}>{icon} {c.tabs[k].t}</a>)}
          <a href="#ulju">🍐 {uljuCopy[lang].jump}</a>
        </nav>
        {kinds.map(({ k, icon }) => (
          <section key={k} className="band sh-sec" id={k}>
            <h2>{icon} {c.tabs[k].t}</h2>
            <p className="note" style={{ marginTop: -8 }}>{c.tabs[k].d}</p>
            <div className="sh-grid">
              {products.filter((p) => p.kind === k).map((p) => (
                <Link key={p.id} className="sh-card" href={p.link ?? `/shop/${p.id}`}>
                  <span className="sh-ph">
                    <img src={photo(p.img, 700)} alt="" loading="lazy" />
                    <i className={`sh-pill ${p.kind === 'help' ? 'info' : p.partner ? 'ok' : ''}`}>{p.kind === 'help' ? c.info : p.partner ? c.partner : c.cand}</i>
                  </span>
                  <span className="sh-body">
                    <b>{p.icon} {tx(p.name, lang)}</b>
                    <small className="sh-ko" lang="ko">{p.ko}</small>
                    <span className="sh-sum">{tx(p.sum, lang)}</span>
                    <span className="sh-price">
                      {p.kind === 'help'
                        ? <>{c.typical} {fmt(p.price, cur)}{p.priceTo ? `–${fmt(p.priceTo, cur).replace('≈ ', '')}` : ''}</>
                        : <>{fmt(p.price, cur)}</>}
                      <em>{tx(p.unit, lang)}</em>
                    </span>
                    <span className="sh-cta">{p.link ? c.goPass : p.sell ? c.reserve : c.view} →</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))}
        <section className="band sh-sec" id="ulju">
          <h2>🍐 {uljuCopy[lang].t}</h2>
          <p className="note" style={{ marginTop: -8 }}>{uljuCopy[lang].lead}</p>
          <h3 className="sh-sub">{uljuCopy[lang].specT}</h3>
          <div className="cards">
            {specialties.map((x) => (
              <div key={x.ko} className="card2">
                <span className="ic" aria-hidden="true">{x.icon}</span>
                <h3>{tx(x.name, lang)}</h3>
                {lang !== 'ko' && <small className="sh-ko" lang="ko">{x.ko}</small>}
                <p>{tx(x.d, lang)}</p>
                {x.when && <p><b>{uljuCopy[lang].when}</b> · {tx(x.when, lang)}</p>}
              </div>
            ))}
          </div>
          <h3 className="sh-sub">{uljuCopy[lang].mktT}</h3>
          <p className="note">{uljuCopy[lang].mktL}</p>
          <div className="cards">
            {markets.map((x) => (
              <div key={x.ko} className="card2">
                <span className="ic" aria-hidden="true">🧺</span>
                <h3>{tx(x.name, lang)}</h3>
                {x.days && <p><b>{tx(x.days, lang)}</b></p>}
                <p>{tx(x.note, lang)}</p>
                <small className="sh-ko" lang="ko">{x.addr}</small>
                <a href={naverSearch(`${x.ko.split(" · ")[0]} (울주군)`)} target="_blank" rel="noopener noreferrer">{uljuCopy[lang].map} ↗</a>
              </div>
            ))}
          </div>
          <h3 className="sh-sub">{uljuCopy[lang].farmT}</h3>
          <p className="note">{uljuCopy[lang].farmL}</p>
          <div className="cards">
            {farms.map((x) => (
              <div key={x.ko} className="card2">
                <span className="ic" aria-hidden="true">🌾</span>
                <h3>{tx(x.name, lang)}</h3>
                <small className="sh-ko" lang="ko">{x.ko} · {tx(x.area, lang)}</small>
                <p>{tx(x.what, lang)}</p>
                <a href={naverSearch(`${x.ko.replace("㈜", "")} (울주군)`)} target="_blank" rel="noopener noreferrer">{uljuCopy[lang].map} ↗</a>
              </div>
            ))}
          </div>
          <p className="note" style={{ marginTop: 16 }}>
            {uljuCopy[lang].src}{' '}
            <a href={ULJU_SHOP_SRC} target="_blank" rel="noopener noreferrer">↗ 1</a>{' '}
            <a href={ULJU_MARKET_SRC} target="_blank" rel="noopener noreferrer">↗ 2</a>{' '}
            <a href={ULJU_FARM_SRC} target="_blank" rel="noopener noreferrer">↗ 3</a>
          </p>
        </section>
        {mine.length > 0 && (
          <section className="band" id="mine">
            <h2>{c.mineT}</h2>
            <div className="mp-mine" style={{ maxWidth: 640 }}>
              {mine.map((m) => {
                const p = productById(m.productId);
                return <a key={m.t} href={'/shop/voucher?t=' + encodeURIComponent(m.t)}><span>{p ? tx(p.name, lang) : m.productId} ×{m.qty} · {m.date}{m.test ? ' · TEST' : ''}</span><span>{c.open} →</span></a>;
              })}
            </div>
          </section>
        )}
      </main>
      <Footer lang={lang} />
    </>
  );
}
