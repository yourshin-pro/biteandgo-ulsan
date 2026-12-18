'use client';

import { useEffect } from 'react';
import { Footer, Header } from '../Chrome';
import { local } from '../copy3';
import { photo } from '../i18n';
import { useLang } from '../useLang';
import { SpotGuide } from '../SpotGuide';
import './local.css';

const sos = {
  en: { kick: 'In an emergency', tap: 'Tap a number to call' },
  ko: { kick: '긴급할 때', tap: '번호를 누르면 바로 전화돼요' },
  ja: { kick: '緊急時に', tap: '番号をタップすると電話できます' },
  zh: { kick: '紧急情况', tap: '点击号码即可拨打' },
};

export default function LocalPage() {
  const [lang, setLang] = useLang();
  const c = local[lang];
  // Links like /local#area-coast: put that area at the top of the screen, again after the map and photos load.
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (el) el.scrollIntoView({ block: 'start' });
    };
    if (!window.location.hash) return;
    go();
    const timers = [setTimeout(go, 350), setTimeout(go, 1200)];
    const stop = () => timers.forEach(clearTimeout);
    window.addEventListener('wheel', stop, { once: true, passive: true });
    window.addEventListener('touchstart', stop, { once: true, passive: true });
    return () => { stop(); window.removeEventListener('wheel', stop); window.removeEventListener('touchstart', stop); };
  }, []);
  return (
    <>
      <Header lang={lang} setLang={setLang} />
      <main id="top">
        <section className="tour-hero">
          <img src={photo('photo-1762732470480-235ba455ecc2', 2000)} alt="" />
          <div>
            <p className="kicker">{c.kicker}</p>
            <h1>{c.title}</h1>
            <p className="lead">{c.lead}</p>
          </div>
        </section>
        <section className="band sos-band" aria-labelledby="sos-title">
          <div className="sos">
            <div className="sos-head">
              <div>
                <p>{sos[lang].kick}</p>
                <h2 id="sos-title">{c.urgentT}</h2>
              </div>
              <span>{sos[lang].tap}</span>
            </div>
            <div className="sos-row">
              {c.urgent.map((x) => {
                const m = x.t.match(/^(\d+)\s*(.*)$/);
                return (
                  <a key={x.t} className="sos-tile" href={x.href}>
                    <span className="ic" aria-hidden="true">{x.icon}</span>
                    <b>{m ? m[1] : x.t}</b>
                    <strong>{m ? m[2] : ''}</strong>
                    <small>{x.d}</small>
                    <i>{x.link}</i>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
        <SpotGuide lang={lang} />
        <section className="band">
          <h2>{c.listT}</h2>
          <div className="cards">
            {c.list.map((x) => (
              <div key={x.t} className="card2"><span className="ic">{x.icon}</span><h3>{x.t}</h3><p>{x.d}</p>{x.href && <a href={x.href} target="_blank" rel="noopener noreferrer">{x.link} ↗</a>}</div>
            ))}
          </div>
          <p className="note">{c.note}</p>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
