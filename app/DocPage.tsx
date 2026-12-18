'use client';

import { useState } from 'react';
import { Footer, Header } from './Chrome';
import { about, help, partners, privacy, terms, type Doc } from './docs';
import type { Lang } from './i18n';
import { useLang } from './useLang';

const all = { about, help, partners, privacy, terms };
export type DocId = keyof typeof all;

export default function DocPage({ id }: { id: DocId }) {
  const [lang, setLang] = useLang();
  const d: Doc = all[id][lang];
  return (
    <>
      <Header lang={lang} setLang={setLang} />
      <main id="top" className="doc">
        <p className="kicker" style={{ color: 'var(--orange-ink)' }}>{d.kicker}</p>
        <h1>{d.title}</h1>
        <p>{d.lead}</p>
        {d.draft && <p className="draft">{d.draft}</p>}
        {d.sections.map((s) => (
          <section key={s.h}><h2>{s.h}</h2>{s.p.map((p) => <p key={p}>{p}</p>)}</section>
        ))}
        {d.faq?.map((f) => (
          <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
        ))}
        {id === 'partners' && <PartnerForm lang={lang} />}
      </main>
      <Footer lang={lang} />
    </>
  );
}

function PartnerForm({ lang }: { lang: Lang }) {
  const f = partners[lang].form;
  const [sent, setSent] = useState(false);
  if (sent) return <p className="draft">{f.done}</p>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <label>{f.biz}<input required /></label>
      <label>{f.type}<select>{f.types.map((t) => <option key={t}>{t}</option>)}</select></label>
      <label>{f.name}<input required autoComplete="name" /></label>
      <label>{f.contact}<input required /></label>
      <label>{f.msg}<textarea rows={3} /></label>
      <button className="btn go" type="submit">{f.send}</button>
    </form>
  );
}
