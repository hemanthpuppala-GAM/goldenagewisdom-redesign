/* Golden Age Wisdom — "Register for the gathering" pop-up (home page).
   Opens a few seconds after the page loads (not again for 3 days once closed, and not again once the person has
   opened the registration form), and from any element with data-gaw-register. Registration itself is the
   organisers' Google form (EVENT.form). To announce the next gathering: change EVENT here, add it to GATHERINGS in
   index.html (and its featured card), and bump the sw.js version. */
(function () {
  'use strict';
  var EVENT = {
    id: 'tirupati-2026-12-20',
    ends: '2026-12-20T18:00:00+05:30',
    form: 'https://script.google.com/macros/s/AKfycbyNtB5CEpiVBYJcjzggi5C5IWky9oSvOmjfM7i4ODZQP9Z3mHJ8B-M4baq8tGNGpzhH/exec',
    eyebrow: 'Upcoming gathering · ప్రత్యేక ఆహ్వానం',
    title: 'Tirupati Gathering',
    titleTe: 'తిరుపతి ఆధ్యాత్మిక కార్యక్రమం',
    blurb: 'Meditation, spiritual wisdom and inner transformation with Dr. Harikrishna Garu. Bring your family and friends.',
    when: 'Sunday, 20 December 2026 · 10:00 AM',
    where: 'RPR Convention Centre, Tirupati',
    closing: 'మీ హాజరే మాకు ఎంతో విలువైనది. మీ అందరి రాక కోసం ఆత్మీయంగా ఎదురుచూస్తున్నాము!'
  };
  var KEY = 'gaw-event-' + EVENT.id;
  var REST_DAYS = 3;

  function over() { return Date.now() > new Date(EVENT.ends).getTime(); }
  function get() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var css = '' +
    '.gev-back{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(8,6,18,.72);backdrop-filter:blur(6px);opacity:0;transition:opacity .25s}' +
    '.gev-back.on{opacity:1}' +
    '.gev{position:relative;width:100%;max-width:440px;max-height:calc(100vh - 32px);overflow:auto;border-radius:24px;padding:26px 24px 22px;color:#ece5d5;font-family:inherit;' +
      'background:linear-gradient(160deg,#241c3d,#14111f 70%);border:1px solid rgba(213,183,124,.55);box-shadow:0 24px 80px rgba(0,0,0,.6),0 0 60px rgba(213,183,124,.15);transform:translateY(14px);transition:transform .3s}' +
    '.gev-back.on .gev{transform:none}' +
    '.gev-x{position:absolute;top:10px;right:12px;width:36px;height:36px;border:0;border-radius:50%;background:rgba(255,255,255,.06);color:#cfc8ba;font-size:20px;line-height:36px;cursor:pointer}' +
    '.gev-eye{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#d5b77c;margin:0 36px 8px 0}' +
    '.gev h2{font-family:var(--font-display,Georgia,serif);font-size:28px;line-height:1.15;margin:0;color:#f7f1e3}' +
    '.gev-te{font-size:15px;color:#e6d3a8;margin:4px 0 10px}' +
    '.gev p{margin:0}' +
    '.gev-blurb{font-size:14px;font-weight:300;line-height:1.55;color:#cfc8ba}' +
    '.gev-facts{margin:14px 0 16px;padding:12px 14px;border-radius:14px;background:rgba(213,183,124,.08);border:1px solid rgba(213,183,124,.28);font-size:14px;line-height:1.7}' +
    '.gev-facts b{color:#e6d3a8;font-weight:600}' +
    '.gev-free{display:inline-block;margin-top:6px;padding:3px 12px;border-radius:999px;background:linear-gradient(135deg,#e6d3a8,#b89758);color:#241b06;font-size:12px;font-weight:600}' +
    '.gev-go{display:flex;justify-content:center;padding:14px 18px;border-radius:999px;background:linear-gradient(135deg,#d5b77c,#b89758);color:#241b06 !important;font-weight:700;font-size:15px;text-decoration:none}' +
    '.gev-later{display:block;margin:10px auto 0;border:0;background:none;color:#9a927f;font:inherit;font-size:13px;cursor:pointer;text-decoration:underline}' +
    '.gev-note{margin-top:14px !important;font-size:13px;line-height:1.55;color:#cfc8ba;text-align:center}' +
    '@media (max-width:420px){.gev h2{font-size:24px}}';

  var back = null, lastFocus = null;

  function build() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    back = document.createElement('div');
    back.className = 'gev-back';
    back.innerHTML =
      '<div class="gev" role="dialog" aria-modal="true" aria-labelledby="gev-title">' +
        '<button type="button" class="gev-x" aria-label="Close">×</button>' +
        '<p class="gev-eye"></p><h2 id="gev-title"></h2><p class="gev-te" lang="te"></p>' +
        '<p class="gev-blurb"></p>' +
        '<div class="gev-facts"><div>🗓 <b class="gev-when"></b></div><div>📍 <span class="gev-where"></span></div><span class="gev-free">Entry is free · ప్రవేశం ఉచితం</span></div>' +
        '<a class="gev-go" target="_blank" rel="noopener">📝 Register free · ఉచిత రిజిస్ట్రేషన్ ↗</a>' +
        '<button type="button" class="gev-later">Maybe later</button>' +
        '<p class="gev-note" lang="te"></p>' +
      '</div>';
    back.querySelector('.gev-eye').textContent = EVENT.eyebrow;
    back.querySelector('#gev-title').textContent = EVENT.title;
    back.querySelector('.gev-te').textContent = EVENT.titleTe;
    back.querySelector('.gev-blurb').textContent = EVENT.blurb;
    back.querySelector('.gev-when').textContent = EVENT.when;
    back.querySelector('.gev-where').textContent = EVENT.where;
    back.querySelector('.gev-note').textContent = '🙏 ' + EVENT.closing;
    var go = back.querySelector('.gev-go');
    go.href = EVENT.form;
    go.addEventListener('click', function () { set('opened-form'); setTimeout(function () { close(false); }, 300); });
    back.addEventListener('click', function (e) { if (e.target === back) close(true); });
    back.querySelector('.gev-x').addEventListener('click', function () { close(true); });
    back.querySelector('.gev-later').addEventListener('click', function () { close(true); });
    document.body.appendChild(back);
  }

  function open() {
    if (over()) return;
    if (!back) build();
    lastFocus = document.activeElement;
    back.style.display = 'flex';
    requestAnimationFrame(function () { back.classList.add('on'); });
    setTimeout(function () { var g = back.querySelector('.gev-go'); if (g) g.focus(); }, 60);
    document.addEventListener('keydown', onKey);
  }

  function close(dismissed) {
    if (!back) return;
    back.classList.remove('on');
    setTimeout(function () { back.style.display = 'none'; }, 250);
    document.removeEventListener('keydown', onKey);
    if (dismissed && get() !== 'opened-form') set('closed:' + Date.now());
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function onKey(e) { if (e.key === 'Escape') close(true); }

  // Any "Register" button on the page opens it (the featured gathering card has one).
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest && e.target.closest('[data-gaw-register]');
    if (t) { e.preventDefault(); open(); }
  });

  // Opens once by itself, a few seconds after the page loads.
  function auto() {
    if (over()) return;
    var s = get();
    if (s === 'opened-form') return;
    var closedAt = /^closed:(\d+)$/.exec(s);
    if (closedAt && Date.now() - Number(closedAt[1]) < REST_DAYS * 864e5) return;
    setTimeout(function () { if (!back || back.style.display === 'none') open(); }, 4000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto();

  window.gawEventPopup = { open: open };
})();
