import { useState, useRef } from 'react';
import Head from 'next/head';

const IconDownload = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);
const IconClipboard = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="2" width="6" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
  </svg>
);
const IconMusic = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
  </svg>
);
const IconImg = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>
  </svg>
);
const IconVid = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>
  </svg>
);

const YTICON = (
  <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17">
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/>
  </svg>
);
const TTICON = (
  <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/>
  </svg>
);
const IGICON = (
  <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
  </svg>
);
const FBICON = (
  <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const PLATFORMS = [
  { id:'youtube',   label:'YouTube',   icon:YTICON, color:'#FF0033', bg:'rgba(255,0,51,0.08)',   placeholder:'https://www.youtube.com/watch?v=...',       desc:'Videos · Shorts · Audio',
    qualities:[{v:'2160',l:'4K'},{v:'1440',l:'QHD'},{v:'1080',l:'1080p',def:true},{v:'720',l:'720p'},{v:'480',l:'480p'},{v:'360',l:'360p'},{v:'144',l:'144p'}] },
  { id:'tiktok',    label:'TikTok',    icon:TTICON, color:'#00F2EA', bg:'rgba(0,242,234,0.07)',  placeholder:'https://www.tiktok.com/@user/video/...',     desc:'Videos · Sounds · No watermark' },
  { id:'instagram', label:'Instagram', icon:IGICON, color:'#E1306C', bg:'rgba(225,48,108,0.07)',placeholder:'https://www.instagram.com/reel/...',          desc:'Reels · Posts · Stories · Highlights' },
  { id:'facebook',  label:'Facebook',  icon:FBICON, color:'#1877F2', bg:'rgba(24,119,242,0.07)',placeholder:'https://www.facebook.com/watch?v=...',        desc:'Videos · Reels · Public Stories' },
];

function proxyUrl(url, name) {
  return `/api/dl?url=${encodeURIComponent(url)}&name=${encodeURIComponent(name)}`;
}

export default function Home() {
  const [active,    setActive]    = useState('youtube');
  const [url,       setUrl]       = useState('');
  const [quality,   setQuality]   = useState('1080');
  const [audioOnly, setAudioOnly] = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [result,    setResult]    = useState(null);
  const [error,     setError]     = useState('');
  const inputRef = useRef(null);

  const plat = PLATFORMS.find(p => p.id === active);

  function switchPlat(id) {
    setActive(id); setUrl(''); setResult(null); setError(''); setAudioOnly(false);
    const p = PLATFORMS.find(x => x.id === id);
    setQuality(p?.qualities?.find(q => q.def)?.v || '1080');
  }

  async function doFetch() {
    const u = url.trim();
    if (!u) { setError('الصق الرابط أولاً.'); inputRef.current?.focus(); return; }
    setLoading(true); setResult(null); setError('');
    try {
      const res = await fetch('/api/resolve', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ url:u, platform:active, quality, audioOnly, noWatermark:true })
      });
      const d = await res.json();
      if (!res.ok || !d.success) throw new Error(d.error || 'خطأ غير متوقع');
      setResult(d);
    } catch(e) {
      setError(e.message || 'حدث خطأ. حاول مرة أخرى.');
    } finally { setLoading(false); }
  }

  async function doPaste() {
    try { const t = await navigator.clipboard.readText(); setUrl(t.trim()); setResult(null); setError(''); }
    catch { inputRef.current?.focus(); }
  }

  const typeIco = t => t==='audio'?<IconMusic/>:t==='image'?<IconImg/>:<IconVid/>;
  const typeLbl = t => t==='audio'?'AUDIO':t==='image'?'IMAGE':'VIDEO';

  return (<>
    <Head><title>VaultDL – Video Downloader</title><meta name="viewport" content="width=device-width,initial-scale=1"/></Head>
    <div className="wrap">
      <div className="ambient" style={{'--c':plat.color}}/>
      <div className="gridbg"/>

      {/* HEADER */}
      <header className="hd">
        <div className="logo"><span className="lhex">⬡</span><span className="lname">VaultDL</span></div>
        <p className="tagline">Download anything. Keep everything.</p>
      </header>

      {/* TABS */}
      <nav className="tabs">
        {PLATFORMS.map(p=>(
          <button key={p.id} className={`tab${active===p.id?' tab-on':''}`} style={{'--tc':p.color}} onClick={()=>switchPlat(p.id)}>
            <span className="ticon">{p.icon}</span><span className="tlbl">{p.label}</span>
          </button>
        ))}
      </nav>

      {/* CARD */}
      <main className="card">
        <div className="chard">
          <span className="pbadge" style={{color:plat.color,borderColor:plat.color+'55',background:plat.bg}}>
            {plat.icon}{plat.label}
          </span>
          <span className="pdesc">{plat.desc}</span>
        </div>

        {/* YouTube quality */}
        {plat.qualities && (
          <div className="qrow">
            <span className="qlabel">الجودة</span>
            <div className="qchips">
              {plat.qualities.map(q=>(
                <button key={q.v} className={`chip${quality===q.v&&!audioOnly?' chip-on':''}`}
                  style={{'--cc':plat.color}} onClick={()=>{setQuality(q.v);setAudioOnly(false);}}>
                  {q.l}
                </button>
              ))}
              <button className={`chip chip-mp3${audioOnly?' chip-on':''}`}
                style={{'--cc':'#7FDBFF'}} onClick={()=>setAudioOnly(v=>!v)}>
                <IconMusic/> MP3
              </button>
            </div>
          </div>
        )}

        {/* URL input */}
        <div className="inrow">
          <input ref={inputRef} className="urlin" type="url" placeholder={plat.placeholder}
            value={url} onChange={e=>{setUrl(e.target.value);setResult(null);setError('');}}
            onKeyDown={e=>e.key==='Enter'&&doFetch()} autoComplete="off" spellCheck="false"/>
          <button className="pastebtn" onClick={doPaste}><IconClipboard/> Paste</button>
        </div>

        {error && <div className="err"><span>⚠</span>{error}</div>}

        <button className={`fetchbtn${loading?' fetchbtn-loading':''}`}
          style={{'--bc':plat.color}} onClick={doFetch} disabled={loading}>
          {loading?(<><span className="spin"/> جاري…</>):(<><IconDownload/> احصل على روابط التنزيل</>)}
        </button>

        {/* RESULTS */}
        {result && (
          <div className="results">
            {result.meta?.isMultiple && (
              <p className="multi">تم العثور على {result.downloads.length} عنصر</p>
            )}
            <div className="dllist">
              {result.downloads.map((dl,i)=>(
                <a key={i} className={`dlitem${dl.primary?' dlitem-main':''}`}
                  href={proxyUrl(dl.url,dl.filename)} rel="noopener noreferrer">
                  <div className="dlleft">
                    <span className="dltypeico">{typeIco(dl.type)}</span>
                    <div>
                      <div className="dllabel">{dl.label}</div>
                      <div className="dlfile">{dl.filename}</div>
                    </div>
                  </div>
                  <div className="dlright">
                    <span className="dlbadge">{typeLbl(dl.type)}</span>
                    <span className="dlarrow"><IconDownload/></span>
                  </div>
                </a>
              ))}
            </div>
            <p className="dlhint">اضغط للتنزيل. إذا فُتح في المتصفح → كليك يمين ← حفظ بـاسم.</p>
          </div>
        )}
      </main>

      {/* HOW */}
      <section className="sec">
        <h2 className="sttl">كيف يعمل؟</h2>
        <div className="steps">
          {[
            {n:'01',t:'انسخ الرابط',d:'افتح الفيديو في التطبيق أو المتصفح وانسخ رابطه.'},
            {n:'02',t:'اختر الجودة',d:'اختر التاب المناسب وحدد الجودة للـ YouTube.'},
            {n:'03',t:'حمّل مباشرةً',d:'اضغط على زر التنزيل وسيحفظ الملف على جهازك.'},
          ].map(s=>(
            <div key={s.n} className="step">
              <span className="stepn">{s.n}</span>
              <h3 className="stept">{s.t}</h3>
              <p className="stepd">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PLATFORM INFO */}
      <section className="sec">
        <h2 className="sttl">المنصات المدعومة</h2>
        <div className="platgrid">
          {PLATFORMS.map(p=>(
            <div key={p.id} className="platcard" style={{'--pc':p.color}}>
              <div className="pico" style={{color:p.color}}>{p.icon}</div>
              <h3 className="pname">{p.label}</h3>
              <p className="pdsc">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="ft">
        <p>VaultDL · مجاني · بدون تسجيل</p>
        <p className="ftleg">للاستخدام الشخصي. التزم بشروط استخدام كل منصة.</p>
      </footer>
    </div>
  </>);
}
