(function () {
  'use strict';

  const GAMES = [
    {
      id: 'wurst-game',
      num: '01',
      title: 'Wurst Game',
      tag: '3D GRILL PUZZLE',
      url: 'https://wurstgame.win',
      repo: 'https://github.com/bradflaugher/wurst-game',
      desc: 'Infinite 3D Bavarian Oktoberfest grilling puzzle with three wurst sizes, hot grills, butter slides, stubborn beer-hall patrons, and an exact in-browser solver.',
      scene: `
        <svg class="crt-scene" viewBox="0 0 480 270" role="img" aria-label="Wurst Game: sizzling Bavarian sausages on a hot steel grill">
          <defs>
            <linearGradient id="wg-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#38b6ff"/>
              <stop offset="65%" stop-color="#9be3ff"/>
              <stop offset="65%" stop-color="#43b549"/>
              <stop offset="100%" stop-color="#2a8a38"/>
            </linearGradient>
          </defs>
          <rect width="480" height="270" fill="url(#wg-sky)"/>
          <g opacity="0.9">
            <rect x="0" y="0" width="480" height="22" fill="#0088dd"/>
            <path d="M0 0h30l-15 22H0zm60 0h30l-15 22H45zm60 0h30l-15 22h-15zm60 0h30l-15 22h-15zm60 0h30l-15 22h-15zm60 0h30l-15 22h-15zm60 0h30l-15 22h-15zm60 0h30l-15 22h-15z" fill="#ffffff"/>
          </g>
          <!-- Steel grill table -->
          <polygon points="75,115 405,115 445,235 35,235" fill="#d9e2ec" stroke="#141018" stroke-width="5"/>
          <polygon points="105,130 375,130 402,216 78,216" fill="#2d2633" stroke="#141018" stroke-width="4"/>
          <!-- Glowing grill bars -->
          <g stroke="#ff5e1a" stroke-width="4" opacity="0.85">
            <line x1="120" y1="150" x2="360" y2="150"/>
            <line x1="110" y1="173" x2="370" y2="173"/>
            <line x1="100" y1="196" x2="380" y2="196"/>
          </g>
          <!-- Three chunky sausages -->
          <rect x="132" y="138" width="128" height="28" rx="14" fill="#c94b24" stroke="#141018" stroke-width="4"/>
          <path d="M158 140v24M190 140v24M222 140v24" stroke="#591808" stroke-width="4"/>
          <rect x="275" y="160" width="84" height="26" rx="13" fill="#e06b34" stroke="#141018" stroke-width="4"/>
          <path d="M300 162v22M330 162v22" stroke="#6b220c" stroke-width="4"/>
          <rect x="148" y="184" width="96" height="24" rx="12" fill="#f0c869" stroke="#141018" stroke-width="4"/>
          <!-- Steam puffs -->
          <g fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.9">
            <path d="M170 112c-8-12 8-22 0-34"/>
            <path d="M240 106c-8-12 8-22 0-34"/>
            <path d="M315 112c-8-12 8-22 0-34"/>
          </g>
          <!-- Comic PROST burst -->
          <g transform="translate(350, 82) rotate(7)">
            <rect x="-48" y="-18" width="96" height="36" rx="10" fill="#ffd400" stroke="#141018" stroke-width="4"/>
            <text x="0" y="6" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="19" fill="#141018">SIZZLE!</text>
          </g>
        </svg>`
    },
    {
      id: 'shrew-train',
      num: '02',
      title: 'Shrew Train',
      tag: 'FOREST PUZZLE',
      url: 'https://shrewtrain.win',
      repo: 'https://github.com/bradflaugher/shrew-train',
      desc: 'Painterly nocturnal forest puzzle where you recruit stray shrews into a growing caravan with cantilever gravity, mossy stones, and daily trails.',
      scene: `
        <svg class="crt-scene" viewBox="0 0 480 270" role="img" aria-label="Shrew Train: moonlit forest caravan of shrews marching to a glowing oak burrow">
          <defs>
            <linearGradient id="st-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0d1538"/>
              <stop offset="70%" stop-color="#1d2f5e"/>
              <stop offset="100%" stop-color="#132238"/>
            </linearGradient>
          </defs>
          <rect width="480" height="270" fill="url(#st-bg)"/>
          <!-- Glowing Moon & Stars -->
          <circle cx="92" cy="64" r="30" fill="#fff2a8" stroke="#141018" stroke-width="3"/>
          <circle cx="170" cy="44" r="3" fill="#fff7cc"/>
          <circle cx="242" cy="56" r="2.5" fill="#fff7cc"/>
          <circle cx="310" cy="36" r="3" fill="#fff7cc"/>
          <!-- Hollow Oak Burrow -->
          <path d="M350 245V88c0-24 22-40 50-40h80v197z" fill="#3b261e" stroke="#141018" stroke-width="4"/>
          <ellipse cx="412" cy="182" rx="34" ry="44" fill="#ff9f2e" stroke="#141018" stroke-width="4"/>
          <ellipse cx="412" cy="186" rx="22" ry="30" fill="#ffe57f"/>
          <!-- Mossy Cliff & Gap -->
          <rect x="0" y="198" width="218" height="72" rx="12" fill="#2c6b47" stroke="#141018" stroke-width="4"/>
          <rect x="0" y="198" width="218" height="16" rx="8" fill="#77c95d" stroke="#141018" stroke-width="3"/>
          <rect x="292" y="198" width="188" height="72" rx="12" fill="#2c6b47" stroke="#141018" stroke-width="4"/>
          <!-- Caravan of Shrews cantilevered across the gap -->
          <g stroke="#141018" stroke-width="3.5" stroke-linecap="round">
            <path d="M115 186 Q142 178 158 186 Q185 178 202 186 Q228 178 248 186 Q274 178 295 186" fill="none" stroke="#ffcf9e" stroke-width="5"/>
            <ellipse cx="105" cy="184" rx="20" ry="13" fill="#7a685b"/>
            <ellipse cx="158" cy="184" rx="20" ry="13" fill="#8f7b6c"/>
            <ellipse cx="212" cy="184" rx="20" ry="13" fill="#7a685b"/>
            <ellipse cx="266" cy="184" rx="20" ry="13" fill="#9c8778"/>
            <circle cx="116" cy="181" r="2.5" fill="#141018"/>
            <circle cx="169" cy="181" r="2.5" fill="#141018"/>
            <circle cx="223" cy="181" r="2.5" fill="#141018"/>
            <circle cx="277" cy="181" r="2.5" fill="#141018"/>
          </g>
          <g transform="translate(212, 114)">
            <rect x="-56" y="-16" width="112" height="30" rx="12" fill="#fffbe9" stroke="#141018" stroke-width="3.5"/>
            <text x="0" y="5" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="16" fill="#141018">HOLD ON!</text>
          </g>
        </svg>`
    },
    {
      id: 'life-of-golf',
      num: '03',
      title: 'Life of Golf',
      tag: 'ISOMETRIC GOLF',
      url: 'https://lifeofgolf.win',
      repo: 'https://github.com/bradflaugher/life-of-golf',
      desc: 'Infinite isometric 3D golf puzzle card game with shot selection cards and an on-device neural caddie right in the browser.',
      scene: `
        <svg class="crt-scene" viewBox="0 0 480 270" role="img" aria-label="Life of Golf: isometric floating golf green with shot arc and red flag">
          <rect width="480" height="270" fill="#f7f1de"/>
          <!-- Isometric floating island -->
          <polygon points="240,78 415,152 240,226 65,152" fill="#2fb865" stroke="#141018" stroke-width="4.5"/>
          <polygon points="65,152 240,226 240,248 65,174" fill="#8b5e3c" stroke="#141018" stroke-width="4"/>
          <polygon points="415,152 240,226 240,248 415,174" fill="#6b442a" stroke="#141018" stroke-width="4"/>
          <!-- Sand Bunker & Putting Green -->
          <ellipse cx="195" cy="166" rx="34" ry="16" fill="#f6d88b" stroke="#141018" stroke-width="3"/>
          <ellipse cx="308" cy="144" rx="46" ry="22" fill="#6be37f" stroke="#141018" stroke-width="3"/>
          <!-- Flagstick -->
          <circle cx="322" cy="142" r="5" fill="#141018"/>
          <line x1="322" y1="142" x2="322" y2="72" stroke="#141018" stroke-width="4"/>
          <polygon points="322,74 365,86 322,98" fill="#ff2e55" stroke="#141018" stroke-width="3.5"/>
          <!-- Dotted shot arc -->
          <path d="M132 152 Q226 32 318 136" fill="none" stroke="#ff7a18" stroke-width="4.5" stroke-dasharray="8 7"/>
          <circle cx="132" cy="152" r="7" fill="#ffffff" stroke="#141018" stroke-width="3"/>
          <!-- Shot Card -->
          <g transform="translate(88, 66) rotate(-8)">
            <rect x="-34" y="-24" width="68" height="48" rx="8" fill="#ffffff" stroke="#141018" stroke-width="3.5"/>
            <text x="0" y="-2" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="14" fill="#169859">WEDGE</text>
            <text x="0" y="16" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="#141018">PAR 4</text>
          </g>
        </svg>`
    },
    {
      id: 'fartbubble',
      num: '04',
      title: 'FART BUBBLE',
      tag: 'ARCADE CLIMBER',
      url: 'https://fartbubble.win',
      repo: 'https://github.com/bradflaugher/fartbubble',
      desc: 'Endless vertical arcade bubble sewer climber starring a ninja Sewer Pig with Game Boy pixel art, Auto-Fart Beat Mode, and floating phone controls.',
      scene: `
        <svg class="crt-scene" viewBox="0 0 480 270" role="img" aria-label="FART BUBBLE: ninja Sewer Pig bouncing on iridescent bubbles in a retro sewer shaft">
          <rect width="480" height="270" fill="#0f380f"/>
          <!-- Brick sewer walls -->
          <rect x="0" y="0" width="76" height="270" fill="#306230" stroke="#0f380f" stroke-width="4"/>
          <rect x="404" y="0" width="76" height="270" fill="#306230" stroke="#0f380f" stroke-width="4"/>
          <g stroke="#0f380f" stroke-width="3">
            <line x1="0" y1="45" x2="76" y2="45"/><line x1="0" y1="90" x2="76" y2="90"/><line x1="0" y1="135" x2="76" y2="135"/><line x1="0" y1="180" x2="76" y2="180"/><line x1="0" y1="225" x2="76" y2="225"/>
            <line x1="404" y1="45" x2="480" y2="45"/><line x1="404" y1="90" x2="480" y2="90"/><line x1="404" y1="135" x2="480" y2="135"/><line x1="404" y1="180" x2="480" y2="180"/><line x1="404" y1="225" x2="480" y2="225"/>
          </g>
          <!-- Iridescent Bubbles -->
          <circle cx="160" cy="182" r="28" fill="#8bac0f" stroke="#9bbc0f" stroke-width="4"/>
          <circle cx="151" cy="172" r="7" fill="#e0f8d0"/>
          <circle cx="315" cy="144" r="34" fill="#8bac0f" stroke="#c8ff1a" stroke-width="4"/>
          <circle cx="303" cy="131" r="8" fill="#e0f8d0"/>
          <circle cx="242" cy="214" r="22" fill="#8bac0f" stroke="#9bbc0f" stroke-width="3.5"/>
          <!-- Ninja Sewer Pig -->
          <g transform="translate(238, 120)">
            <ellipse cx="0" cy="0" rx="34" ry="26" fill="#ff9eb5" stroke="#141018" stroke-width="4"/>
            <!-- Ninja bandana -->
            <rect x="-32" y="-14" width="64" height="12" fill="#ff2e55" stroke="#141018" stroke-width="3"/>
            <polygon points="30,-10 54,-20 48,-2" fill="#ff2e55" stroke="#141018" stroke-width="3"/>
            <!-- Snout & Eyes -->
            <ellipse cx="0" cy="6" rx="13" ry="9" fill="#ff6e91" stroke="#141018" stroke-width="3"/>
            <circle cx="-4" cy="6" r="2.2" fill="#141018"/><circle cx="4" cy="6" r="2.2" fill="#141018"/>
            <circle cx="-12" cy="-7" r="3" fill="#ffffff"/><circle cx="12" cy="-7" r="3" fill="#ffffff"/>
          </g>
          <text x="240" y="54" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="24" fill="#c8ff1a" stroke="#141018" stroke-width="2">POOF! +500</text>
        </svg>`
    },
    {
      id: 'sneaky-sneaky',
      num: '05',
      title: 'Sneaky Sneaky',
      tag: 'COMIC STEALTH',
      url: 'https://sneakysneaky.win',
      repo: 'https://github.com/bradflaugher/sneaky-sneaky',
      desc: 'Weaponless HD-2D comic-book stealth puzzle through superyachts, midnight museums, and secret labs with HVAC ductwork and guaranteed-solvable rooms.',
      scene: `
        <svg class="crt-scene" viewBox="0 0 480 270" role="img" aria-label="Sneaky Sneaky: silhouette stealth agent hiding under an HVAC duct away from a sweeping spotlight">
          <rect width="480" height="270" fill="#121629"/>
          <!-- Brushed-steel HVAC duct -->
          <rect x="0" y="24" width="480" height="36" fill="#9fb1c7" stroke="#141018" stroke-width="4"/>
          <line x1="120" y1="24" x2="120" y2="60" stroke="#141018" stroke-width="3"/>
          <line x1="240" y1="24" x2="240" y2="60" stroke="#141018" stroke-width="3"/>
          <line x1="360" y1="24" x2="360" y2="60" stroke="#141018" stroke-width="3"/>
          <!-- Spotlight Cone -->
          <polygon points="340,60 445,245 205,245" fill="#ffd400" opacity="0.28"/>
          <!-- Museum Floor & Pedestal -->
          <rect x="0" y="216" width="480" height="54" fill="#232946" stroke="#141018" stroke-width="4"/>
          <rect x="148" y="142" width="56" height="74" fill="#ff2e55" stroke="#141018" stroke-width="4"/>
          <polygon points="176,104 192,124 176,140 160,124" fill="#00d2ff" stroke="#141018" stroke-width="3.5"/>
          <!-- Crouching Stealth Agent -->
          <g transform="translate(106, 188)">
            <circle cx="0" cy="-28" r="14" fill="#09070d" stroke="#00d2ff" stroke-width="2.5"/>
            <rect x="-15" y="-12" width="30" height="36" rx="8" fill="#09070d" stroke="#00d2ff" stroke-width="2.5"/>
            <rect x="2" y="-32" width="9" height="4" fill="#00d2ff"/>
          </g>
          <g transform="translate(335, 114) rotate(6)">
            <rect x="-54" y="-16" width="108" height="32" rx="8" fill="#ffd400" stroke="#141018" stroke-width="3.5"/>
            <text x="0" y="6" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="18" fill="#141018">KNOCK!</text>
          </g>
        </svg>`
    },
    {
      id: 'open-world-web',
      num: '06',
      title: 'Open World (Web)',
      tag: 'GBC ADVENTURE',
      url: 'https://open-world.win',
      repo: 'https://github.com/bradflaugher/open-world-web',
      desc: '1:1 Game Boy Color coastal exploration with a 360-degree horizon compass, burning brambles at dusk, touch controls, and generative ambient audio.',
      scene: `
        <svg class="crt-scene" viewBox="0 0 480 270" role="img" aria-label="Open World Web: Game Boy Color coastal sunset with compass bar and glowing lantern">
          <rect width="480" height="270" fill="#1f2854"/>
          <!-- Dusk Sky & Sea -->
          <rect x="0" y="42" width="480" height="96" fill="#ff7a45"/>
          <rect x="0" y="96" width="480" height="42" fill="#ffb84d"/>
          <circle cx="240" cy="128" r="32" fill="#fff2a8"/>
          <rect x="0" y="138" width="480" height="66" fill="#0088c2" stroke="#141018" stroke-width="3"/>
          <!-- Sandy Coast & Lantern -->
          <rect x="0" y="196" width="480" height="74" fill="#e6c87a" stroke="#141018" stroke-width="4"/>
          <circle cx="348" cy="218" r="46" fill="#ffd400" opacity="0.28"/>
          <rect x="338" y="204" width="20" height="28" rx="4" fill="#ffd400" stroke="#141018" stroke-width="3.5"/>
          <!-- 360 Compass Bar -->
          <rect x="28" y="14" width="424" height="24" rx="4" fill="#141018" stroke="#00d2ff" stroke-width="2.5"/>
          <text x="240" y="31" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700" fill="#c8ff1a">W · · · NW · · · [ N ] · · · NE · · · E</text>
        </svg>`
    },
    {
      id: 'pip-pip-pow',
      num: '07',
      title: 'Pip Pip Pow!',
      tag: 'DOMINO LOGIC',
      url: 'https://pippippow.win',
      repo: 'https://github.com/bradflaugher/pip-pip-pow',
      desc: 'Endless domino logic puzzle with colored rule zones, daily challenges, and uniquely solvable boards generated right in the browser.',
      scene: `
        <svg class="crt-scene" viewBox="0 0 480 270" role="img" aria-label="Pip Pip Pow: colorful domino tiles satisfying logic zones with a POW celebration">
          <rect width="480" height="270" fill="#fff4cf"/>
          <!-- Colored rule zones -->
          <rect x="44" y="42" width="180" height="186" rx="14" fill="#b7f5c8" stroke="#169859" stroke-width="5" stroke-dasharray="10 6"/>
          <rect x="256" y="42" width="180" height="186" rx="14" fill="#cceeff" stroke="#1b6fe8" stroke-width="5" stroke-dasharray="10 6"/>
          <!-- Domino 1 -->
          <g transform="translate(74, 86)">
            <rect width="120" height="62" rx="10" fill="#ffffff" stroke="#141018" stroke-width="4.5"/>
            <line x1="60" y1="6" x2="60" y2="56" stroke="#141018" stroke-width="3.5"/>
            <circle cx="20" cy="20" r="6" fill="#141018"/><circle cx="40" cy="42" r="6" fill="#141018"/>
            <circle cx="80" cy="18" r="6" fill="#ff2e55"/><circle cx="100" cy="18" r="6" fill="#ff2e55"/>
            <circle cx="90" cy="31" r="6" fill="#ff2e55"/>
            <circle cx="80" cy="44" r="6" fill="#ff2e55"/><circle cx="100" cy="44" r="6" fill="#ff2e55"/>
          </g>
          <!-- Domino 2 -->
          <g transform="translate(286, 118)">
            <rect width="120" height="62" rx="10" fill="#ffffff" stroke="#141018" stroke-width="4.5"/>
            <line x1="60" y1="6" x2="60" y2="56" stroke="#141018" stroke-width="3.5"/>
            <circle cx="30" cy="31" r="6.5" fill="#1b6fe8"/>
            <circle cx="80" cy="20" r="6" fill="#141018"/><circle cx="100" cy="42" r="6" fill="#141018"/>
            <circle cx="100" cy="20" r="6" fill="#141018"/><circle cx="80" cy="42" r="6" fill="#141018"/>
          </g>
          <!-- POW starburst -->
          <g transform="translate(240, 74) rotate(-8)">
            <polygon points="-58,-18 -20,-32 0,-18 28,-34 56,-14 48,14 60,30 18,22 -6,34 -28,18 -58,28 -44,2" fill="#ffd400" stroke="#141018" stroke-width="4"/>
            <text x="0" y="9" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="24" fill="#ff2e55">POW!</text>
          </g>
        </svg>`
    },
    {
      id: 'box-ticker-chess',
      num: '08',
      title: 'Box-Ticker Chess',
      tag: 'THREE-CHECK CHESS',
      url: 'https://boxtickerchess.win',
      repo: 'https://github.com/bradflaugher/box-ticker-chess',
      desc: 'Form 3-C Three-Check and King of the Hill chess with an on-device engine, pass-and-play, and peer-to-peer online invites.',
      scene: `
        <svg class="crt-scene" viewBox="0 0 480 270" role="img" aria-label="Box-Ticker Chess: Form 3-C chessboard with three red check boxes ticked">
          <rect width="480" height="270" fill="#f3ebd8"/>
          <!-- Mini Chessboard -->
          <g transform="translate(52, 42)" stroke="#141018" stroke-width="3">
            <rect width="184" height="184" fill="#fffdf6"/>
            <rect x="46" y="0" width="46" height="46" fill="#3a4c5e"/><rect x="138" y="0" width="46" height="46" fill="#3a4c5e"/>
            <rect x="0" y="46" width="46" height="46" fill="#3a4c5e"/><rect x="92" y="46" width="46" height="46" fill="#3a4c5e"/>
            <rect x="46" y="92" width="46" height="46" fill="#3a4c5e"/><rect x="138" y="92" width="46" height="46" fill="#3a4c5e"/>
            <rect x="0" y="138" width="46" height="46" fill="#3a4c5e"/><rect x="92" y="138" width="46" height="46" fill="#3a4c5e"/>
            <text x="69" y="128" text-anchor="middle" font-size="36" fill="#ffd400">♔</text>
            <text x="115" y="82" text-anchor="middle" font-size="36" fill="#ff2e55">♞</text>
          </g>
          <!-- Form 3-C Checkboxes -->
          <g transform="translate(268, 52)">
            <text x="0" y="18" font-family="monospace" font-size="14" font-weight="700" fill="#141018">FORM 3-C CHECKS</text>
            <g transform="translate(0, 34)">
              <rect x="0" y="0" width="44" height="44" rx="6" fill="#fff" stroke="#141018" stroke-width="4"/>
              <path d="M10 22l9 10 16-20" fill="none" stroke="#ff2e55" stroke-width="6" stroke-linecap="round"/>
              <rect x="56" y="0" width="44" height="44" rx="6" fill="#fff" stroke="#141018" stroke-width="4"/>
              <path d="M66 22l9 10 16-20" fill="none" stroke="#ff2e55" stroke-width="6" stroke-linecap="round"/>
              <rect x="112" y="0" width="44" height="44" rx="6" fill="#fff" stroke="#141018" stroke-width="4"/>
              <path d="M122 22l9 10 16-20" fill="none" stroke="#ff2e55" stroke-width="6" stroke-linecap="round"/>
            </g>
            <!-- Red Stamp -->
            <g transform="translate(78, 128) rotate(-9)">
              <rect x="-78" y="-24" width="156" height="48" rx="8" fill="none" stroke="#c91439" stroke-width="5"/>
              <text x="0" y="8" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="22" fill="#c91439">THREE CHECKS!</text>
            </g>
          </g>
        </svg>`
    },
    {
      id: 'post-training',
      num: '09',
      title: 'post-training',
      tag: '11.8M BROWSER LLM',
      url: 'https://post-training.win',
      repo: 'https://github.com/bradflaugher/post-training',
      desc: 'A word game run by an 11.8M language model right in the browser — pick four words, amputate, and inspect real softmax probabilities & logits.',
      scene: `
        <svg class="crt-scene" viewBox="0 0 480 270" role="img" aria-label="post-training: 4x4 word puzzle grid with softmax logits from an 11.8M browser model">
          <rect width="480" height="270" fill="#161124"/>
          <!-- Word Tiles -->
          <g font-family="monospace" font-size="13" font-weight="700" text-anchor="middle">
            <rect x="44" y="42" width="90" height="44" rx="8" fill="#00d2ff" stroke="#141018" stroke-width="3.5"/><text x="89" y="69" fill="#141018">TOKEN</text>
            <rect x="144" y="42" width="90" height="44" rx="8" fill="#00d2ff" stroke="#141018" stroke-width="3.5"/><text x="189" y="69" fill="#141018">LOGIT</text>
            <rect x="244" y="42" width="90" height="44" rx="8" fill="#00d2ff" stroke="#141018" stroke-width="3.5"/><text x="289" y="69" fill="#141018">MASK</text>
            <rect x="344" y="42" width="90" height="44" rx="8" fill="#00d2ff" stroke="#141018" stroke-width="3.5"/><text x="389" y="69" fill="#141018">LAYER</text>

            <rect x="44" y="96" width="90" height="44" rx="8" fill="#ffd400" stroke="#141018" stroke-width="3.5"/><text x="89" y="123" fill="#141018">PRISM</text>
            <rect x="144" y="96" width="90" height="44" rx="8" fill="#ff5ec4" stroke="#141018" stroke-width="3.5"/><text x="189" y="123" fill="#141018">EPOCH</text>
            <rect x="244" y="96" width="90" height="44" rx="8" fill="#c8ff1a" stroke="#141018" stroke-width="3.5"/><text x="289" y="123" fill="#141018">SHARD</text>
            <rect x="344" y="96" width="90" height="44" rx="8" fill="#7c4dff" stroke="#141018" stroke-width="3.5"/><text x="389" y="123" fill="#fff">HEADS</text>
          </g>
          <!-- Softmax readout bar -->
          <rect x="44" y="160" width="390" height="70" rx="10" fill="#231a3a" stroke="#3dff8b" stroke-width="3"/>
          <text x="62" y="185" font-family="monospace" font-size="12" font-weight="700" fill="#3dff8b">SOFTMAX P(w | [MASK]) · 11.8M PARAMS</text>
          <rect x="62" y="198" width="248" height="16" rx="4" fill="#3dff8b"/>
          <text x="322" y="211" font-family="monospace" font-size="12" font-weight="700" fill="#ffffff">0.942</text>
        </svg>`
    }
  ];

  // --- 1. Interactive Arcade Cabinet ---
  const crtSlot = document.getElementById('arcade-crt-slot');
  const crtBadge = document.getElementById('arcade-crt-badge');
  const crtCounter = document.getElementById('arcade-crt-counter');
  const dossierTag = document.getElementById('arcade-tag');
  const dossierTitle = document.getElementById('arcade-title');
  const dossierDesc = document.getElementById('arcade-desc');
  const dossierUrl = document.getElementById('arcade-url');
  const playBtn = document.getElementById('arcade-play');
  const srcBtn = document.getElementById('arcade-src');
  const rail = document.getElementById('arcade-rail');
  const prevBtn = document.getElementById('arcade-prev');
  const nextBtn = document.getElementById('arcade-next');
  const pauseBtn = document.getElementById('arcade-pause');
  const joystick = document.getElementById('arcade-joystick');
  const arcadePanel = document.getElementById('arcade');

  if (crtSlot && rail) {
    let index = 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let paused = reducedMotion;
    let hovered = false;
    let focused = false;
    let timer = null;

    const cartridges = GAMES.map((game, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cartridge';
      btn.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      btn.innerHTML = `<span class="cartridge__num">${game.num}</span><span>${game.title}</span>`;
      btn.addEventListener('click', () => {
        showGame(i, true);
      });
      return btn;
    });

    rail.innerHTML = '';
    cartridges.forEach((btn) => rail.appendChild(btn));

    function nudgeJoystick(dir) {
      if (!joystick) return;
      const cls = dir < 0 ? 'tilt-left' : 'tilt-right';
      joystick.classList.remove('tilt-left', 'tilt-right');
      void joystick.offsetWidth;
      joystick.classList.add(cls);
      window.setTimeout(() => joystick.classList.remove(cls), 220);
    }

    function scrollCartridgeIntoRail(btn, smooth) {
      if (!rail || !btn) return;
      const railRect = rail.getBoundingClientRect();
      const btnRect = btn.getBoundingClientRect();
      const targetLeft = rail.scrollLeft + (btnRect.left - railRect.left) - (rail.clientWidth - btnRect.width) / 2;
      const maxLeft = Math.max(0, rail.scrollWidth - rail.clientWidth);
      const clamped = Math.max(0, Math.min(maxLeft, targetLeft));
      if (typeof rail.scrollTo === 'function') {
        rail.scrollTo({ left: clamped, behavior: smooth ? 'smooth' : 'auto' });
      } else {
        rail.scrollLeft = clamped;
      }
    }

    function showGame(nextIdx, shouldScroll) {
      index = (nextIdx + GAMES.length) % GAMES.length;
      const game = GAMES[index];
      crtSlot.innerHTML = game.scene;
      if (crtBadge) crtBadge.textContent = game.tag;
      if (crtCounter) crtCounter.textContent = `${game.num} / 0${GAMES.length}`;
      if (dossierTag) dossierTag.textContent = game.tag;
      if (dossierTitle) dossierTitle.textContent = game.title;
      if (dossierDesc) dossierDesc.textContent = game.desc;
      if (dossierUrl) dossierUrl.textContent = game.url.replace(/^https:\/\//, '');
      if (playBtn) {
        playBtn.href = game.url;
        playBtn.setAttribute('aria-label', `Play ${game.title} at ${game.url}`);
      }
      if (srcBtn) {
        srcBtn.href = game.repo;
        srcBtn.setAttribute('aria-label', `View ${game.title} source on GitHub`);
      }

      cartridges.forEach((btn, i) => {
        const active = i === index;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      if (shouldScroll && cartridges[index]) {
        scrollCartridgeIntoRail(cartridges[index], !reducedMotion);
      }
    }

    function syncPauseBtn() {
      if (!pauseBtn) return;
      pauseBtn.textContent = paused ? '▶ AUTO' : '❚❚ AUTO';
      pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    }

    function startTimer() {
      if (timer) window.clearInterval(timer);
      timer = window.setInterval(() => {
        if (!paused && !hovered && !focused) {
          showGame(index + 1, true);
        }
      }, 4200);
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        nudgeJoystick(-1);
        showGame(index - 1, true);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nudgeJoystick(1);
        showGame(index + 1, true);
      });
    }
    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        paused = !paused;
        syncPauseBtn();
      });
    }
    if (arcadePanel) {
      arcadePanel.addEventListener('mouseenter', () => { hovered = true; });
      arcadePanel.addEventListener('mouseleave', () => { hovered = false; });
      arcadePanel.addEventListener('focusin', () => { focused = true; });
      arcadePanel.addEventListener('focusout', (e) => {
        if (!arcadePanel.contains(e.relatedTarget)) focused = false;
      });
      arcadePanel.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
          nudgeJoystick(-1);
          showGame(index - 1, true);
        } else if (e.key === 'ArrowRight') {
          nudgeJoystick(1);
          showGame(index + 1, true);
        }
      });
    }

    showGame(0, false);
    syncPauseBtn();
    startTimer();
  }

  // --- 2. Interactive divid3 Search Prism ---
  const queryText = document.getElementById('prism-query-text');
  const queryPills = document.querySelectorAll('[data-prism-route]');
  const beams = {
    maps: document.getElementById('beam-maps'),
    ai: document.getElementById('beam-ai'),
    shop: document.getElementById('beam-shop')
  };

  function selectRoute(route, label) {
    if (queryText && label) queryText.textContent = label;
    Object.keys(beams).forEach((key) => {
      const el = beams[key];
      if (!el) return;
      el.setAttribute('opacity', key === route ? '1' : '0.25');
      el.setAttribute('stroke-width', key === route ? '6' : '3');
    });
    queryPills.forEach((pill) => {
      pill.setAttribute('aria-pressed', pill.getAttribute('data-prism-route') === route ? 'true' : 'false');
    });
  }

  queryPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      selectRoute(pill.getAttribute('data-prism-route'), pill.textContent.trim());
    });
  });

  // --- 3. Interactive bf-12c Mini LCD ---
  const calcLcd = document.getElementById('bf12c-lcd');
  const calcKeys = document.querySelectorAll('[data-calc-val]');
  if (calcLcd && calcKeys.length) {
    const presets = {
      N: '360.00  n',
      i: '6.50  i',
      PV: '250,000.00',
      PMT: '-1,580.17',
      FV: '0.00  FV',
      f: 'f  GOLD',
      g: 'g  BLUE',
      ENTER: 'RPN READY',
      CLX: '0.00'
    };
    calcKeys.forEach((key) => {
      key.addEventListener('click', () => {
        const val = key.getAttribute('data-calc-val');
        if (presets[val]) {
          calcLcd.textContent = presets[val];
        }
      });
    });
  }
})();
