/* 古着屋データベース コラム読了スタンプ */
(function(){
"use strict";
var SLUGS=["aloha-shirt", "amekaji", "band-tee", "beginner", "boa-jacket", "brands", "care", "cargo-pants", "champion-tags", "chino-pants", "corduroy-pants", "coverall", "dating", "deadstock", "denim", "denim-jacket", "down-jacket", "duffle-coat", "euro", "flannel-shirt", "flight-jacket", "furugi-joshi", "hunting-jacket", "knit", "leather", "levis-tags", "manners", "military", "mods-coat", "mountain-parka", "new-year-shopping", "online-shopping", "overall", "price", "repair", "route-harajuku", "route-koenji", "route-nakameguro", "route-osu", "route-shimokitazawa", "sell-tips", "shopping-outfit", "single-stitch", "size-notation", "sizing", "sukajan", "sweat", "track-jacket", "tshirt-print", "varsity-jacket", "vintage-fukubukuro", "vintage-gift", "vintage-sale-timing", "vintage-storage", "winter", "work-jacket", "work-shirt", "air-jordan-1", "air-jordan-2", "air-jordan-3", "air-jordan-4", "air-jordan-5", "air-jordan-6", "air-jordan-series", "air-jordan-23", "route-nakazakicho", "machida-osusume", "kochi-osusume", "takamatsu-osusume", "furugiya-hitori", "fukui-osusume", "tokushima-osusume", "wool-moth", "harajuku-osusume", "harajuku-yasui", "harajuku-ladies", "harajuku-mens", "harajuku-vintage", "harajuku-beginner", "amerikamura-osusume", "amerikamura-yasui", "amerikamura-ladies", "amerikamura-beginner", "osu-osusume", "osu-yasui", "osu-beginner", "koenji-yasui", "koenji-ladies", "koenji-mens", "koenji-vintage", "koenji-beginner", "shimokitazawa-yasui", "shimokitazawa-ladies", "shimokitazawa-mens", "shimokitazawa-vintage", "shimokitazawa-beginner", "furugiya-osusume", "shimokitazawa-osusume", "koenji-osusume", "osaka-osusume", "yokohama-osusume", "furugiya-chikaku", "meguri-budget", "shimokitazawa-vs-koenji", "harajuku-vs-shimokitazawa", "americamura-vs-horie", "furugiya-map-guide", "furugi-yasui", "mens-furugi", "spring-summer", "student-budget", "furugi-travel", "route-amerikamura", "route-yokohama", "route-kyoto", "route-daimyo", "brand-bag-serial", "chloe-serial", "hermes-kokuin", "chanel-matrasse-serial", "gucci-serial", "ladies-brand-bag", "prada-serial", "balenciaga-serial", "saint-laurent-serial", "bottega-veneta-serial", "loewe-serial", "cartier-serial", "omega-serial", "chanel-matrasse-model", "vintage-brand-dating", "vintage-brand-value", "brand-history-guide", "brand-used-price-guide", "brand-authenticity-check", "chrome-hearts-guide", "carhartt-dating", "comme-des-garcons-guide", "era-guide-70s-90s-y2k", "euro-work-guide", "furugi-nioi", "furugi-sell-high", "furugi-shimi-yobare", "furugi-shrink", "issey-miyake-guide", "kaitori-shop-erabikata", "kapital-guide", "ladies-size-conversion", "leather-jacket-mold", "mens-jissun-size", "mercari-furugi-urenai", "military-surplus-guide", "number-nine-guide", "patagonia-tags", "ralph-lauren-tags", "stussy-tags", "supreme-authenticity", "undercover-guide", "yohji-yamamoto-guide", "boucheron-serial", "bvlgari-serial", "tiffany-serial", "van-cleef-arpels-serial", "burberry-tags", "coach-serial", "furla-serial", "miumiu-serial", "breitling-serial", "grand-seiko-serial", "tag-heuer-serial", "tudor-serial", "bape-tags", "goros-authenticity", "human-made-tags", "hysteric-glamour-tags", "louis-vuitton-date-code", "rolex-serial", "dior-serial", "celine-serial", "fendi-serial", "brand-watch-sell", "brand-bag-sell", "hermes-birkin-kelly", "rolex-daytona-submariner", "cartier-tank-love", "vca-alhambra", "chanel-models-guide", "furugi-condition-check", "furugiya-meguri-tips", "mercari-furugi-buy", "reuse-chain-guide", "furugi-shobun", "military-jacket-n3b", "riders-jacket-guide", "levis-501-dating", "denim-buying-guide", "tshirt-buying-guide", "jacket-buying-guide", "shirt-buying-guide", "ladies-buying-guide", "brand-bag-buying-guide", "vintage-watch-buying-guide", "budget-3000-guide", "budget-10000-guide", "fitting-size-guide", "seasonal-buying-guide", "price-reading-guide"];
var TOTAL=SLUGS.length;
var KEY="furugiya-column-read-v1";
function load(){try{var v=JSON.parse(localStorage.getItem(KEY)||"[]");if(!Array.isArray(v))return[];return v.filter(function(s){return SLUGS.indexOf(s)>=0;});}catch(e){return[];}}
function save(list){try{localStorage.setItem(KEY,JSON.stringify(list));}catch(e){}}
function slugFromPath(path){var m=String(path||"").match(/\/column\/([a-z0-9-]+)\.html(?:[?#].*)?$/);return m&&SLUGS.indexOf(m[1])>=0?m[1]:null;}
function slugFromHref(href){var m=String(href||"").match(/(?:^|\/)column\/([a-z0-9-]+)\.html(?:[?#].*)?$/);return m&&SLUGS.indexOf(m[1])>=0?m[1]:null;}
var read=load();
var current=slugFromPath(location.pathname);
var isNew=false;
if(current&&read.indexOf(current)<0){read.push(current);save(read);isNew=true;}
function injectCSS(){
 if(document.getElementById("column-stamp-style"))return;
 var s=document.createElement("style");s.id="column-stamp-style";
 s.textContent=[
 ".cs-progress{position:relative;background:#FAF9F6;border:2px dashed #C9A227;border-radius:14px;padding:14px 16px;margin:14px 0 18px;color:#1F1F1F;box-shadow:0 4px 14px rgba(31,31,31,.08)}",
 ".cs-progress .cs-tag{display:inline-block;background:#2D4F3E;color:#FAF9F6;font-size:.72rem;font-weight:700;letter-spacing:.12em;padding:3px 10px;border-radius:999px;margin-bottom:6px}",
 ".cs-progress .cs-count{font-size:1.05rem;font-weight:800;color:#2D4F3E}",
 ".cs-bar{height:12px;background:#E5E2DC;border-radius:999px;overflow:hidden;margin:8px 0 6px;border:1px solid #d8d2c4}",
 ".cs-bar i{display:block;height:100%;background:repeating-linear-gradient(45deg,#2D4F3E 0 10px,#3a6a52 10px 20px);border-radius:999px;transition:width .6s ease}",
 ".cs-progress .cs-note{font-size:.82rem;color:#595959;margin:0}",
 ".cs-reset{position:absolute;top:12px;right:12px;background:none;border:1px solid #C9A227;color:#595959;border-radius:999px;font-size:.72rem;padding:5px 10px;cursor:pointer;min-height:32px}",
 ".cs-complete{background:linear-gradient(135deg,#FFF7D6,#FAF9F6);border-color:#B4552D;text-align:center}",
 ".cs-complete .cs-count{color:#B4552D;font-size:1.25rem}",
 ".cs-stars{font-size:1.1rem;letter-spacing:.35em;color:#C9A227;animation:cs-pop .8s ease both}",
 ".cs-card{position:relative}",
 ".cs-stamp{position:absolute;top:10px;right:10px;z-index:5;width:64px;height:64px;border:3px solid #B4552D;border-radius:50%;color:#B4552D;background:rgba(250,249,246,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;font-size:.82rem;line-height:1.15;transform:rotate(-12deg);pointer-events:none;box-shadow:inset 0 0 0 2px rgba(250,249,246,.9),inset 0 0 0 4px rgba(180,85,45,.35);animation:cs-pop .45s ease both}",
 ".cs-stamp small{font-size:.62rem;letter-spacing:.18em}",
 ".cs-banner{display:flex;align-items:center;gap:12px;background:#FAF9F6;border:2px dashed #C9A227;border-radius:14px;padding:10px 14px;margin:14px 0;color:#1F1F1F}",
 ".cs-banner .cs-stamp{position:static;flex:0 0 auto;width:56px;height:56px;font-size:.76rem}",
 ".cs-banner p{margin:0;font-size:.9rem}",
 ".cs-banner a{color:#2D4F3E;font-weight:700}",
 "@keyframes cs-pop{0%{transform:scale(1.6) rotate(-24deg);opacity:0}60%{transform:scale(.92) rotate(-10deg);opacity:1}100%{transform:scale(1) rotate(-12deg);opacity:1}}",
 ".cs-complete .cs-stars{animation-name:cs-twinkle}",
 "@keyframes cs-twinkle{0%,100%{opacity:.55;transform:scale(1)}50%{opacity:1;transform:scale(1.08)}}",
 "@media(max-width:640px){.cs-stamp{width:56px;height:56px;font-size:.76rem}.cs-progress{padding:12px 14px}.cs-reset{top:10px;right:10px}}",
 "@media(prefers-reduced-motion:reduce){.cs-stamp,.cs-stars{animation:none}.cs-bar i{transition:none}}"
 ].join("\n");
 document.head.appendChild(s);
}
function stampEl(){var d=document.createElement("span");d.className="cs-stamp";d.setAttribute("aria-label","読了済み");d.innerHTML="<small>READ</small>読了 ✓";return d;}
function progressHTML(){
 var n=read.length,pct=TOTAL?Math.round(n/TOTAL*100):0;
 if(n>=TOTAL)return '<div class="cs-stars" aria-hidden="true">★★★★★</div><span class="cs-tag">✦ STAMP COMPLETE</span><div class="cs-count">コンプリート！全'+TOTAL+'本読了 🎉</div><div class="cs-bar"><i style="width:100%"></i></div><p class="cs-note">古着コラムを全部読みました。おめでとうございます！</p>';
 return '<span class="cs-tag">✦ 読了スタンプ</span><div class="cs-count">'+TOTAL+'本中 '+n+'本 読了</div><div class="cs-bar" role="progressbar" aria-valuenow="'+n+'" aria-valuemin="0" aria-valuemax="'+TOTAL+'"><i style="width:'+pct+'%"></i></div><p class="cs-note">'+(n===0?'コラムを開くとスタンプがたまります。':('あと'+(TOTAL-n)+'本でコンプリート！'))+'</p>';
}
function addProgress(anchor,before){
 if(!anchor||document.querySelector(".cs-progress"))return;
 var box=document.createElement("div");
 box.className="cs-progress"+(read.length>=TOTAL?" cs-complete":"");
 box.innerHTML=progressHTML()+'<button type="button" class="cs-reset">リセット</button>';
 box.querySelector(".cs-reset").addEventListener("click",function(){if(confirm("読了スタンプをリセットしますか？")){read=[];save(read);location.reload();}});
 if(before&&anchor.parentNode)anchor.parentNode.insertBefore(box,anchor);else anchor.appendChild(box);
}
function stampCards(root){
 if(!root)return;
 var cards=root.querySelectorAll("article");
 Array.prototype.forEach.call(cards,function(card){
  if(card.querySelector(":scope > .cs-stamp"))return;
  var links=card.querySelectorAll("a[href]"),slug=null;
  for(var i=0;i<links.length;i++){slug=slugFromHref(links[i].getAttribute("href"));if(slug)break;}
  if(slug&&read.indexOf(slug)>=0){card.classList.add("cs-card");card.appendChild(stampEl());}
 });
}
function init(){
 injectCSS();
 if(current){
  var h1=document.querySelector("h1");
  if(h1&&!document.querySelector(".cs-banner")){
   var b=document.createElement("div");b.className="cs-banner";
   b.appendChild(stampEl());
   var p=document.createElement("p");
   p.innerHTML=(isNew?"読了スタンプを押しました！":"読了済みのコラムです。")+" <strong>"+TOTAL+"本中 "+read.length+"本 読了</strong>"+(read.length>=TOTAL?" 🎉 コンプリート！":"")+'<br><a href="../column.html">コラム一覧でスタンプを見る →</a>';
   b.appendChild(p);
   h1.parentNode.insertBefore(b,h1.nextSibling);
  }
  return;
 }
 var cards=document.querySelector(".cards");
 if(cards&&/column\.html$/.test(location.pathname)){addProgress(cards,true);stampCards(cards);return;}
 var grid=document.getElementById("column3Grid");
 if(grid){
  var lead=document.querySelector(".column3-lead");
  addProgress(lead||grid,!!lead);
  // progress box should sit after lead, before grid: move if needed
  var box=document.querySelector(".cs-progress");
  if(box&&grid.parentNode&&box.nextSibling!==grid)grid.parentNode.insertBefore(box,grid);
  stampCards(grid);
  if(window.MutationObserver){new MutationObserver(function(){stampCards(grid);}).observe(grid,{childList:true});}
 }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
window.__columnStamp={slugs:SLUGS,total:TOTAL,slugFromPath:slugFromPath,slugFromHref:slugFromHref,getRead:function(){return read.slice();}};
})();
