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
  const coinBtn = document.getElementById('arcade-coin');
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
    if (coinBtn) coinBtn.addEventListener('click', insertCoin);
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

  // --- 2. Tactile bf-12c Pocket Calculator Keys ---
  const lcd = document.getElementById('bf12c-lcd');
  const presets = {
    n: '360.00 n',
    i: '6.50 i',
    PV: '250,000',
    PMT: '-1,580.17',
    FV: '0.00 FV',
    CHS: '+1,580.17',
    ENTER: '34 DIGITS',
    f: 'f GOLD',
    g: 'g BLUE',
    RPN: 'RPN MODE',
    CLX: '0.00',
    SIGMA: 'n = 1.00',
    '/': 'DIV RPN',
    '*': 'MUL RPN',
    '-': 'SUB RPN',
    '+': 'ADD RPN'
  };
  let entry = '';
  document.querySelectorAll('[data-ckey]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!lcd) return;
      const k = btn.getAttribute('data-ckey');
      if (/^[0-9.]$/.test(k)) {
        if (k === '.' && entry.includes('.')) return;
        entry = (entry + k).slice(0, 10);
        lcd.textContent = entry === '.' ? '0.' : entry;
      } else if (k === 'CHS' && entry) {
        entry = entry.startsWith('-') ? entry.slice(1) : `-${entry}`;
        lcd.textContent = entry;
      } else if (presets[k]) {
        entry = '';
        lcd.textContent = presets[k];
      }
    });
  });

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
