'use strict';
/* ---------- i18n ---------- */
const D={
ar:{n:'شمال N',e:'شرق E',h:'منسوب',hacc:'دقة ±',measure:'رصد نقطة',points:'النقاط',add:'إضافة',import:'استيراد',export:'تصدير',stake:'توقيع',tMap:'الخريطة',tPts:'النقاط',tStk:'توقيع',tTools:'حسابات',tSet:'الإعدادات',
 nofix:'لا يوجد تحديد موقع',acq:'جارٍ البحث…',nopts:'لا توجد نقاط. ارصد نقطة من الخريطة أو أضف يدويًا.',name:'الاسم',code:'الكود',samples:'عدد القراءات',pole:'ارتفاع الجهاز عن الأرض (م)',start:'ابدأ',cancel:'إلغاء',save:'حفظ',
 saved:'تم حفظ النقطة',del:'حذف',rename:'تعديل الاسم',stakeThis:'توقيع هذه النقطة',confirmDel:'حذف النقطة؟',pickPt:'اختر نقطة للتوقيع',dist:'المسافة',brg:'الاتجاه',dE:'فرق شرق',dN:'فرق شمال',compass:'تفعيل البوصلة',
 inverse:'مسافة واتجاه بين نقطتين',forward:'حساب نقطة (اتجاه ومسافة)',conv:'تحويل إحداثيات',area:'المساحة والمحيط',level:'ميزانية (تسوية)',
 from:'من',to:'إلى',calc:'احسب',az:'السمت',dist2:'المسافة (م)',lat:'خط العرض',lon:'خط الطول',toUtm:'إلى UTM',toLL:'إلى جغرافي',
 areaNote:'بترتيب النقاط في القائمة',needPts:'محتاج 3 نقاط على الأقل',m2:'م²',fed:'فدان',ha:'هكتار',per:'المحيط',
 lvStart:'منسوب نقطة البداية (م)',lvType:'النوع',lvRead:'القراءة (م)',lvAdd:'إضافة قراءة',lvClose:'منسوب نقطة معروفة للإقفال (اختياري)',lvClear:'مسح',lvErr:'خطأ القفل',lvFirst:'أول قراءة لازم تكون BS',
 lang:'اللغة',zone:'نطاق UTM',auto:'تلقائي',basemap:'الخريطة الأساسية',line:'ربط النقاط بخط',proj:'اسم المشروع',clear:'مسح كل البيانات',confirmClear:'مسح كل النقاط؟',
 acc:'حدود الدقة',accT:[['GPS الهاتف (قراءة واحدة)','3–10 م'],['الهاتف بعد المتوسط (60 قراءة)','1–3 م تقريبًا'],['مستقبل خارجي RTK مع تصحيح','1–3 سم'],['ارتفاع (منسوب) من الهاتف','أسوأ من الأفقي 2–3×']],
 accP:['التطبيق ده بياخد موقعه من GPS/GNSS التليفون. مناسب للاستكشاف والحصر التقريبي والتوقيع التقريبي، مش بديل للتوتال ستيشن أو RTK في الأعمال الدقيقة أو التسجيل الرسمي.','الدقة اللي بتظهر في التطبيق هي تقدير التليفون نفسه، مش ضمان. الأبنية العالية والأشجار والتعكيس بيخرّبوا القراءة.','المنسوب من الهاتف مرتفع على الإهليلج مش منسوب فعلي (Orthometric). متستخدمهوش في الميزانية.','المسافات والمساحات محسوبة على مستوى UTM على نطاق WGS84 بدون معامل مقياس الأرض. كويسة للمساحات الصغيرة والمتوسطة.','الإحداثيات WGS84. الشبكة المصرية الرسمية (ETM / مصر 1907) محتاجة معاملات تحويل رسمية من هيئة المساحة، وهي مش مضمّنة هنا.','لو معاك جهاز RTK: ارصد بيه وبعدين استورد النقاط CSV هنا للحساب والرسم والتصدير. تقدر برضه تتصل بتصحيحات من شبكة مرجعية محلية حسب جهازك.'],
 tips:'للحصول على أفضل دقة من الهاتف',tipL:['في مكان مفتوح بعيد عن المباني','استنى دقيقة لحد ما الدقة تثبت','استخدم 30–60 قراءة','ثبّت الهاتف على عصا أو حامل'],
 install:'ثبّته على الشاشة الرئيسية من قائمة المشاركة في Safari ليعمل بدون إنترنت.',expTitle:'تصدير النقاط',impOk:'تم استيراد',impNo:'مفيش نقاط صالحة في الملف',
 gpsOff:'اضغط لتشغيل GPS',gpsDenied:'الإذن مرفوض. فعّل: الإعدادات > الخصوصية > خدمات الموقع > مواقع Safari، وبعدها حدّث الصفحة.',unit:'m',gpsStart:'تشغيل GPS',gpsUnavail:'الموقع غير متاح حاليًا، بحاول تاني…',gpsTimeout:'التحديد بطيء، بحاول تاني…',gpsInsecure:'الموقع بيشتغل بس على رابط https.',wait:'استنى',pt:'نقطة'},
en:{n:'NORTHING',e:'EASTING',h:'ELEV',hacc:'±H',measure:'Measure',points:'Points',add:'Add',import:'Import',export:'Export',stake:'Stakeout',tMap:'Map',tPts:'Points',tStk:'Stakeout',tTools:'Tools',tSet:'Settings',
 nofix:'No position',acq:'Acquiring…',nopts:'No points yet. Measure one from the map or add manually.',name:'Name',code:'Code',samples:'Epochs',pole:'Instrument height above ground (m)',start:'Start',cancel:'Cancel',save:'Save',
 saved:'Point saved',del:'Delete',rename:'Rename',stakeThis:'Stake out this point',confirmDel:'Delete this point?',pickPt:'Pick a point to stake out',dist:'Distance',brg:'Bearing',dE:'ΔEasting',dN:'ΔNorthing',compass:'Enable compass',
 inverse:'Inverse (distance & azimuth)',forward:'Forward (point from azimuth & distance)',conv:'Coordinate converter',area:'Area & perimeter',level:'Level book',
 from:'From',to:'To',calc:'Compute',az:'Azimuth',dist2:'Distance (m)',lat:'Latitude',lon:'Longitude',toUtm:'To UTM',toLL:'To Lat/Lon',
 areaNote:'In list order',needPts:'Need at least 3 points',m2:'m²',fed:'feddan',ha:'ha',per:'Perimeter',
 lvStart:'Start benchmark RL (m)',lvType:'Type',lvRead:'Reading (m)',lvAdd:'Add reading',lvClose:'Closing benchmark RL (optional)',lvClear:'Clear',lvErr:'Misclosure',lvFirst:'First reading must be BS',
 lang:'Language',zone:'UTM zone',auto:'Auto',basemap:'Basemap',line:'Connect points with a line',proj:'Project name',clear:'Clear all data',confirmClear:'Delete all points?',
 acc:'Accuracy limits',accT:[['Phone GPS (single epoch)','3–10 m'],['Phone, averaged (60 epochs)','~1–3 m'],['External RTK receiver, corrected','1–3 cm'],['Phone height (elevation)','2–3× worse than horizontal']],
 accP:['Positions come from the phone GNSS chip. Suitable for reconnaissance, rough inventory and approximate stakeout, not a substitute for a total station or RTK for precise or legal work.','The accuracy shown is the phone\'s own estimate, not a guarantee. Tall buildings, trees and multipath degrade it.','Phone elevation is height above the ellipsoid, not true orthometric height. Do not use it for levelling.','Distances and areas are computed on the UTM plane (WGS84) without a ground scale factor. Fine for small to medium sites.','Coordinates are WGS84. The official Egyptian grid (ETM / Egypt 1907) needs official transformation parameters from the Survey Authority, which are not included.','If you have an RTK receiver, measure with it, then import the points as CSV here for computation, plotting and export.'],
 tips:'Getting the best from a phone',tipL:['Open sky, away from buildings','Wait about a minute until accuracy settles','Use 30–60 epochs','Mount the phone on a pole or tripod'],
 install:'Add to Home Screen from Safari\'s share menu to use it offline.',expTitle:'Export points',impOk:'Imported',impNo:'No valid points in file',
 gpsOff:'Tap to start GPS',gpsDenied:'Permission denied. Enable: Settings > Privacy > Location Services > Safari Websites, then reload.',unit:'m',gpsStart:'Start GPS',gpsUnavail:'Location unavailable, retrying…',gpsTimeout:'Slow fix, retrying…',gpsInsecure:'Location needs an https link.',wait:'Wait',pt:'Point'}};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let S=Object.assign({pts:[],lang:'ar',zone:null,base:'osm',line:false,proj:'Project 1',seq:1},JSON.parse(localStorage.getItem('sv2')||'{}'));
const save=()=>localStorage.setItem('sv2',JSON.stringify(S));
const T=k=>D[S.lang][k];
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),1800)}

/* ---------- geodesy (WGS84 / UTM, Krüger series) ---------- */
const WA=6378137,WF=1/298.257223563,K0=.9996,rd=Math.PI/180;
const nn=WF/(2-WF),Ah=WA/(1+nn)*(1+nn*nn/4+nn**4/64);
const al=[nn/2-2*nn*nn/3+5*nn**3/16,13*nn*nn/48-3*nn**3/5,61*nn**3/240];
const be=[nn/2-2*nn*nn/3+37*nn**3/96,nn*nn/48+nn**3/15,17*nn**3/480];
const de=[2*nn-2*nn*nn/3-2*nn**3,7*nn*nn/3-8*nn**3/5,56*nn**3/15];
const zoneOf=lon=>Math.floor((lon+180)/6)+1;
function toUTM(lat,lon,z){z=z||S.zone||zoneOf(lon);const l0=((z-1)*6-180+3)*rd,p=lat*rd,dl=lon*rd-l0;
 const c=2*Math.sqrt(nn)/(1+nn),t=Math.sinh(Math.atanh(Math.sin(p))-c*Math.atanh(c*Math.sin(p)));
 const xi=Math.atan2(t,Math.cos(dl)),et=Math.atanh(Math.sin(dl)/Math.sqrt(1+t*t));
 let X=xi,Y=et;for(let j=1;j<=3;j++){X+=al[j-1]*Math.sin(2*j*xi)*Math.cosh(2*j*et);Y+=al[j-1]*Math.cos(2*j*xi)*Math.sinh(2*j*et)}
 return{E:500000+K0*Ah*Y,N:K0*Ah*X+(lat<0?1e7:0),z}}
function fromUTM(E,N,z,south){const xi0=(N-(south?1e7:0))/(K0*Ah),et0=(E-500000)/(K0*Ah);
 let xi=xi0,et=et0;for(let j=1;j<=3;j++){xi-=be[j-1]*Math.sin(2*j*xi0)*Math.cosh(2*j*et0);et-=be[j-1]*Math.cos(2*j*xi0)*Math.sinh(2*j*et0)}
 const ch=Math.asin(Math.sin(xi)/Math.cosh(et));let p=ch;for(let j=1;j<=3;j++)p+=de[j-1]*Math.sin(2*j*ch);
 const l0=((z-1)*6-180+3)*rd;return{lat:p/rd,lon:(l0+Math.atan2(Math.sinh(et),Math.cos(xi)))/rd}}
const f2=(x,d=3)=>isFinite(x)?x.toFixed(d):'—';
function dms(d){d=((d%360)+360)%360;let g=Math.floor(d),m=Math.floor((d-g)*60),s=((d-g)*60-m)*60;if(s>=59.995){s=0;m++}if(m>=60){m=0;g++}return`${g}°${String(m).padStart(2,'0')}'${s.toFixed(1).padStart(4,'0')}"`}
const azOf=(dE,dN)=>((Math.atan2(dE,dN)/rd)+360)%360;
const cls=a=>a==null?'off':a<=5?'ok':a<=15?'mid':'bad';

/* ---------- GPS ---------- */
let fix=null,watchId=null,occ=null;
let gpsMsg='';
function startGPS(){
 if(watchId!=null)return;
 if(!navigator.geolocation||!window.isSecureContext){gpsMsg='gpsInsecure';setChip('err');renderReadout();return}
 gpsMsg='acq';setChip('acq');renderReadout();
 watchId=navigator.geolocation.watchPosition(onFix,e=>{
  navigator.geolocation.clearWatch(watchId);watchId=null;
  if(e.code==1){gpsMsg='gpsDenied';setChip('err');renderReadout();return}
  gpsMsg=e.code==2?'gpsUnavail':'gpsTimeout';setChip('acq');renderReadout();setTimeout(startGPS,e.code==3?300:3000)},
  {enableHighAccuracy:true,maximumAge:0,timeout:30000});
}
function onFix(p){
 const c=p.coords;fix={lat:c.latitude,lon:c.longitude,h:c.altitude,acc:c.accuracy,hacc:c.altitudeAccuracy,spd:c.speed,t:p.timestamp};
 if(!S.zone&&!S.pts.length){/* zone chosen at first save */}
 const u=toUTM(fix.lat,fix.lon);fix.E=u.E;fix.N=u.N;
 setChip('fix');renderReadout();updateMe();
 if(occ)occFeed();
 if(!fix.first){fix.first=1;if(!window._centered&&map){map.jumpTo({center:[fix.lon,fix.lat],zoom:18});window._centered=1}}
 if(S.stkOn)renderStk();
}
function setChip(m){const c=$('#gpsChip'),t=$('#chipTxt');c.className='chip '+(m=='fix'?cls(fix.acc):m=='acq'?'mid':m=='err'?'bad':'off');
 t.textContent=m=='fix'?`±${f2(fix.acc,1)} ${T('unit')}`:m=='acq'?T('acq'):m=='err'?'GPS ✕':'GPS'}
function renderReadout(){
 if(!fix){['rN','rE','rH','rA'].forEach(i=>$('#'+i).textContent='—');$('#rLL').innerHTML=watchId==null&&gpsMsg!='acq'&&gpsMsg!='gpsUnavail'&&gpsMsg!='gpsTimeout'?`<button class="btn" id="gpsStart" style="padding:6px 12px">${T('gpsStart')}</button> <span style="color:var(--wn)">${gpsMsg?T(gpsMsg):''}</span>`:T(gpsMsg||'acq');return}
 $('#rN').textContent=f2(fix.N,2);$('#rE').textContent=f2(fix.E,2);$('#rH').textContent=fix.h!=null?f2(fix.h,1):'—';$('#rA').textContent=f2(fix.acc,1);
 $('#rLL').textContent=`${f2(fix.lat,7)}  ${f2(fix.lon,7)}  ·  UTM ${S.zone||zoneOf(fix.lon)}${fix.lat<0?'S':'N'}  ·  WGS84`}
$('#gpsChip').onclick=()=>{startGPS()};
document.addEventListener('click',e=>{if(e.target.id=='gpsStart')startGPS()});
if(navigator.permissions&&navigator.permissions.query)navigator.permissions.query({name:'geolocation'}).then(p=>{if(p.state=='granted')startGPS()}).catch(()=>{});

/* ---------- map (MapLibre GL, vector: sharp at any DPR) ---------- */
let map,meEl,meMk,ptMks=[];
const STY={osm:'https://tiles.openfreemap.org/styles/liberty',
 sat:{version:8,sources:{s:{type:'raster',tiles:['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],tileSize:256,maxzoom:19,attribution:'Esri World Imagery'}},layers:[{id:'s',type:'raster',source:'s'}]},
 none:{version:8,sources:{},layers:[{id:'bg',type:'background',paint:{'background-color':'#0e1114'}}]}};
const gj=f=>({type:'FeatureCollection',features:f});
function circleGJ(){if(!fix)return gj([]);const r=fix.acc,la=fix.lat,c=[];for(let i=0;i<=48;i++){const t=i/48*2*Math.PI;c.push([fix.lon+r*Math.sin(t)/(111320*Math.cos(la*rd)),la+r*Math.cos(t)/111320])}return gj([{type:'Feature',geometry:{type:'Polygon',coordinates:[c]}}])}
function lineGJ(){return gj(S.line&&S.pts.length>1?[{type:'Feature',geometry:{type:'LineString',coordinates:S.pts.map(p=>[p.lon,p.lat])}}]:[])}
function initMap(){
 if(typeof maplibregl==='undefined'){$('#map').innerHTML='<div class="empty">Map library not loaded (offline). Points and tools still work.</div>';return}
 try{maplibregl.setRTLTextPlugin('https://unpkg.com/@mapbox/mapbox-gl-rtl-text@0.2.3/mapbox-gl-rtl-text.js',true)}catch(e){}
 map=new maplibregl.Map({container:'map',style:STY[S.base],center:[31.2357,30.0444],zoom:5,maxZoom:22,attributionControl:{compact:true},fadeDuration:120,dragRotate:false,pitchWithRotate:false});
 map.touchZoomRotate.disableRotation();
 map.on('style.load',overlays);
 new ResizeObserver(()=>map.resize()).observe($('#map'));
 drawPts();
}
function overlays(){if(map.getSource('ln'))return;
 map.addSource('ln',{type:'geojson',data:lineGJ()});map.addLayer({id:'ln',type:'line',source:'ln',paint:{'line-color':'#f0b429','line-width':2,'line-dasharray':[2,2]}});
 map.addSource('acc',{type:'geojson',data:circleGJ()});map.addLayer({id:'accf',type:'fill',source:'acc',paint:{'fill-color':'#3b82f6','fill-opacity':.15}});map.addLayer({id:'accl',type:'line',source:'acc',paint:{'line-color':'#3b82f6','line-width':1}})}
function setBase(){if(map)map.setStyle(STY[S.base])}
function updateMe(){if(!map||!fix)return;const ll=[fix.lon,fix.lat];
 if(!meMk){meEl=document.createElement('div');meEl.className='me';meMk=new maplibregl.Marker({element:meEl}).setLngLat(ll).addTo(map)}else meMk.setLngLat(ll);
 const s=map.getSource('acc');if(s)s.setData(circleGJ());
 if(window._follow)map.easeTo({center:ll,duration:400})}
function drawPts(){if(!map)return;ptMks.forEach(m=>m.remove());ptMks=[];
 S.pts.forEach(p=>{const el=document.createElement('div');el.className='ptm';el.innerHTML='<i></i><span>'+esc(p.name)+'</span>';ptMks.push(new maplibregl.Marker({element:el}).setLngLat([p.lon,p.lat]).addTo(map))});
 const s=map.getSource&&map.getSource('ln');if(s)s.setData(lineGJ())}
$('#bLoc').onclick=function(){startGPS();window._follow=!window._follow;this.classList.toggle('on',window._follow);if(fix&&map)map.easeTo({center:[fix.lon,fix.lat],zoom:Math.max(map.getZoom(),18),duration:500})};
$('#bFit').onclick=()=>{if(!map)return;const a=S.pts.map(p=>[p.lon,p.lat]);if(fix)a.push([fix.lon,fix.lat]);if(!a.length)return;const b=new maplibregl.LngLatBounds(a[0],a[0]);a.forEach(x=>b.extend(x));map.fitBounds(b,{padding:60,maxZoom:19,duration:500})};
$('#bBase').onclick=()=>{S.base={osm:'sat',sat:'none',none:'osm'}[S.base];save();setBase()};

/* ---------- measure ---------- */
function modal(html){$('#modalBox').innerHTML=html;$('#modal').classList.add('on')}
function closeModal(){$('#modal').classList.remove('on');occ=null}
$('#modal').onclick=e=>{if(e.target.id=='modal'&&!occ)closeModal()};
$('#measureBtn').onclick=()=>{startGPS();
 modal(`<h3>${T('measure')}</h3>
 <div class="two"><div class="f"><label>${T('name')}</label><input id="mN" value="P${S.seq}" class="mono"></div><div class="f"><label>${T('code')}</label><input id="mC"></div></div>
 <div class="two"><div class="f"><label>${T('samples')}</label><select id="mS"><option>1</option><option>10</option><option selected>30</option><option>60</option><option>120</option></select></div>
 <div class="f"><label>${T('pole')}</label><input id="mP" inputmode="decimal" value="0" class="mono"></div></div>
 <div class="res" id="mR">${fix?'±'+f2(fix.acc,1)+' m':T('acq')}</div><div class="prog"><i id="mB"></i></div>
 <div class="two"><button class="btn" id="mX">${T('cancel')}</button><button class="primary" id="mG">${T('start')}</button></div>`);
 $('#mX').onclick=closeModal;
 $('#mG').onclick=()=>{if(!fix){toast(T('acq'));return}
  occ={n:+$('#mS').value,name:$('#mN').value||'P'+S.seq,code:$('#mC').value,pole:parseFloat($('#mP').value)||0,s:[]};$('#mG').disabled=true;occFeed(true)}};
function occFeed(first){const o=occ;if(!o)return;
 if(!first){if(o.last===fix.t)return}o.last=fix.t;o.s.push({...fix});
 const k=o.s.length;$('#mB').style.width=(k/o.n*100)+'%';
 const m=meanOf(o.s);$('#mR').textContent=`${k}/${o.n}   ±${f2(fix.acc,1)} m   σ ${f2(m.sd,2)} m`;
 if(k>=o.n)finishOcc()}
function meanOf(a){let sw=0,E=0,N=0,H=0,hw=0;a.forEach(s=>{const w=1/Math.pow(Math.max(s.acc,1),2);sw+=w;E+=s.E*w;N+=s.N*w;if(s.h!=null){H+=s.h*w;hw+=w}});
 E/=sw;N/=sw;let v=0;a.forEach(s=>v+=(s.E-E)**2+(s.N-N)**2);
 return{E,N,h:hw?H/hw:null,sd:a.length>1?Math.sqrt(v/(a.length-1)):0,acc:Math.min(...a.map(s=>s.acc))}}
function finishOcc(){const o=occ;occ=null;if(!S.zone)S.zone=zoneOf(o.s[0].lon);
 const a=o.s.map(s=>{const u=toUTM(s.lat,s.lon,S.zone);return{...s,E:u.E,N:u.N}});const m=meanOf(a);const g=fromUTM(m.E,m.N,S.zone,false);
 const avgAcc=a.reduce((x,s)=>x+s.acc,0)/a.length;
 S.pts.push({id:Date.now(),name:o.name,code:o.code,lat:g.lat,lon:g.lon,E:m.E,N:m.N,h:m.h!=null?m.h-o.pole:null,acc:avgAcc,sd:m.sd,n:a.length,t:Date.now(),pole:o.pole});
 S.seq++;save();drawPts();renderPts();closeModal();toast(T('saved'))}

/* ---------- points ---------- */
function ptTag(p){const a=p.n>1?Math.max(p.sd,0.1):p.acc;return`<span class="tag ${cls(a)}">${p.n>1?'σ '+f2(p.sd,2):'±'+f2(p.acc,1)}</span>`}
function renderPts(){$('#ptCount').textContent=S.pts.length;const L_=$('#ptList');
 if(!S.pts.length){L_.innerHTML=`<div class="empty">${T('nopts')}</div>`;fillSel();return}
 L_.innerHTML=S.pts.map((p,i)=>`<div class="row" data-i="${i}"><div><span class="nm">${esc(p.name)}</span> <span class="cd">${esc(p.code||'')}</span></div><div>${ptTag(p)} <span class="tag">n=${p.n||1}</span></div>
 <div class="co"><span>N ${f2(p.N,2)}</span><span>E ${f2(p.E,2)}</span><span>H ${p.h!=null?f2(p.h,1):'—'}</span></div></div>`).join('');
 $$('#ptList .row').forEach(r=>r.onclick=()=>ptMenu(+r.dataset.i));fillSel()}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function ptMenu(i){const p=S.pts[i];modal(`<h3>${esc(p.name)}</h3><div class="res">N ${f2(p.N,3)}\nE ${f2(p.E,3)}\nH ${p.h!=null?f2(p.h,2):'—'}\nLat ${f2(p.lat,8)}\nLon ${f2(p.lon,8)}\nn=${p.n||1}  σ=${f2(p.sd||0,2)} m  avg ±${f2(p.acc,1)} m\n${new Date(p.t).toLocaleString()}</div>
 <button class="btn" id="a1">${T('stakeThis')}</button><button class="btn" id="a2">${T('rename')}</button><button class="btn" id="a3" style="color:var(--er)">${T('del')}</button>`);
 $('#a1').onclick=()=>{closeModal();$('#stkSel').value=i;tab('stk');renderStk()};
 $('#a2').onclick=()=>{const v=prompt(T('name'),p.name);if(v){p.name=v;save();renderPts();drawPts()}closeModal()};
 $('#a3').onclick=()=>{if(confirm(T('confirmDel'))){S.pts.splice(i,1);save();renderPts();drawPts()}closeModal()}}
$('#addManual').onclick=()=>modal(`<h3>${T('add')}</h3><div class="two"><div class="f"><label>${T('name')}</label><input id="xN" value="P${S.seq}" class="mono"></div><div class="f"><label>${T('code')}</label><input id="xC"></div></div>
 <div class="two"><div class="f"><label>E (UTM)</label><input id="xE" inputmode="decimal" class="mono"></div><div class="f"><label>N (UTM)</label><input id="xNn" inputmode="decimal" class="mono"></div></div>
 <div class="f"><label>${T('h')}</label><input id="xH" inputmode="decimal" class="mono"></div>
 <div class="two"><button class="btn" id="xX">${T('cancel')}</button><button class="primary" id="xS">${T('save')}</button></div>`),
 setTimeout(()=>{},0);
document.addEventListener('click',e=>{if(e.target.id=='xX')closeModal();if(e.target.id=='xS'){const E=parseFloat($('#xE').value),N=parseFloat($('#xNn').value);if(!isFinite(E)||!isFinite(N)){toast('E / N');return}
 if(!S.zone)S.zone=fix?zoneOf(fix.lon):36;const g=fromUTM(E,N,S.zone,false);const h=parseFloat($('#xH').value);
 S.pts.push({id:Date.now(),name:$('#xN').value,code:$('#xC').value,lat:g.lat,lon:g.lon,E,N,h:isFinite(h)?h:null,acc:0,sd:0,n:1,t:Date.now()});S.seq++;save();renderPts();drawPts();closeModal()}});
$('#impBtn').onclick=()=>$('#impFile').click();
$('#impFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const k=importCSV(r.result);toast(k?`${T('impOk')} ${k}`:T('impNo'));e.target.value=''};r.readAsText(f)};
function importCSV(txt){const rows=txt.split(/\r?\n/).map(l=>l.trim()).filter(Boolean).map(l=>l.split(/[;,\t]/).map(x=>x.trim()));if(!rows.length)return 0;
 const hd=rows[0].map(x=>x.toLowerCase());const hasH=hd.some(x=>/[a-z]/.test(x)&&isNaN(parseFloat(x)))&&rows[0].slice(1,3).every(x=>isNaN(parseFloat(x)));
 const body=hasH?rows.slice(1):rows;let ix={name:0,a:1,b:2,z:3,code:4};let mode='auto';
 if(hasH){const find=(...k)=>hd.findIndex(x=>k.some(y=>x==y||x.startsWith(y)));const n=find('name','pt','point','id','no'),la=find('lat'),lo=find('lon','lng','long'),e=find('e','east','x'),nn_=find('n','north','y'),z=find('z','h','elev','height'),c=find('code','desc');
  if(n>=0)ix.name=n;if(c>=0)ix.code=c;if(z>=0)ix.z=z;if(la>=0&&lo>=0){ix.a=la;ix.b=lo;mode='ll'}else if(e>=0&&nn_>=0){ix.a=e;ix.b=nn_;mode='en'}}
 let k=0;body.forEach((r,i)=>{const a=parseFloat(r[ix.a]),b=parseFloat(r[ix.b]);if(!isFinite(a)||!isFinite(b))return;const z=parseFloat(r[ix.z]);let m=mode;if(m=='auto')m=(Math.abs(a)<=90&&Math.abs(b)<=180)?'ll':'en';
  let lat,lon,E,N;if(m=='ll'){lat=a;lon=b;if(!S.zone)S.zone=zoneOf(lon);const u=toUTM(lat,lon,S.zone);E=u.E;N=u.N}else{E=a;N=b;if(!S.zone)S.zone=fix?zoneOf(fix.lon):36;const g=fromUTM(E,N,S.zone,false);lat=g.lat;lon=g.lon}
  S.pts.push({id:Date.now()+i,name:r[ix.name]||('P'+S.seq),code:r[ix.code]||'',lat,lon,E,N,h:isFinite(z)?z:null,acc:0,sd:0,n:1,t:Date.now()});S.seq++;k++});
 save();renderPts();drawPts();return k}
$('#expBtn').onclick=()=>modal(`<h3>${T('expTitle')}</h3>${['CSV','GeoJSON','KML','DXF'].map(f=>`<button class="btn" data-f="${f}">${f}</button>`).join('')}`);
document.addEventListener('click',e=>{const f=e.target.dataset&&e.target.dataset.f;if(f){exportAs(f);closeModal()}});
function exportAs(f){const P=S.pts;let s,mime='text/plain',ext=f.toLowerCase();
 if(f=='CSV'){s='name,code,E,N,h,lat,lon,acc,sd,n,time\n'+P.map(p=>[p.name,p.code||'',f2(p.E,3),f2(p.N,3),p.h!=null?f2(p.h,3):'',f2(p.lat,8),f2(p.lon,8),f2(p.acc,2),f2(p.sd||0,3),p.n||1,new Date(p.t).toISOString()].join(',')).join('\n');mime='text/csv'}
 if(f=='GeoJSON'){s=JSON.stringify({type:'FeatureCollection',features:P.map(p=>({type:'Feature',properties:{name:p.name,code:p.code||'',acc:p.acc,sd:p.sd,n:p.n},geometry:{type:'Point',coordinates:[p.lon,p.lat,p.h]}}))},null,1);ext='geojson';mime='application/geo+json'}
 if(f=='KML'){s=`<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document>${P.map(p=>`<Placemark><name>${esc(p.name)}</name><description>${esc(p.code||'')}</description><Point><coordinates>${p.lon},${p.lat},${p.h||0}</coordinates></Point></Placemark>`).join('')}</Document></kml>`;mime='application/vnd.google-earth.kml+xml'}
 if(f=='DXF'){s='0\nSECTION\n2\nENTITIES\n'+P.map(p=>`0\nPOINT\n8\nPOINTS\n10\n${f2(p.E,3)}\n20\n${f2(p.N,3)}\n30\n${f2(p.h||0,3)}\n0\nTEXT\n8\nNAMES\n10\n${f2(p.E+0.5,3)}\n20\n${f2(p.N+0.5,3)}\n30\n0\n40\n1\n1\n${p.name}\n`).join('')+'0\nENDSEC\n0\nEOF\n'}
 const name=`${S.proj.replace(/\W+/g,'_')}.${ext}`;const file=new File([s],name,{type:mime});
 if(navigator.canShare&&navigator.canShare({files:[file]})){navigator.share({files:[file]}).catch(()=>{})}else{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;a.click()}}

/* ---------- stakeout ---------- */
let heading=null;
function fillSel(){const s=$('#stkSel'),v=s.value;s.innerHTML=S.pts.map((p,i)=>`<option value="${i}">${esc(p.name)}</option>`).join('');if(v&&S.pts[v])s.value=v;}
$('#stkSel').onchange=renderStk;
function renderStk(){const b=$('#stkBody');const p=S.pts[+$('#stkSel').value];S.stkOn=true;
 if(!p){b.innerHTML=`<div class="empty">${T('pickPt')}</div>`;return}
 if(!fix){b.innerHTML=`<div class="empty">${T('nofix')}<br><br><button class="btn" id="stkGo">GPS</button></div>`;const g=$('#stkGo');if(g)g.onclick=startGPS;return}
 const dE=p.E-fix.E,dN=p.N-fix.N,d=Math.hypot(dE,dN),az=azOf(dE,dN),rot=az-(heading||0);
 b.innerHTML=`<div class="stk"><div class="big">${d<10?f2(d,2):f2(d,1)} <small style="font-size:16px;color:var(--dim)">${T('unit')}</small></div>
 <div class="arrow"><svg viewBox="0 0 24 24" style="transform:rotate(${rot}deg)"><path d="M12 3v18M12 3 6 10M12 3l6 7"/></svg></div>
 <div class="dd"><div><label>${T('brg')}</label><b>${dms(az)}</b></div><div><label>${T('dist')} ±</label><b>${f2(fix.acc,1)} m</b></div><div><label>${T('dE')}</label><b>${dE>=0?'+':''}${f2(dE,2)}</b></div><div><label>${T('dN')}</label><b>${dN>=0?'+':''}${f2(dN,2)}</b></div></div>
 ${heading==null?`<button class="btn" id="cmp">${T('compass')}</button>`:''}</div>`;
 const c=$('#cmp');if(c)c.onclick=enableCompass}
function enableCompass(){const go=()=>addEventListener('deviceorientationabsolute',o=>{if(o.alpha!=null)heading=360-o.alpha;},true),go2=()=>addEventListener('deviceorientation',o=>{if(o.webkitCompassHeading!=null)heading=o.webkitCompassHeading;else if(o.alpha!=null&&!o.absolute&&heading==null)heading=360-o.alpha},true);
 if(typeof DeviceOrientationEvent!=='undefined'&&DeviceOrientationEvent.requestPermission){DeviceOrientationEvent.requestPermission().then(r=>{if(r=='granted')go2()}).catch(()=>{})}else{go();go2()}
 heading=heading==null?0:heading}

/* ---------- tools ---------- */
const ptOpts=()=>S.pts.map((p,i)=>`<option value="${i}">${esc(p.name)}</option>`).join('');
function fld(id,l,v='',m=true){return`<div class="f"><label>${l}</label><input id="${id}" inputmode="decimal" value="${v}" class="${m?'mono':''}"></div>`}
function buildTools(){const o=ptOpts();
 $('#tools').innerHTML=`
 <details><summary>${T('inverse')}</summary><div class="pad"><div class="two"><div class="f"><label>${T('from')}</label><select id="iA">${o}</select></div><div class="f"><label>${T('to')}</label><select id="iB">${o}</select></div></div><button class="btn" id="iGo">${T('calc')}</button><div class="res" id="iR"></div></div></details>
 <details><summary>${T('forward')}</summary><div class="pad"><div class="f"><label>${T('from')}</label><select id="fA">${o}</select></div><div class="two">${fld('fAz',T('az')+' °')}${fld('fD',T('dist2'))}</div><button class="btn" id="fGo">${T('calc')}</button><div class="res" id="fR"></div></div></details>
 <details><summary>${T('conv')}</summary><div class="pad"><div class="two">${fld('cLa',T('lat'))}${fld('cLo',T('lon'))}</div><button class="btn" id="cU">${T('toUtm')}</button><div class="two">${fld('cE','E')}${fld('cN','N')}</div><button class="btn" id="cL">${T('toLL')}</button><div class="res" id="cR"></div></div></details>
 <details><summary>${T('area')}</summary><div class="pad"><div class="dim">${T('areaNote')}</div><button class="btn" id="aGo">${T('calc')}</button><div class="res" id="aR"></div></div></details>
 <details><summary>${T('level')}</summary><div class="pad">${fld('lS',T('lvStart'),'100.000')}<div class="two"><div class="f"><label>${T('lvType')}</label><select id="lT"><option>BS</option><option>IS</option><option>FS</option></select></div>${fld('lR',T('lvRead'))}</div><div class="two"><button class="btn" id="lA">${T('lvAdd')}</button><button class="btn" id="lC">${T('lvClear')}</button></div>${fld('lE',T('lvClose'))}<div id="lTab"></div><div class="res" id="lR2"></div></div></details>`;
 const P=i=>S.pts[+$(i).value];
 $('#iGo').onclick=()=>{const a=P('#iA'),b=P('#iB');if(!a||!b)return;const dE=b.E-a.E,dN=b.N-a.N,az=azOf(dE,dN);$('#iR').textContent=`${T('dist')}  ${f2(Math.hypot(dE,dN),3)} m\n${T('az')}  ${dms(az)}\n       ${f2(az,5)}°  ${f2(az*400/360,4)} gon\nΔE ${f2(dE,3)}  ΔN ${f2(dN,3)}\nΔH ${a.h!=null&&b.h!=null?f2(b.h-a.h,3):'—'}`};
 $('#fGo').onclick=()=>{const a=P('#fA');const az=parseFloat($('#fAz').value)*rd,d=parseFloat($('#fD').value);if(!a||!isFinite(az)||!isFinite(d))return;const E=a.E+d*Math.sin(az),N=a.N+d*Math.cos(az),g=fromUTM(E,N,S.zone||36,false);$('#fR').textContent=`E ${f2(E,3)}\nN ${f2(N,3)}\n${f2(g.lat,8)}, ${f2(g.lon,8)}`;};
 $('#cU').onclick=()=>{const la=parseFloat($('#cLa').value),lo=parseFloat($('#cLo').value);if(!isFinite(la)||!isFinite(lo))return;const z=S.zone||zoneOf(lo),u=toUTM(la,lo,z);$('#cR').textContent=`UTM ${z}${la<0?'S':'N'}\nE ${f2(u.E,3)}\nN ${f2(u.N,3)}`};
 $('#cL').onclick=()=>{const E=parseFloat($('#cE').value),N=parseFloat($('#cN').value);if(!isFinite(E)||!isFinite(N))return;const z=S.zone||36,g=fromUTM(E,N,z,false);$('#cR').textContent=`UTM ${z}N\n${f2(g.lat,8)}, ${f2(g.lon,8)}`};
 $('#aGo').onclick=()=>{const P_=S.pts;if(P_.length<3){$('#aR').textContent=T('needPts');return}let a=0,pm=0;for(let i=0;i<P_.length;i++){const p=P_[i],q=P_[(i+1)%P_.length];a+=p.E*q.N-q.E*p.N;pm+=Math.hypot(q.E-p.E,q.N-p.N)}a=Math.abs(a)/2;
  const fed=a/4200.833,f=Math.floor(fed),qr=(fed-f)*24,q=Math.floor(qr),sh=(qr-q)*24;
  $('#aR').textContent=`${f2(a,2)} ${T('m2')}\n${f2(a/10000,4)} ${T('ha')}\n${f} ${T('fed')} ${q} ${S.lang=='ar'?'قيراط':'qirat'} ${f2(sh,1)} ${S.lang=='ar'?'سهم':'sahm'}\n${T('per')}  ${f2(pm,2)} m`};
 $('#lA').onclick=()=>{const r=parseFloat($('#lR').value);if(!isFinite(r))return;S.lv=S.lv||[];if(!S.lv.length&&$('#lT').value!='BS'){toast(T('lvFirst'));return}S.lv.push({t:$('#lT').value,r});$('#lR').value='';save();lvRender()};
 $('#lC').onclick=()=>{S.lv=[];save();lvRender()};
 ['lS','lE'].forEach(i=>$('#'+i).oninput=lvRender);lvRender()}
function lvRender(){const rows=S.lv||[];let cur=parseFloat($('#lS').value),hi=null,out=[],last=null;if(!isFinite(cur)){$('#lTab').innerHTML='';return}
 rows.forEach((x,i)=>{let rl=null;if(x.t=='BS'){hi=cur+x.r;rl=cur}else if(hi!=null){rl=hi-x.r;if(x.t=='FS')cur=rl;last=rl}out.push([i+1,x.t,x.r,hi,rl])});
 $('#lTab').innerHTML=out.length?`<table class="lv"><tr><th>#</th><th>T</th><th>Read</th><th>HI</th><th>RL</th></tr>${out.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${f2(r[2])}</td><td>${r[3]!=null?f2(r[3]):''}</td><td>${r[4]!=null?f2(r[4]):''}</td></tr>`).join('')}</table>`:'';
 const e=parseFloat($('#lE').value);const lastFS=[...out].reverse().find(r=>r[1]=='FS');
 $('#lR2').textContent=lastFS?`RL ${f2(lastFS[4])}`+(isFinite(e)?`\n${T('lvErr')} ${f2((lastFS[4]-e)*1000,1)} mm`:''):''}

/* ---------- settings ---------- */
function renderSet(){const a=D[S.lang];
 $('#settings').innerHTML=`<div class="acc"><div class="pad" style="padding-top:14px">
 <div class="f"><label>${T('lang')}</label><div class="seg"><button data-lg="ar" class="${S.lang=='ar'?'on':''}">العربية</button><button data-lg="en" class="${S.lang=='en'?'on':''}">English</button></div></div>
 <div class="f"><label>${T('proj')}</label><input id="sP" value="${esc(S.proj)}"></div>
 <div class="two"><div class="f"><label>${T('zone')}</label><select id="sZ"><option value="">${T('auto')}</option>${[34,35,36,37].map(z=>`<option ${S.zone==z?'selected':''}>${z}</option>`).join('')}</select></div>
 <div class="f"><label>${T('basemap')}</label><select id="sB">${[['osm','Streets (OpenFreeMap)'],['sat','Satellite'],['none','—']].map(b=>`<option value="${b[0]}" ${S.base==b[0]?'selected':''}>${b[1]}</option>`).join('')}</select></div></div>
 <div class="f"><label><input type="checkbox" id="sL" ${S.line?'checked':''}> ${T('line')}</label></div>
 </div></div>
 <div class="info"><div><h4>${T('acc')}</h4><table>${a.accT.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table></div>
 ${a.accP.map(t=>`<div>${t}</div>`).join('')}
 <div><h4>${T('tips')}</h4>${a.tipL.map(t=>'• '+t).join('<br>')}</div>
 <div class="dim">${T('install')}<br>EPGN: <span class="mono">nriag.sci.eg</span></div>
 <button class="btn" id="sC" style="color:var(--er)">${T('clear')}</button><div class="dim mono" style="text-align:center">v1.0 · WGS84 · UTM</div></div>`;
 $$('[data-lg]').forEach(b=>b.onclick=()=>{S.lang=b.dataset.lg;save();applyLang()});
 $('#sP').onchange=e=>{S.proj=e.target.value;save();$('#projName').textContent=S.proj};
 $('#sZ').onchange=e=>{S.zone=e.target.value?+e.target.value:null;if(S.pts.length&&S.zone){S.pts.forEach(p=>{const u=toUTM(p.lat,p.lon,S.zone);p.E=u.E;p.N=u.N})}save();renderPts();renderReadout()};
 $('#sB').onchange=e=>{S.base=e.target.value;save();setBase()};
 $('#sL').onchange=e=>{S.line=e.target.checked;save();drawPts()};
 $('#sC').onclick=()=>{if(confirm(T('confirmClear'))){S.pts=[];S.lv=[];S.seq=1;save();renderPts();drawPts();buildTools()}}}

/* ---------- nav / lang ---------- */
function tab(t){$$('.screen').forEach(s=>s.classList.toggle('on',s.id=='s-'+t));$$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t==t));S.stkOn=t=='stk';
 if(t=='map'&&map)setTimeout(()=>map.resize(),50);if(t=='stk')renderStk();if(t=='tools')buildTools();if(t=='pts')renderPts()}
$$('#tabs button').forEach(b=>b.onclick=()=>tab(b.dataset.t));
function applyLang(){const l=S.lang;document.documentElement.lang=l;document.documentElement.dir=l=='ar'?'rtl':'ltr';
 $$('[data-i]').forEach(e=>e.textContent=T(e.dataset.i));$('#langBtn').textContent=l=='ar'?'EN':'ع';
 $('#projName').textContent=S.proj;$('#projSub').textContent='WGS84 · UTM';renderReadout();renderPts();renderSet();buildTools();if(fix)setChip('fix')}
$('#langBtn').onclick=()=>{S.lang=S.lang=='ar'?'en':'ar';save();applyLang()};
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
initMap();applyLang();
window._sv={onFix,S,toUTM,fromUTM};
