/* =============================================================================
   home.js — 메인 페이지 전용 스크립트 (없어도 모든 내용과 링크는 작동합니다)
   1) 좁은 화면에서 Menu 버튼으로 메뉴 열고 닫기
   2) 스크롤 위치에 맞는 메뉴 항목 강조
   ============================================================================= */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    var close = function () {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    };
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a')) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { close(); toggle.focus(); }
    });
  }

  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var masthead = document.querySelector('.masthead');
  var pending = false;
  function update() {
    var offset = (masthead ? masthead.offsetHeight : 64) + 40;
    var current = sections.length ? sections[0].id : '';
    sections.forEach(function (s) { if (s.getBoundingClientRect().top <= offset) current = s.id; });
    // 페이지 맨 아래에 닿으면 마지막 섹션을 강조
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2 && sections.length) {
      current = sections[sections.length - 1].id;
    }
    links.forEach(function (a) {
      var on = a.hash === '#' + current;
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    pending = false;
  }
  window.addEventListener('scroll', function () {
    if (!pending) { pending = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();
