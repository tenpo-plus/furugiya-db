/* お気に入り・最近見た店（端末内保存、登録不要） */
(function(){
"use strict";
var FKEY="furugiya_favorites_v1",RKEY="furugiya_recent_v1";
function load(k){try{var v=JSON.parse(localStorage.getItem(k)||"[]");return Array.isArray(v)?v:[]}catch(e){return[]}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v.slice(0,60)))}catch(e){}}
function esc(s){return String(s||"").replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function isFav(key){return load(FKEY).some(function(x){return x.key===key})}
function toggle(item){
  var list=load(FKEY),i=-1;
  list.forEach(function(x,j){if(x.key===item.key)i=j});
  if(i>=0)list.splice(i,1);else list.unshift(item);
  save(FKEY,list);refreshButtons();renderSection();
}
function recordRecent(item){
  if(!item||!item.name)return;
  var list=load(RKEY).filter(function(x){return x.key!==item.key});
  list.unshift(item);save(RKEY,list);
}
var style=document.createElement("style");
style.textContent=".fav-btn{display:inline-block;margin:8px 6px 0 0;padding:6px 14px;border:1.5px dashed #D98E3B;border-radius:5px 999px 999px 5px;background:linear-gradient(180deg,#FFFBEC,#F3E5C3);color:#223850;font-weight:700;font-size:.85em;cursor:pointer;font-family:inherit}.fav-btn[aria-pressed='true']{background:#2E4A68;color:#FFF6DE;border-style:solid}.fav-btn:hover{transform:translateY(-1px)}.fav-row{display:flex;flex-wrap:wrap;gap:10px}.fav-item{flex:1 1 220px;background:#fff;border:1px dashed #C9A86A;border-radius:14px;padding:12px 14px}.fav-item a{font-weight:700;color:#223850;text-decoration:none}.fav-item small{display:block;color:#6b6257;margin-top:2px}.fav-empty{color:#6b6257;margin:0}";
document.head.appendChild(style);
function makeBtn(item){
  var b=document.createElement("button");
  b.type="button";b.className="fav-btn";b.dataset.favKey=item.key;
  b._item=item;
  b.addEventListener("click",function(ev){ev.preventDefault();ev.stopPropagation();toggle(item)});
  return b;
}
function refreshButtons(){
  document.querySelectorAll(".fav-btn").forEach(function(b){
    var on=isFav(b.dataset.favKey);
    b.setAttribute("aria-pressed",on?"true":"false");
    b.textContent=on?"★ お気に入り保存済み":"☆ お気に入りに保存";
  });
}
function itemFromCard(card){
  var link=card.querySelector('a[href*="shop/"]');
  var head=card.querySelector("h3,h2");
  var name=head?head.textContent.trim():(link?link.textContent.trim():"");
  name=name.replace(/店舗ページを見る.*/,"").trim();
  if(!name)return null;
  var areaEl=card.querySelector(".area");
  var sub=areaEl?areaEl.textContent.trim():"";
  var url="",key="";
  if(link){try{url=new URL(link.getAttribute("href"),location.href).pathname}catch(e){url=link.getAttribute("href")}key=url;}
  else{
    var map=card.querySelector('a[href*="google.com/maps"]');
    url=map?map.href:"#list";key="name:"+name+"|"+sub;
  }
  return{key:key,name:name,sub:sub,url:url};
}
function decorate(root){
  var cards=(root||document).querySelectorAll("article.card,#list > li,.shop-card");
  cards.forEach(function(card){
    if(card.querySelector(":scope > .fav-btn")||card.dataset.favDone)return;
    var inList=card.parentElement&&card.parentElement.id==="list";
    if(!inList&&!card.querySelector('a[href*="shop/"]'))return;
    var item=itemFromCard(card);if(!item)return;
    card.dataset.favDone="1";
    card.appendChild(makeBtn(item));
  });
  refreshButtons();
}
function renderList(el,list,emptyText){
  if(!el)return;
  if(!list.length){el.innerHTML='<p class="fav-empty">'+esc(emptyText)+"</p>";return}
  el.innerHTML=list.map(function(x){
    return '<div class="fav-item"><a href="'+esc(x.url||"#")+'">'+esc(x.name)+"</a>"+
      (x.sub?"<small>"+esc(x.sub)+"</small>":"")+"</div>";
  }).join("");
}
function renderSection(){
  renderList(document.getElementById("favList"),load(FKEY),"まだ保存した店はありません。店舗カードの「☆ お気に入りに保存」を押すと、ここに並びます。");
  renderList(document.getElementById("recentList"),load(RKEY),"まだ見た店はありません。店舗ページを開くと、ここに履歴が残ります。");
}
function init(){
  decorate(document);renderSection();
  var list=document.getElementById("list");
  if(list&&"MutationObserver" in window){
    new MutationObserver(function(){decorate(document)}).observe(list,{childList:true});
  }
  document.addEventListener("click",function(ev){
    var a=ev.target.closest&&ev.target.closest('a[href*="shop/"]');
    if(!a)return;
    var card=a.closest("article.card,#list > li,.shop-card");
    var item=card?itemFromCard(card):null;
    if(!item){
      var url;try{url=new URL(a.getAttribute("href"),location.href).pathname}catch(e){url=a.getAttribute("href")}
      item={key:url,name:a.textContent.trim().replace(/店舗ページを見る.*/,"").trim(),sub:"",url:url};
    }
    if(item.name)recordRecent(item);
  },true);
  if(/\/shop\/[^/]+\.html$/.test(location.pathname)){
    var h1=document.querySelector("h1");
    var name=h1?h1.textContent.trim():document.title.split("｜")[0].trim();
    var item={key:location.pathname,name:name,sub:document.title.split("｜").slice(1,2).join(""),url:location.pathname};
    recordRecent(item);
    if(h1&&!document.querySelector(".fav-btn")){
      var b=makeBtn(item);h1.insertAdjacentElement("afterend",b);refreshButtons();
    }
  }
  document.querySelectorAll("[data-clear-fav]").forEach(function(b){
    b.addEventListener("click",function(){save(FKEY,[]);refreshButtons();renderSection()});
  });
  document.querySelectorAll("[data-clear-recent]").forEach(function(b){
    b.addEventListener("click",function(){save(RKEY,[]);renderSection()});
  });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

/* シェア・パンくず・フッター回遊・巡回リスト・アクセシビリティ */
(function(){
"use strict";
function esc(s){return String(s||"").replace(/[&<>\"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
var css=document.createElement("style");
css.textContent=".skip-link{position:absolute;left:-9999px;top:0;background:#223850;color:#fff;padding:10px 16px;z-index:10000;border-radius:0 0 10px 0}.skip-link:focus{left:0}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #D98E3B;outline-offset:2px}.share-box{margin:22px auto;max-width:960px;padding:16px 18px;background:#fffdf7;border:1px dashed #C9A86A;border-radius:16px}.share-box h2{margin:0 0 10px;font-size:1.02rem}.share-row{display:flex;flex-wrap:wrap;gap:8px}.share-btn{display:inline-block;padding:8px 16px;border-radius:999px;border:1.5px dashed #2E4A68;background:#fff;color:#223850;font-weight:700;text-decoration:none;cursor:pointer;font-family:inherit;font-size:.92em}.share-btn:hover{background:#2E4A68;color:#FFF6DE}.crumb{max-width:960px;margin:10px auto 0;padding:0 18px;font-size:.86em;color:#6b6257}.crumb a{color:#2E4A68}.footer-nav{margin-top:14px;line-height:2}.footer-nav a{margin:0 6px}.all-links-nav{margin:18px auto 4px;max-width:960px;text-align:left;background:rgba(255,253,247,.65);border:1.5px dashed #C9A86A;border-radius:16px;padding:14px 16px;line-height:1.9}.all-links-nav h2{margin:0 0 8px;font-size:1rem;color:#223850}.all-links-nav p{margin:6px 0}.all-links-nav b{color:#2d4f3e;margin-right:6px}.all-links-nav a{margin:0 5px;color:#223850;font-weight:700}@media print{header,footer,.share-box,.fav-btn{display:none!important}}";
document.head.appendChild(css);
function init(){
  var main=document.querySelector("main");
  if(main&&!main.id)main.id="main";
  if(main&&!document.querySelector(".skip-link")){
    var sk=document.createElement("a");sk.className="skip-link";sk.href="#"+main.id;sk.textContent="本文へスキップ";
    document.body.insertBefore(sk,document.body.firstChild);
  }
  /* パンくず（構造化データから表示） */
  if(!document.querySelector(".crumb,[class*=breadcrumb]")){
    var items=null;
    document.querySelectorAll('script[type="application/ld+json"]').forEach(function(s){
      try{var d=JSON.parse(s.textContent);var arr=Array.isArray(d)?d:[d];
        arr.forEach(function(x){if(x&&x["@type"]==="BreadcrumbList"&&x.itemListElement)items=x.itemListElement;});
      }catch(e){}
    });
    if(items&&items.length>1&&main){
      var nav=document.createElement("nav");nav.className="crumb";nav.setAttribute("aria-label","パンくずリスト");
      nav.innerHTML=items.map(function(it,i){
        var name=esc(it.name||"");var url=it.item||"";
        if(i===items.length-1||!url)return '<span aria-current="page">'+name+"</span>";
        return '<a href="'+esc(url)+'">'+name+"</a>";
      }).join(" ＞ ");
      main.insertBefore(nav,main.firstChild);
    }
  }
  /* シェア */
  if(!document.querySelector(".share-box")){
    var url=location.href.split("#")[0],title=document.title;
    var box=document.createElement("section");box.className="share-box";box.setAttribute("aria-label","このページをシェア");
    box.innerHTML="<h2>このページをシェア</h2><div class=\"share-row\">"+
      '<a class="share-btn" target="_blank" rel="noopener" aria-label="Xでシェア" href="https://twitter.com/intent/tweet?text='+encodeURIComponent(title)+"&url="+encodeURIComponent(url)+'">Xでシェア</a>'+
      '<a class="share-btn" target="_blank" rel="noopener" aria-label="LINEでシェア" href="https://social-plugins.line.me/lineit/share?url='+encodeURIComponent(url)+'">LINEでシェア</a>'+
      '<button type="button" class="share-btn" data-copy-url aria-label="URLをコピー">URLをコピー</button></div>';
    var footer=document.querySelector("footer");
    if(main)main.appendChild(box);else if(footer)footer.parentNode.insertBefore(box,footer);else document.body.appendChild(box);
    box.querySelector("[data-copy-url]").addEventListener("click",function(){
      var b=this;
      function done(){b.textContent="コピーしました";setTimeout(function(){b.textContent="URLをコピー"},2000)}
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(done,function(){prompt("URLをコピーしてください",url)});
      else prompt("URLをコピーしてください",url);
    });
  }
  /* フッター回遊 */
  var footers=document.querySelectorAll("footer");
  var foot=footers.length?footers[footers.length-1]:null;
  if(foot&&!foot.querySelector(".footer-nav")){
    var fn=document.createElement("nav");fn.className="footer-nav";fn.setAttribute("aria-label","人気エリア・ジャンル・コラム");
    fn.innerHTML='<a href="/area/tokyo-shimokitazawa.html">下北沢の古着屋</a><a href="/area/tokyo-koenji.html">高円寺の古着屋</a><a href="/area/tokyo-harajuku.html">原宿の古着屋</a><a href="/area/osaka-americamura.html">アメリカ村の古着屋</a><a href="/genre/amekaji.html">アメカジ</a><a href="/genre/euro.html">ヨーロッパ古着</a><a href="/genre/ladies.html">レディース</a><a href="/column.html">コラム一覧</a><a href="/guide.html">はじめてガイド</a><a href="/glossary.html">古着用語集</a><a href="/size.html">サイズ換算表</a><a href="/listing.html">掲載・修正ガイド</a>';
    foot.appendChild(fn);
  }
  /* 全リンク回遊（共通JS読み込み全ページ） */
  if(foot&&!foot.querySelector(".all-links-nav")&&location.pathname!=="/links.html"){
    var al=document.createElement("nav");al.className="all-links-nav";al.setAttribute("aria-label","全リンク");
    al.innerHTML='<h2>全リンク</h2>'
      +'<p><b>探す</b><a href="/links.html">全リンク一覧</a><a href="/shops.html">お店紹介（全1,660店舗）</a><a href="/index.html#prefectures">都道府県から探す</a><a href="/index.html#guide">エリアガイド</a><a href="/column.html">コラム一覧（全210本）</a></p>'
      +'<p><b>ジャンル</b><a href="/genre/amekaji.html">アメカジ</a><a href="/genre/euro.html">ヨーロッパ</a><a href="/genre/ladies.html">レディース</a><a href="/genre/military.html">ミリタリー・ワーク</a><a href="/genre/vintage.html">ヴィンテージ</a><a href="/genre/denim.html">デニム</a><a href="/genre/brand.html">ブランド</a><a href="/genre/street.html">ストリート</a><a href="/genre/sneaker.html">スニーカー部門</a></p>'
      +'<p><b>便利機能</b><a href="/meguri.html">巡りプランナー</a><a href="/shindan.html">古着屋巡り診断</a><a href="/guide.html">はじめてガイド</a><a href="/glossary.html">古着用語集</a><a href="/tag.html">ブランドタグ判別</a><a href="/size.html">サイズ換算表</a><a href="/listing.html">掲載・修正ガイド</a></p>'
      +'<p><b>コーデ・英語</b><a href="/coordinate.html">メンズコーディネート</a><a href="/coordinate-ladies.html">レディースコーディネート</a><a href="/coordinate-kids.html">子供服コーディネート</a><a href="/ladies-mix.html">古着女子のMIXコーデ図鑑</a><a href="/en/index.html">English Guide</a></p>';
    foot.appendChild(al);
  }
  /* お気に入り巡回リスト */
  var favList=document.getElementById("favList");
  if(favList&&!document.querySelector("[data-fav-route]")){
    var row=document.createElement("p");row.style.margin="10px 0 0";
    row.innerHTML='<button type="button" class="fav-btn" data-fav-route aria-label="お気に入りをGoogleマップで巡回">🗺 お気に入りをマップで巡回</button> <button type="button" class="fav-btn" data-fav-print aria-label="お気に入りリストを印刷">🖨 リストを印刷</button>';
    favList.insertAdjacentElement("afterend",row);
    function favs(){try{var v=JSON.parse(localStorage.getItem("furugiya_favorites_v1")||"[]");return Array.isArray(v)?v:[]}catch(e){return[]}}
    row.querySelector("[data-fav-route]").addEventListener("click",function(){
      var list=favs();
      if(!list.length){alert("お気に入りがまだありません。店舗カードの「☆ お気に入りに保存」を押してください。");return}
      var q=list.slice(0,10).map(function(x){return encodeURIComponent((x.name||"")+" "+(x.sub||""))}).join("/");
      window.open("https://www.google.com/maps/dir/"+q,"_blank","noopener");
    });
    row.querySelector("[data-fav-print]").addEventListener("click",function(){
      var list=favs();
      if(!list.length){alert("お気に入りがまだありません。");return}
      var w=window.open("","_blank");
      if(!w)return;
      w.document.write("<title>お気に入り古着屋リスト</title><h1>お気に入り古着屋リスト</h1><ol>"+
        list.map(function(x){return "<li><strong>"+esc(x.name)+"</strong>"+(x.sub?"（"+esc(x.sub)+"）":"")+"<br>"+esc(location.origin+(x.url||""))+"</li>"}).join("")+
        "</ol><p>古着屋データベース https://furugiya-db.com/</p>");
      w.document.close();w.focus();w.print();
    });
  }
  /* aria-label補完 */
  document.querySelectorAll("button:not([aria-label])").forEach(function(b){
    var t=(b.textContent||"").trim();if(t)b.setAttribute("aria-label",t.slice(0,40));
  });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
/* 文字サイズ切替・トップへ戻る */
(function(){
"use strict";
function applySize(big){document.documentElement.style.fontSize=big?"112.5%":"";}
try{applySize(localStorage.getItem("furugiya_bigtext")==="1")}catch(e){}
function init(){
  if(document.querySelector("[data-bigtext]"))return;
  var wrap=document.createElement("div");
  wrap.style.cssText="position:fixed;right:12px;bottom:12px;z-index:9999;display:flex;flex-direction:column;gap:8px";
  wrap.innerHTML='<button type="button" data-bigtext aria-label="文字サイズを切り替える" style="padding:9px 14px;border-radius:999px;border:1.5px dashed #2E4A68;background:#FFFBEC;color:#223850;font-weight:800;cursor:pointer;font-family:inherit;box-shadow:0 4px 14px rgba(34,56,80,.25)">文字 大</button><button type="button" data-totop aria-label="トップへ戻る" style="padding:9px 14px;border-radius:999px;border:1.5px solid #2E4A68;background:#2E4A68;color:#FFF6DE;font-weight:800;cursor:pointer;font-family:inherit;box-shadow:0 4px 14px rgba(34,56,80,.25)">↑ トップ</button>';
  document.body.appendChild(wrap);
  var btn=wrap.querySelector("[data-bigtext]");
  function label(){var big=false;try{big=localStorage.getItem("furugiya_bigtext")==="1"}catch(e){}btn.textContent=big?"文字 標準":"文字 大";btn.setAttribute("aria-pressed",big?"true":"false")}
  label();
  btn.addEventListener("click",function(){
    var big=false;try{big=localStorage.getItem("furugiya_bigtext")==="1";localStorage.setItem("furugiya_bigtext",big?"0":"1")}catch(e){}
    applySize(!big);label();
  });
  wrap.querySelector("[data-totop]").addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"})});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();


/* コラム目次・読了時間 */
(function(){
"use strict";
function init(){
  if(!/\/column\/[^/]+\.html$/.test(location.pathname))return;
  if(document.querySelector(".col-toc"))return;
  var main=document.querySelector("main")||document.body;
  var h1=main.querySelector("h1");if(!h1)return;
  var heads=Array.prototype.filter.call(main.querySelectorAll("h2"),function(h){
    var t=(h.textContent||"").trim();
    return t&&!/関連コラム|次に読む|このテーマの店を探す|このページをシェア/.test(t);
  });
  var text=(main.textContent||"").replace(/\s+/g,"");
  var mins=Math.max(1,Math.round(text.length/500));
  var box=document.createElement("nav");
  box.className="col-toc";box.setAttribute("aria-label","目次");
  box.style.cssText="margin:18px 0;padding:16px 18px;background:#fffdf7;border:1px dashed #C9A86A;border-radius:16px;line-height:2";
  var html='<p style="margin:0 0 6px;font-weight:800;color:#223850">目次（読了目安 約'+mins+'分）</p>';
  if(heads.length>=2){
    html+='<ol style="margin:0;padding-left:1.4em">'+heads.map(function(h,i){
      if(!h.id)h.id="sec-"+(i+1);
      var a=document.createElement("a");a.href="#"+h.id;a.textContent=(h.textContent||"").trim();
      return "<li>"+a.outerHTML+"</li>";
    }).join("")+"</ol>";
  }
  box.innerHTML=html;
  h1.insertAdjacentElement("afterend",box);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

;(function(){var s=document.createElement('style');s.id='mobile-fix-20270101';s.textContent="@media(max-width:640px){*,*::before,*::after{box-sizing:border-box}html,body{overflow-x:clip;max-width:100%}body{padding-bottom:88px}main,.wrap,.container{max-width:100%!important}img,svg,video{max-width:100%}table{display:block;overflow-x:auto}.cards,.grid,.area-cards{grid-template-columns:1fr!important}.card,article{min-width:0;max-width:100%}a[href=\"/route-map.html\"],a[href$=\"route-map.html\"]{left:10px!important;bottom:10px!important;padding:9px 13px!important;font-size:13px!important;max-width:52vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}\n";document.head.appendChild(s);})();

;(function(){function f(){if(innerWidth>640)return;document.querySelectorAll('a,button').forEach(function(e){var t=e.textContent||'';if(t.indexOf('回る順番マップ')>=0){e.style.setProperty('padding','8px 12px','important');e.style.setProperty('font-size','13px','important');e.style.setProperty('bottom','10px','important');e.style.setProperty('left','10px','important')}if(t.indexOf('文字')>=0&&t.length<8){e.style.setProperty('padding','6px 12px','important');e.style.setProperty('font-size','13px','important')}if(t.indexOf('トップ')>=0&&t.length<8){e.style.setProperty('padding','8px 14px','important');e.style.setProperty('font-size','13px','important');e.style.setProperty('bottom','10px','important');e.style.setProperty('right','10px','important')}})}addEventListener('load',f);setTimeout(f,800)})();/*mobile-fix2*/

;(function(){function f(){document.querySelectorAll('.map-scroll').forEach(function(e){e.scrollLeft=0})}addEventListener('load',f);setTimeout(f,300);setTimeout(f,1200)})();/*mobile-fix3*/
