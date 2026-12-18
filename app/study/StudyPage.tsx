'use client';

import { useEffect, useRef, useState } from 'react';
import { Footer, Header } from '../Chrome';
import { photo, type Lang } from '../i18n';
import { NaverLink } from '../BiteMap';
import { tx } from '../tx';
import { useLang } from '../useLang';
import { studies, studyAreas, studyCats, studyCopy, type Study, type StudyArea, type StudyCat } from '../study';
import '../bite/bite.css';
import './study.css';

export default function StudyPage() {
  const [lang, setLang] = useLang();
  const c = studyCopy[lang];
  const [cat, setCat] = useState<StudyCat | 'all'>('all');
  const [area, setArea] = useState<StudyArea | 'all'>('all');
  const [open, setOpen] = useState<Study | 'any' | null>(null);
  const shown = studies.filter((x) => (cat === 'all' || x.cat === cat) && (area === 'all' || x.area === area));
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const s = studies.find((x) => x.id === sp.get('ask'));
    if (s) setOpen(s);
    const k = sp.get('cat') as StudyCat | null;
    if (k && k in studyCats) setCat(k);
  }, []);

  return (
    <>
      <Header lang={lang} setLang={setLang} />
      <main id="top">
        <section className="tour-hero">
          <img src={photo('photo-1777731476530-bd4e64645d16', 2000)} alt="" />
          <div>
            <p className="kicker">{c.kicker}</p>
            <h1>{c.title}</h1>
            <p className="lead">{c.lead}</p>
            <ul className="trust">{c.trust.map((x) => <li key={x}>{x}</li>)}</ul>
            <p><button className="btn go" onClick={() => setOpen('any')}>✨ {c.formT}</button></p>
          </div>
        </section>

        <section className="band st-how">
          <h2>{c.howT}</h2>
          <ol className="st-steps">
            {c.how.map((s, i) => <li key={s.t}><span>{i + 1}</span><b>{s.t}</b><p>{s.d}</p></li>)}
          </ol>
        </section>

        <section className="band" id="list">
          <div className="seg pgroups" role="group" aria-label="Type">
            <button aria-pressed={cat === 'all'} onClick={() => setCat('all')}>{c.all}</button>
            {(Object.keys(studyCats) as StudyCat[]).map((k) => <button key={k} aria-pressed={cat === k} onClick={() => setCat(k)}>{tx(studyCats[k], lang)}</button>)}
          </div>
          <div className="seg pgroups" role="group" aria-label="Area" style={{ marginTop: 8 }}>
            <button aria-pressed={area === 'all'} onClick={() => setArea('all')}>{c.areaAll}</button>
            {(Object.keys(studyAreas) as StudyArea[]).map((k) => <button key={k} aria-pressed={area === k} onClick={() => setArea(k)}>{tx(studyAreas[k], lang)}</button>)}
          </div>
          <p className="note stay-note" style={{ marginTop: 12 }}>{c.count(shown.length)} · {c.note}</p>
          {(cat === 'kiip' || cat === 'all') && <div className="st-kiip"><b>{c.kiipT}</b><p>{c.kiipD}</p></div>}

          <div className="tours">
            {shown.map((x) => (
              <article key={x.id} id={x.id} className="tour">
                <div className="ph">
                  <img src={photo(x.img, 900)} alt="" loading="lazy" />
                  <span className="tag">{tx(studyCats[x.cat], lang)}</span>
                </div>
                <div className="tb">
                  <h2>{tx(x.name, lang)}</h2>
                  <p className="sum">{tx(x.sum, lang)}</p>
                  <dl>
                    <div><dt>{c.who}</dt><dd>{tx(x.who, lang)}</dd></div>
                    <div><dt>{c.length}</dt><dd>{tx(x.length, lang)}</dd></div>
                    <div><dt>{c.fee}</dt><dd>{tx(x.fee, lang)}</dd></div>
                    <div><dt>{c.where}</dt><dd>{tx(studyAreas[x.area], lang)} · <span lang="ko">{x.addr}</span></dd></div>
                  </dl>
                  {x.note && <p className="note">💡 {tx(x.note, lang)}</p>}
                  <div className="st-acts">
                    {x.phone && <a className="btn ghost" href={`tel:${x.phone.replace(/-/g, '')}`}>📞 {x.phone}</a>}
                    {x.url && <a className="btn ghost" href={x.url} target="_blank" rel="noopener">{c.site} ↗</a>}
                    <NaverLink ko={`울산 ${x.ko}`} lang={lang} className="btn ghost" />
                    <button className="btn go" onClick={() => setOpen(x)}>{c.ask}</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer lang={lang} />
      {open && <Ask study={open === 'any' ? null : open} lang={lang} onClose={() => setOpen(null)} />}
    </>
  );
}

function Ask({ study, lang, onClose }: { study: Study | null; lang: Lang; onClose: () => void }) {
  const c = studyCopy[lang];
  const ref = useRef<HTMLDialogElement>(null);
  const [sent, setSent] = useState(false);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);
  return (
    <dialog ref={ref} className="inq" onClose={onClose} aria-labelledby="st-t">
      {sent ? (
        <div className="inq-done">
          <h2 id="st-t">{c.done}</h2>
          <p>{c.doneBody}</p>
          <button className="btn go" onClick={() => ref.current?.close()}>{c.close}</button>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <div className="inq-head">
            <img src={photo(study?.img ?? 'photo-1541829070764-84a7d30dd3f3', 400)} alt="" />
            <div>
              <p className="area">{study ? c.ask : 'STUDY'}</p>
              <h2 id="st-t">{study ? tx(study.name, lang) : c.formT}</h2>
            </div>
          </div>
          <label>{c.formGoal}
            <select required defaultValue="">
              <option value="" disabled>—</option>
              {c.formGoals.map((g) => <option key={g}>{g}</option>)}
            </select>
          </label>
          <label>{c.formWhen}<input type="month" required /></label>
          <label>{c.formName}<input required autoComplete="name" /></label>
          <label>{c.formContact}<input required /></label>
          <div className="acts">
            <button type="button" className="btn ghost" onClick={() => ref.current?.close()}>{c.close}</button>
            <button className="btn go" type="submit">{c.send}</button>
          </div>
        </form>
      )}
    </dialog>
  );
}
