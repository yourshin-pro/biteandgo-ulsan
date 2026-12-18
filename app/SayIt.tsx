'use client';

import { useEffect, useRef, useState } from 'react';
import type { Lang } from './i18n';
import { ShowBig, type Say } from './Phrases';
import { inAppBrowser, speak } from './speak';
import './sayit.css';

// "Say it in Korean": speak or type in English, Japanese or Chinese, get Korean shown big and read aloud.
// - Voice input: browser speech recognition (Chrome on Android/desktop, Safari on iPhone with Dictation on).
//   Not available in Firefox or most in-app browsers (KakaoTalk, Instagram...), so typing always works too.
// - Translation: MyMemory free API, called from the browser (no key, daily limit per user, text goes to that service).
//   Swap translate() for our own server API (Papago, DeepL, Google or Claude) before launch.
type Src = 'en' | 'ja' | 'zh';
const srcs: { id: Src; label: string; rec: string; mm: string }[] = [
  { id: 'en', label: 'English', rec: 'en-US', mm: 'en-US' },
  { id: 'ja', label: '日本語', rec: 'ja-JP', mm: 'ja-JP' },
  { id: 'zh', label: '中文', rec: 'zh-CN', mm: 'zh-CN' },
];

const ui: Record<Lang, { t: string; lead: string; ph: string; mic: string; stop: string; go: string; busy: string; noMic: string; inapp: string; denied: string; heard: string; fail: string; limit: string; by: string; from: string }> = {
  en: { t: 'Say it in your language', lead: 'Speak or type in English, Japanese or Chinese. We turn it into Korean, show it big and read it out.', ph: 'e.g. Is this spicy? Can I get it less spicy?', mic: 'Speak', stop: 'Listening… tap to stop', go: 'To Korean', busy: 'Translating…', noMic: 'Voice input isn’t supported in this browser. Type instead, or open the page in Chrome or Safari.', inapp: 'Voice input doesn’t work inside this app’s browser. Type instead, or open the page in Chrome or Safari.', denied: 'Microphone access was blocked. Allow it in your browser settings, or type instead.', heard: 'Didn’t catch that. Try again a little closer to the phone.', fail: 'Translation failed. Check your connection and try again.', limit: 'Today’s free translation limit is used up. Please try again tomorrow.', by: 'Machine translation (MyMemory), may not be perfect.', from: 'I speak' },
  ko: { t: '내 언어로 말하면 한국어로', lead: '영어·일본어·중국어로 말하거나 입력하면 한국어로 바꿔서 크게 보여주고 읽어줘요.', ph: '예: Is this spicy? Can I get it less spicy?', mic: '말하기', stop: '듣는 중… 누르면 멈춰요', go: '한국어로', busy: '번역 중…', noMic: '이 브라우저는 음성 입력을 지원하지 않아요. 직접 입력하거나 Chrome·Safari로 열어 주세요.', inapp: '앱 안의 브라우저에서는 음성 입력이 안 돼요. 직접 입력하거나 Chrome·Safari로 열어 주세요.', denied: '마이크 권한이 막혀 있어요. 브라우저 설정에서 허용하거나 직접 입력해 주세요.', heard: '잘 못 들었어요. 휴대폰에 조금 더 가까이 말해 주세요.', fail: '번역에 실패했어요. 인터넷 연결을 확인하고 다시 시도해 주세요.', limit: '오늘 무료 번역 한도를 다 썼어요. 내일 다시 시도해 주세요.', by: '기계 번역(MyMemory)이라 완벽하지 않을 수 있어요.', from: '말할 언어' },
  ja: { t: '自分の言葉で話すと韓国語に', lead: '英語・日本語・中国語で話すか入力すると、韓国語に変えて大きく表示し、読み上げます。', ph: '例:これは辛いですか?辛さ控えめにできますか?', mic: '話す', stop: '聞き取り中…タップで停止', go: '韓国語に', busy: '翻訳中…', noMic: 'このブラウザは音声入力に対応していません。入力するか、ChromeかSafariで開いてください。', inapp: 'アプリ内ブラウザでは音声入力が使えません。入力するか、ChromeかSafariで開いてください。', denied: 'マイクがブロックされています。ブラウザ設定で許可するか、入力してください。', heard: '聞き取れませんでした。もう少し近くで話してください。', fail: '翻訳できませんでした。接続を確認してもう一度お試しください。', limit: '本日の無料翻訳の上限に達しました。明日またお試しください。', by: '機械翻訳(MyMemory)のため完璧ではない場合があります。', from: '話す言語' },
  zh: { t: '说你的语言,变成韩语', lead: '用英语、日语或中文说话或输入,我们会翻译成韩语,放大显示并朗读出来。', ph: '例:这个辣吗?可以少放点辣吗?', mic: '说话', stop: '正在听…点一下停止', go: '翻成韩语', busy: '翻译中…', noMic: '此浏览器不支持语音输入。请直接输入,或用 Chrome、Safari 打开。', inapp: '应用内浏览器无法使用语音输入。请直接输入,或用 Chrome、Safari 打开。', denied: '麦克风权限被阻止。请在浏览器设置中允许,或直接输入。', heard: '没听清楚,请靠近手机再说一次。', fail: '翻译失败,请检查网络后重试。', limit: '今天的免费翻译次数已用完,请明天再试。', by: '机器翻译(MyMemory),可能不完全准确。', from: '我说' },
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Rec = any;
const recCtor = (): Rec => (typeof window === 'undefined' ? null : (window as Rec).SpeechRecognition || (window as Rec).webkitSpeechRecognition || null);

async function translate(text: string, from: Src): Promise<string> {
  const mm = srcs.find((s) => s.id === from)!.mm;
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${mm}|ko-KR`;
  const r = await fetch(url);
  if (!r.ok) throw new Error(String(r.status));
  const j = await r.json();
  if (j.responseStatus === 429 || /USED ALL AVAILABLE FREE/i.test(j.responseDetails ?? '')) throw new Error('limit');
  if (Number(j.responseStatus) !== 200 || !j.responseData?.translatedText) throw new Error('bad');
  // Prefer the machine translation: crowd "translation memory" hits can be slangy or cut off.
  const mt = (j.matches ?? []).find((m: { 'created-by'?: string; translation?: string }) => m['created-by'] === 'MT!' && m.translation);
  const out = String(mt?.translation || j.responseData.translatedText).replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim();
  return out;
}

export function SayIt({ lang }: { lang: Lang }) {
  const u = ui[lang];
  const [src, setSrc] = useState<Src>(lang === 'ja' ? 'ja' : lang === 'zh' ? 'zh' : 'en');
  const [text, setText] = useState('');
  const [listening, setListening] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [card, setCard] = useState<Say | null>(null);
  const rec = useRef<Rec>(null);
  const [hasRec, setHasRec] = useState(true);

  useEffect(() => setHasRec(!!recCtor()), []);
  useEffect(() => setSrc(lang === 'ja' ? 'ja' : lang === 'zh' ? 'zh' : 'en'), [lang]);
  useEffect(() => () => rec.current?.abort?.(), []);

  const run = async (q: string) => {
    const s = q.trim();
    if (!s || busy) return;
    setBusy(true);
    setMsg('');
    try {
      const ko = await translate(s.slice(0, 450), src);
      setCard({ ko, roman: '', text: s });
      speak(ko, 0.85, lang);
    } catch (e) {
      setMsg((e as Error).message === 'limit' ? u.limit : u.fail);
    } finally {
      setBusy(false);
    }
  };

  const mic = () => {
    if (listening) {
      rec.current?.stop();
      return;
    }
    const C = recCtor();
    if (!C) {
      setMsg(inAppBrowser() ? u.inapp : u.noMic);
      return;
    }
    const r = new C();
    rec.current = r;
    r.lang = srcs.find((s) => s.id === src)!.rec;
    r.interimResults = true;
    r.continuous = false;
    r.maxAlternatives = 1;
    let final = '';
    setMsg('');
    setText('');
    r.onresult = (ev: Rec) => {
      let interim = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const t = ev.results[i][0].transcript;
        if (ev.results[i].isFinal) final += t;
        else interim += t;
      }
      setText((final + interim).trim());
    };
    r.onerror = (ev: Rec) => {
      setListening(false);
      if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') setMsg(u.denied);
      else if (ev.error === 'no-speech' || ev.error === 'audio-capture') setMsg(u.heard);
      else if (ev.error !== 'aborted') setMsg(u.noMic);
    };
    r.onend = () => {
      setListening(false);
      if (final.trim()) run(final);
    };
    try {
      r.start();
      setListening(true);
    } catch {
      setMsg(u.noMic);
    }
  };

  return (
    <div className="sayit">
      <div className="sayit-h">
        <h3>{u.t}</h3>
        <p className="note">{u.lead}</p>
      </div>
      <div className="seg sayit-src" role="group" aria-label={u.from}>
        {srcs.map((s) => (
          <button key={s.id} type="button" aria-pressed={src === s.id} onClick={() => setSrc(s.id)} disabled={listening}>{s.label}</button>
        ))}
      </div>
      <form className="sayit-row" onSubmit={(e) => { e.preventDefault(); run(text); }}>
        <button type="button" className={`sayit-mic${listening ? ' on' : ''}${hasRec ? '' : ' off'}`} onClick={mic} aria-pressed={listening}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2z" /></svg>
          <span>{listening ? u.stop : u.mic}</span>
        </button>
        <textarea rows={2} value={text} onChange={(e) => setText(e.target.value)} placeholder={u.ph} aria-label={u.ph} maxLength={450}
          lang={src} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); run(text); } }} />
        <button className="btn go" type="submit" disabled={busy || !text.trim()}>{busy ? u.busy : `${u.go} →`}</button>
      </form>
      {msg && <p className="sayit-msg" role="status">{msg}</p>}
      <p className="sayit-by">{u.by}</p>
      {card && <ShowBig say={card} lang={lang} onClose={() => setCard(null)} />}
    </div>
  );
}
