var P=[["فستان صيفي","Summer Dress",850,"#e8c4a0"],["جاكيت دنيم","Denim Jacket",1200,"#5c7fb0"],["قفطان مطرز","Embroidered Kaftan",1600,"#8a5a7a"],["عباية سوداء","Black Abaya",1400,"#333"],["بنطلون واسع","Wide Pants",700,"#a89b8c"],["قميص كتان","Linen Shirt",650,"#cfd8c9"],["تنورة طويلة","Long Skirt",780,"#b56a5a"],["حجاب حرير","Silk Scarf",350,"#d8a7b1"]];
var lang='ar',cart={},wish={};
var T={ar:{promo:"لفترة محدودة: خصومات حتى 20% لمدة 3 أيام فقط",hero:"أناقة متكاملة",t1:"تشكيلة الموسم",best:"الأكثر مبيعاً",c:["تشكيلة الصيف","دنيم 2026","قفاطين رمضان","عبايات الحج"],add:"أضف للسلة",ct:"السلة",tl:"الإجمالي",co:"إتمام الطلب",ft:"© 2026 NOUR. جميع الحقوق محفوظة",lb:"EN"},
en:{promo:"Limited time: up to 20% off for 3 days only",hero:"Complete elegance",t1:"Season Collection",best:"Best Sellers",c:["Summer","Denim 2026","Ramadan Kaftans","Hajj Abayas"],add:"Add to cart",ct:"Cart",tl:"Total",co:"Checkout",ft:"© 2026 NOUR. All rights reserved",lb:"AR"}};
function $(i){return document.getElementById(i)}
function render(){var t=T[lang];document.documentElement.lang=lang;document.documentElement.dir=lang=='ar'?'rtl':'ltr';
$('promo').textContent=t.promo;$('heroBtn').textContent=t.hero;$('t1').textContent=t.t1;$('best').textContent=t.best;
[1,2,3,4].forEach(function(i){$('c'+i).textContent=t.c[i-1]});$('ct').textContent=t.ct;$('tl').textContent=t.tl;$('co').textContent=t.co;$('ft').textContent=t.ft;$('lb').textContent=t.lb;
$('products').innerHTML=P.map(function(p,i){return '<div class="card"><div class="img" style="background:'+p[3]+'"><button class="heart" onclick="W('+i+')">'+(wish[i]?'♥':'♡')+'</button></div><div class="n">'+p[lang=='ar'?0:1]+'</div><div class="p">'+p[2]+' EGP</div><button onclick="A('+i+')">'+t.add+'</button></div>'}).join('');
var s=0,n=0;$('items').innerHTML=Object.keys(cart).map(function(i){s+=P[i][2]*cart[i];n+=cart[i];return '<div class="row"><span>'+P[i][lang=='ar'?0:1]+' ×'+cart[i]+'</span><span>'+P[i][2]*cart[i]+'</span></div>'}).join('');
$('total').textContent=s;$('cc').textContent=n;$('wc').textContent=Object.keys(wish).length}
function A(i){cart[i]=(cart[i]||0)+1;render();$('cart').classList.add('open')}
function W(i){if(wish[i])delete wish[i];else wish[i]=1;render()}
function toggleLang(){lang=lang=='ar'?'en':'ar';render()}
render();
