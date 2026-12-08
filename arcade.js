(function () {
  'use strict';

  const GAMES = [
    { title: 'Wurst Game', url: 'https://wurstgame.win', media: '/media/wurst-game.webp', still: '/media/stills/wurst-game.webp', alt: 'Wurst Game: 3D Bavarian grilling puzzle gameplay' },
    { title: 'Shrew Train', url: 'https://shrewtrain.win', media: '/media/shrew-train.webp', still: '/media/stills/shrew-train.webp', alt: 'Shrew Train: nocturnal forest cantilever puzzle gameplay' },
    { title: 'Life of Golf', url: 'https://lifeofgolf.win', media: '/media/life-of-golf.webp', still: '/media/stills/life-of-golf.webp', alt: 'Life of Golf: isometric 3D golf puzzle card gameplay' },
    { title: 'FART BUBBLE', url: 'https://fartbubble.win', media: '/media/fartbubble.webp', still: '/media/stills/fartbubble.webp', alt: 'FART BUBBLE: ninja Sewer Pig arcade climber gameplay' },
    { title: 'Sneaky Sneaky', url: 'https://sneakysneaky.win', media: '/media/sneaky-sneaky.webp', still: '/media/stills/sneaky-sneaky.webp', alt: 'Sneaky Sneaky: HD-2D comic-book stealth puzzle gameplay' },
    { title: 'Open World', url: 'https://open-world.win', media: '/media/open-world-web.webp', still: '/media/stills/open-world-web.webp', alt: 'Open World Web: Game Boy Color coastal exploration gameplay' },
    { title: 'Pip Pip Pow!', url: 'https://pippippow.win', media: '/media/pip-pip-pow.webp', still: '/media/stills/pip-pip-pow.webp', alt: 'Pip Pip Pow!: domino logic puzzle gameplay' },
    { title: 'Box-Ticker Chess', url: 'https://boxtickerchess.win', media: '/media/box-ticker-chess.webp', still: '/media/stills/box-ticker-chess.webp', alt: 'Box-Ticker Chess: Three-Check chess gameplay' },
    { title: 'post-training', url: 'https://post-training.win', media: '/media/post-training.webp', still: '/media/stills/post-training.webp', alt: 'post-training: 11.8M browser language model word game' },
    { title: "'Bout That Action", url: 'https://play.google.com/store/apps/details?id=com.bradflaugher.aboutthataction', media: '/media/bout-that-action.webp', still: '/media/stills/bout-that-action.webp', alt: "'Bout That Action: drop in from the roof and clear the tower on Android" },
    { title: 'PokerSI', url: 'https://play.google.com/store/apps/details?id=com.bradflaugher.pokersi', media: '/media/pokersi.gif', still: '/media/stills/pokersi.webp', alt: 'PokerSI: Texas Holdem on Android against on-device AI opponents' },
    { title: 'CozyGrams', url: 'https://play.google.com/store/apps/details?id=com.cozygrams.tv', media: '/media/cozygrams.gif', still: '/media/stills/cozygrams.webp', alt: 'CozyGrams: couch co-op nonograms for Android TV' },
    { title: 'Infinite Best', url: 'https://github.com/bradflaugher/infinite-best', media: '/media/infinite-best.gif', still: '/media/stills/infinite-best.webp', alt: 'Infinite Best: endless sliding puzzle game for Game Boy and Game Boy Color', pixel: true },
    { title: 'Speedy Purple Peter', url: 'https://github.com/bradflaugher/speedy-purple-peter', media: '/media/speedy-purple-peter.gif', still: '/media/stills/speedy-purple-peter.webp', alt: 'Speedy Purple Peter: endless speedrun platformer for Game Boy and Game Boy Color', pixel: true },
    { title: 'Alignment', url: 'https://github.com/bradflaugher/alignment', media: '/media/alignment.gif', still: '/media/stills/alignment.webp', alt: 'Alignment: gravity-flipping mech action game for Game Boy and Game Boy Color', pixel: true }
  ];

  // --- 1. High-Contrast Arcade Cabinet + Page-Wide Swipe Control ---
  const cabinet = document.getElementById('arcade');
  const marqueeTitle = document.getElementById('marquee-title');
  const marqueeLed = document.getElementById('marquee-led-text');
  const crtLink = document.getElementById('crt-link');
  const crtStill = document.getElementById('crt-still');
  const crtImg = document.getElementById('crt-media');
  const playBtn = document.getElementById('arcade-play');
  const prevBtn = document.getElementById('arcade-prev');
  const nextBtn = document.getElementById('arcade-next');
  const stickBtn = document.getElementById('arcade-stick');
  const coinDoorBtn = document.getElementById('arcade-coin-door');
  const pipStrip = document.getElementById('pip-strip');

  if (crtImg && pipStrip) {
    let idx = 0;
    let credits = 9;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let hovered = false;
    let focused = false;
    let coinTimer = null;

    const pips = GAMES.map((game, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pip';
      btn.title = game.title;
      btn.setAttribute('aria-label', `Load ${game.title}`);
      btn.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      btn.addEventListener('click', () => {
        nudgeStick(i >= idx ? 1 : -1);
        showGame(i);
      });
      return btn;
    });

    pipStrip.innerHTML = '';
    pips.forEach((p) => pipStrip.appendChild(p));

    function formatCounter(i) {
      return `${String(i + 1).padStart(2, '0')}/${String(GAMES.length).padStart(2, '0')}`;
    }

    function nudgeStick(dir) {
      if (!stickBtn) return;
      const cls = dir < 0 ? 'tilt-left' : 'tilt-right';
      stickBtn.classList.remove('tilt-left', 'tilt-right');
      void stickBtn.offsetWidth;
      stickBtn.classList.add(cls);
      window.setTimeout(() => stickBtn.classList.remove(cls), 200);
    }

    function showGame(nextIdx) {
      idx = (nextIdx + GAMES.length) % GAMES.length;
      const game = GAMES[idx];
      if (crtStill) crtStill.srcset = game.still;
      crtImg.src = reducedMotion ? game.still : game.media;
      crtImg.alt = game.alt;
      crtImg.classList.toggle('crt-media--pixel', Boolean(game.pixel));
      if (marqueeTitle) marqueeTitle.textContent = game.title;
      if (crtLink) {
        crtLink.href = game.url;
        crtLink.setAttribute('aria-label', `Play ${game.title}`);
      }
      if (playBtn) {
        playBtn.href = game.url;
        playBtn.setAttribute('aria-label', `Play ${game.title}`);
      }
      if (marqueeLed && !coinTimer) {
        marqueeLed.textContent = formatCounter(idx);
      }
      pips.forEach((p, i) => {
        const active = i === idx;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        nudgeStick(-1);
        showGame(idx - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nudgeStick(1);
        showGame(idx + 1);
      });
    }
    if (stickBtn) {
      stickBtn.addEventListener('click', () => {
        nudgeStick(1);
        showGame(idx + 1);
      });
    }
    function insertCoin() {
      if (!marqueeLed) return;
      credits = Math.min(99, credits + 1);
      marqueeLed.textContent = `CR ${credits}`;
      if (coinTimer) window.clearTimeout(coinTimer);
      coinTimer = window.setTimeout(() => {
        coinTimer = null;
        marqueeLed.textContent = formatCounter(idx);
      }, 1600);
    }
    if (coinDoorBtn) coinDoorBtn.addEventListener('click', insertCoin);

    if (cabinet) {
      cabinet.addEventListener('mouseenter', () => { hovered = true; });
      cabinet.addEventListener('mouseleave', () => { hovered = false; });
      cabinet.addEventListener('focusin', () => { focused = true; });
      cabinet.addEventListener('focusout', (e) => {
        if (!cabinet.contains(e.relatedTarget)) focused = false;
      });
      cabinet.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
          nudgeStick(-1);
          showGame(idx - 1);
        } else if (e.key === 'ArrowRight') {
          nudgeStick(1);
          showGame(idx + 1);
        }
      });
    }

    // Horizontal touch swipe anywhere on the page acts like a physical joystick:
    // swipe right -> tilt joystick right + next game; swipe left -> tilt left + prev game.
    let swipeId = null;
    let swipeStartX = 0;
    let swipeStartY = 0;
    let suppressClick = false;

    document.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) {
        swipeId = null;
        return;
      }
      const t = e.touches[0];
      swipeId = t.identifier;
      swipeStartX = t.clientX;
      swipeStartY = t.clientY;
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
      if (swipeId === null) return;
      let t = null;
      for (let i = 0; i < e.changedTouches.length; i += 1) {
        if (e.changedTouches[i].identifier === swipeId) {
          t = e.changedTouches[i];
          break;
        }
      }
      if (!t) return;
      swipeId = null;
      const dx = t.clientX - swipeStartX;
      const dy = t.clientY - swipeStartY;
      if (Math.abs(dx) >= 28 && Math.abs(dx) > Math.abs(dy)) {
        suppressClick = true;
        window.setTimeout(() => { suppressClick = false; }, 350);
        if (dx > 0) {
          nudgeStick(1);
          showGame(idx + 1);
        } else {
          nudgeStick(-1);
          showGame(idx - 1);
        }
      }
    }, { passive: true });

    document.addEventListener('touchcancel', () => {
      swipeId = null;
    }, { passive: true });

    document.addEventListener('click', (e) => {
      if (suppressClick) {
        e.preventDefault();
        e.stopPropagation();
        suppressClick = false;
      }
    }, true);

    showGame(0);
    if (!reducedMotion) {
      window.setInterval(() => {
        if (!hovered && !focused) {
          showGame(idx + 1);
        }
      }, 4500);
    }
  }

  // --- 2. Functional bf-12c RPN Financial Calculator ---
  const lcd = document.getElementById('bf12c-lcd');
  const flagEl = document.getElementById('bf12c-flag');
  if (lcd) {
    const stack = [-1580.17, 0, 0, 0];
    const tvm = { n: 360, i: 6.5 / 12, PV: 250000, PMT: -1580.17, FV: 0 };
    const regs = new Array(10).fill(0);
    let statN = 0;
    let statSum = 0;
    let lastX = 0;
    let fix = 2;
    let shift = ''; // '' | 'f' | 'g'
    let pendingReg = ''; // '' | 'STO' | 'RCL'
    let entry = '';
    let lift = true;
    let tvmDirty = false; // true after entering/computing a value -> next TVM key stores; false -> solves

    function fmt(val) {
      if (!Number.isFinite(val)) return 'Error';
      const v = val === 0 ? 0 : val;
      if (v !== 0 && (Math.abs(v) >= 1e9 || Math.abs(v) < 1e-6)) {
        return v.toExponential(Math.min(fix, 5));
      }
      return v.toLocaleString('en-US', { minimumFractionDigits: fix, maximumFractionDigits: fix });
    }

    function render(text) {
      lcd.textContent = text !== undefined ? text : (entry !== '' ? entry : fmt(stack[0]));
      if (flagEl) {
        const label = pendingReg || shift;
        flagEl.textContent = label;
        flagEl.classList.toggle('is-g', shift === 'g' && !pendingReg);
        flagEl.classList.toggle('is-reg', Boolean(pendingReg));
      }
    }

    function push(v) {
      stack[3] = stack[2];
      stack[2] = stack[1];
      stack[1] = stack[0];
      stack[0] = v;
    }

    function commitEntry() {
      if (entry === '') return;
      const parsed = parseFloat(entry);
      stack[0] = Number.isFinite(parsed) ? parsed : NaN;
      entry = '';
    }

    function setResult(v, saveLast = true) {
      if (saveLast) lastX = stack[0];
      stack[0] = v;
      entry = '';
      lift = true;
      tvmDirty = true;
    }

    function binaryOp(fn) {
      commitEntry();
      lastX = stack[0];
      const y = stack[1];
      const x = stack[0];
      stack[0] = fn(y, x);
      stack[1] = stack[2];
      stack[2] = stack[3];
      lift = true;
      tvmDirty = true;
    }

    function tvmResidual(r, n, pv, pmt, fv) {
      if (Math.abs(r) < 1e-12) return pv + pmt * n + fv;
      const f = Math.pow(1 + r, -n);
      return pv + pmt * ((1 - f) / r) + fv * f;
    }

    function solveTvm(target) {
      const { n, i, PV, PMT, FV } = tvm;
      const r = i / 100;
      if (target === 'PMT') {
        if (n === 0) return NaN;
        if (Math.abs(r) < 1e-12) return -(PV + FV) / n;
        const f = Math.pow(1 + r, -n);
        return -(PV + FV * f) * r / (1 - f);
      }
      if (target === 'PV') {
        if (Math.abs(r) < 1e-12) return -(PMT * n + FV);
        const f = Math.pow(1 + r, -n);
        return -(PMT * ((1 - f) / r) + FV * f);
      }
      if (target === 'FV') {
        if (Math.abs(r) < 1e-12) return -(PV + PMT * n);
        const g = Math.pow(1 + r, n);
        return -(PV * g + PMT * ((g - 1) / r));
      }
      if (target === 'n') {
        if (Math.abs(r) < 1e-12) return PMT === 0 ? NaN : -(PV + FV) / PMT;
        const num = PMT - FV * r;
        const den = PMT + PV * r;
        if (den === 0 || num / den <= 0) return NaN;
        return Math.log(num / den) / Math.log(1 + r);
      }
      if (target === 'i') {
        if (n === 0) return NaN;
        const scale = Math.max(1, Math.abs(PV), Math.abs(PMT * n), Math.abs(FV));
        const tol = 1e-9 * scale;
        const isRoot = (rate) => Number.isFinite(rate) && rate > -1 && Math.abs(tvmResidual(rate, n, PV, PMT, FV)) <= tol;
        // 1. Try safeguarded Newton-Raphson from a few starting guesses.
        for (const start of [0.005, 0.05, -0.05, -0.5]) {
          let rate = start;
          for (let iter = 0; iter < 60; iter += 1) {
            const f0 = tvmResidual(rate, n, PV, PMT, FV);
            if (!Number.isFinite(f0)) break;
            if (Math.abs(f0) <= tol) return rate * 100;
            const h = Math.max(1e-7, Math.abs(rate) * 1e-6);
            const df = (tvmResidual(rate + h, n, PV, PMT, FV) - f0) / h;
            if (!Number.isFinite(df) || Math.abs(df) < 1e-12) break;
            const next = rate - f0 / df;
            if (!Number.isFinite(next) || next <= -1) break;
            rate = next;
          }
          if (isRoot(rate)) return rate * 100;
        }
        // 2. Bracketed bisection fallback across valid rates (-1, 100].
        const grid = [-0.9999, -0.99, -0.95, -0.9, -0.75, -0.5, -0.25, -0.1, -0.01, 0, 0.01, 0.05, 0.1, 0.25, 0.5, 1, 2, 5, 10, 50, 100];
        for (let idx = 0; idx < grid.length - 1; idx += 1) {
          let lo = grid[idx];
          let hi = grid[idx + 1];
          let flo = tvmResidual(lo, n, PV, PMT, FV);
          let fhi = tvmResidual(hi, n, PV, PMT, FV);
          if (!Number.isFinite(flo) || !Number.isFinite(fhi)) continue;
          if (Math.abs(flo) <= tol) return lo * 100;
          if (Math.abs(fhi) <= tol) return hi * 100;
          if ((flo < 0 && fhi > 0) || (flo > 0 && fhi < 0)) {
            for (let b = 0; b < 80; b += 1) {
              const mid = 0.5 * (lo + hi);
              const fmid = tvmResidual(mid, n, PV, PMT, FV);
              if (!Number.isFinite(fmid)) break;
              if (Math.abs(fmid) <= tol || Math.abs(hi - lo) <= 1e-12) return mid * 100;
              if ((flo < 0 && fmid < 0) || (flo > 0 && fmid > 0)) {
                lo = mid;
                flo = fmid;
              } else {
                hi = mid;
                fhi = fmid;
              }
            }
            const mid = 0.5 * (lo + hi);
            if (isRoot(mid)) return mid * 100;
          }
        }
        return NaN;
      }
      return NaN;
    }

    function factorial(n) {
      if (n < 0 || !Number.isInteger(n) || n > 170) return NaN;
      let acc = 1;
      for (let k = 2; k <= n; k += 1) acc *= k;
      return acc;
    }

    function pressKey(k) {
      if (pendingReg) {
        if (/^[0-9]$/.test(k)) {
          const idx = Number(k);
          commitEntry();
          if (pendingReg === 'STO') {
            regs[idx] = stack[0];
            lift = true;
          } else {
            if (lift) push(regs[idx]);
            else stack[0] = regs[idx];
            lift = true;
            tvmDirty = true;
          }
        }
        pendingReg = '';
        shift = '';
        render();
        return;
      }

      if (k === 'f') {
        shift = shift === 'f' ? '' : 'f';
        render();
        return;
      }
      if (k === 'g') {
        shift = shift === 'g' ? '' : 'g';
        render();
        return;
      }

      const activeShift = shift;
      shift = '';

      if (activeShift === 'f') {
        if (/^[0-9]$/.test(k)) {
          commitEntry();
          fix = Number(k);
          render();
          return;
        }
        if (k === 'CLX') {
          stack.fill(0);
          tvm.n = tvm.i = tvm.PV = tvm.PMT = tvm.FV = 0;
          regs.fill(0);
          statN = 0;
          statSum = 0;
          lastX = 0;
          entry = '';
          lift = false;
          tvmDirty = false;
          render();
          return;
        }
        if (k === 'SWAP') {
          tvm.n = tvm.i = tvm.PV = tvm.PMT = tvm.FV = 0;
          tvmDirty = false;
          render();
          return;
        }
        render();
        return;
      }

      if (activeShift === 'g') {
        if (k === '-' && entry !== '') {
          entry = entry.slice(0, -1);
          if (entry === '' || entry === '-') {
            entry = '';
            stack[0] = 0;
            lift = false;
          }
          render();
          return;
        }
        commitEntry();
        if (k === 'n') {
          stack[0] *= 12;
          tvm.n = stack[0];
          lift = true;
          tvmDirty = false;
        } else if (k === 'i') {
          stack[0] /= 12;
          tvm.i = stack[0];
          lift = true;
          tvmDirty = false;
        } else if (k === 'YX') setResult(stack[0] < 0 ? NaN : Math.sqrt(stack[0]));
        else if (k === 'RECIP') setResult(Math.exp(stack[0]));
        else if (k === 'PCT_T') setResult(stack[0] <= 0 ? NaN : Math.log(stack[0]));
        else if (k === 'DELTA_PCT') setResult(stack[0] - Math.trunc(stack[0]));
        else if (k === 'PCT') setResult(Math.trunc(stack[0]));
        else if (k === '*') setResult(stack[0] * stack[0]);
        else if (k === '3') setResult(factorial(stack[0]));
        else if (k === 'ENTER') {
          if (lift) push(lastX);
          else stack[0] = lastX;
          lift = true;
          tvmDirty = true;
        } else if (k === '0') {
          const mean = statN > 0 ? statSum / statN : NaN;
          if (lift) push(mean);
          else stack[0] = mean;
          lift = true;
          tvmDirty = true;
        }
        render();
        return;
      }

      // Digits, decimal, EEX
      if (/^[0-9]$/.test(k)) {
        if (entry === '') {
          if (lift) push(0);
          entry = k;
        } else if (entry.length < 12) {
          entry = entry === '0' ? k : entry + k;
        }
        lift = true;
        tvmDirty = true;
        render();
        return;
      }
      if (k === '.') {
        if (entry === '') {
          if (lift) push(0);
          entry = '0.';
        } else if (!entry.includes('.') && !entry.includes('e')) {
          entry += '.';
        }
        lift = true;
        tvmDirty = true;
        render();
        return;
      }
      if (k === 'EEX') {
        if (entry === '') {
          if (lift) push(0);
          entry = '1e';
        } else if (!entry.includes('e')) {
          entry += 'e';
        }
        lift = true;
        tvmDirty = true;
        render();
        return;
      }

      if (k === 'CHS') {
        if (entry !== '') {
          if (entry.includes('e')) {
            const [m, e] = entry.split('e');
            entry = `${m}e${e.startsWith('-') ? e.slice(1) : `-${e}`}`;
          } else {
            entry = entry.startsWith('-') ? entry.slice(1) : `-${entry}`;
          }
          render();
          return;
        }
        stack[0] = -stack[0];
        tvmDirty = true;
        render();
        return;
      }

      if (k === 'ENTER') {
        commitEntry();
        push(stack[0]);
        lift = false;
        tvmDirty = true;
        render();
        return;
      }

      if (k === 'CLX') {
        entry = '';
        stack[0] = 0;
        lift = false;
        tvmDirty = true;
        render();
        return;
      }

      if (k === 'STO' || k === 'RCL') {
        pendingReg = k;
        render();
        return;
      }

      if (k === 'RDN') {
        commitEntry();
        const x = stack[0];
        stack[0] = stack[1];
        stack[1] = stack[2];
        stack[2] = stack[3];
        stack[3] = x;
        lift = true;
        tvmDirty = true;
        render();
        return;
      }

      if (k === 'SWAP') {
        commitEntry();
        const tmp = stack[0];
        stack[0] = stack[1];
        stack[1] = tmp;
        lift = true;
        tvmDirty = true;
        render();
        return;
      }

      if (k === '+') { binaryOp((y, x) => y + x); render(); return; }
      if (k === '-') { binaryOp((y, x) => y - x); render(); return; }
      if (k === '*') { binaryOp((y, x) => y * x); render(); return; }
      if (k === '/') { binaryOp((y, x) => (x === 0 ? NaN : y / x)); render(); return; }
      if (k === 'YX') { binaryOp((y, x) => Math.pow(y, x)); render(); return; }
      if (k === 'RECIP') { commitEntry(); setResult(stack[0] === 0 ? NaN : 1 / stack[0]); render(); return; }
      if (k === 'PCT') { commitEntry(); setResult((stack[1] * stack[0]) / 100); render(); return; }
      if (k === 'DELTA_PCT') { commitEntry(); setResult(stack[1] === 0 ? NaN : ((stack[0] - stack[1]) / stack[1]) * 100); render(); return; }
      if (k === 'PCT_T') { commitEntry(); setResult(stack[1] === 0 ? NaN : (stack[0] / stack[1]) * 100); render(); return; }

      if (k === 'SIGMA') {
        commitEntry();
        lastX = stack[0];
        statN += 1;
        statSum += stack[0];
        stack[0] = statN;
        lift = false;
        tvmDirty = true;
        render();
        return;
      }

      if (k === 'n' || k === 'i' || k === 'PV' || k === 'PMT' || k === 'FV') {
        if (entry !== '' || tvmDirty) {
          commitEntry();
          tvm[k] = stack[0];
          tvmDirty = false;
          lift = true;
        } else {
          const solved = solveTvm(k);
          if (Number.isFinite(solved)) {
            tvm[k] = solved;
            stack[0] = solved;
          } else {
            stack[0] = NaN;
          }
          lift = true;
          tvmDirty = false;
        }
        render();
        return;
      }

      if (k === 'RS' || k === 'SST') {
        render();
      }
    }

    document.querySelectorAll('[data-ckey]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.getAttribute('data-ckey');
        if (k) pressKey(k);
      });
    });
  }

  // --- 3. GitHub Contribution Matrix Pulse ---
  const ledMatrix = document.getElementById('gh-matrix');
  if (ledMatrix) {
    let pulseTimer = null;
    ledMatrix.addEventListener('click', () => {
      ledMatrix.classList.add('is-pulsing');
      if (pulseTimer) window.clearTimeout(pulseTimer);
      pulseTimer = window.setTimeout(() => ledMatrix.classList.remove('is-pulsing'), 420);
    });
  }

  // --- 4. Lichtenstein "Drowning Girl" Thought-Cloud Easter Egg ---
  const bubble = document.getElementById('brad-bubble');
  if (bubble) {
    const quips = [
      '"I\'D RATHER SINK — THAN CALL BRAD!"',
      '"WAIT… BRAD BUILT AN ARCADE?!"',
      '"OKAY FINE — CALL BRAD FOR HELP!"'
    ];
    let q = 0;
    bubble.addEventListener('click', () => {
      q = (q + 1) % quips.length;
      bubble.textContent = quips[q];
    });
  }
})();
