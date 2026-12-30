/* ジョーダンシリーズ 店側紐づけ（取扱い店）共通部品
   使い方: コラムページ末尾に
   <script src="../assets/jordan-shop-link.js" data-jordan-target="1" data-jordan-label="エアジョーダン1" defer></script>
   全体解説は data-jordan-target="series" data-jordan-label="ジョーダンシリーズ"
   ログインは OOTD（wear.html）の会員トークン（localStorage wearMember.authToken）を共用。 */
(function () {
  'use strict';
  var script = document.currentScript;
  var target = (script && script.getAttribute('data-jordan-target')) || '';
  var label = (script && script.getAttribute('data-jordan-label')) || 'ジョーダンシリーズ';
  if (!target) {
    var m = location.pathname.match(/air-jordan-(series|\d+)\.html/);
    if (m) target = m[1];
  }
  if (!target) return;
  var API = 'https://furugiya-wear-api.communicationsolutions.workers.dev/wear-api';
  var member = null;
  try { member = JSON.parse(localStorage.getItem('wearMember') || 'null'); } catch (e) { member = null; }
  var token = member && member.authToken ? member.authToken : '';

  var css = ''
    + '.jsl{margin:2.2em 0;padding:20px 18px;background:#fffdf6;border:1.5px dashed #c9a227;border-radius:14px}'
    + '.jsl h2{margin:0 0 6px;font-size:1.25em}'
    + '.jsl-lead{margin:0 0 14px;font-size:.92em;line-height:1.7}'
    + '.jsl-cards{display:grid;gap:12px}'
    + '.jsl-card{background:#fff;border:1px solid #e4d9bd;border-radius:12px;padding:14px 16px}'
    + '.jsl-badge{display:inline-block;background:#b3352c;color:#fff;font-size:.72em;font-weight:700;padding:2px 9px;border-radius:999px;margin-bottom:6px}'
    + '.jsl-name{font-weight:800;font-size:1.05em;line-height:1.4}'
    + '.jsl-meta{font-size:.85em;color:#5b5340;margin:2px 0}'
    + '.jsl-note{font-size:.92em;margin:6px 0;line-height:1.6}'
    + '.jsl-by{font-size:.78em;color:#8a7f63}'
    + '.jsl-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}'
    + '.jsl-btn{display:inline-block;padding:9px 16px;border-radius:999px;font-size:.88em;font-weight:700;text-decoration:none;cursor:pointer;border:1.5px solid #2d4f3e;background:#2d4f3e;color:#fffdf6}'
    + '.jsl-btn.sub{background:#fffdf6;color:#2d4f3e}'
    + '.jsl-btn.del{background:#fff;color:#b3352c;border-color:#b3352c;padding:6px 12px;font-size:.8em}'
    + '.jsl-empty{font-size:.92em;color:#5b5340;margin:0 0 14px}'
    + '.jsl-add{margin-top:16px}'
    + '.jsl-auth{font-size:.85em;line-height:1.7;color:#5b5340;margin:10px 0 0}'
    + '.jsl-auth a{color:#2d4f3e;font-weight:700}'
    + '.jsl-modal{position:fixed;inset:0;background:rgba(20,26,20,.55);z-index:9999;display:flex;align-items:flex-end;justify-content:center}'
    + '.jsl-modal[hidden]{display:none}'
    + '.jsl-sheet{background:#fffdf6;width:100%;max-width:560px;max-height:88vh;overflow:auto;border-radius:18px 18px 0 0;padding:22px 20px 28px;box-sizing:border-box}'
    + '@media(min-width:640px){.jsl-modal{align-items:center}.jsl-sheet{border-radius:18px}}'
    + '.jsl-sheet h3{margin:0 0 8px;font-size:1.15em}'
    + '.jsl-sheet p{font-size:.9em;line-height:1.7}'
    + '.jsl-sheet label{display:block;font-size:.85em;font-weight:700;margin:14px 0 6px}'
    + '.jsl-sheet input[type=text],.jsl-sheet input[type=search]{width:100%;box-sizing:border-box;padding:11px 12px;border:1.5px solid #cbbd93;border-radius:10px;font-size:1em;background:#fff}'
    + '.jsl-results{display:grid;gap:8px;margin-top:10px;max-height:240px;overflow:auto}'
    + '.jsl-result{text-align:left;background:#fff;border:1.5px solid #e4d9bd;border-radius:10px;padding:10px 12px;cursor:pointer;font-size:.92em;line-height:1.5}'
    + '.jsl-result.sel{border-color:#2d4f3e;background:#f0f5ee}'
    + '.jsl-result small{color:#5b5340}'
    + '.jsl-check{display:flex;gap:8px;align-items:flex-start;font-size:.9em;margin:16px 0;line-height:1.6}'
    + '.jsl-check input{margin-top:3px;width:18px;height:18px}'
    + '.jsl-err{color:#b3352c;font-size:.88em;font-weight:700;min-height:1.4em}'
    + '.jsl-row{display:flex;gap:10px;margin-top:14px;flex-wrap:wrap}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function api(path, opt) {
    opt = opt || {};
    var h = { 'content-type': 'application/json' };
    if (token) h['authorization'] = 'Bearer ' + token;
    return fetch(API + path, Object.assign({}, opt, { headers: h })).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) { var e = new Error(r.status); e.status = r.status; e.data = d; throw e; }
        return d;
      });
    });
  }

  var section = document.createElement('section');
  section.className = 'jsl';
  section.id = 'jordan-shop-links';
  section.innerHTML = '<h2>取扱い店</h2>'
    + '<p class="jsl-lead">' + esc(label) + 'を取り扱う古着屋として、店側から申告のあったお店です。在庫状況は変わるため、来店前に各店舗の最新情報をご確認ください。</p>'
    + '<div class="jsl-cards"><p class="jsl-empty">読み込み中…</p></div>'
    + '<div class="jsl-add"><button type="button" class="jsl-btn" id="jsl-open">🏪 店側として紐づける</button>'
    + '<p class="jsl-auth">紐づけには会員登録（無料）が必要です。登録はニックネーム・男女・世代・メールアドレス・パスワードだけです。メールアドレスは公開されません。荒らし・なりすまし防止のため、ログインした会員だけが紐づけできます。<a href="../wear.html" target="_blank" rel="noopener">OOTDでログイン／登録する →</a></p></div>';

  function place() {
    var heads = document.querySelectorAll('article h2, main h2');
    for (var i = 0; i < heads.length; i++) {
      if (heads[i].textContent.trim() === '関連コラム') {
        heads[i].parentNode.insertBefore(section, heads[i]);
        return;
      }
    }
    var back = document.querySelector('a.back');
    if (back && back.parentNode) back.parentNode.insertBefore(section, back);
    else document.body.appendChild(section);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', place);
  else place();

  var cardsEl = section.querySelector('.jsl-cards');
  function render(links) {
    if (!links.length) {
      cardsEl.innerHTML = '<p class="jsl-empty">まだ取扱い店の申告はありません。' + esc(label) + 'を扱うお店の方は、下のボタンから紐づけできます。</p>';
      return;
    }
    cardsEl.innerHTML = links.map(function (l) {
      var maps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(l.shopName + ' ' + (l.address || ''));
      return '<div class="jsl-card">'
        + '<span class="jsl-badge">店側申告</span>'
        + '<div class="jsl-name">' + esc(l.shopName) + '</div>'
        + '<div class="jsl-meta">' + esc(l.pref) + '／' + esc(l.area) + (l.address ? '・' + esc(l.address) : '') + '</div>'
        + (l.note ? '<p class="jsl-note">' + esc(l.note) + '</p>' : '')
        + '<div class="jsl-by">' + esc(l.nickname || '') + ' さんの申告</div>'
        + '<div class="jsl-actions"><a class="jsl-btn" href="../' + esc(l.page) + '">店舗ページを見る →</a>'
        + '<a class="jsl-btn sub" href="' + maps + '" target="_blank" rel="noopener">Googleマップで開く</a>'
        + (l.mine ? '<button type="button" class="jsl-btn del" data-del="' + esc(l.id) + '">紐づけを外す</button>' : '')
        + '</div></div>';
    }).join('');
    cardsEl.querySelectorAll('[data-del]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!confirm('この紐づけを外しますか？')) return;
        api('/jordan-shop-links/' + b.getAttribute('data-del'), { method: 'DELETE', body: '{}' })
          .then(load).catch(function () { alert('外せませんでした。時間をおいてお試しください。'); });
      });
    });
  }
  function load() {
    api('/jordan-shop-links?target=' + encodeURIComponent(target))
      .then(function (d) { render(d.links || []); })
      .catch(function () { cardsEl.innerHTML = '<p class="jsl-empty">取扱い店を読み込めませんでした。</p>'; });
  }
  load();

  /* ---- 紐づけモーダル ---- */
  var modal = document.createElement('div');
  modal.className = 'jsl-modal';
  modal.hidden = true;
  document.body.appendChild(modal);
  var shopsPromise = null;
  var selected = null;

  function closeModal() { modal.hidden = true; modal.innerHTML = ''; }
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });

  function openModal() {
    selected = null;
    if (!token) {
      modal.innerHTML = '<div class="jsl-sheet"><h3>店側として紐づける</h3>'
        + '<p>紐づけには会員登録（無料）が必要です。OOTD（FURUGI TODAY\'S OOTD）の会員アカウントがそのまま使えます。</p>'
        + '<p>登録はニックネーム・男女・世代・メールアドレス・パスワードだけです。メールアドレスは公開されません。荒らし・なりすまし防止のため、ログインした会員だけが紐づけできます。</p>'
        + '<p>ログイン／登録が終わったら、このページに戻ってきて、もう一度「店側として紐づける」を押してください。</p>'
        + '<div class="jsl-row"><a class="jsl-btn" href="../wear.html" target="_blank" rel="noopener">OOTDでログイン／登録する</a>'
        + '<button type="button" class="jsl-btn sub" id="jsl-close">閉じる</button></div></div>';
      modal.hidden = false;
      modal.querySelector('#jsl-close').addEventListener('click', closeModal);
      return;
    }
    modal.innerHTML = '<div class="jsl-sheet"><h3>' + esc(label) + 'の取扱い店として紐づける</h3>'
      + '<p>' + esc(member && member.nickname ? member.nickname + ' さんとして' : '') + '申告します。表示には「店側申告」バッジが付きます。</p>'
      + '<label for="jsl-q">店名・エリアで検索して、掲載店から選んでください</label>'
      + '<input type="search" id="jsl-q" placeholder="例：下北沢、店名の一部" autocomplete="off">'
      + '<div class="jsl-results" id="jsl-results"><p class="jsl-empty">検索ワードを入力してください。</p></div>'
      + '<label for="jsl-note">ひとこと（任意・80文字まで）</label>'
      + '<input type="text" id="jsl-note" maxlength="80" placeholder="例：在庫あり、レトロ中心に取り扱っています">'
      + '<label class="jsl-check"><input type="checkbox" id="jsl-declared"><span>私はこの店の関係者です</span></label>'
      + '<p class="jsl-err" id="jsl-err"></p>'
      + '<div class="jsl-row"><button type="button" class="jsl-btn" id="jsl-submit">紐づける</button>'
      + '<button type="button" class="jsl-btn sub" id="jsl-close">閉じる</button></div></div>';
    modal.hidden = false;
    modal.querySelector('#jsl-close').addEventListener('click', closeModal);
    var q = modal.querySelector('#jsl-q');
    var results = modal.querySelector('#jsl-results');
    var err = modal.querySelector('#jsl-err');
    if (!shopsPromise) shopsPromise = fetch('../assets/wear-shops.json').then(function (r) { return r.json(); });
    q.addEventListener('input', function () {
      var kw = q.value.trim().toLowerCase();
      if (!kw) { results.innerHTML = '<p class="jsl-empty">検索ワードを入力してください。</p>'; return; }
      shopsPromise.then(function (shops) {
        var hits = shops.filter(function (s) {
          return (s[0] + ' ' + s[1] + ' ' + s[2]).toLowerCase().indexOf(kw) >= 0;
        }).slice(0, 20);
        if (!hits.length) { results.innerHTML = '<p class="jsl-empty">該当する掲載店がありません。</p>'; return; }
        results.innerHTML = hits.map(function (s, i) {
          return '<button type="button" class="jsl-result" data-i="' + i + '">' + esc(s[0])
            + '<br><small>' + esc(s[1]) + '／' + esc(s[2]) + (s[3] ? '・' + esc(s[3]) : '') + '</small></button>';
        }).join('');
        results.querySelectorAll('.jsl-result').forEach(function (b) {
          b.addEventListener('click', function () {
            selected = hits[Number(b.getAttribute('data-i'))];
            results.querySelectorAll('.jsl-result').forEach(function (x) { x.classList.remove('sel'); });
            b.classList.add('sel');
            err.textContent = '';
          });
        });
      }).catch(function () { results.innerHTML = '<p class="jsl-empty">店舗一覧を読み込めませんでした。</p>'; });
    });
    modal.querySelector('#jsl-submit').addEventListener('click', function () {
      if (!selected) { err.textContent = '掲載店からお店を選んでください。'; return; }
      if (!modal.querySelector('#jsl-declared').checked) { err.textContent = '「私はこの店の関係者です」にチェックしてください。'; return; }
      var btn = modal.querySelector('#jsl-submit');
      btn.disabled = true;
      api('/jordan-shop-links', {
        method: 'POST',
        body: JSON.stringify({
          target: target,
          declared: true,
          note: modal.querySelector('#jsl-note').value.trim().slice(0, 80),
          shop: { name: selected[0], pref: selected[1], area: selected[2], address: selected[3], page: selected[4] }
        })
      }).then(function () {
        closeModal();
        load();
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }).catch(function (e) {
        btn.disabled = false;
        if (e.status === 401) err.textContent = 'ログインの有効期限が切れています。OOTDで再ログインしてください。';
        else if (e.status === 409) err.textContent = 'このお店はすでに紐づけ済みです。';
        else if (e.status === 429) err.textContent = '短時間に操作が集中しています。少し待ってお試しください。';
        else err.textContent = '送信できませんでした。時間をおいてお試しください。';
      });
    });
    q.focus();
  }
  section.querySelector('#jsl-open').addEventListener('click', openModal);
})();
