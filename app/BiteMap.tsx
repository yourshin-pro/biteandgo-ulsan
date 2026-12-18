'use client';

// Naver Maps JS v3 map with one pin per restaurant. Loads the script once, client-side, with the public Client ID.
import { useEffect, useRef, useState } from 'react';
import type { Lang } from './i18n';
import { mapCopy, naverKey, naverSearch } from './naver';
import { coords } from './bite-coords';
import './bitemap.css';

export type Pin = { id: string; name: string; sub: string; ko: string; pos?: [number, number]; href?: string };
const where = (p: Pin) => p.pos ?? coords[p.id];

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global { interface Window { naver?: any; navermap_authFailure?: () => void } }

let loader: Promise<void> | null = null;
let authFailed = false;
const authListeners = new Set<() => void>();

function loadNaver(): Promise<void> {
  if (window.naver?.maps) return Promise.resolve();
  if (loader) return loader;
  window.navermap_authFailure = () => { authFailed = true; authListeners.forEach((f) => f()); };
  loader = new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = `https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${encodeURIComponent(naverKey)}`;
    s.async = true;
    s.onload = () => res();
    s.onerror = () => { loader = null; rej(new Error('naver maps load failed')); };
    document.head.appendChild(s);
  });
  return loader;
}

const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export function BiteMap({ pins, lang, single = false }: { pins: Pin[]; lang: Lang; single?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<any>(null);
  const layer = useRef<{ markers: any[]; info: any }>({ markers: [], info: null });
  const [state, setState] = useState<'loading' | 'ok' | 'fail'>('loading');
  const c = mapCopy[lang];
  const placed = pins.filter((p) => where(p));

  useEffect(() => {
    if (!naverKey) { setState('fail'); return; }
    const onFail = () => setState('fail');
    authListeners.add(onFail);
    if (authFailed) onFail();
    let alive = true;
    loadNaver().then(() => {
      if (!alive || !box.current || authFailed) return;
      const N = window.naver.maps;
      map.current = new N.Map(box.current, {
        center: new N.LatLng(35.54, 129.31), zoom: 10, scaleControl: false, mapDataControl: false,
        zoomControl: true, zoomControlOptions: { position: N.Position.TOP_RIGHT, style: N.ZoomControlStyle.SMALL },
      });
      setState('ok');
    }).catch(onFail);
    return () => { alive = false; authListeners.delete(onFail); };
  }, []);

  const key = placed.map((p) => p.id).join(',') + lang;
  useEffect(() => {
    const m = map.current;
    if (state !== 'ok' || !m) return;
    const N = window.naver.maps;
    layer.current.markers.forEach((k) => k.setMap(null));
    layer.current.info?.close();
    const info = new N.InfoWindow({ content: '', borderWidth: 0, backgroundColor: 'transparent', disableAnchor: true, pixelOffset: new N.Point(0, -6) });
    const bounds = new N.LatLngBounds();
    const markers = placed.map((p) => {
      const [lat, lng] = where(p)!;
      const pos = new N.LatLng(lat, lng);
      bounds.extend(pos);
      const mk = new N.Marker({
        position: pos, map: m, title: p.name,
        icon: { content: `<div class="bm-pin"><i></i><span></span></div>`, anchor: new N.Point(14, 34) },
      });
      N.Event.addListener(mk, 'click', () => {
        info.setContent(`<div class="bm-info"><b>${esc(p.name)}</b><small>${esc(p.sub)}</small><p>${single ? '' : `<a href="${p.href ?? `/bite/${p.id}`}">${esc(c.details)} →</a>`}<a href="${naverSearch(p.ko)}" target="_blank" rel="noopener">${esc(c.open)} ↗</a></p></div>`);
        info.open(m, mk);
      });
      return mk;
    });
    layer.current = { markers, info };
    if (markers.length === 1) { m.setCenter(markers[0].getPosition()); m.setZoom(16); }
    else if (markers.length > 1) m.fitBounds(bounds, { top: 40, right: 30, bottom: 30, left: 30 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, key]);

  if (state === 'fail') return <p className="note bm-fail">{c.fail}</p>;
  if (!placed.length) return null;
  return (
    <div className={`bm ${single ? 'bm-single' : ''}`}>
      <div ref={box} className="bm-map" role="region" aria-label={c.title}>{state === 'loading' && <span className="bm-loading">{c.loading}</span>}</div>
    </div>
  );
}

export function NaverLink({ ko, lang, className = 'btn ghost naver-btn' }: { ko: string; lang: Lang; className?: string }) {
  return <a className={className} href={naverSearch(ko)} target="_blank" rel="noopener">{mapCopy[lang].open} ↗</a>;
}
