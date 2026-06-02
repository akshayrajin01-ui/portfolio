'use strict';

/* ══════════════ LOADER ══════════════ */
(function loader(){
  const bar = document.getElementById('ldBar');
  const pct = document.getElementById('ldPct');
  const status = document.getElementById('ldStatus');
  const stages = ['INITIALIZING','LOADING ASSETS','COMPILING','RENDERING','READY'];
  let p = 0;
  const tick = setInterval(() => {
    p += Math.random() * 11 + 4;
    if (p >= 100) { p = 100; clearInterval(tick); }
    bar.style.width = p + '%';
    pct.textContent = Math.floor(p) + '%';
    status.textContent = stages[Math.min(Math.floor(p / 25), 4)];
    if (p >= 100) {
      setTimeout(() => {
        document.getElementById('loader').classList.add('done');
        document.body.style.overflow = '';
        startTyping();
      }, 420);
    }
  }, 130);
  document.body.style.overflow = 'hidden';
})();

/* ══════════════ CUSTOM CURSOR ══════════════ */
(function cursor(){
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring || window.matchMedia('(pointer:coarse)').matches) return;
  let mx = -100, my = -100, rx = -100, ry = -100;
  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
  });
  (function loop(){
    rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
    ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  })();
  const hov = 'a,button,.tool-chip,.build-card,.profile-card,.edu-card,input,textarea';
  document.querySelectorAll(hov).forEach(el => {
    el.addEventListener('mouseenter', () => { dot.classList.add('hover'); ring.classList.add('hover'); });
    el.addEventListener('mouseleave', () => { dot.classList.remove('hover'); ring.classList.remove('hover'); });
  });
})();

/* ══════════════ TYPING EFFECT ══════════════ */
function startTyping(){
  const el = document.getElementById('typed');
  if (!el) return;
  const phrases = ['Code. Calculate. Compete.', 'Aspiring Software Engineer', 'Web Developer in the making', 'DSA · C++ · Python', 'Incoming B.Tech 2026'];
  let pi = 0, ci = 0, deleting = false;
  function type(){
    const word = phrases[pi];
    el.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
    let delay = deleting ? 45 : 85;
    if (!deleting && ci > word.length) { delay = 1700; deleting = true; }
    else if (deleting && ci < 0) { deleting = false; pi = (pi + 1) % phrases.length; ci = 0; delay = 350; }
    setTimeout(type, delay);
  }
  type();
}

/* ══════════════ NAV ══════════════ */
(function nav(){
  const navEl = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  window.addEventListener('scroll', () => {
    navEl.classList.toggle('scrolled', window.scrollY > 30);
  });
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    links.classList.toggle('open');
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    toggle.classList.remove('open');
    links.classList.remove('open');
  }));

  // Active link via scroll spy
  const sections = [...document.querySelectorAll('section[id]')];
  const navAnchors = [...links.querySelectorAll('a')];
  window.addEventListener('scroll', () => {
    const y = window.scrollY + 140;
    let current = sections[0]?.id;
    for (const s of sections) { if (s.offsetTop <= y) current = s.id; }
    navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
  });
})();

/* ══════════════ SCROLL PROGRESS ══════════════ */
(function progress(){
  const bar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    bar.style.width = pct + '%';
  });
})();

/* ══════════════ REVEAL + SKILL BARS ══════════════ */
(function reveal(){
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        // animate skill bars inside
        e.target.querySelectorAll('.skill[data-level]').forEach(s => {
          const fill = s.querySelector('.skill-fill');
          if (fill) fill.style.width = s.dataset.level + '%';
        });
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();

/* ══════════════ CONTACT FORM (mailto) ══════════════ */
(function contact(){
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('cname').value.trim();
    const email = document.getElementById('cemail').value.trim();
    const msg = document.getElementById('cmsg').value.trim();
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
    window.location.href = `mailto:akshay.raj.in01@gmail.com?subject=${subject}&body=${body}`;
    const hint = document.getElementById('formHint');
    hint.textContent = 'Opening your mail app…';
    hint.style.color = 'var(--accent)';
  });
})();

/* ══════════════ BACK TO TOP ══════════════ */
(function toTop(){
  const btn = document.getElementById('toTop');
  window.addEventListener('scroll', () => btn.classList.toggle('show', window.scrollY > 500));
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ══════════════ YEAR ══════════════ */
document.getElementById('year').textContent = new Date().getFullYear();

/* ══════════════ CHESS EASTER EGG ══════════════ */
(function chessEgg(){
  const egg = document.getElementById('chessEgg');
  const close = document.getElementById('eggClose');
  const board = document.getElementById('chessBoard');

  function buildBoard(){
    if (board.childElementCount) return;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const sq = document.createElement('div');
        sq.className = (r + c) % 2 === 0 ? 'sq-l' : 'sq-d';
        board.appendChild(sq);
      }
    }
    // knight's-move highlight animation
    let i = 0;
    const cells = board.children;
    const path = [27, 12, 5, 22, 39, 54, 60, 45, 28];
    setInterval(() => {
      [...cells].forEach(x => x.classList.remove('sq-hl'));
      cells[path[i % path.length]]?.classList.add('sq-hl');
      i++;
    }, 600);
  }

  function open(){ buildBoard(); egg.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function shut(){ egg.classList.remove('open'); document.body.style.overflow = ''; }
  close.addEventListener('click', shut);
  egg.addEventListener('click', e => { if (e.target === egg) shut(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });

  // Trigger 1: Konami code
  const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let kIdx = 0;
  document.addEventListener('keydown', e => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    kIdx = (key === konami[kIdx].toLowerCase()) ? kIdx + 1 : 0;
    if (kIdx === konami.length) { open(); kIdx = 0; }
  });

  // Trigger 2: type "chess"
  let buf = '';
  document.addEventListener('keydown', e => {
    if (e.key.length !== 1) return;
    if (['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) return;
    buf = (buf + e.key.toLowerCase()).slice(-5);
    if (buf === 'chess') { open(); buf = ''; }
  });
})();
