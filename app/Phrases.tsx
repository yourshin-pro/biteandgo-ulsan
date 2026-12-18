'use client';

import { useEffect, useRef, useState } from 'react';
import type { Lang } from './i18n';
import { phraseUi, type Group, type P } from './phrases';
import { speak, useCanSpeak } from './speak';
import './speak.css';
import { tx } from './tx';
import { SayIt } from './SayIt';
import './extra.css';

export type Say = { ko: string; roman: string; text: string; title?: string };
export const fromP = (x: P, lang: Lang): Say => ({ ko: x.ko, roman: x.roman, text: lang === 'ko' ? x.en : x[lang] });

// Small speaker button. Speaks Korean with the browser voice.
export function Listen({ ko, lang, slow = false }: { ko: string; lang: Lang; slow?: boolean }) {
  const u = phraseUi[lang];
  return (
    <button type="button" className="spk" aria-label={`${slow ? u.slow : u.listen}: ${ko}`} onClick={(e) => { e.stopPropagation(); speak(ko, slow ? 0.6 : 0.85, lang); }}>
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M3 10v4h4l5 4V6L7 10H3zm13.5 2a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z" /></svg>
      <span>{slow ? u.slow : u.listen}</span>
    </button>
  );
}

// Grouped phrase cards: tap the card to show it big, tap the speaker to hear it.
export function PhraseBook({ groups, lang, title, lead }: { groups: Group[]; lang: Lang; title: string; lead: string }) {
  const [card, setCard] = useState<Say | null>(null);
  const [g, setG] = useState(groups[0].id);
  const can = useCanSpeak();
  const u = phraseUi[lang];
  const cur = groups.find((x) => x.id === g) ?? groups[0];
  return (
    <section className="band phrase-band" id="phrases">
      <h2>{title}</h2>
      <p className="note">{lead}{can ? '' : ` ${u.noVoice}`}</p>
      <SayIt lang={lang} />
      {groups.length > 1 && (
        <div className="seg pgroups" role="group">
          {groups.map((x) => <button key={x.id} aria-pressed={x.id === g} onClick={() => setG(x.id)}>{tx(x.title, lang)}</button>)}
        </div>
      )}
      {cur.hear && <p className="note">{u.hear}</p>}
      <div className="phrases">
        {cur.items.map((x) => {
          const s = fromP(x, lang);
          return (
            <div key={x.ko} className={`phrase pcard${cur.hear ? ' heard' : ''}`} role="button" tabIndex={0} aria-label={`${u.show}: ${s.text}`}
              onClick={() => setCard(s)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setCard(s))}>
              <b lang="ko">{x.ko}</b>
              <span>{x.roman}</span>
              <small>{s.text}</small>
              <Listen ko={x.ko} lang={lang} />
            </div>
          );
        })}
      </div>
      {card && <ShowBig say={card} lang={lang} onClose={() => setCard(null)} />}
    </section>
  );
}

// Full-screen card to show staff or a driver, with audio.
export function ShowBig({ say, lang, onClose }: { say: Say; lang: Lang; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const u = phraseUi[lang];
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);
  return (
    <dialog ref={ref} className="inq showcard" onClose={onClose} onClick={(e) => e.target === ref.current && ref.current?.close()}>
      <div className="inq-done">
        <p className="area">{u.hint} · 직원분께 보여드려요</p>
        {say.title && <p className="sc-title">{say.title}</p>}
        <b lang="ko">{say.ko}</b>
        {say.roman && <span>{say.roman}</span>}
        <small>{say.text}</small>
        <div className="sc-acts">
          <Listen ko={say.ko} lang={lang} />
          <Listen ko={say.ko} lang={lang} slow />
        </div>
        <button className="btn go" onClick={() => ref.current?.close()}>{u.close}</button>
      </div>
    </dialog>
  );
}
