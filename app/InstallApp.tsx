'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import './install.css';

// "Install the app" helper: registers the service worker, then offers home-screen install.
// Android/Chrome/Edge/Samsung: native install prompt. iPhone/iPad: Share → Add to Home Screen guide.
// In-app browsers (KakaoTalk, NAVER, Instagram, LINE...) can't install, so we offer "open in browser".
// Any link to "#install" (e.g. in the footer) opens the guide too.

type L = 'en' | 'ko' | 'ja' | 'zh';
type Mode = 'native' | 'ios' | 'inapp' | 'android' | 'desktop';
type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

const T: Record<L, Record<string, string>> = {
  en: {
    title: 'Get the BITE & GO app', sub: 'Add it to your home screen. Free, no app store.', install: 'Install', how: 'How to', later: 'Not now', close: 'Close',
    iosT: 'Add to Home Screen (iPhone)', ios1: 'Tap the Share button', ios1b: 'at the bottom (or top) of Safari.', ios2: 'Scroll down and tap “Add to Home Screen”.', ios3: 'Tap “Add”. BITE & GO appears on your home screen.',
    iosNote: 'On iPhone this works in Safari (and Chrome on iOS 16.4+).',
    inT: 'Open in your browser to install', inSub: 'Apps can’t be installed inside KakaoTalk, NAVER, Instagram and other in-app browsers.', open: 'Open in browser', inShort: 'Can’t install inside this app. Open your browser.',
    inIos: 'Tap the ··· or share menu and choose “Open in Safari”, then add to home screen.',
    anT: 'Install on Android', an1: 'Open the browser menu ⋮ (top right).', an2: 'Tap “Install app” or “Add to Home screen”.', an3: 'Choose “Install” (not “Create shortcut”, which adds a Chrome logo).',
    dsT: 'Install BITE & GO', ds1: 'On your phone, open biteandgo.kr in Chrome (Android) or Safari (iPhone).', ds2: 'On a computer, use the install icon in Chrome or Edge’s address bar.',
    done: 'Installed! Find BITE & GO on your home screen.',
  },
  ko: {
    title: '바잇앤고 앱 설치하기', sub: '홈 화면에 추가하면 앱처럼 바로 열려요. 무료, 앱스토어 필요 없음.', install: '설치', how: '설치 방법', later: '나중에', close: '닫기',
    iosT: '홈 화면에 추가 (아이폰)', ios1: '공유 버튼을 누르세요', ios1b: 'Safari 아래쪽(또는 위쪽)에 있어요.', ios2: '아래로 내려서 “홈 화면에 추가”를 누르세요.', ios3: '오른쪽 위 “추가”를 누르면 홈 화면에 바잇앤고가 생겨요.',
    iosNote: '아이폰은 Safari에서 가능해요 (iOS 16.4 이상은 Chrome도 가능).',
    inT: '브라우저에서 열어 설치하기', inSub: '카카오톡, 네이버, 인스타그램 같은 앱 안의 브라우저에서는 설치가 안 돼요.', open: '브라우저로 열기', inShort: '카카오톡 등 앱 안에서는 설치가 안 돼요.',
    inIos: '오른쪽 아래 ··· 또는 공유 메뉴에서 “Safari로 열기”를 누른 뒤 홈 화면에 추가하세요.',
    anT: '안드로이드에 설치', an1: '브라우저 오른쪽 위 메뉴 ⋮ 를 누르세요.', an2: '“앱 설치” 또는 “홈 화면에 추가”를 누르세요.', an3: '“설치”를 고르세요. “바로가기 만들기”를 고르면 크롬 로고가 붙어요.',
    dsT: '바잇앤고 앱 설치', ds1: '휴대폰에서 biteandgo.kr 을 Chrome(안드로이드) 또는 Safari(아이폰)로 여세요.', ds2: '컴퓨터에서는 Chrome·Edge 주소창의 설치 아이콘을 누르면 돼요.',
    done: '설치 완료! 홈 화면에서 바잇앤고를 찾아보세요.',
  },
  ja: {
    title: 'BITE & GO アプリを追加', sub: 'ホーム画面に追加するとアプリのように開けます。無料・ストア不要。', install: '追加', how: '追加方法', later: 'あとで', close: '閉じる',
    iosT: 'ホーム画面に追加（iPhone）', ios1: '共有ボタンをタップ', ios1b: 'Safari の下（または上）にあります。', ios2: '下にスクロールして「ホーム画面に追加」をタップ。', ios3: '右上の「追加」をタップすると完了です。',
    iosNote: 'iPhone では Safari で利用できます（iOS 16.4 以降は Chrome も可）。',
    inT: 'ブラウザで開いて追加', inSub: 'KakaoTalk・NAVER・Instagram などのアプリ内ブラウザでは追加できません。', open: 'ブラウザで開く', inShort: 'アプリ内ブラウザでは追加できません。',
    inIos: '··· または共有メニューから「Safari で開く」を選び、ホーム画面に追加してください。',
    anT: 'Android に追加', an1: 'ブラウザ右上のメニュー ⋮ をタップ。', an2: '「アプリをインストール」または「ホーム画面に追加」をタップ。', an3: '「インストール」を選択（「ショートカットを作成」だと Chrome マークが付きます）。',
    dsT: 'BITE & GO を追加', ds1: 'スマホで biteandgo.kr を Chrome（Android）または Safari（iPhone）で開いてください。', ds2: 'パソコンでは Chrome・Edge のアドレスバーのインストールアイコンから。',
    done: '追加しました！ホーム画面の BITE & GO から開けます。',
  },
  zh: {
    title: '安装 BITE & GO 应用', sub: '添加到主屏幕，像应用一样打开。免费，无需应用商店。', install: '安装', how: '安装方法', later: '以后再说', close: '关闭',
    iosT: '添加到主屏幕（iPhone）', ios1: '点击分享按钮', ios1b: '在 Safari 底部（或顶部）。', ios2: '向下滑动，点击“添加到主屏幕”。', ios3: '点击右上角“添加”即可。',
    iosNote: 'iPhone 请使用 Safari（iOS 16.4 以上也可用 Chrome）。',
    inT: '请在浏览器中打开后安装', inSub: '在 KakaoTalk、NAVER、Instagram 等应用内浏览器中无法安装。', open: '在浏览器中打开', inShort: '应用内浏览器无法安装。',
    inIos: '点击 ··· 或分享菜单，选择“在 Safari 中打开”，再添加到主屏幕。',
    anT: '在安卓上安装', an1: '点击浏览器右上角菜单 ⋮。', an2: '点击“安装应用”或“添加到主屏幕”。', an3: '选择“安装”（选“创建快捷方式”会带 Chrome 图标）。',
    dsT: '安装 BITE & GO', ds1: '在手机上用 Chrome（安卓）或 Safari（iPhone）打开 biteandgo.kr。', ds2: '在电脑上，点击 Chrome 或 Edge 地址栏中的安装图标。',
    done: '安装完成！在主屏幕上找到 BITE & GO。',
  },
};

const SNOOZE_KEY = 'bg-install-snooze';
const SNOOZE_MS = 7 * 24 * 3600 * 1000;

function readLang(): L {
  try {
    const v = localStorage.getItem('bg-lang');
    if (v === 'en' || v === 'ko' || v === 'ja' || v === 'zh') return v;
    const g = (navigator.language || '').slice(0, 2);
    if (g === 'ko' || g === 'ja' || g === 'zh') return g;
  } catch {}
  return 'en';
}

function env() {
  const ua = navigator.userAgent || '';
  const ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(ua);
  const kakao = /KAKAOTALK/i.test(ua);
  const line = /\bLine\//i.test(ua);
  const inapp = kakao || line || /NAVER\(inapp|DaumApps|Instagram|FBAN|FBAV|FB_IAB|Snapchat|everytimeApp|BAND\//i.test(ua);
  const standalone = window.matchMedia('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone === true;
  return { ios, android, kakao, line, inapp, standalone, mobile: ios || android };
}

function openExternal() {
  const e = env();
  const here = window.location.href.split('#')[0];
  if (e.kakao) { window.location.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(here); return; }
  if (e.line) { window.location.href = here + (here.includes('?') ? '&' : '?') + 'openExternalBrowser=1'; return; }
  if (e.android) {
    const u = new URL(here);
    window.location.href = `intent://${u.host}${u.pathname}${u.search}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(here)};end`;
  }
}

function ShareIcon() {
  return (
    <svg className="ia-share" width={22} height={22} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v12" /><path d="M8 7l4-4 4 4" /><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1" />
    </svg>
  );
}

export default function InstallApp() {
  const path = usePathname() || '/';
  const [lang, setLang] = useState<L>('en');
  const [mode, setMode] = useState<Mode | null>(null);
  const [banner, setBanner] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [toast, setToast] = useState(false);
  const bip = useRef<BIPEvent | null>(null);
  const t = T[lang];

  // Service worker (production only, so local dev never serves stale files).
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    const reg = () => navigator.serviceWorker.register('/sw.js').catch(() => {});
    if (document.readyState === 'complete') reg();
    else window.addEventListener('load', reg, { once: true });
  }, []);

  useEffect(() => {
    const e = env();
    setLang(readLang());
    if (e.standalone) return;
    let snoozed = false;
    try { snoozed = Date.now() - Number(localStorage.getItem(SNOOZE_KEY) || 0) < SNOOZE_MS; } catch {}
    const base: Mode = e.inapp ? 'inapp' : e.ios ? 'ios' : e.android ? 'android' : 'desktop';
    setMode(base);
    const onBIP = (ev: Event) => {
      ev.preventDefault();
      bip.current = ev as BIPEvent;
      if (!e.inapp) setMode('native');
    };
    const onInstalled = () => { bip.current = null; setBanner(false); setSheet(false); setToast(true); setTimeout(() => setToast(false), 4000); };
    window.addEventListener('beforeinstallprompt', onBIP);
    window.addEventListener('appinstalled', onInstalled);
    // Auto banner on phones only, a few seconds after landing.
    const timer = e.mobile && !snoozed ? setTimeout(() => { setLang(readLang()); setBanner(true); }, 3500) : undefined;
    return () => { window.removeEventListener('beforeinstallprompt', onBIP); window.removeEventListener('appinstalled', onInstalled); if (timer) clearTimeout(timer); };
  }, []);

  // Links to #install open the guide.
  useEffect(() => {
    const open = () => { setLang(readLang()); setBanner(false); setSheet(true); };
    const onClick = (ev: MouseEvent) => {
      const a = (ev.target as HTMLElement | null)?.closest?.('a[href="#install"]');
      if (!a) return;
      ev.preventDefault();
      if (bip.current) void doInstall(); else open();
    };
    document.addEventListener('click', onClick);
    if (window.location.hash === '#install') open();
    return () => document.removeEventListener('click', onClick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function doInstall() {
    const ev = bip.current;
    if (!ev) { setSheet(true); return; }
    setBanner(false);
    await ev.prompt();
    try { await ev.userChoice; } catch {}
    bip.current = null;
  }

  function snooze() {
    try { localStorage.setItem(SNOOZE_KEY, String(Date.now())); } catch {}
    setBanner(false);
  }

  if (path.startsWith('/chat')) return null;
  if (!mode && !toast) return null;

  const isIosInapp = mode === 'inapp' && env().ios && !env().kakao && !env().line;

  return (
    <>
      {banner && mode && (
        <div className="ia-banner" role="dialog" aria-label={t.title}>
          <img src="/icons/icon-192.png" alt="" width={44} height={44} />
          <div className="ia-txt">
            <b>{mode === 'inapp' ? t.inT : t.title}</b>
            <span>{mode === 'inapp' ? t.inShort : t.sub}</span>
          </div>
          <div className="ia-acts">
            {mode === 'native' && <button className="ia-go" onClick={doInstall}>{t.install}</button>}
            {(mode === 'ios' || mode === 'android' || mode === 'desktop') && <button className="ia-go" onClick={() => { setBanner(false); setSheet(true); }}>{t.how}</button>}
            {mode === 'inapp' && (isIosInapp
              ? <button className="ia-go" onClick={() => { setBanner(false); setSheet(true); }}>{t.how}</button>
              : <button className="ia-go" onClick={openExternal}>{t.open}</button>)}
            <button className="ia-x" onClick={snooze} aria-label={t.later}>×</button>
          </div>
        </div>
      )}

      {sheet && mode && (
        <div className="ia-dim" onClick={() => setSheet(false)}>
          <div className="ia-sheet" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <div className="ia-head">
              <img src="/icons/icon-192.png" alt="" width={52} height={52} />
              <div>
                <b>{mode === 'ios' ? t.iosT : mode === 'inapp' ? t.inT : mode === 'android' ? t.anT : t.dsT}</b>
                <span>BITE & GO · biteandgo.kr</span>
              </div>
            </div>
            {mode === 'ios' && (
              <ol className="ia-steps">
                <li><span>1</span><p><b>{t.ios1}</b> <ShareIcon /> <br />{t.ios1b}</p></li>
                <li><span>2</span><p>{t.ios2}</p></li>
                <li><span>3</span><p>{t.ios3}</p></li>
              </ol>
            )}
            {mode === 'ios' && <p className="ia-note">{t.iosNote}</p>}
            {mode === 'inapp' && (
              <>
                <p className="ia-note">{t.inSub}</p>
                {isIosInapp ? <p className="ia-p">{t.inIos}</p> : <button className="ia-big" onClick={openExternal}>{t.open}</button>}
              </>
            )}
            {mode === 'android' && (
              <ol className="ia-steps">
                <li><span>1</span><p>{t.an1}</p></li>
                <li><span>2</span><p>{t.an2}</p></li>
                <li><span>3</span><p>{t.an3}</p></li>
              </ol>
            )}
            {mode === 'native' && <button className="ia-big" onClick={doInstall}>{t.install}</button>}
            {mode === 'desktop' && (
              <ol className="ia-steps">
                <li><span>1</span><p>{t.ds1}</p></li>
                <li><span>2</span><p>{t.ds2}</p></li>
              </ol>
            )}
            <button className="ia-close" onClick={() => setSheet(false)}>{t.close}</button>
          </div>
        </div>
      )}

      {toast && <div className="ia-toast" role="status">{t.done}</div>}
    </>
  );
}
