/* ミライノ工務店 共通スクリプト — 演出は js- クラス / data-* 属性で宣言的に指定する */
(function(){
  'use strict';
  var doc = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- ローディング（初回訪問のトップだけ。1.2秒以内に必ず開ける） ---------- */
  var loading = document.getElementById('loading');
  var seen = false;
  try { seen = sessionStorage.getItem('nk-loaded') === '1'; sessionStorage.setItem('nk-loaded','1'); } catch(e) {}
  var split = document.querySelector('.js-split');
  if (split) {
    var t = split.textContent.trim(); split.textContent = '';
    t.split('').forEach(function(ch, i){ var s = document.createElement('span'); s.textContent = ch; s.style.setProperty('--i', i); split.appendChild(s); });
  }
  var opened = false;
  function openSite(){
    if (opened) return; opened = true;
    if (loading) loading.classList.add('is-done');
    doc.classList.add('is-ready');
  }
  if (!loading || reduce || seen) { doc.classList.add('no-loading'); openSite(); }
  else { setTimeout(openSite, 1100); setTimeout(openSite, 1200); /* 保険 */ }

  /* ---------- キー演出：線画の長さを測って --len に入れる ---------- */
  document.querySelectorAll('.js-draw .ln').forEach(function(p){
    try { p.style.setProperty('--len', Math.ceil(p.getTotalLength()) + 2); } catch(e) {}
  });

  /* ---------- IntersectionObserver 1本で reveal / stagger / count-up を束ねる ---------- */
  var targets = document.querySelectorAll('.reveal,.stagger,.js-count-up');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        if (e.target.classList.contains('js-count-up')) countUp(e.target);
        io.unobserve(e.target);
      });
    }, {rootMargin:'0px 0px -8% 0px', threshold:.12});
    targets.forEach(function(el){ io.observe(el); });
  } else {
    targets.forEach(function(el){ el.classList.add('is-in'); if (el.classList.contains('js-count-up')) el.textContent = el.dataset.to; });
  }

  function countUp(el){
    var to = parseFloat(el.dataset.to || '0'), dur = 1600, start = null;
    var dec = (String(el.dataset.to).split('.')[1] || '').length;
    function fmt(v){ return v.toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
    if (reduce) { el.textContent = fmt(to); return; }
    function step(ts){
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(to * e);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- パララックス：移動 ±5% 上限・transform のみ ---------- */
  var px = Array.prototype.slice.call(document.querySelectorAll('.js-parallax'));
  var header = document.querySelector('.header');
  var ctaFixed = document.querySelector('.cta-fixed');
  var footer = document.querySelector('.footer');
  var ticking = false;
  function onScroll(){
    if (ticking) return; ticking = true;
    requestAnimationFrame(function(){
      var vh = innerHeight;
      if (!reduce) px.forEach(function(el){
        var r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) return;
        var c = (r.top + r.height / 2 - vh / 2) / vh;
        var y = Math.max(-5, Math.min(5, -c * 5));
        el.style.transform = 'translateY(' + y + '%) scale(1.10)';
      });
      if (header) header.classList.toggle('is-scrolled', scrollY > 10);
      if (ctaFixed && footer) ctaFixed.classList.toggle('is-hidden', footer.getBoundingClientRect().top < vh);
      ticking = false;
    });
  }
  addEventListener('scroll', onScroll, {passive:true});
  addEventListener('resize', onScroll);
  onScroll();

  /* ---------- スマホメニュー ---------- */
  var menuBtn = document.querySelector('.js-menu');
  var drawer = document.getElementById('drawer');
  function setMenu(open){
    if (!menuBtn || !drawer) return;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) drawer.removeAttribute('inert'); else drawer.setAttribute('inert', '');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function(){ setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
    drawer.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ setMenu(false); }); });
    addEventListener('keydown', function(e){ if (e.key === 'Escape') setMenu(false); });
  }

  /* ---------- 施工事例の絞り込み（data-filter / data-cat） ---------- */
  var filterBtns = document.querySelectorAll('.js-filter button');
  filterBtns.forEach(function(btn){
    btn.addEventListener('click', function(){
      var f = btn.dataset.filter;
      filterBtns.forEach(function(b){ b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      document.querySelectorAll('.works-item').forEach(function(item){
        item.hidden = !(f === 'all' || item.dataset.cat === f);
      });
    });
  });

  /* ---------- お問い合わせフォーム ----------
     data-endpoint が空のあいだはデモ動作（送信せず thanks.html へ移動）。
     要差替：公開前に Formspree 等の送信先URLを data-endpoint に入れる。 */
  var form = document.querySelector('.js-form');
  if (form) {
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var ok = true;
      form.querySelectorAll('[required]').forEach(function(input){
        var field = input.closest('.field') || input.parentElement;
        var valid = input.type === 'checkbox' ? input.checked : input.checkValidity() && input.value.trim() !== '';
        if (field) field.classList.toggle('is-invalid', !valid);
        if (!valid) ok = false;
      });
      if (!ok) { var first = form.querySelector('.is-invalid input, .is-invalid textarea'); if (first) first.focus(); return; }
      var endpoint = form.dataset.endpoint;
      var btn = form.querySelector('[type=submit]');
      if (!endpoint) { location.href = 'thanks.html'; return; }
      if (btn) { btn.disabled = true; btn.textContent = '送信中…'; }
      fetch(endpoint, { method:'POST', body:new FormData(form), headers:{ 'Accept':'application/json' } })
        .then(function(r){ if (!r.ok) throw new Error(r.status); location.href = 'thanks.html'; })
        .catch(function(){
          if (btn) { btn.disabled = false; btn.textContent = 'この内容で送信する'; }
          alert('送信できませんでした。お手数ですが、お電話でご連絡ください。');
        });
    });
  }
})();
