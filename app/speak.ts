'use client';

import { useEffect, useState } from 'react';

// Korean text-to-speech with the browser's built-in voices (Web Speech API), hardened for phones:
// - keeps a reference to the utterance (Android Chrome drops unreferenced ones mid-way)
// - resume() first (Chrome can get stuck "paused"), cancel only when something is playing
// - speak() runs inside the tap handler (iOS needs a user gesture)
// - in-app browsers (KakaoTalk, Naver, Instagram, Facebook, Line) and phones without a Korean voice
//   get a short on-screen hint instead of silence.
type L = 'en' | 'ko' | 'ja' | 'zh';

let voice: SpeechSynthesisVoice | null = null;
let current: SpeechSynthesisUtterance | null = null;
const pick = () => {
  const all = window.speechSynthesis?.getVoices() ?? [];
  voice =
    all.find((v) => /^ko[-_]KR$/i.test(v.lang) && /google|yuna|heami|sora|natural|neural/i.test(v.name)) ??
    all.find((v) => /^ko/i.test(v.lang)) ??
    null;
};

const ua = () => (typeof navigator === 'undefined' ? '' : navigator.userAgent);
export const inAppBrowser = () => /KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|FB_IAB|Line\/|DaumApps|everytimeApp|; wv\)/i.test(ua());

const hints: Record<L, { inapp: string; open: string; novoice: string; muted: string }> = {
  en: {
    inapp: 'Audio doesn’t work inside this app’s browser. Open the page in Chrome or Safari to hear it.',
    open: 'Open in browser',
    novoice: 'Your phone has no Korean voice yet. Add one in Settings → Text-to-speech (or Spoken Content) → Korean, then try again.',
    muted: 'No sound? Turn the volume up and switch off silent mode, then tap again.',
  },
  ko: {
    inapp: '이 앱 안의 브라우저에서는 음성이 나오지 않아요. Chrome이나 Safari로 열면 들을 수 있어요.',
    open: '브라우저로 열기',
    novoice: '휴대폰에 한국어 음성이 없어요. 설정 → 텍스트 음성 변환(또는 음성 콘텐츠)에서 한국어 음성을 추가한 뒤 다시 눌러 주세요.',
    muted: '소리가 안 나면 볼륨을 올리고 무음 모드를 끈 뒤 다시 눌러 주세요.',
  },
  ja: {
    inapp: 'このアプリ内ブラウザでは音声が再生されません。ChromeまたはSafariで開いてください。',
    open: 'ブラウザで開く',
    novoice: '端末に韓国語の音声がありません。設定 → テキスト読み上げ(読み上げコンテンツ)で韓国語を追加してください。',
    muted: '音が出ない場合は、音量を上げてマナーモードを解除し、もう一度タップしてください。',
  },
  zh: {
    inapp: '此应用内的浏览器无法播放语音。请用 Chrome 或 Safari 打开本页。',
    open: '用浏览器打开',
    novoice: '手机里还没有韩语语音。请在 设置 → 文字转语音(或朗读内容)中添加韩语,然后再试。',
    muted: '没有声音?请调高音量并关闭静音模式,再点一次。',
  },
};

function toast(msg: string, lang: L, withOpen = false) {
  document.querySelector('.spk-toast')?.remove();
  const d = document.createElement('div');
  d.className = 'spk-toast';
  d.setAttribute('role', 'status');
  const p = document.createElement('p');
  p.textContent = msg;
  d.appendChild(p);
  if (withOpen) {
    const a = document.createElement('a');
    const url = window.location.href;
    // KakaoTalk can hand the page to the phone's default browser; Android others via Chrome intent.
    a.href = /KAKAOTALK/i.test(ua())
      ? 'kakaotalk://web/openExternal?url=' + encodeURIComponent(url)
      : /Android/i.test(ua())
        ? 'intent://' + url.replace(/^https?:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;end'
        : url;
    a.textContent = hints[lang].open;
    d.appendChild(a);
  }
  const x = document.createElement('button');
  x.type = 'button';
  x.textContent = '×';
  x.setAttribute('aria-label', 'Close');
  x.onclick = () => d.remove();
  d.appendChild(x);
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 9000);
}

export function speak(text: string, rate = 0.85, lang: L = 'en') {
  const s = typeof window !== 'undefined' ? window.speechSynthesis : undefined;
  if (!s || typeof SpeechSynthesisUtterance === 'undefined') {
    toast(hints[lang].inapp, lang, true);
    return false;
  }
  if (!voice) pick();
  try { s.resume(); } catch {}
  if (s.speaking || s.pending) s.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ko-KR';
  u.rate = rate;
  u.volume = 1;
  if (voice) u.voice = voice;
  current = u;
  let started = false;
  u.onstart = () => { started = true; };
  u.onend = () => { if (current === u) current = null; };
  u.onerror = (e) => {
    if (e.error === 'interrupted' || e.error === 'canceled') return;
    toast(inAppBrowser() ? hints[lang].inapp : !voice ? hints[lang].novoice : hints[lang].muted, lang, inAppBrowser());
  };
  s.speak(u);
  // Some phones fail silently: no start event at all. Tell the user what to check.
  setTimeout(() => {
    if (started || current !== u) return;
    if (s.speaking) return;
    toast(inAppBrowser() ? hints[lang].inapp : !voice ? hints[lang].novoice : hints[lang].muted, lang, inAppBrowser());
  }, 2500);
  return true;
}

// Loads voices early (they arrive late on Android and iOS).
export function useCanSpeak() {
  const [ok, setOk] = useState(true);
  useEffect(() => {
    const s = window.speechSynthesis;
    if (!s) { setOk(false); return; }
    const on = () => pick();
    on();
    s.addEventListener?.('voiceschanged', on);
    return () => s.removeEventListener?.('voiceschanged', on);
  }, []);
  return ok;
}
