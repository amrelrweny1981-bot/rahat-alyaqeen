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
const surOf=p=>{let s=1;M.sp.forEach((x,i)=>{if(p>=x)s=i+1});return s};
const SN=i=>QC.sur[i-1]||'';
const st=document.createElement('style');st.textContent=`
.mi{max-width:620px;margin:0 auto;padding:0 14px 30px}
.mcont{display:block;margin:6px 0 14px;padding:14px 18px;border-radius:16px;text-decoration:none;background:linear-gradient(160deg,#8C6A1F,#4A3408);border:1px solid rgba(255,220,140,.6);color:#FFE7A8;font:700 18px/1.4 Tajawal,sans-serif;text-align:center}
.mcont small{display:block;font-size:14px;font-weight:500;opacity:.9}
.mmk{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px;color:#F2D38A}
.mmk a{padding:6px 12px;border-radius:12px;background:#1A2150;border:1px solid #F2D38A55;color:#F2D38A;text-decoration:none;font:600 14px Tajawal,sans-serif}
.mtabs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}
.mtabs button{min-height:44px;border-radius:12px;border:1px solid #F2D38A55;background:#1A2150;color:#F2D38A;font:700 16px Tajawal,sans-serif}
.mtabs button.on{background:#F2D38A;color:#0E1640}
.mlist{display:grid;gap:6px}
.mlist a{display:grid;grid-template-columns:44px 1fr auto;align-items:center;gap:10px;padding:10px 14px;border-radius:12px;background:#1A2150;border:1px solid #ffffff14;color:#F5EBD0;text-decoration:none;font:600 17px Tajawal,sans-serif}
.mlist b{color:#F2D38A;text-align:center}.mlist em{font-style:normal;color:#9FA6D6;font-size:14px}
.mwrap{max-width:560px;margin:0 auto;padding:0 8px 24px}
.mbar{display:flex;align-items:center;justify-content:space-between;gap:6px;margin:4px 0 8px}
.mbar button{min-height:44px;min-width:44px;padding:0 12px;border-radius:12px;border:1px solid #F2D38A55;background:#1A2150;color:#F2D38A;font:700 15px Tajawal,sans-serif}
.mbar button[disabled]{opacity:.35}.mbar button.on{background:#F2D38A;color:#0E1640}
.mbar span{color:#F2D38A;font:700 15px Tajawal,sans-serif}
.mbox{background:#FFFBEF;border-radius:10px;border:2px solid #C9A24A;box-shadow:0 0 0 5px #FFFBEF,0 0 0 7px #8C6A1F,0 8px 30px rgba(0,0,0,.4);margin:10px 6px;padding:14px 10px;color:#14110A;touch-action:pan-y;min-height:60vh}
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
.esrc{color:#9FA6D6;font-size:13px;text-align:center;margin:16px 0 0}`;
document.head.appendChild(st);

function pageHTML(p){return `<div class="mpg${p<=2?' mc':''}" style="font-family:QP${p},serif">`+M.p[p-1].map(l=>l[0]==='h'?`<div class="mh">سورة ${E(SN(l[1]))}</div>`:l[0]==='b'?`<div class="mb">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>`:`<div class="ml">${l[1].split(' ').map(w=>`<span>${E(w)}</span>`).join('')}</div>`).join('')+'</div>'}
function fit(p){const box=document.getElementById('mbox');if(!box)return;const pg=box.firstElementChild;const W=box.clientWidth-20;
  const t=document.createElement('span');t.style.cssText=`position:absolute;visibility:hidden;white-space:nowrap;font:100px QP${p},serif;direction:rtl`;document.body.appendChild(t);let mx=0;
  M.p[p-1].forEach(l=>{if(l[0]==='t'){t.textContent=l[1];mx=Math.max(mx,t.getBoundingClientRect().width)}});t.remove();
  const fs=mx?Math.min(40,W/mx*100*(p<=2?.8:.97)):24;pg.style.fontSize=fs+'px'}
window.mGo=p=>{if(p>=1&&p<=604)location.hash='mushaf/'+p};
window.mMark=p=>{let m=lsG('mq_marks',[]);if(m.includes(p)){m=m.filter(x=>x!==p);toast('أُزيلت العلامة')}else{m=[p,...m].slice(0,12);toast('🔖 تم وضع علامة على صفحة '+arN(p))}lsS('mq_marks',m);const b=document.getElementById('mmkb');if(b)b.classList.toggle('on',m.includes(p))};
window.mTab=(i,b)=>{document.getElementById('mt0').hidden=i!==0;document.getElementById('mt1').hidden=i!==1;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))};
async function mIndex(app){app.innerHTML=hdr('المصحف الشريف','مصحف المدينة — رواية حفص عن عاصم','#')+'<div class="mload">جارٍ التحميل…</div>';await getM();
  const last=lsG('mq_last',0),marks=lsG('mq_marks',[]);
  app.innerHTML=hdr('المصحف الشريف','مصحف المدينة — رواية حفص عن عاصم','#')+`<div class="mi">${last?`<a class="mcont" href="#mushaf/${last}">أكمل وردك — صفحة ${arN(last)}<small>سورة ${E(SN(surOf(last)))} • الجزء ${arN(juzOf(last))}</small></a>`:`<a class="mcont" href="#mushaf/1">ابدأ القراءة من سورة الفاتحة</a>`}${marks.length?`<div class="mmk">🔖 ${marks.map(p=>`<a href="#mushaf/${p}">صفحة ${arN(p)}</a>`).join('')}</div>`:''}
  <div class="mtabs"><button class="on" onclick="mTab(0,this)">السور</button><button onclick="mTab(1,this)">الأجزاء</button></div>
  <div id="mt0" class="mlist">${QC.sur.map((n,i)=>`<a href="#mushaf/${M.sp[i]}"><b>${arN(i+1)}</b><span>${E(n)}</span><em>ص ${arN(M.sp[i])}</em></a>`).join('')}</div>
  <div id="mt1" class="mlist" hidden>${JZ.map((p,i)=>`<a href="#mushaf/${p}"><b>${arN(i+1)}</b><span>الجزء ${arN(i+1)}</span><em>ص ${arN(p)}</em></a>`).join('')}</div></div>`;window.scrollTo(0,0)}
async function mPage(app,p){await getM();p=Math.max(1,Math.min(604,p|0||1));lsS('mq_last',p);mp=p;const mk=lsG('mq_marks',[]).includes(p);
  app.innerHTML=hdr('المصحف الشريف',`سورة ${E(SN(surOf(p)))} — الجزء ${arN(juzOf(p))}`,'#mushaf')+`<div class="mwrap"><div class="mbar"><button onclick="mGo(${p-1})" ${p<=1?'disabled':''} aria-label="الصفحة السابقة">→ السابقة</button><span>صفحة ${arN(p)}</span><button id="mmkb" class="${mk?'on':''}" onclick="mMark(${p})" aria-label="علامة">🔖</button><button onclick="mGo(${p+1})" ${p>=604?'disabled':''} aria-label="الصفحة التالية">التالية ←</button></div><div class="mbox" id="mbox"><div class="mload">جارٍ التحميل…</div></div></div>`;window.scrollTo(0,0);
  await font(p);if(mp!==p||!document.getElementById('mbox'))return;document.getElementById('mbox').innerHTML=pageHTML(p);fit(p);font(p+1);font(p-1);
  const box=document.getElementById('mbox');let x0=null,y0=null;box.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});box.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)mGo(dx>0?p+1:p-1)},{passive:true})}
addEventListener('resize',()=>{if(mp&&location.hash==='#mushaf/'+mp)fit(mp)});
addEventListener('keydown',e=>{if(!location.hash.startsWith('#mushaf/'))return;if(e.key==='ArrowLeft')mGo(mp+1);if(e.key==='ArrowRight')mGo(mp-1)});
/* English */
let eo=null;
async function eIndex(app){app.innerHTML=hdr('The Holy Qur’an','Arabic text with English translation','#en')+'<div class="mload">Loading…</div>';await getEN();const last=lsG('eq_last',null);
  app.innerHTML=hdr('The Holy Qur’an','Arabic text with English translation','#en')+`<div class="ew">${last?`<a class="mcont" style="font-family:'EB Garamond',Georgia,serif" href="#emushaf/${last.s}/${last.a}">Continue reading<small>Surah ${E(EN[last.s-1].t)}, verse ${last.a}</small></a>`:''}<div class="el">${EN.map((c,i)=>`<a href="#emushaf/${i+1}"><b>${i+1}</b><span>${E(c.t)} <small style="color:#9FA6D6">— ${E(c.m)}</small></span><em>${E(c.n)}</em></a>`).join('')}</div><p class="esrc">Translation: Saheeh International (Tanzil.net)</p></div>`;window.scrollTo(0,0)}
async function eSurah(app,s,a){await getEN();s=Math.max(1,Math.min(114,s|0||1));const c=EN[s-1];
  app.innerHTML=hdr(`${E(c.t)}`,`${E(c.m)} • ${c.v.length} verses`,'#emushaf')+`<div class="ew">${s!==1&&s!==9?'<div class="ebs">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>':''}${c.v.map((v,i)=>`<div class="ea" id="ea${i+1}" data-a="${i+1}"><p class="ear">${E(v[0])} <span style="color:#F2D38A">﴿${arN(i+1)}﴾</span></p><p class="een"><b>${i+1}.</b> ${E(v[1])}</p></div>`).join('')}<div class="enav">${s>1?`<a href="#emushaf/${s-1}">← ${E(EN[s-2].t)}</a>`:'<span></span>'}${s<114?`<a href="#emushaf/${s+1}">${E(EN[s].t)} →</a>`:''}</div><p class="esrc">Translation: Saheeh International (Tanzil.net)</p></div>`;
  if(a>1){const el=document.getElementById('ea'+a);if(el)setTimeout(()=>el.scrollIntoView({block:'start'}),50)}else window.scrollTo(0,0);
  if(eo)eo.disconnect();eo=new IntersectionObserver(es=>{es.forEach(x=>{if(x.isIntersecting)lsS('eq_last',{s:s,a:+x.target.dataset.a})})},{rootMargin:'0px 0px -70% 0px'});document.querySelectorAll('.ea').forEach(x=>eo.observe(x))}
window.mushafRoute=function(app,hash){if(eo&&!hash.startsWith('emushaf/')){eo.disconnect();eo=null}if(!hash.startsWith('mushaf/'))mp=null;
  const q=hash.split('/');if(q[0]==='mushaf'){if(q[1])mPage(app,+q[1]);else mIndex(app)}else{if(q[1])eSurah(app,+q[1],+(q[2]||1));else eIndex(app)}};
})();
