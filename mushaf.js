/* المصحف الشريف + The Holy Qur'an (English) — راحة اليقين */
(function(){
const JZ=[1,22,42,62,82,102,121,142,162,182,201,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582];
let M=null,EN=null,mp=null;const loaded={};
const lsG=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const lsS=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const arN=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const E=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function getM(){if(!M)M=await(await fetch('mushaf/m.json')).json();return M}
async function getEN(){if(!EN)EN=await(await fetch('quran/en.json')).json();return EN}
function font(p){if(p<1||p>604)return Promise.resolve();if(loaded[p])return loaded[p];const n=String(p).padStart(3,'0');const f=new FontFace('QP'+p,`url(mushaf/f/QCF_P${n}.woff2)`);loaded[p]=f.load().then(x=>{document.fonts.add(x);return x}).catch(()=>{delete loaded[p]});return loaded[p]}
const juzOf=p=>{let j=1;JZ.forEach((s,i)=>{if(p>=s)j=i+1});return j};
const QL=[["quran/الجزء الأول.mp4", "الجزء الأول"], ["quran/الجزء الثاني.mp4", "الجزء الثاني"], ["quran/الجزء الثالث.mp3", "الجزء الثالث"], ["quran/الجزء الرابع.mp3", "الجزء الرابع"], ["quran/الجزء الخامس.mp3", "الجزء الخامس"], ["quran/الجزء السادس.mp3", "الجزء السادس"], ["quran/الجزء السابع.mp3", "الجزء السابع"], ["quran/الجزء الثامن.mp3", "الجزء الثامن"], ["quran/الجزء التاسع.mp3", "الجزء التاسع"], ["quran/الجزء العاشر.mp3", "الجزء العاشر"], ["quran/الجزء الحادي عشر.mp3", "الجزء الحادي عشر"], ["quran/الجزء الثاني عشر.mp3", "الجزء الثاني عشر"], ["quran/الجزء الثالث عشر.mp3", "الجزء الثالث عشر"], ["quran/الجزء الرابع عشر.mp3", "الجزء الرابع عشر"], ["quran/الجزء الخامس عشر.mp3", "الجزء الخامس عشر"], ["quran/الجزء السادس عشر.mp3", "الجزء السادس عشر"], ["quran/الجزء السابع عشر.mp3", "الجزء السابع عشر"], ["quran/الجزء الثامن عشر.mp3", "الجزء الثامن عشر"], ["quran/الجزء التاسع عشر.mp3", "الجزء التاسع عشر"], ["quran/الجزء العشرون.mp3", "الجزء العشرون"], ["quran/الجزء الحادي والعشرون.mp3", "الجزء الحادي والعشرون"], ["quran/الجزء الثاني والعشرون.mp3", "الجزء الثاني والعشرون"], ["quran/الجزء الثالث والعشرون.mp3", "الجزء الثالث والعشرون"], ["quran/الجزء الرابع والعشرون.mp3", "الجزء الرابع والعشرون"], ["quran/الجزء الخامس والعشرون.mp3", "الجزء الخامس والعشرون"], ["quran/الجزء السادس والعشرون.mp4", "الجزء السادس والعشرون"], ["quran/الجزء السابع والعشرون.mp4", "الجزء السابع والعشرون"], ["quran/الجزء الثامن والعشرون.mp4", "الجزء الثامن والعشرون"], ["quran/الجزء التاسع والعشرون.mp4", "الجزء التاسع والعشرون"], ["quran/الجزء الثلاثون.mp4", "الجزء الثلاثون"]];
const fmt=x=>{x=Math.max(0,Math.floor(x||0));const m=Math.floor(x/60),ss=x%60;return (m<10?'0':'')+m+':'+(ss<10?'0':'')+ss};
function mqUI(){const q=document.getElementById('mqp');if(!q)return;const a=document.getElementById('aud');const cur=(window._plist&&window._plist[window._pidx])||null;
 const isQ=cur&&cur.src&&(cur.src.indexOf('quran/')===0||cur.src.indexOf('mp3quran')>0);if(!a||!isQ||!a.src){q.hidden=true;return}
 q.hidden=false;document.getElementById('mqpt').textContent='🎧 '+cur.t+(cur.src.indexOf('quran/')===0?' — عمرو الرويني':'');const rc=(window.rqRec&&rqRec())||'amr';q.querySelectorAll('.mqrs button').forEach(b=>b.classList.toggle('on',b.dataset.r===rc));q.querySelector('.mqpp').textContent=a.paused?'▶':'❚❚';
 const d=a.duration||0;const sk=document.getElementById('mqsk');if(sk&&!sk._drag)sk.value=d?Math.round(1000*a.currentTime/d):0;document.getElementById('mqptm').textContent=fmt(a.currentTime)+(d?' / '+fmt(d):'')}
window.mListen=()=>{mqHook();if(window.rqRec&&rqRec()==='basit'){const i=surOf(mp||1)-1,L=basitList(false),a=document.getElementById('aud'),cur=(window._plist&&window._plist[window._pidx])||null;if(a&&cur&&cur.src===L[i].src&&a.src){if(a.paused)a.play();else a.pause();mqUI();return}window._plist=L;window._pidx=i;play({dataset:{src:L[i].src,t:L[i].t},classList:{add(){},remove(){}},isConnected:false});setTimeout(mqUI,300);return}const j=juzOf(mp||1);const a=document.getElementById('aud');const cur=(window._plist&&window._plist[window._pidx])||null;
 if(a&&cur&&cur.src===QL[j-1][0]&&a.src){if(a.paused)a.play();else a.pause();mqUI();return}
 window._plist=QL.map(x=>({src:x[0],t:x[1]}));window._pidx=j-1;
 play({dataset:{src:QL[j-1][0],t:QL[j-1][1]},classList:{add(){},remove(){}},isConnected:false});setTimeout(mqUI,300)};
window.mqRec=r=>{if(!window.rqSet)return;if(r===rqRec())return;rqSet(r);const a=document.getElementById('aud');if(a)a.pause();window._plist=null;window._pidx=-1;mListen()};
window.mqJ=dt=>{const a=document.getElementById('aud');if(!a||!a.src)return;const d=a.duration||1e9;a.currentTime=Math.max(0,Math.min(d-1,(a.currentTime||0)+dt));mqUI()};
window.mqPick=r=>{if(window.rqSet)rqSet(r);document.getElementById('mqch').hidden=true;const a=document.getElementById('aud');if(a)a.pause();window._plist=null;window._pidx=-1;mListen();mlName()};
window.mlName=()=>{const e=document.getElementById('mlrn');if(e)e.textContent=(window.rqRec&&rqRec()==='basit')?'عبد الباسط':'الرويني'};
window.mListenBtn=()=>{const a=document.getElementById('aud');const cur=(window._plist&&window._plist[window._pidx])||null;const playingQ=a&&a.src&&cur&&cur.src&&(cur.src.indexOf('quran/')===0||cur.src.indexOf('mp3quran')>0);
 if(playingQ){if(a.paused)a.play();else a.pause();mqUI();return}document.getElementById('mqch').hidden=false};
window.mqToggle=()=>{const a=document.getElementById('aud');if(!a)return;if(a.paused)a.play();else a.pause();mqUI()};
window.mqClose=()=>{try{closePlayer()}catch(e){const a=document.getElementById('aud');if(a)a.pause()}const q=document.getElementById('mqp');if(q)q.hidden=true;const c=document.getElementById('mqch');if(c)c.hidden=true};
let mqHooked=false;function mqSk(){const sk=document.getElementById('mqsk');if(!sk||sk._h)return;sk._h=1;sk.addEventListener('input',()=>{sk._drag=1;const a=document.getElementById('aud');if(a&&a.duration)document.getElementById('mqptm').textContent=fmt(sk.value/1000*a.duration)+' / '+fmt(a.duration)});sk.addEventListener('change',()=>{const a=document.getElementById('aud');if(a&&a.duration)a.currentTime=sk.value/1000*a.duration;sk._drag=0;mqUI()})}
function mqHook(){mqSk();mlName();if(mqHooked)return;const a=document.getElementById('aud');if(!a)return;mqHooked=true;['play','pause','timeupdate','ended','loadedmetadata','emptied','loadstart'].forEach(ev=>a.addEventListener(ev,()=>{mqUI();setTimeout(mqUI,400)}))}

const surOf=p=>{let s=1;M.sp.forEach((x,i)=>{if(p>=x)s=i+1});return s};
const SN=i=>QC.sur[i-1]||'';
const hzT=q=>{const h=Math.ceil(q/4),r=(q-1)%4;return (r?['','¼ ','½ ','¾ '][r]:'')+'الحزب '+arN(h)};
const st=document.createElement('style');st.textContent=`
.mi{max-width:620px;margin:0 auto;padding:0 14px 30px}
.mcont{display:block;margin:6px 0 14px;padding:14px 18px;border-radius:16px;text-decoration:none;background:linear-gradient(160deg,#8C6A1F,#4A3408);border:1px solid rgba(255,220,140,.6);color:#FFE7A8;font:700 18px/1.4 Tajawal,sans-serif;text-align:center}
.mcont small{display:block;font-size:14px;font-weight:500;opacity:.9}
.mmk{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px;color:#F2D38A}
.mmk a{padding:6px 12px;border-radius:12px;background:#1A2150;border:1px solid #F2D38A55;color:#F2D38A;text-decoration:none;font:600 14px Tajawal,sans-serif}
.mtabs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}
.mtabs button{min-height:44px;border-radius:12px;border:1px solid #F2D38A55;background:#1A2150;color:#F2D38A;font:700 16px Tajawal,sans-serif}
.mtabs button.on{background:#F2D38A;color:#0E1640}
.mlist{display:grid;gap:6px}.mlist[hidden]{display:none}
.mlist a{display:grid;grid-template-columns:44px 1fr auto;align-items:center;gap:10px;padding:10px 14px;border-radius:12px;background:#1A2150;border:1px solid #ffffff14;color:#F5EBD0;text-decoration:none;font:600 17px Tajawal,sans-serif}
.mlist b{color:#F2D38A;text-align:center}.mlist em{font-style:normal;color:#9FA6D6;font-size:14px}
.mwrap{max-width:560px;margin:0 auto;padding:0 8px 24px}
.mbar{display:flex;align-items:center;justify-content:space-between;gap:6px;margin:4px 0 8px}
.mbar button{min-height:44px;min-width:44px;padding:0 12px;border-radius:12px;border:1px solid #F2D38A55;background:#1A2150;color:#F2D38A;font:700 15px Tajawal,sans-serif}
.mbar button[disabled]{opacity:.35}.mbar button.on{background:#F2D38A;color:#0E1640}
.mbar span{color:#F2D38A;font:700 15px Tajawal,sans-serif}
.mbox{background:#FFFBEF;border-radius:10px;border:2px solid #C9A24A;box-shadow:0 0 0 5px #FFFBEF,0 0 0 7px #8C6A1F,0 8px 30px rgba(0,0,0,.4);margin:10px 6px;padding:14px 10px;color:#14110A;touch-action:auto;min-height:60vh}
.mload{text-align:center;padding:40px 0;color:#8C6A1F;font:600 16px Tajawal,sans-serif}
.mpg{direction:rtl;display:flex;flex-direction:column;gap:0}
.ml{display:flex;justify-content:space-between;white-space:nowrap;line-height:1.9}
.mc .ml{justify-content:center;gap:.25em}
.mh{margin:4px 0;padding:4px 0;text-align:center;border:1.5px solid #8C6A1F;border-radius:8px;background:linear-gradient(#F6EAC8,#EFDDAE);font:700 1em/1.6 Amiri,serif;color:#5A3F0A}
.mb{text-align:center;font:400 1em/1.9 'Amiri Quran',Amiri,serif}
.ew{max-width:720px;margin:0 auto;padding:0 14px 30px;direction:ltr;text-align:left}
.ew .el{display:grid;gap:6px}
.ew .el a{display:grid;grid-template-columns:40px 1fr auto;gap:10px;align-items:center;padding:10px 14px;border-radius:12px;background:#1A2150;border:1px solid #ffffff14;color:#F5EBD0;text-decoration:none;font:600 16px 'EB Garamond',Georgia,serif}
.ew .el b{color:#F2D38A;text-align:center}.ew .el em{font:400 20px Amiri,serif;color:#F2D38A;font-style:normal}
.ea{padding:14px 0;border-bottom:1px solid #ffffff18}
.ear{direction:rtl;text-align:right;font:400 26px/2 'Amiri Quran',Amiri,serif;color:#F5EBD0;margin:0 0 6px}
.een{font:400 18px/1.6 'EB Garamond',Georgia,serif;color:#D8DCF5;margin:0}.een b{color:#F2D38A}
.ebs{text-align:center;font:400 26px/2 'Amiri Quran',Amiri,serif;color:#F2D38A;margin:8px 0}
.enav{display:flex;justify-content:space-between;gap:8px;margin-top:18px}.enav a{padding:12px 16px;border-radius:12px;background:#1A2150;border:1px solid #F2D38A55;color:#F2D38A;text-decoration:none;font:700 15px 'EB Garamond',Georgia,serif}
.esrc{color:#9FA6D6;font-size:13px;text-align:center;margin:16px 0 0}
.mfull{position:fixed;inset:0;z-index:50;display:flex;flex-direction:column;background:linear-gradient(180deg,#060A1C,#141B48)}
.mtop{flex:none;display:flex;align-items:center;gap:8px;padding:calc(6px + env(safe-area-inset-top)) 10px 6px;direction:rtl}
.mtop a,.mtop button{flex:none;display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:12px;border:1px solid #F2D38A44;background:#1A2150;color:#F2D38A;text-decoration:none;font-size:18px}
.mtop button.on{background:#F2D38A}
.mttl{flex:1;min-width:0;text-align:center;color:#F2D38A;font:700 16px/1.3 Tajawal,sans-serif}.mttl span{display:block;font-weight:500;font-size:13px;color:#C9CDEB}
.msc{touch-action:auto;flex:1;min-height:0;display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}
.msc::-webkit-scrollbar{display:none}
.msl{flex:0 0 100%;scroll-snap-align:start;scroll-snap-stop:always;padding:4px 8px calc(10px + env(safe-area-inset-bottom));display:flex}
.msl .mbox{flex:1;margin:4px;min-height:0;padding:10px 12px;display:flex}
.msl .mpg{flex:1;display:grid;grid-auto-rows:minmax(0,1fr);align-items:center}
body.mfullon .moon,body.mfullon #player{display:none!important}
.mfull{--pp:#FFFBEF;--ink:#14110A;--rd:#C8102E;--bd:#8C6A1F;background:var(--pp)}
.mfull.night{--pp:#000;--ink:#ECE6D6;--rd:#45C6F0;--bd:#C9A24A}
.mfull .mtop{background:var(--pp);border-bottom:1px solid rgba(140,106,31,.35);padding:calc(4px + env(safe-area-inset-top)) 12px 4px;justify-content:space-between;min-height:40px}
.mfull .mtop b{color:var(--ink);font:700 17px Amiri,serif}
.mfull .mtop span{color:var(--ink);font:600 13.5px Tajawal,sans-serif;opacity:.85;white-space:pre}
.msl{padding:0 0 env(safe-area-inset-bottom)}
.msl .mbox{margin:0;border:0;border-radius:0;box-shadow:none;background:var(--pp);color:var(--ink);padding:16px 20px}
.msl .ml,.msl .mb{-webkit-text-stroke:.042em currentColor;paint-order:stroke fill}
.mfull.night .msl .ml{-webkit-text-stroke:.03em currentColor;paint-order:stroke fill}
.msl .mbox.big{display:block;overflow-y:auto;overscroll-behavior:contain;padding:10px 12px 40px}
.mbox.big .mpg{display:block;text-align:justify;line-height:2.15}
.mbox.big .ml{display:inline;white-space:normal}
.mbox.big .mh,.mbox.big .mb{display:block;margin:6px 0}
.mmenu .mz{display:flex;align-items:center;justify-content:center;color:#F2D38A;font:700 16px Tajawal,sans-serif;border-left:1px solid #2A2D36;border-bottom:1px solid #2A2D36}
.msheet{position:absolute;inset:0;z-index:8;background:rgba(0,0,0,.55);display:flex;align-items:flex-end}
.msheet>div{width:100%;max-height:78%;overflow-y:auto;background:#14161C;border-radius:18px 18px 0 0;padding:8px 10px calc(14px + env(safe-area-inset-bottom));direction:rtl}
.msheet h3{margin:6px 4px 10px;color:#F2D38A;font:700 18px Tajawal,sans-serif;text-align:center}
.msheet button{display:grid;grid-template-columns:40px 1fr auto;gap:8px;align-items:center;width:100%;min-height:48px;margin:0 0 4px;padding:0 12px;border:0;border-radius:10px;background:#1E2230;color:#EEE;font:600 16px Tajawal,sans-serif;text-align:right}
.msheet button b{color:#F2D38A}.msheet button em{font-style:normal;color:#9FA6D6;font-size:14px}
.msl .r{color:var(--rd)}
.msl .mh{background:transparent;border-color:var(--bd);color:var(--ink)}
.mmenu{flex:none;display:grid;grid-template-columns:repeat(6,1fr);background:#14161C;position:relative;border-top:1px solid #333;padding-bottom:env(safe-area-inset-bottom);direction:rtl}
.mmenu.on{transform:none}
.mmenu .mloc{display:none;grid-column:1/-1;text-align:center;color:#F2D38A;font:700 15px Tajawal,sans-serif;padding:10px 6px;border-bottom:1px solid #2A2D36}
.mmenu button,.mmenu a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:58px;padding:4px 2px;border:0;border-left:1px solid #2A2D36;border-bottom:1px solid #2A2D36;background:transparent;color:#EEE;font:600 12.5px/1.2 Tajawal,sans-serif;text-decoration:none;text-align:center}
.mmenu svg{width:22px;height:22px;flex:none}
.mhzb{position:absolute;top:28%;left:50%;transform:translate(-50%,-50%);z-index:6;background:rgba(20,22,28,.88);color:#F2D38A;font:700 22px Tajawal,sans-serif;padding:14px 26px;border-radius:16px;border:1px solid #F2D38A66;opacity:0;pointer-events:none}
.mhzb.on{animation:hzf 1.8s ease forwards}@keyframes hzf{0%{opacity:0}12%{opacity:1}75%{opacity:1}100%{opacity:0}}.mfull .mtop a.mhm{background:transparent;border:1px solid var(--bd);display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:10px;color:var(--ink);text-decoration:none;font-size:20px}`;
st.textContent+='.mfull,.mfull *,.mpg,.mpg *{-webkit-text-size-adjust:none!important;text-size-adjust:none!important}';st.textContent+=".mqp{flex-wrap:wrap}.mqrs{flex-basis:100%;display:flex;align-items:center;justify-content:center;gap:6px;padding-top:6px;border-top:1px solid #ffffff1a;font:600 12px Tajawal,sans-serif;color:#C9CDEB}.mmenu .mqrs button{border:1px solid #F2D38A77;background:transparent;color:#F2D38A;border-radius:16px;padding:4px 10px;font:700 12px Tajawal,sans-serif;min-height:0}.mmenu .mqrs button.on{background:linear-gradient(160deg,#8C6A1F,#4A3408);color:#FFE7A8;border-color:#FFDC8C99}.mmenu button,.mmenu a{font-size:11.5px}.mmenu .mlis{color:#F2D38A}.mqp{position:absolute;left:10px;right:10px;bottom:calc(100% + 8px);display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:16px;background:#141a4aee;border:1px solid #F2D38A88;box-shadow:0 6px 18px #0007;color:#fff;font:600 13px Tajawal,sans-serif;direction:rtl;z-index:5}.mqp[hidden]{display:none}.mmenu .mqp button{flex:none;min-height:0;padding:0}.mmenu .mqpp{width:38px;height:38px;border-radius:50%;border:0;background:#F2D38A;color:#0E1640;font-size:15px}.mqpi{flex:1;min-width:0}.mqpt{color:#F2D38A;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mqpb{height:4px;border-radius:3px;background:#ffffff22;margin-top:6px}.mqpb i{display:block;width:0;height:100%;border-radius:3px;background:#F2D38A}.mqptm{opacity:.8;font-size:12px;direction:ltr;white-space:nowrap}.mmenu .mqpx{border:0;background:none;color:#C9CDEB;font-size:18px;width:28px}body:has(.mmenu) #player{display:none!important}";st.textContent+=".mlis small{display:block;font:700 9.5px Tajawal,sans-serif;color:#C9CDEB;margin-top:-2px}.mqsk{direction:ltr;width:100%;margin:6px 0 0;accent-color:#F2D38A;height:18px}.mqj{direction:ltr;flex-basis:100%;display:flex;justify-content:center;gap:8px;padding-top:6px;border-top:1px solid #ffffff1a}.mmenu .mqj button{border:1px solid #F2D38A66;background:transparent;color:#F2D38A;border-radius:14px;padding:4px 10px;font:700 12px Tajawal,sans-serif;min-height:0;flex-direction:row}.mqch{position:absolute;left:10px;right:10px;bottom:calc(100% + 8px);padding:12px;border-radius:18px;background:#141a4af5;border:1px solid #F2D38A88;box-shadow:0 8px 24px #000a;z-index:6;direction:rtl;display:flex;flex-direction:column;gap:8px}.mqch[hidden]{display:none}.mqcht{color:#C9CDEB;font:600 13px Tajawal,sans-serif;text-align:center}.mmenu .mqch button{flex-direction:column;align-items:stretch;text-align:right;border:1px solid #F2D38A77;border-radius:14px;background:linear-gradient(160deg,rgba(80,70,60,.5),rgba(30,36,80,.5));color:#F2D38A;font:700 15px Tajawal,sans-serif;padding:10px 12px;gap:2px}.mmenu .mqch button small{color:#C9CDEB;font:500 11.5px Tajawal,sans-serif}.mmenu .mqch .mqchx{background:none;border:0;color:#C9CDEB;text-align:center;font-size:13px;padding:4px}";document.head.appendChild(st);

function pageHTML(p){return `<div class="mpg${p<=2?' mc':''}" style="font-family:QP${p},serif">`+M.p[p-1].map(l=>l[0]==='h'?`<div class="mh">سورة ${E(SN(l[1]))}</div>`:l[0]==='b'?`<div class="mb">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>`:`<div class="ml">${l[1].split(' ').map(w=>w[0]==='\u0001'?`<span class="r">${E(w.slice(1))}</span>`:`<span>${E(w)}</span>`).join(' ')}</div>`).join('')+'</div>'}
function fitBox(box,p){const W=box.clientWidth-40,H=box.clientHeight-36;
  const t=document.createElement('span');t.style.cssText=`position:absolute;visibility:hidden;white-space:nowrap;font:100px QP${p},serif;direction:rtl`;document.body.appendChild(t);let mx=0;
  M.p[p-1].forEach(l=>{if(l[0]==='t'){t.textContent=l[1].replace(/\u0001/g,'');mx=Math.max(mx,t.getBoundingClientRect().width)}});t.remove();
  const n=M.p[p-1].length;let fs=mx?W/mx*100*(p<=2?.7:.9):24;fs=Math.min(fs,H/n/1.38,60);box.dataset.fs=fs;zoomBox(box)}
let Z=1;
function zoomBox(b){if(!b.firstElementChild||!b.dataset.fs)return;const fs=+b.dataset.fs||24,big=Z>1.01;b.classList.toggle('big',big);b.firstElementChild.style.fontSize=(big?fs*Z:fs)+'px';if(!big&&!b.dataset.fx){let f=fs,k=0;const g=b.firstElementChild;const ov=()=>{if(g.offsetHeight>b.clientHeight-20)return true;const br=b.getBoundingClientRect(),R=document.createRange();return [...g.children].some(l=>{R.selectNodeContents(l);const r=R.getBoundingClientRect();const VW=Math.min(br.width,(b.closest('.msl')||b).clientWidth||9e9,innerWidth);return r.width>VW-8||r.height>l.clientHeight*1.6+4})};while(k++<10&&b.clientHeight>100&&ov()){f*=.88;g.style.fontSize=f+'px'}if(f!==fs){b.dataset.fs=f;b.dataset.fx=1}}}
function applyZ(all){const l=document.getElementById('mzl');if(l)l.textContent=arN(Math.round(Z*100))+'٪';document.querySelectorAll(all?'.msl .mbox[data-ok]':`.msl[data-p="${mp}"] .mbox[data-ok]`).forEach(zoomBox)}
window.mZoom=d=>{Z=Math.round(Math.max(1,Math.min(4,Z+d*.25))*100)/100;lsS('mq_zoom',Z);applyZ(1);const sl=document.querySelector(`.msl[data-p="${mp}"]`);if(sl)sl.scrollIntoView({inline:'start',block:'nearest'})};
window.mSheet=k=>{const f=document.getElementById('mfull');document.getElementById('mmenu').classList.remove('on');const d=document.createElement('div');d.className='msheet';
  d.innerHTML='<div><h3>'+(k?'الأجزاء':'فهرس السور')+'</h3>'+(k?JZ.map((p,i)=>`<button data-p="${p}"><b>${arN(i+1)}</b><span>الجزء ${arN(i+1)}</span><em>ص ${arN(p)}</em></button>`):QC.sur.map((n,i)=>`<button data-p="${M.sp[i]}"><b>${arN(i+1)}</b><span>${E(n)}</span><em>ص ${arN(M.sp[i])}</em></button>`)).join('')+'</div>';
  d.addEventListener('click',e=>{const b=e.target.closest('button');d.remove();if(b){const p=+b.dataset.p;const sl=document.querySelector(`.msl[data-p="${p}"]`);if(sl)sl.scrollIntoView({inline:'start',block:'nearest'});upd(p)}});f.appendChild(d)};
async function drawSlide(p){if(p<1||p>604)return;const box=document.querySelector(`.msl[data-p="${p}"] .mbox`);if(!box||box.dataset.ok)return;box.dataset.ok=1;await font(p);if(!box.isConnected)return;box.innerHTML=pageHTML(p);fitBox(box,p)}
function upd(p){mp=p;try{mqHook();mqUI()}catch(e){}lsS('mq_last',p);history.replaceState(null,'','#mushaf/'+p);
  const a=document.getElementById('msur');if(!a)return;a.textContent='سورة '+SN(surOf(p));const qq=M.q?M.q[p-1]:null,qn=qq?(qq[1]||qq[0]):0;document.getElementById('mjz').textContent='الجزء '+arN(juzOf(p))+(qn?'  |  '+hzT(qn):'')+'  |  صفحة '+arN(p);
  if(qq&&qq[1]){const b=document.getElementById('mhzb');if(b){b.textContent=hzT(qq[1]);b.classList.remove('on');void b.offsetWidth;b.classList.add('on')}}
  document.getElementById('mloc').textContent='سورة '+SN(surOf(p))+' — الجزء '+arN(juzOf(p))+' — صفحة '+arN(p);document.getElementById('mmkt').textContent=lsG('mq_marks',[]).includes(p)?'إزالة العلامة':'حفظ علامة';[p,p+1,p-1,p+2].forEach(drawSlide)}
window.mGo=p=>{if(p<1||p>604)return;const sl=document.querySelector(`.msl[data-p="${p}"]`);if(sl){sl.scrollIntoView({behavior:Math.abs(p-mp)>1?'instant':'smooth',inline:'start',block:'nearest'});if(Math.abs(p-mp)>1)upd(p)}else location.hash='mushaf/'+p};
window.mMark=p=>{p=p||mp;let m=lsG('mq_marks',[]);if(m.includes(p)){m=m.filter(x=>x!==p);toast('أُزيلت العلامة')}else{m=[p,...m].slice(0,12);toast('🔖 تم وضع علامة على صفحة '+arN(p))}lsS('mq_marks',m);const b=document.getElementById('mmkt');if(b)b.textContent=m.includes(p)?'إزالة العلامة':'حفظ علامة'};
window.mTab=(i,b)=>{document.getElementById('mt0').hidden=i!==0;document.getElementById('mt1').hidden=i!==1;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))};
async function mIndex(app,jz){app.innerHTML=hdr('المصحف الشريف','مصحف المدينة — رواية حفص عن عاصم','#')+'<div class="mload">جارٍ التحميل…</div>';await getM();
  const last=lsG('mq_last',0),marks=lsG('mq_marks',[]);
  app.innerHTML=hdr('المصحف الشريف','مصحف المدينة — رواية حفص عن عاصم','#')+`<div class="mi">${last?`<a class="mcont" href="#mushaf/${last}">أكمل وردك — صفحة ${arN(last)}<small>سورة ${E(SN(surOf(last)))} • الجزء ${arN(juzOf(last))}</small></a>`:`<a class="mcont" href="#mushaf/1">ابدأ القراءة من سورة الفاتحة</a>`}${marks.length?`<div class="mmk">🔖 ${marks.map(p=>`<a href="#mushaf/${p}">صفحة ${arN(p)}</a>`).join('')}</div>`:''}
  <div class="mtabs"><button class="on" onclick="mTab(0,this)">السور</button><button onclick="mTab(1,this)">الأجزاء</button></div>
  <div id="mt0" class="mlist">${QC.sur.map((n,i)=>`<a href="#mushaf/${M.sp[i]}"><b>${arN(i+1)}</b><span>${E(n)}</span><em>ص ${arN(M.sp[i])}</em></a>`).join('')}</div>
  <div id="mt1" class="mlist" hidden>${JZ.map((p,i)=>`<a href="#mushaf/${p}"><b>${arN(i+1)}</b><span>الجزء ${arN(i+1)}</span><em>ص ${arN(p)}</em></a>`).join('')}</div></div>`;if(jz){const bs=document.querySelectorAll('.mtabs button');mTab(1,bs[1])}window.scrollTo(0,0)}
async function mPage(app,p){await getM();p=Math.max(1,Math.min(604,p|0||1));
  app.innerHTML=`<div class="mfull${lsG('mq_night',0)?' night':''}" id="mfull"><div id="mhzb" class="mhzb"></div><div class="mtop"><b id="msur"></b><span id="mjz"></span><a class="mhm" href="#" aria-label="الرئيسية">⌂</a></div><div class="msc" id="msc" dir="rtl">${Array.from({length:604},(_,i)=>`<div class="msl" data-p="${i+1}"><div class="mbox"></div></div>`).join('')}</div><div class="mmenu" id="mmenu"><div class="mloc" id="mloc"></div><div class="mqp" id="mqp" hidden><button class="mqpp" onclick="mqToggle()" aria-label="تشغيل/إيقاف">❚❚</button><div class="mqpi"><div class="mqpt" id="mqpt"></div><input type="range" id="mqsk" class="mqsk" min="0" max="1000" value="0" aria-label="التقدّم"></div><span class="mqptm" id="mqptm"></span><button class="mqpx" onclick="mqClose()" aria-label="إغلاق">✕</button><div class="mqj"><button onclick="mqJ(-300)">−٥ د</button><button onclick="mqJ(-30)">−٣٠ ث</button><button onclick="mqJ(30)">+٣٠ ث</button><button onclick="mqJ(300)">+٥ د</button></div></div><div class="mqch" id="mqch" hidden><div class="mqcht">اختر القارئ</div><button onclick="mqPick('amr')">▶ بصوت عمرو الرويني<small>الجزء الذي تقرأ فيه</small></button><button onclick="mqPick('basit')">▶ بصوت الشيخ عبد الباسط عبد الصمد<small>السورة التي تقرأ فيها — تحتاج إنترنت</small></button><button class="mqchx" onclick="document.getElementById('mqch').hidden=true">إلغاء</button></div><button onclick="mSheet(0)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>الفهرس</button><button onclick="mSheet(1)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 4v8h8"/></svg>الأجزاء</button><button onclick="mListenBtn()" class="mlis"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M10 8.2v7.6l6-3.8z" fill="currentColor"/></svg>استماع<small class="mlrn" id="mlrn"></small></button><button onclick="mNight()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><span id="mnt">ليلي</span></button><button onclick="mMark()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4z"/></svg><span id="mmkt">حفظ علامة</span></button><button onclick="mToMark()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4z"/><path d="M9 10h6"/></svg>العلامة</button></div></div>`;
  document.body.classList.add('mfullon');const sc=document.getElementById('msc');sc.children[p-1].scrollIntoView({inline:'start',block:'nearest'});upd(p);mNightLbl();
  applyZ(0);

  sc.addEventListener('scroll',()=>{clearTimeout(sc._t);sc._t=setTimeout(()=>{const np=Math.round(Math.abs(sc.scrollLeft)/sc.clientWidth)+1;if(np!==mp&&np>=1&&np<=604)upd(np)},80)},{passive:true})}
function mNightLbl(){const f=document.getElementById('mfull');if(f)document.getElementById('mnt').textContent=f.classList.contains('night')?'نهاري':'ليلي'}
window.mNight=()=>{const f=document.getElementById('mfull');f.classList.toggle('night');lsS('mq_night',f.classList.contains('night')?1:0);mNightLbl()};
window.mToMark=()=>{const m=lsG('mq_marks',[]);if(!m.length){toast('لا توجد علامة محفوظة بعد');return}document.getElementById('mmenu').classList.remove('on');mGo(m[0])};
addEventListener('resize',()=>{if(!document.getElementById('msc'))return;document.querySelectorAll('.msl .mbox[data-ok]').forEach(b=>fitBox(b,+b.parentNode.dataset.p));const sl=document.querySelector(`.msl[data-p="${mp}"]`);if(sl)sl.scrollIntoView({inline:'start',block:'nearest'})});
addEventListener('hashchange',()=>{if(!/^#mushaf\/\d/.test(location.hash))document.body.classList.remove('mfullon')});
addEventListener('keydown',e=>{if(!location.hash.startsWith('#mushaf/'))return;if(e.key==='ArrowLeft')mGo(mp+1);if(e.key==='ArrowRight')mGo(mp-1)});
/* English */
let eo=null;
async function eIndex(app){app.innerHTML=hdr('The Holy Qur’an','Arabic text with English translation','#en')+'<div class="mload">Loading…</div>';await getEN();const last=lsG('eq_last',null);
  app.innerHTML=hdr('The Holy Qur’an','Arabic text with English translation','#en')+`<div class="ew">${last?`<a class="mcont" style="font-family:'EB Garamond',Georgia,serif" href="#emushaf/${last.s}/${last.a}">Continue reading<small>Surah ${E(EN[last.s-1].t)}, verse ${last.a}</small></a>`:''}<div class="el">${EN.map((c,i)=>`<a href="#emushaf/${i+1}"><b>${i+1}</b><span>${E(c.t)} <small style="color:#9FA6D6">— ${E(c.m)}</small></span><em>${E(c.n)}</em></a>`).join('')}</div><p class="esrc">Translation: Saheeh International (Tanzil.net)</p></div>`;window.scrollTo(0,0)}
async function eSurah(app,s,a){await getEN();s=Math.max(1,Math.min(114,s|0||1));const c=EN[s-1];
  app.innerHTML=hdr(`${E(c.t)}`,`${E(c.m)} • ${c.v.length} verses`,'#emushaf')+`<div class="ew">${s!==1&&s!==9?'<div class="ebs">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>':''}${c.v.map((v,i)=>`<div class="ea" id="ea${i+1}" data-a="${i+1}"><p class="ear">${E(v[0])} <span style="color:#F2D38A">﴿${arN(i+1)}﴾</span></p><p class="een"><b>${i+1}.</b> ${E(v[1])}</p></div>`).join('')}<div class="enav">${s>1?`<a href="#emushaf/${s-1}">← ${E(EN[s-2].t)}</a>`:'<span></span>'}${s<114?`<a href="#emushaf/${s+1}">${E(EN[s].t)} →</a>`:''}</div><p class="esrc">Translation: Saheeh International (Tanzil.net)</p></div>`;
  if(a>1){const el=document.getElementById('ea'+a);if(el)setTimeout(()=>el.scrollIntoView({block:'start'}),50)}else window.scrollTo(0,0);
  if(eo)eo.disconnect();eo=new IntersectionObserver(es=>{es.forEach(x=>{if(x.isIntersecting)lsS('eq_last',{s:s,a:+x.target.dataset.a})})},{rootMargin:'0px 0px -70% 0px'});document.querySelectorAll('.ea').forEach(x=>eo.observe(x))}

/* English recitation page */
const ET=["Al-Fatihah", "Al-Baqarah", "Ali 'Imran", "An-Nisa", "Al-Ma'idah", "Al-An'am", "Al-A'raf", "Al-Anfal", "At-Tawbah", "Yunus", "Hud", "Yusuf", "Ar-Ra'd", "Ibrahim", "Al-Hijr", "An-Nahl", "Al-Isra", "Al-Kahf", "Maryam", "Taha", "Al-Anbya", "Al-Hajj", "Al-Mu'minun", "An-Nur", "Al-Furqan", "Ash-Shu'ara", "An-Naml", "Al-Qasas", "Al-'Ankabut", "Ar-Rum", "Luqman", "As-Sajdah", "Al-Ahzab", "Saba", "Fatir", "Ya-Sin", "As-Saffat", "Sad", "Az-Zumar", "Ghafir", "Fussilat", "Ash-Shuraa", "Az-Zukhruf", "Ad-Dukhan", "Al-Jathiyah", "Al-Ahqaf", "Muhammad", "Al-Fath", "Al-Hujurat", "Qaf", "Adh-Dhariyat", "At-Tur", "An-Najm", "Al-Qamar", "Ar-Rahman", "Al-Waqi'ah", "Al-Hadid", "Al-Mujadila", "Al-Hashr", "Al-Mumtahanah", "As-Saf", "Al-Jumu'ah", "Al-Munafiqun", "At-Taghabun", "At-Talaq", "At-Tahrim", "Al-Mulk", "Al-Qalam", "Al-Haqqah", "Al-Ma'arij", "Nuh", "Al-Jinn", "Al-Muzzammil", "Al-Muddaththir", "Al-Qiyamah", "Al-Insan", "Al-Mursalat", "An-Naba", "An-Nazi'at", "'Abasa", "At-Takwir", "Al-Infitar", "Al-Mutaffifin", "Al-Inshiqaq", "Al-Buruj", "At-Tariq", "Al-A'la", "Al-Ghashiyah", "Al-Fajr", "Al-Balad", "Ash-Shams", "Al-Layl", "Ad-Duhaa", "Ash-Sharh", "At-Tin", "Al-'Alaq", "Al-Qadr", "Al-Bayyinah", "Az-Zalzalah", "Al-'Adiyat", "Al-Qari'ah", "At-Takathur", "Al-'Asr", "Al-Humazah", "Al-Fil", "Quraysh", "Al-Ma'un", "Al-Kawthar", "Al-Kafirun", "An-Nasr", "Al-Masad", "Al-Ikhlas", "Al-Falaq", "An-Nas"];
function eQuran(app){const hd=hdr('Holy Qur’an Recitation','All 30 parts • Arabic recitation','#en');
  const rows=Array.from({length:30},(_,k)=>{const j=k+1,fs=juzTracks(j);const names=ET.filter((n,i)=>juzOfSurah(i).includes(j));
    return fs.length?`<button class="item qplay" data-src="quran/${E(fs[0])}" data-t="Juz ${j}" onclick="play(this)"><span class="num">${j}</span><span class="t">Juz ${j}<span class="ss ${names.length>12?'s3':names.length>5?'s2':''}">${E(names.join(' · '))}</span></span><span class="c qp">▶ Listen</span></button>`:''}).join('');
  app.innerHTML=hd+`<div class="list elist" dir="ltr">${rows}</div><div class="list elist" dir="ltr" style="margin-top:12px"><div class="item xitem"><span class="num">✦</span><span class="t">Selected recitations &amp; supplications</span><span class="xbtns"><button class="xb" data-src="quran/تلاوات مختارة.mp3" data-t="Selected recitations" onclick="play(this)">▶ Recitations</button><button class="xb" data-src="quran/بعض الأدعية المختارة.mp3" data-t="Supplications" onclick="play(this)">▶ Supplications</button></span></div></div>`;
  window.scrollTo(0,0);enUI(1)}
function enUI(on){const b=document.querySelectorAll('#player .pacts button');if(b.length<2)return;const L=on?['Download','Share']:['تحميل','مشاركة'];b.forEach((x,i)=>{const t=[...x.childNodes].reverse().find(n=>n.nodeType===3&&n.textContent.trim());if(t)t.textContent=L[i]})}
addEventListener('hashchange',()=>{if(location.hash!=='#equran')enUI(0)});
const st2=document.createElement('style');st2.textContent='.elist .item .t{font-family:"EB Garamond",Georgia,serif;font-size:19px;text-align:left}.elist .ss{font-family:"EB Garamond",Georgia,serif}.elist .c,.elist .xb{font-family:"EB Garamond",Georgia,serif}';document.head.appendChild(st2);
window.mushafRoute=function(app,hash){if(hash==='equran'){eQuran(app);return}if(!hash.startsWith('mushaf/'))document.body.classList.remove('mfullon');if(eo&&!hash.startsWith('emushaf/')){eo.disconnect();eo=null}if(!hash.startsWith('mushaf/'))mp=null;
  const q=hash.split('/');if(q[0]==='mushaf'){if(q[1]&&q[1]!=='j')mPage(app,+q[1]);else mIndex(app,q[1]==='j')}else{if(q[1])eSurah(app,+q[1],+(q[2]||1));else eIndex(app)}};
})();
