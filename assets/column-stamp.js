/* 古着屋データベース コラム読了スタンプ */
(function(){
"use strict";
var SLUGS=["air-jordan-1", "air-jordan-2", "air-jordan-23", "air-jordan-3", "air-jordan-4", "air-jordan-5", "air-jordan-6", "air-jordan-7", "air-jordan-8", "air-jordan-9", "air-jordan-series", "akita-recommend", "aloha-shirt", "amekaji", "americamura-vs-horie", "amerikamura-beginner", "amerikamura-ladies", "amerikamura-osusume", "amerikamura-recommend", "amerikamura-yasui", "aomori-hachinohe-recommend", "aomori-hirosaki-recommend", "aomori-recommend", "asagaya-recommend", "asakusa-recommend", "balenciaga-serial", "band-tee", "bape-tags", "beginner", "boa-jacket", "bottega-veneta-serial", "boucheron-serial", "brand-authenticity-check", "brand-bag-buying-guide", "brand-bag-sell", "brand-bag-serial", "brand-history-guide", "brand-used-price-guide", "brand-watch-sell", "brands", "breitling-serial", "budget-10000-guide", "budget-3000-guide", "burberry-tags", "bvlgari-serial", "care", "cargo-pants", "carhartt-dating", "cartier-serial", "cartier-tank-love", "celine-serial", "champion-tags", "chanel-matrasse-model", "chanel-matrasse-serial", "chanel-models-guide", "chiba-funabashi-recommend", "chiba-kashiwa-recommend", "chiba-kisarazu-recommend", "chiba-matsudo-recommend", "chiba-recommend", "chino-pants", "chloe-serial", "chrome-hearts-guide", "coach-serial", "comme-des-garcons-guide", "corduroy-pants", "coverall", "daikanyama-recommend", "daimyo-recommend", "dating", "deadstock", "denim", "denim-buying-guide", "denim-jacket", "dior-serial", "down-jacket", "duffle-coat", "era-guide-70s-90s-y2k", "euro", "euro-work-guide", "fendi-serial", "fitting-size-guide", "flannel-shirt", "flight-jacket", "fujisawa-recommend", "fukui-osusume", "fukui-recommend", "fukuoka-imaizumi-recommend", "fukushima-iwaki-recommend", "fukushima-koriyama-recommend", "fukushima-recommend", "furla-serial", "furugi-condition-check", "furugi-joshi", "furugi-nioi", "furugi-sell-high", "furugi-shimi-yobare", "furugi-shobun", "furugi-shrink", "furugi-travel", "furugi-yasui", "furugiya-chikaku", "furugiya-hitori", "furugiya-map-guide", "furugiya-meguri-tips", "furugiya-osusume", "gakugeidaigaku-recommend", "gifu-recommend", "goros-authenticity", "grand-seiko-serial", "gucci-serial", "gunma-kiryu-recommend", "gunma-maebashi-recommend", "gunma-takasaki-recommend", "hachioji-recommend", "harajuku-beginner", "harajuku-ladies", "harajuku-mens", "harajuku-osusume", "harajuku-recommend", "harajuku-vintage", "harajuku-vs-shimokitazawa", "harajuku-yasui", "hermes-birkin-kelly", "hermes-kokuin", "himeji-recommend", "hiratsuka-recommend", "hiroshima-onomichi-recommend", "hiroshima-recommend", "hokkaido-asahikawa-recommend", "hokkaido-hakodate-recommend", "human-made-tags", "hunting-jacket", "hysteric-glamour-tags", "ibaraki-tsukuba-recommend", "ikebukuro-recommend", "issey-miyake-guide", "iwate-hanamaki-recommend", "iwate-oshu-recommend", "jacket-buying-guide", "kagoshima-recommend", "kaitori-shop-erabikata", "kamakura-hase-recommend", "kamakura-recommend", "kanagawa-honatsugi-recommend", "kanagawa-motosumiyoshi-recommend", "kanagawa-odawara-recommend", "kanagawa-zushi-recommend", "kanazawa-katamachi-recommend", "kanazawa-satomimachi-recommend", "kanazawa-tatemachi-recommend", "kapital-guide", "kawasaki-recommend", "kichijoji-recommend", "kitasenju-recommend", "kiyosumishirakawa-recommend", "knit", "kobe-motomachi-recommend", "kobe-tor-west-recommend", "kochi-osusume", "kochi-recommend", "koenji-beginner", "koenji-ladies", "koenji-mens", "koenji-osusume", "koenji-recommend", "koenji-vintage", "koenji-yasui", "kofu-recommend", "kumamoto-recommend", "kyoto-gokomachi-recommend", "kyoto-kawaramachi-recommend", "kyoto-recommend", "kyoto-teramachi-recommend", "ladies-brand-bag", "ladies-buying-guide", "ladies-size-conversion", "leather", "leather-jacket-mold", "levis-501-dating", "levis-tags", "loewe-serial", "louis-vuitton-date-code", "machida-osusume", "machida-recommend", "manners", "matsue-recommend", "matsuyama-recommend", "meguri-budget", "mens-furugi", "mens-jissun-size", "mercari-furugi-buy", "mercari-furugi-urenai", "mie-suzuka-recommend", "mie-tsu-recommend", "mie-yokkaichi-recommend", "military", "military-jacket-n3b", "military-surplus-guide", "mito-recommend", "miumiu-serial", "miyagi-chuo-recommend", "miyagi-furukawa-recommend", "miyazaki-miyakonojo-recommend", "miyazaki-nobeoka-recommend", "miyazaki-recommend", "mods-coat", "morioka-recommend", "mountain-parka", "nagano-matsumoto-recommend", "nagano-recommend", "nagasaki-recommend", "nagasaki-sasebo-recommend", "nagasaki-shianbashi-recommend", "nagoya-sakae-recommend", "nagoya-tsurumai-recommend", "nagoya-yabacho-recommend", "naha-recommend", "nakameguro-recommend", "nakano-recommend", "nakazakicho-recommend", "nara-recommend", "new-year-shopping", "niigata-bandai-recommend", "niigata-furumachi-recommend", "niigata-nagaoka-recommend", "number-nine-guide", "oita-beppu-recommend", "oita-recommend", "okayama-recommend", "omega-serial", "online-shopping", "osaka-horie-recommend", "osaka-osusume", "osaka-shinsaibashi-recommend", "osu-beginner", "osu-osusume", "osu-recommend", "osu-yasui", "overall", "patagonia-tags", "prada-serial", "price", "price-reading-guide", "ralph-lauren-tags", "repair", "reuse-chain-guide", "riders-jacket-guide", "rolex-daytona-submariner", "rolex-serial", "route-amerikamura", "route-daimyo", "route-harajuku", "route-koenji", "route-kyoto", "route-nakameguro", "route-nakazakicho", "route-osu", "route-shimokitazawa", "route-yokohama", "saga-karatsu-recommend", "saga-recommend", "saga-takeo-recommend", "saga-tosu-recommend", "saint-laurent-serial", "saitama-kawagoe-recommend", "saitama-kawaguchi-recommend", "saitama-omiya-recommend", "sangenjaya-recommend", "sapporo-odori-recommend", "sapporo-susukino-recommend", "sapporo-tanukikoji-recommend", "seasonal-buying-guide", "sell-tips", "sendai-ekimae-recommend", "sendai-honcho-recommend", "sendai-recommend", "shibuya-recommend", "shiga-omihachiman-recommend", "shiga-otsu-recommend", "shiga-ritto-recommend", "shimane-izumo-recommend", "shimokitazawa-beginner", "shimokitazawa-ladies", "shimokitazawa-mens", "shimokitazawa-osusume", "shimokitazawa-recommend", "shimokitazawa-vintage", "shimokitazawa-vs-koenji", "shimokitazawa-yasui", "shinjuku-recommend", "shirt-buying-guide", "shizuoka-hamamatsu-recommend", "shizuoka-recommend", "shopping-outfit", "single-stitch", "size-notation", "sizing", "spring-summer", "student-budget", "stussy-tags", "sukajan", "supreme-authenticity", "sweat", "tachikawa-recommend", "tag-heuer-serial", "takamatsu-osusume", "takamatsu-recommend", "tiffany-serial", "tochigi-oyama-recommend", "tochigi-recommend", "tokushima-osusume", "tokushima-recommend", "tottori-recommend", "tottori-yonago-recommend", "toyama-recommend", "track-jacket", "tshirt-buying-guide", "tshirt-print", "tudor-serial", "umeda-recommend", "undercover-guide", "utsunomiya-recommend", "van-cleef-arpels-serial", "varsity-jacket", "vca-alhambra", "vintage-brand-dating", "vintage-brand-value", "vintage-fukubukuro", "vintage-gift", "vintage-sale-timing", "vintage-storage", "vintage-watch-buying-guide", "wakayama-recommend", "winter", "wool-moth", "work-jacket", "work-shirt", "yamagata-recommend", "yamagata-sakata-recommend", "yamagata-tsuruoka-recommend", "yamaguchi-iwakuni-recommend", "yamaguchi-recommend", "yamaguchi-shimonoseki-recommend", "yamaguchi-shunan-recommend", "yamaguchi-ube-recommend", "yohji-yamamoto-guide", "yokohama-hakuraku-recommend", "yokohama-ishikawacho-recommend", "yokohama-motomachi-recommend", "yokohama-osusume", "yokohama-recommend", "yokohama-tsurumi-recommend", "yokosuka-recommend", "yutenji-recommend"];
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
