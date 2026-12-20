/* تحميل ومشاركة الملفات — راحة اليقين */
(function(){
const TE={prep:'Preparing the file…',ready:'✓ File ready — tap here to share',fail:'Could not prepare the file, please try again',nos:'Sharing files is not supported on this device — please use Download',dl:'Download',sh:'Share (WhatsApp…)',started:'Downloading… you will find it in your Downloads',cancel:'Cancel',saving:'Saving inside the app…',saved:'✓ Saved — it now works without internet'};
const TA={prep:'جارٍ تجهيز الملف…',ready:'✓ الملف جاهز — اضغط هنا للمشاركة',fail:'تعذّر تجهيز الملف، حاول مرة أخرى',nos:'مشاركة الملفات غير متاحة على هذا الجهاز — استخدم التحميل',dl:'تحميل',sh:'مشاركة (واتساب…)',started:'جارٍ التحميل… ستجده في «التنزيلات» على جهازك',cancel:'إلغاء',saving:'جارٍ الحفظ داخل التطبيق…',saved:'✓ تم الحفظ — يعمل الآن بدون إنترنت'};
const isEN=()=>document.documentElement.lang==='en'||/^#(en|equran|emushaf|eadhkar)(\/|$)/.test(location.hash);
let T=TA,EN=false;const L=()=>{EN=isEN();T=EN?TE:TA};
function msg(m){if(typeof toast==='function')toast(m);else if(typeof pmsg==='function')pmsg(m);else alert(m)}
const bc={};
const arP=p=>EN?p+'%':String(p).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])+'٪';
function progMsg(p){if(window._shWait||window._shWaitWeb){L();msg(T.prep.replace('…','')+' '+arP(p)+' …')}}
async function fetchProg(u){const r=await fetch(u);if(!r.ok)throw 0;const tot=+r.headers.get('content-length')||0;if(!r.body||!tot)return r.blob();
  const rd=r.body.getReader();const parts=[];let got=0,last=-1;for(;;){const x=await rd.read();if(x.done)break;parts.push(x.value);got+=x.value.length;const p=Math.floor(got*100/tot);if(Math.floor(p/5)!==last){last=Math.floor(p/5);progMsg(p)}}
  return new Blob(parts,{type:r.headers.get('content-type')||''})}
const CN='raha-share-v2';try{caches.delete('raha-share-v1')}catch(e){}
const getBlob=u=>bc[u]||(bc[u]=(async()=>{const a=new URL(u,location.href).href;
  try{const c=await caches.open(CN);const m=await c.match(a);if(m)return await m.blob()}catch(e){}
  const bl=await fetchProg(a);
  try{const c=await caches.open(CN);await c.put(a,new Response(bl,{headers:{'content-type':bl.type||'application/octet-stream'}}));const ks=await c.keys();for(let i=0;i<ks.length-8;i++)await c.delete(ks[i])}catch(e){}
  return bl})().catch(e=>{delete bc[u];throw e}));
const css='position:fixed;left:50%;transform:translateX(-50%);z-index:200;border:0;border-radius:14px;padding:14px 22px;font:700 16px Tajawal,system-ui,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.45);max-width:92vw';
function bigBtn(label,fn){let x=document.getElementById('rbtn');if(!x){x=document.createElement('button');x.id='rbtn';x.style.cssText=css+';bottom:110px;background:#F2D38A;color:#0E1640';document.body.appendChild(x)}
  x.textContent=label;x.hidden=false;x.onclick=()=>{x.hidden=true;fn()};clearTimeout(x._t);x._t=setTimeout(()=>{x.hidden=true},30000)}
async function doShare(bl,name,type,title){const f=new File([bl],name,{type:type});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:title||name})}catch(e){if(e&&e.name!=='AbortError')msg(T.nos)}}else msg(T.nos)}
const mimeOf=n=>/\.pdf$/i.test(n)?'application/pdf':/\.m4a$/i.test(n)?'audio/mp4':'audio/mpeg';
window.rShareFail=()=>{window._shWait=false;L();msg(T.fail)};
window.rShareDone=()=>{window._shWait=false};
window.rShareProg=p=>progMsg(p);
window.rPrefetch=(u,name)=>{try{if(window.RahaApp){if(RahaApp.prefetch)RahaApp.prefetch(new URL(u,location.href).href,name);return}const c=navigator.connection;if(c&&(c.type==='wifi'||c.type==='ethernet')&&!c.saveData)getBlob(u).catch(()=>{})}catch(e){}};
window.rSaveProg=p=>{L();msg(T.saving.replace('…','')+' '+arP(p)+' …')};
window.rSaveDone=()=>{L();msg(T.saved);if(window.markSaved)markSaved()};
window.rSaveFail=()=>{L();msg(T.fail)};
window.rDownload=function(u,name){L();const ab=new URL(u,location.href).href;if(window.RahaApp&&RahaApp.save&&(/\/rahat-alyaqeen-quran\//.test(ab)||(/\/a\/r\//.test(ab)&&RahaApp.bundled&&!RahaApp.bundled(ab)))){msg(T.saving);RahaApp.save(ab,name);return}if(window.RahaApp){RahaApp.download(new URL(u,location.href).href,name,mimeOf(name));msg(T.started);return}const a=document.createElement('a');a.href=u;a.download=name;a.rel='noopener';document.body.appendChild(a);a.click();a.remove();msg(T.started)};
window.rShare=async function(u,name,type,title){L();if(window.RahaApp){window._shWait=true;msg(T.prep);RahaApp.share(new URL(u,location.href).href,name,type||mimeOf(name));return}const p=getBlob(u);
  const quick=await Promise.race([p.catch(()=>null),new Promise(r=>setTimeout(()=>r(null),2500))]);
  if(quick){await doShare(quick,name,type,title);return}
  window._shWaitWeb=true;msg(T.prep);let bl;try{bl=await p}catch(e){window._shWaitWeb=false;msg(T.fail);return}window._shWaitWeb=false;
  bigBtn(T.ready,()=>doShare(bl,name,type,title))};
window.rChoose=function(u,name,type,title){L();let s=document.getElementById('rsheet');if(s)s.remove();s=document.createElement('div');s.id='rsheet';
  s.style.cssText='position:fixed;inset:0;z-index:190;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center';
  const box=document.createElement('div');box.style.cssText='width:100%;max-width:520px;background:#14161C;border-radius:18px 18px 0 0;padding:16px 14px calc(18px + env(safe-area-inset-bottom));display:grid;gap:10px;direction:'+(EN?'ltr':'rtl');
  const mk=(t,bg,fg,fn)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='min-height:54px;border-radius:14px;border:1px solid #F2D38A66;font:700 17px Tajawal,system-ui,sans-serif;background:'+bg+';color:'+fg;b.onclick=fn;box.appendChild(b)};
  const t=document.createElement('div');t.textContent=title||name;t.style.cssText='color:#F2D38A;font:700 16px Tajawal,system-ui,sans-serif;text-align:center;padding:2px 0 4px';box.appendChild(t);
  mk('⬇  '+T.dl,'#F2D38A','#0E1640',()=>{s.remove();rDownload(u,name)});
  mk('↗  '+T.sh,'#1E2230','#F2D38A',()=>{s.remove();rShare(u,name,type,title)});
  mk(T.cancel,'transparent','#AAB',()=>s.remove());
  s.appendChild(box);s.addEventListener('click',e=>{if(e.target===s)s.remove()});document.body.appendChild(s);
  getBlob(u).catch(()=>{})};
})();
