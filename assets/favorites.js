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
