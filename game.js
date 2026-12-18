/* =========================================================================
   DESAFÍO POLAR — Lógica principal, iceberg encogible, día/noche y pingüinos
   ========================================================================= */

// Elementos de pantallas y controles
const splashScreen = document.querySelector("#splash-screen");
const loadingFill = document.querySelector("#loading-fill");
const loadingPercent = document.querySelector("#loading-percent");

const snowCanvas = document.querySelector("#snow-canvas");
const snowCtx = snowCanvas.getContext("2d");

const startScreen = document.querySelector("#start-screen");
const playBtn = document.querySelector("#play-btn");
const whyBtn = document.querySelector("#why-btn");
const missionPanel = document.querySelector("#mission-panel");
const missionClose = document.querySelector("#mission-close");

const gameScreen = document.querySelector("#game-screen");
const backMenuBtn = document.querySelector("#back-menu-btn");
const musicToggleBtn = document.querySelector("#music-toggle");
const soundToggleBtn = document.querySelector("#sound-toggle");
const langIngameToggleBtn = document.querySelector("#lang-ingame-toggle");
const openWhyIngameBtn = document.querySelector("#open-why-ingame");

const langEsBtn = document.querySelector("#lang-es");
const langEnBtn = document.querySelector("#lang-en");

const whyModal = document.querySelector("#why-modal");
const whyModalClose = document.querySelector("#why-modal-close");
const whyModalResume = document.querySelector("#why-modal-resume");

// Elementos del HUD y escenario
const playfield = document.querySelector("#playfield");
const skyStars = document.querySelector("#sky-stars");
const santaSkyLayer = document.querySelector("#santa-sky-layer");
const penguinColony = document.querySelector("#penguin-colony");
const playerIceberg = document.querySelector("#player-iceberg");
const seal = document.querySelector("#seal");
const trashLayer = document.querySelector("#trash-layer");
const fxLayer = document.querySelector("#fx-layer");
const milestoneToast = document.querySelector("#milestone-toast");

const scoreElement = document.querySelector("#score");
const highScoreElement = document.querySelector("#high-score");
const levelElement = document.querySelector("#level");
const levelProgressElement = document.querySelector("#level-progress");
const cycleBadge = document.querySelector("#cycle-badge");
const icebergSizeElement = document.querySelector("#iceberg-size");
const livesElement = document.querySelector("#lives");
const statusElement = document.querySelector("#game-status");

const gameOverlay = document.querySelector("#game-overlay");
const overlayTitle = document.querySelector("#overlay-title");
const finalScoreEl = document.querySelector("#final-score");
const finalLevelEl = document.querySelector("#final-level");
const finalPenguinsEl = document.querySelector("#final-penguins");
const overlayFactEl = document.querySelector("#overlay-fact");
const retryBtn = document.querySelector("#retry-btn");
const overlayMenuBtn = document.querySelector("#overlay-menu-btn");

const touchLeftBtn = document.querySelector("#touch-left");
const touchRightBtn = document.querySelector("#touch-right");

// Constantes del juego
const STARTING_LIVES = 3;
const POINTS_PER_LEVEL = 100; // Progresión estilo Dino cada 100 puntos
const DODGE_BONUS = 5;
const SEAL_SPEED = 365;
const INITIAL_ICEBERG_RATIO = 0.88;
const MIN_ICEBERG_RATIO = 0.34;
const SANTA_NIGHT = 10; // Noche polar #10: aparece Santa Claus al fondo
const HIGH_SCORE_KEY = "desafio_polar_hi_v2";
const LANG_KEY = "desafio_polar_lang_v1";

// Diccionario completo Español / English
const TRANSLATIONS = {
  es: {
    pageTitle: "Desafío Polar — Protege la fauna del Ártico",
    splashEyebrow: "Un hogar que debemos proteger",
    gameTitle: "Desafío Polar",
    splashSubtitle: "Preparando el refugio de la familia foca...",
    startBadge: "❄️ Conciencia por el Ártico",
    startLead:
      "Ayuda a nuestra foca a sobrevivir sobre un iceberg que se derrite y encoge mientras esquiva la basura que llega hasta los polos.",
    playNow: "Jugar ahora",
    whyThisGame: "¿Por qué este juego?",
    missionTitle: "¿Por qué existe Desafío Polar?",
    missionP1:
      "<strong>Desafío Polar</strong> nace con el propósito de crear conciencia sobre la <strong>fauna del polo</strong> y el grave impacto que tiene la contaminación humana incluso en los rincones más lejanos del planeta.",
    missionP2:
      "Las <strong>focas</strong> y otras especies polares sufren cada día por los plásticos, latas y residuos que las corrientes arrastran hasta los polos, además de la pérdida progresiva del hielo que necesitan para descansar y cuidar a sus crías.",
    missionBullet1:
      "🧊 <strong>El iceberg que se encoge</strong> simboliza el deshielo acelerado de su hábitat.",
    missionBullet2:
      "🧴 <strong>La basura que cae</strong> representa la contaminación que amenaza la vida marina.",
    missionBullet3:
      "🐧 <strong>Los pingüinos en las noches polares</strong> nos recuerdan toda la fauna que debemos proteger.",
    missionCta:
      "Reducir plásticos de un solo uso, reciclar y cuidar nuestros océanos ayuda a mantener vivos los polos. ¡Gracias por jugar y compartir este mensaje!",
    hintMove: "<kbd>←</kbd> <kbd>→</kbd> o <kbd>A</kbd> <kbd>D</kbd> para moverte",
    hintLevel: "Sube de nivel cada <strong>100 puntos</strong>",
    hintCycle: "Ciclo <strong>Día y Noche Polar</strong>",
    hintMusic: "🎵 <strong>Música polar</strong> incluida",
    gameEyebrow: "Aventura de conciencia ártica",
    chipWhy: "💙 ¿Por qué?",
    chipMenu: "❄️ Menú",
    musicOn: "🎵 Música",
    musicOff: "🔇 Sin música",
    sfxOn: "🔊 Efectos",
    sfxOff: "🔇 Efectos",
    hudLevel: "Nivel",
    hudIceberg: "Iceberg",
    hudLives: "Vidas",
    dayBadge: "☀️ Día Polar",
    nightBadge: (n) => `🌌 Noche #${n}`,
    santaBadge: (n) => `🎅 Noche #${n} · ¡Santa!`,
    livesAria: (n) => `${n} ${n === 1 ? "vida" : "vidas"}`,
    overlayKicker: "❄️ Fin de la travesía",
    overlayNewRecord: "¡Nuevo récord polar!",
    overlayDefaultTitle: "¡El hielo necesita nuestra ayuda!",
    statPoints: "Puntos",
    statLevel: "Nivel",
    statPenguins: "Pingüinos",
    retryBtn: "↻ Jugar de nuevo",
    mainMenuBtn: "Menú principal",
    touchLeft: "◀ Izquierda",
    touchRight: "Derecha ▶",
    modalWhyTitle: "💙 ¿Por qué creé Desafío Polar?",
    modalWhyP1:
      "Este juego fue creado para crear conciencia sobre la <strong>fauna del polo</strong> y recordar que las <strong>focas</strong> sufren directamente las consecuencias de la contaminación y la basura que llega hasta los polos.",
    modalWhyP2:
      "Mientras juegas, el iceberg se agrieta y encoge con cada nivel y la basura cae más rápido: es una pequeña muestra de lo difícil que se vuelve su hogar cuando no cuidamos el planeta. En cada noche polar, los pingüinos que aparecen al fondo nos acompañan para recordarnos que toda la vida polar merece un océano limpio.",
    modalWhyResume: "Seguir protegiendo el Ártico",
    footerMission:
      "🌍 Hecho para crear conciencia sobre la fauna del polo y proteger a las focas de la contaminación y la basura marina.",
    footerSignedBy: "Creado y firmado por",
    statusStart: "¡Esquiva la basura! Cada 100 puntos subes de nivel y el iceberg se encoge.",
    statusDayIdle: "Esquiva la basura que cae y aguanta sobre el iceberg.",
    statusNightIdle: "Noche Polar: disfruta de los pingüinos al fondo y esquiva la basura.",
    statusSantaIdle: "Noche Polar #10: ¡Santa y sus renos te acompañan desde la aurora!",
    statusHurt: (n) =>
      `¡Cuidado con la basura! Te quedan ${n} ${n === 1 ? "vida" : "vidas"}.`,
    statusGameOver:
      "¡Buen intento! Presiona «Jugar de nuevo» para proteger otra vez a la foca.",
    toastSanta: "🎅 ¡Noche Polar #10! ¡Santa Claus cruza el cielo del Polo Norte!",
    statusSanta:
      "¡Mágico! Llegaste a la Noche Polar #10: Santa y sus renos vuelan por la aurora.",
    toastNightOne: (night, lv) =>
      `🌌 Noche #${night} · Nivel ${lv} · Un pingüino aparece al fondo`,
    toastNightMany: (night, lv, count) =>
      `🌌 Noche #${night} · Nivel ${lv} · Ya hay ${count} pingüinos al fondo`,
    statusNightUp: (lv) =>
      `¡Nivel ${lv}! El iceberg se rompió un poco y aparecieron pingüinos bajo la aurora.`,
    toastDayUp: (lv) => `☀️ Nivel ${lv} · ¡Nuevo día polar! La basura cae más rápido`,
    statusDayUp: (lv) =>
      `¡Nivel ${lv}! Amanece en el Ártico, pero el iceberg sigue encogiéndose.`,
    toastLevelUp: (lv) => `🧊 Nivel ${lv} · ¡El iceberg se encoge!`,
    statusLevelUp: (lv) =>
      `¡Nivel ${lv}! La basura cae más rápido y queda menos hielo.`,
    trashLabels: [
      "Botella de plástico",
      "Lata de aluminio",
      "Bolsa de plástico",
      "Envase contaminante",
      "Aros plásticos",
    ],
    facts: [
      "Más de 8 millones de toneladas de plástico llegan a los océanos cada año, amenazando directamente a las focas y a la fauna polar.",
      "El hielo marino del Ártico es vital para que las focas descansen y cuiden a sus crías. Cuidar el clima protege su hogar.",
      "Evitar plásticos de un solo uso y reciclar correctamente reduce la basura que las corrientes marinas llevan hasta los polos.",
      "Las redes y empaques plásticos a la deriva representan uno de los mayores peligros para mamíferos marinos como focas y pingüinos.",
    ],
  },
  en: {
    pageTitle: "Polar Challenge — Protect Arctic Wildlife",
    splashEyebrow: "A home we must protect",
    gameTitle: "Polar Challenge",
    splashSubtitle: "Preparing the seal family's icy home...",
    startBadge: "❄️ Arctic Wildlife Awareness",
    startLead:
      "Help our seal survive on a melting, shrinking iceberg while dodging the ocean trash reaching the poles.",
    playNow: "Play now",
    whyThisGame: "Why this game?",
    missionTitle: "Why does Polar Challenge exist?",
    missionP1:
      "<strong>Polar Challenge</strong> was created to raise awareness about <strong>polar wildlife</strong> and the serious impact of human pollution even in the most remote corners of Earth.",
    missionP2:
      "<strong>Seals</strong> and other polar animals suffer every day from plastics, cans, and waste carried to the poles by ocean currents, alongside the shrinking ice they rely on to rest and raise their pups.",
    missionBullet1:
      "🧊 <strong>The shrinking iceberg</strong> symbolizes the rapid melting of their habitat.",
    missionBullet2:
      "🧴 <strong>Falling trash</strong> represents ocean pollution threatening marine life.",
    missionBullet3:
      "🐧 <strong>Penguins during polar nights</strong> remind us of all the wildlife we must protect.",
    missionCta:
      "Cutting single-use plastics, recycling, and caring for our oceans help keep the poles alive. Thank you for playing and sharing this message!",
    hintMove: "<kbd>←</kbd> <kbd>→</kbd> or <kbd>A</kbd> <kbd>D</kbd> to move",
    hintLevel: "Level up every <strong>100 points</strong>",
    hintCycle: "<strong>Polar Day & Night</strong> cycle",
    hintMusic: "🎵 <strong>Polar soundtrack</strong> included",
    gameEyebrow: "An Arctic awareness adventure",
    chipWhy: "💙 Why?",
    chipMenu: "❄️ Menu",
    musicOn: "🎵 Music",
    musicOff: "🔇 Music off",
    sfxOn: "🔊 SFX",
    sfxOff: "🔇 SFX off",
    hudLevel: "Level",
    hudIceberg: "Iceberg",
    hudLives: "Lives",
    dayBadge: "☀️ Polar Day",
    nightBadge: (n) => `🌌 Night #${n}`,
    santaBadge: (n) => `🎅 Night #${n} · Santa!`,
    livesAria: (n) => `${n} ${n === 1 ? "life" : "lives"}`,
    overlayKicker: "❄️ Journey complete",
    overlayNewRecord: "New Polar High Score!",
    overlayDefaultTitle: "The ice needs our help!",
    statPoints: "Score",
    statLevel: "Level",
    statPenguins: "Penguins",
    retryBtn: "↻ Play again",
    mainMenuBtn: "Main menu",
    touchLeft: "◀ Left",
    touchRight: "Right ▶",
    modalWhyTitle: "💙 Why I created Polar Challenge",
    modalWhyP1:
      "This game was made to raise awareness about <strong>polar wildlife</strong> and remind us that <strong>seals</strong> directly suffer from the pollution and trash reaching the poles.",
    modalWhyP2:
      "As you play, the iceberg cracks and shrinks with each level while trash falls faster—a glimpse of how fragile their home becomes when we neglect our planet. Each polar night, penguins appear in the distance to remind us that all polar life deserves a clean ocean.",
    modalWhyResume: "Keep protecting the Arctic",
    footerMission:
      "🌍 Made to raise awareness about polar wildlife and protect seals from pollution and marine trash.",
    footerSignedBy: "Created and signed by",
    statusStart: "Dodge the falling trash! Every 100 points you level up and the iceberg shrinks.",
    statusDayIdle: "Dodge the falling trash and hold steady on the iceberg.",
    statusNightIdle: "Polar Night: enjoy the penguins in the distance and dodge the trash.",
    statusSantaIdle: "Polar Night #10: Santa and his reindeer are watching from the aurora!",
    statusHurt: (n) =>
      `Watch out for trash! ${n} ${n === 1 ? "life" : "lives"} remaining.`,
    statusGameOver:
      'Nice try! Press "Play again" to protect the seal once more.',
    toastSanta: "🎅 Polar Night #10! Santa Claus is flying across the North Pole sky!",
    statusSanta:
      "Magical! You reached Polar Night #10: Santa and his reindeer soar across the aurora.",
    toastNightOne: (night, lv) =>
      `🌌 Night #${night} · Level ${lv} · A penguin appears in the distance`,
    toastNightMany: (night, lv, count) =>
      `🌌 Night #${night} · Level ${lv} · ${count} penguins are now in the distance`,
    statusNightUp: (lv) =>
      `Level ${lv}! The iceberg cracked a bit and penguins appeared under the aurora.`,
    toastDayUp: (lv) => `☀️ Level ${lv} · New polar day! Trash is falling faster`,
    statusDayUp: (lv) =>
      `Level ${lv}! Dawn breaks over the Arctic, and the iceberg keeps shrinking.`,
    toastLevelUp: (lv) => `🧊 Level ${lv} · The iceberg is shrinking!`,
    statusLevelUp: (lv) =>
      `Level ${lv}! Trash is falling faster and less ice remains.`,
    trashLabels: [
      "Plastic bottle",
      "Aluminum can",
      "Plastic bag",
      "Polluting canister",
      "Plastic six-pack rings",
    ],
    facts: [
      "Over 8 million tons of plastic enter our oceans every year, directly threatening seals and polar wildlife.",
      "Arctic sea ice is essential for seals to rest and care for their pups. Protecting the climate protects their home.",
      "Reducing single-use plastics and recycling properly helps stop trash carried by ocean currents to the poles.",
      "Drifting plastic packaging and nets are among the greatest dangers facing marine mammals like seals and penguins.",
    ],
  },
};

let currentLang = localStorage.getItem(LANG_KEY) === "en" ? "en" : "es";
let lastFactIndex = 0;
let lastWasNewRecord = false;

function t() {
  return TRANSLATIONS[currentLang] || TRANSLATIONS.es;
}

// SVGs adorables y cohesivos de basura marina
const TRASH_SVGS = [
  // Botella de plástico
  {
    label: "Botella de plástico",
    svg: `<svg viewBox="0 0 36 40" xmlns="http://www.w3.org/2000/svg">
      <rect x="13" y="3" width="10" height="5" rx="2" fill="#2d9cdb"/>
      <path d="M14 8 H22 L25 14 V33 C25 35.5 23 37 20.5 37 H15.5 C13 37 11 35.5 11 33 V14 Z" fill="#cdefff" stroke="#53a9d6" stroke-width="2"/>
      <rect x="12" y="19" width="12" height="8" rx="1.5" fill="#46b3e6" opacity="0.8"/>
      <line x1="14.5" y1="13" x2="14.5" y2="32" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
    </svg>`,
  },
  // Lata aplastada
  {
    label: "Lata de aluminio",
    svg: `<svg viewBox="0 0 36 40" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="18" cy="8" rx="9.5" ry="3.5" fill="#d9e5ec" stroke="#758f9f" stroke-width="1.8"/>
      <path d="M8.5 8 L10 21 L8.5 32 C8.5 34.5 12.8 36 18 36 C23.2 36 27.5 34.5 27.5 32 L26 20 L27.5 8 Z" fill="#ef6f7b" stroke="#b64754" stroke-width="1.8"/>
      <path d="M10 17 Q18 20 26 17" fill="none" stroke="#ffd4d9" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="18" cy="8" rx="4" ry="1.4" fill="#6b8392"/>
    </svg>`,
  },
  // Bolsa de plástico
  {
    label: "Bolsa de plástico",
    svg: `<svg viewBox="0 0 36 40" xmlns="http://www.w3.org/2000/svg">
      <path d="M11 6 C11 12 13 13 15 13 H21 C23 13 25 12 25 6 L28 7 C29 14 29 24 27 34 C24 36 12 36 9 34 C7 24 7 14 8 7 Z" fill="#f2fbff" stroke="#85b5cc" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M13 20 Q18 23 23 19" fill="none" stroke="#a6cde0" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M12 26 Q18 29 24 26" fill="none" stroke="#a6cde0" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`,
  },
  // Envase / tambor contaminante
  {
    label: "Envase contaminante",
    svg: `<svg viewBox="0 0 36 40" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="20" height="27" rx="4" fill="#f4b954" stroke="#bd7d1f" stroke-width="2"/>
      <rect x="13" y="4" width="10" height="4" rx="1.5" fill="#9c6a1f"/>
      <line x1="8" y1="16" x2="28" y2="16" stroke="#c88926" stroke-width="2"/>
      <line x1="8" y1="27" x2="28" y2="27" stroke="#c88926" stroke-width="2"/>
      <circle cx="18" cy="21.5" r="3" fill="#fff0c9"/>
    </svg>`,
  },
  // Aros de plástico
  {
    label: "Aros plásticos",
    svg: `<svg viewBox="0 0 36 40" xmlns="http://www.w3.org/2000/svg">
      <g fill="none" stroke="#9ad8ee" stroke-width="3">
        <circle cx="13" cy="14" r="5.5"/>
        <circle cx="23" cy="14" r="5.5"/>
        <circle cx="13" cy="26" r="5.5"/>
        <circle cx="23" cy="26" r="5.5"/>
      </g>
      <g fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.85">
        <circle cx="13" cy="14" r="5.5"/>
        <circle cx="23" cy="14" r="5.5"/>
        <circle cx="13" cy="26" r="5.5"/>
        <circle cx="23" cy="26" r="5.5"/>
      </g>
    </svg>`,
  },
];

// Configuración de los pingüinos adorables que aparecen poco a poco en el fondo cada noche
const PENGUIN_SLOTS = [
  { left: "11%", bottom: 24, scale: 1.0, flip: false, baby: false, delay: "0s" },
  { left: "82%", bottom: 25, scale: 0.98, flip: true, baby: false, delay: "0.4s" },
  { left: "21%", bottom: 22, scale: 0.86, flip: false, baby: true, delay: "0.9s" },
  { left: "73%", bottom: 23, scale: 0.92, flip: true, baby: false, delay: "0.2s" },
  { left: "5%", bottom: 21, scale: 0.88, flip: false, baby: false, delay: "0.7s" },
  { left: "90%", bottom: 22, scale: 0.82, flip: true, baby: true, delay: "1.1s" },
  { left: "30%", bottom: 18, scale: 0.84, flip: true, baby: false, delay: "0.5s" },
];

// Estado del juego
const keys = new Set();
const touchState = { left: false, right: false };
const trashItems = [];
let penguinElements = [];

let mode = "splash"; // 'splash' | 'start' | 'playing' | 'paused' | 'gameover'
let soundEnabled = true;
let musicEnabled = true;
let audioCtx = null;
let musicMasterGain = null;
let musicTimerId = null;
let musicStep = 0;

let rawScore = 0;
let score = 0;
let highScore = Number(localStorage.getItem(HIGH_SCORE_KEY) || 0);
let level = 1;
let lives = STARTING_LIVES;
let isNight = false;
let nightsVisited = 0;
let visiblePenguins = 0;

let sealX = 0;
let sealFacing = 1; // 1 derecha, -1 izquierda
let invulnerableRemaining = 0;
let icebergRatio = INITIAL_ICEBERG_RATIO;
let spawnElapsed = 0;
let lastSpawnX = -1;
let statusRemaining = 0;
let toastTimer = null;
let previousTime = 0;

// Estado de los copitos de nieve en la pantalla de inicio
let snowFlakes = [];
let snowRunning = false;
let snowFrameId = 0;

/* =========================================================================
   AUDIO Y CANCIÓN DE FONDO POLAR CON WEB AUDIO API
   ========================================================================= */
const NOTE_FREQ = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, B5: 987.77,
  C6: 1046.5,
};

// Melodía acogedora de aventura ártica (cajita de música / celesta polar) — 32 pasos
const POLAR_MELODY = [
  "E5", null, "G5", null, "C6", "B5", "A5", null,
  "G5", null, "E5", "D5", "E5", null, null, null,
  "F5", null, "A5", null, "G5", "F5", "E5", null,
  "D5", null, "G5", "E5", "C5", null, null, null,
];

const POLAR_BASS = [
  "C3", null, null, null, "G3", null, null, null,
  "A3", null, null, null, "E3", null, null, null,
  "F3", null, null, null, "C3", null, null, null,
  "G3", null, null, null, "C3", null, "G3", null,
];

// Variación navideña especial cuando Santa aparece en la Noche Polar #10
const SANTA_MELODY = [
  "E5", "E5", "E5", null, "E5", "E5", "E5", null,
  "E5", "G5", "C5", "D5", "E5", null, null, null,
  "F5", "F5", "F5", "F5", "F5", "E5", "E5", "E5",
  "E5", "D5", "D5", "E5", "D5", null, "G5", null,
];

const SANTA_BASS = [
  "C3", null, "G3", null, "C3", null, "G3", null,
  "C3", null, "G3", null, "C3", null, "E3", null,
  "F3", null, "C3", null, "C3", null, "G3", null,
  "D3", null, "G3", null, "G3", null, "B3", null,
];

function ensureAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
    musicMasterGain = audioCtx.createGain();
    musicMasterGain.gain.value = 0.16;
    musicMasterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function ensureAudio() {
  if (!soundEnabled) return null;
  return ensureAudioContext();
}

function playMusicVoice(freq, duration, type, volume, startTime) {
  if (!audioCtx || !musicMasterGain || !freq) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gain);
  gain.connect(musicMasterGain);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.03);
}

function playSleighBellShimmer(startTime) {
  if (!audioCtx || !musicMasterGain) return;
  // Pequeño destello metálico suave tipo cascabel
  playMusicVoice(2637, 0.09, "sine", 0.06, startTime);
  playMusicVoice(3135, 0.07, "sine", 0.045, startTime + 0.02);
}

function tickBackgroundMusic() {
  if (!musicEnabled || !audioCtx || audioCtx.state !== "running") return;

  const isSantaActive = isNight && nightsVisited === SANTA_NIGHT && mode === "playing";
  const melody = isSantaActive ? SANTA_MELODY : POLAR_MELODY;
  const bass = isSantaActive ? SANTA_BASS : POLAR_BASS;
  const idx = musicStep % melody.length;
  const now = audioCtx.currentTime + 0.02;

  // Ajustar volumen suavemente según estado
  const targetGain = mode === "paused" || mode === "gameover" ? 0.07 : 0.16;
  musicMasterGain.gain.setTargetAtTime(targetGain, now, 0.12);

  const melNote = melody[idx];
  const bassNote = bass[idx];

  if (melNote && NOTE_FREQ[melNote]) {
    const f = NOTE_FREQ[melNote];
    // Voz principal dulce tipo celesta polar
    playMusicVoice(f, 0.36, "triangle", 0.34, now);
    // Brillo cristalino una octava arriba
    playMusicVoice(f * 2, 0.22, "sine", isNight ? 0.1 : 0.06, now);
  }

  if (bassNote && NOTE_FREQ[bassNote]) {
    playMusicVoice(NOTE_FREQ[bassNote], 0.52, "sine", 0.24, now);
  }

  // En noche polar o con Santa, agregar destellos suaves en contratiempo
  if (isSantaActive && idx % 2 === 1) {
    playSleighBellShimmer(now);
  } else if (isNight && idx % 4 === 2 && !melNote) {
    playMusicVoice(NOTE_FREQ.G5, 0.24, "sine", 0.07, now);
  }

  musicStep += 1;
}

function startBackgroundMusic() {
  if (!musicEnabled) return;
  const ctx = ensureAudioContext();
  if (!ctx) return;
  if (musicTimerId !== null) return;
  // Paso cada 230ms (~130 BPM en corcheas)
  musicTimerId = window.setInterval(tickBackgroundMusic, 230);
}

function stopBackgroundMusic() {
  if (musicTimerId !== null) {
    window.clearInterval(musicTimerId);
    musicTimerId = null;
  }
}

function playTone(freq, duration, type = "sine", volume = 0.08, delay = 0) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playMilestoneSound() {
  // Sonido alegre de doble nota inspirado en Chrome Dino
  playTone(587.33, 0.11, "triangle", 0.09, 0);
  playTone(880.0, 0.22, "triangle", 0.1, 0.11);
}

function playSantaChime() {
  // Campanas festivas mágicas al aparecer Santa en la Noche 10
  playTone(659.25, 0.12, "triangle", 0.1, 0);
  playTone(659.25, 0.12, "triangle", 0.1, 0.13);
  playTone(659.25, 0.24, "triangle", 0.11, 0.26);
  playTone(1046.5, 0.32, "sine", 0.08, 0.42);
}

function playCrackSound() {
  playTone(170, 0.12, "sawtooth", 0.05, 0);
  playTone(115, 0.16, "triangle", 0.06, 0.06);
}

function playHurtSound() {
  playTone(240, 0.12, "sawtooth", 0.07, 0);
  playTone(150, 0.2, "sawtooth", 0.07, 0.09);
}

/* =========================================================================
   CREACIÓN DE ESTRELLAS Y PINGÜINOS ADORABLES EN EL FONDO
   ========================================================================= */
function buildStars() {
  skyStars.innerHTML = "";
  const count = 34;
  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement("span");
    dot.className = "star-dot";
    const size = (1.5 + Math.random() * 2.4).toFixed(1);
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${(3 + Math.random() * 94).toFixed(1)}%`;
    dot.style.top = `${(6 + Math.random() * 82).toFixed(1)}%`;
    dot.style.setProperty("--twinkle-dur", `${(1.8 + Math.random() * 2.6).toFixed(2)}s`);
    dot.style.animationDelay = `${(Math.random() * 2.5).toFixed(2)}s`;
    skyStars.append(dot);
  }
}

function createPenguinSvg(isBaby) {
  const bodyColor = isBaby ? "#647e96" : "#22364a";
  const headColor = isBaby ? "#7793ad" : "#284057";
  const bellyColor = isBaby ? "#f5fbff" : "#ffffff";

  return `<svg viewBox="0 0 48 56" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Patitas -->
    <ellipse cx="18" cy="51" rx="5.5" ry="2.8" fill="#ffa84c"/>
    <ellipse cx="30" cy="51" rx="5.5" ry="2.8" fill="#ffa84c"/>
    <!-- Aletas laterales -->
    <ellipse cx="9.5" cy="34" rx="4.5" ry="10" transform="rotate(16 9.5 34)" fill="${bodyColor}"/>
    <ellipse cx="38.5" cy="34" rx="4.5" ry="10" transform="rotate(-16 38.5 34)" fill="${bodyColor}"/>
    <!-- Cuerpo gordito -->
    <ellipse cx="24" cy="34" rx="15" ry="17.5" fill="${bodyColor}"/>
    <!-- Pancita blanca -->
    <ellipse cx="24" cy="37" rx="10.2" ry="12.8" fill="${bellyColor}"/>
    <!-- Cabecita redonda -->
    <circle cx="24" cy="18" r="12.5" fill="${headColor}"/>
    <!-- Parche facial claro -->
    <circle cx="19.5" cy="19.5" r="5.4" fill="${bellyColor}"/>
    <circle cx="28.5" cy="19.5" r="5.4" fill="${bellyColor}"/>
    <!-- Ojos kawaii brillantes (mismo estilo que la foca) -->
    <circle cx="19.2" cy="18.2" r="2.6" fill="#132230"/>
    <circle cx="18.5" cy="17.3" r="0.95" fill="#ffffff"/>
    <circle cx="28.8" cy="18.2" r="2.6" fill="#132230"/>
    <circle cx="28.1" cy="17.3" r="0.95" fill="#ffffff"/>
    <!-- Mejillas rosadas -->
    <ellipse cx="15.2" cy="21.5" rx="2.6" ry="1.5" fill="#ff9bb3" opacity="0.72"/>
    <ellipse cx="32.8" cy="21.5" rx="2.6" ry="1.5" fill="#ff9bb3" opacity="0.72"/>
    <!-- Piquito adorable -->
    <path d="M21 21.5 Q24 19.5 27 21.5 L24 25.5 Z" fill="#ffaa48"/>
  </svg>`;
}

function buildPenguinColony() {
  penguinColony.innerHTML = "";
  penguinElements = PENGUIN_SLOTS.map((slot) => {
    const wrapper = document.createElement("div");
    wrapper.className = "bg-penguin";
    wrapper.style.left = slot.left;
    wrapper.style.bottom = `${slot.bottom}px`;
    wrapper.style.setProperty("--peng-scale", String(slot.scale));
    wrapper.style.setProperty("--waddle-dur", `${2.3 + Math.random() * 1.1}s`);
    wrapper.style.setProperty("--waddle-delay", slot.delay);

    const inner = document.createElement("div");
    inner.className = "bg-penguin-inner";
    if (slot.flip) {
      inner.style.transform = "scaleX(-1)";
    }
    inner.innerHTML = createPenguinSvg(slot.baby);
    wrapper.append(inner);
    penguinColony.append(wrapper);
    return wrapper;
  });
}

function revealMorePenguins() {
  // Cada noche polar van apareciendo pingüinos poco a poco al fondo (1 en la 1ra noche, luego 2 por noche)
  const toAdd = nightsVisited === 1 ? 1 : 2;
  const target = Math.min(penguinElements.length, visiblePenguins + toAdd);
  for (let i = visiblePenguins; i < target; i += 1) {
    const delayMs = (i - visiblePenguins) * 350;
    window.setTimeout(() => {
      if (mode === "playing" || mode === "paused") {
        penguinElements[i].classList.add("is-visible");
      }
    }, delayMs);
  }
  visiblePenguins = target;
}

/* =========================================================================
   COPITOS DE NIEVE EN LA PANTALLA DE INICIO
   ========================================================================= */
function resizeSnowCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  snowCanvas.width = Math.floor(window.innerWidth * dpr);
  snowCanvas.height = Math.floor(window.innerHeight * dpr);
  snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function initSnowFlakes() {
  resizeSnowCanvas();
  const count = Math.min(85, Math.max(46, Math.floor(window.innerWidth / 16)));
  snowFlakes = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: 2 + Math.random() * 4.5,
    speedY: 22 + Math.random() * 42,
    drift: (Math.random() - 0.5) * 18,
    phase: Math.random() * Math.PI * 2,
    crystal: Math.random() > 0.58,
    alpha: 0.45 + Math.random() * 0.5,
    rotation: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 0.9,
  }));
}

function drawCrystalFlake(ctx, x, y, r, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.96)";
  ctx.shadowColor = "rgba(38, 125, 172, 0.34)";
  ctx.shadowBlur = 4;
  ctx.lineWidth = Math.max(1.1, r * 0.26);
  ctx.lineCap = "round";
  for (let i = 0; i < 6; i += 1) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r * 1.55);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.8);
    ctx.lineTo(r * 0.42, -r * 1.16);
    ctx.moveTo(0, -r * 0.8);
    ctx.lineTo(-r * 0.42, -r * 1.16);
    ctx.stroke();
  }
  ctx.restore();
}

let lastSnowTime = 0;
function animateSnow(now) {
  if (!snowRunning) return;
  const dt = Math.min((now - lastSnowTime) / 1000 || 0.016, 0.05);
  lastSnowTime = now;

  snowCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (const flake of snowFlakes) {
    flake.phase += dt * 1.4;
    flake.y += flake.speedY * dt;
    flake.x += (flake.drift + Math.sin(flake.phase) * 14) * dt;
    flake.rotation += flake.spin * dt;

    if (flake.y > window.innerHeight + 12) {
      flake.y = -12;
      flake.x = Math.random() * window.innerWidth;
    }
    if (flake.x < -16) flake.x = window.innerWidth + 16;
    if (flake.x > window.innerWidth + 16) flake.x = -16;

    snowCtx.globalAlpha = flake.alpha;
    if (flake.crystal) {
      drawCrystalFlake(snowCtx, flake.x, flake.y, flake.radius, flake.rotation);
    } else {
      snowCtx.fillStyle = "#ffffff";
      snowCtx.beginPath();
      snowCtx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      snowCtx.fill();
    }
  }
  snowCtx.globalAlpha = 1;
  snowFrameId = window.requestAnimationFrame(animateSnow);
}

function setSnowActive(active) {
  snowCanvas.classList.toggle("is-active", active);
  if (active && !snowRunning) {
    snowRunning = true;
    lastSnowTime = performance.now();
    if (!snowFlakes.length) initSnowFlakes();
    snowFrameId = window.requestAnimationFrame(animateSnow);
  } else if (!active && snowRunning) {
    snowRunning = false;
    window.cancelAnimationFrame(snowFrameId);
  }
}

/* =========================================================================
   PANTALLA DE CARGA INICIAL (FAMILIA DE FOCAS)
   ========================================================================= */
function runInitialSplash() {
  const duration = 2200;
  const start = performance.now();

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(1, elapsed / duration);
    // Suavizado suave
    const eased = 1 - Math.pow(1 - progress, 2.2);
    const pct = Math.round(eased * 100);
    loadingFill.style.width = `${pct}%`;
    loadingPercent.textContent = `${pct}%`;

    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      window.setTimeout(() => {
        splashScreen.classList.add("is-leaving");
        mode = "start";
        setSnowActive(true);
        window.setTimeout(() => {
          splashScreen.hidden = true;
        }, 680);
      }, 240);
    }
  }

  window.requestAnimationFrame(step);
}

/* =========================================================================
   GEOMETRÍA DEL ICEBERG Y LA FOCA
   ========================================================================= */
function fieldWidth() {
  return playfield.clientWidth;
}

function fieldHeight() {
  return playfield.clientHeight;
}

function sealWidth() {
  return seal.offsetWidth || 82;
}

function sealHeight() {
  return seal.offsetHeight || 56;
}

function getIcebergRatioForLevel(lv) {
  // Nivel 1: 88%, luego se encoge progresivamente cada nivel hasta un mínimo jugable
  const ratios = [0.88, 0.78, 0.69, 0.60, 0.52, 0.45, 0.39, 0.35];
  const base = ratios[Math.min(lv - 1, ratios.length - 1)];
  const minBySeal = (sealWidth() * 2.35) / Math.max(fieldWidth(), 300);
  return Math.max(MIN_ICEBERG_RATIO, minBySeal, base);
}

function getIcebergBounds() {
  const w = fieldWidth();
  const bergWidth = w * icebergRatio;
  const left = (w - bergWidth) / 2;
  const right = left + bergWidth;
  return { left, right, width: bergWidth };
}

function applyIcebergVisuals(animateCrack = false) {
  playerIceberg.style.width = `${(icebergRatio * 100).toFixed(1)}%`;

  // Nivel de grietas visibles según el desgaste del iceberg
  const crackLevel = Math.min(4, Math.max(0, level - 1));
  playerIceberg.dataset.cracks = String(crackLevel);

  // Porcentaje visual en el HUD (Nivel 1 = 100%, bajando hacia ~38%)
  const pct = Math.max(35, Math.round((icebergRatio / INITIAL_ICEBERG_RATIO) * 100));
  icebergSizeElement.textContent = `${pct}%`;

  if (animateCrack) {
    playerIceberg.classList.remove("is-cracking");
    void playerIceberg.offsetWidth;
    playerIceberg.classList.add("is-cracking");
    spawnIceBreakChunks();
    playCrackSound();
  }

  clampSealToIceberg();
}

function clampSealToIceberg() {
  const bounds = getIcebergBounds();
  const margin = sealWidth() * 0.44;
  const minX = bounds.left + margin;
  const maxX = bounds.right - margin;
  sealX = Math.max(minX, Math.min(maxX, sealX));
  seal.style.left = `${sealX}px`;
}

function spawnIceBreakChunks() {
  const bounds = getIcebergBounds();
  const baseTop = fieldHeight() - 78;

  [-1, 1].forEach((side) => {
    const edgeX = side === -1 ? bounds.left : bounds.right - 20;
    for (let i = 0; i < 2; i += 1) {
      const chunk = document.createElement("div");
      chunk.className = "ice-chunk";
      chunk.style.left = `${edgeX + side * (i * 10)}px`;
      chunk.style.top = `${baseTop + i * 8}px`;
      chunk.style.setProperty("--chunk-dx", `${side * (18 + Math.random() * 26)}px`);
      chunk.style.setProperty("--chunk-rot", `${side * (45 + Math.random() * 65)}deg`);
      fxLayer.append(chunk);
      window.setTimeout(() => chunk.remove(), 980);
    }

    // Salpicaduras en el agua
    for (let j = 0; j < 4; j += 1) {
      const drop = document.createElement("div");
      drop.className = "splash-drop";
      drop.style.left = `${edgeX + 6}px`;
      drop.style.top = `${fieldHeight() - 36}px`;
      drop.style.setProperty("--splash-dx", `${side * (8 + Math.random() * 26)}px`);
      drop.style.setProperty("--splash-dy", `${-(14 + Math.random() * 22)}px`);
      fxLayer.append(drop);
      window.setTimeout(() => drop.remove(), 580);
    }
  });
}

function spawnScorePopup(x, y, text) {
  const pop = document.createElement("span");
  pop.className = "score-pop";
  pop.textContent = text;
  pop.style.left = `${x}px`;
  pop.style.top = `${y}px`;
  fxLayer.append(pop);
  window.setTimeout(() => pop.remove(), 680);
}

/* =========================================================================
   HUD, TOASTS Y DÍA / NOCHE POLAR
   ========================================================================= */
function formatDinoScore(value) {
  return String(Math.floor(value)).padStart(5, "0");
}

function updateHud() {
  scoreElement.textContent = formatDinoScore(score);
  highScoreElement.textContent = formatDinoScore(highScore);
  levelElement.textContent = String(level);

  const progressPct = Math.min(100, ((score % POINTS_PER_LEVEL) / POINTS_PER_LEVEL) * 100);
  levelProgressElement.style.width = `${progressPct}%`;

  livesElement.textContent = Array.from({ length: STARTING_LIVES }, (_, idx) =>
    idx < lives ? "♥" : "♡",
  ).join(" ");
  livesElement.setAttribute("aria-label", t().livesAria(lives));
}

function updateAudioButtons() {
  const dict = t();
  musicToggleBtn.setAttribute("aria-pressed", String(musicEnabled));
  musicToggleBtn.textContent = musicEnabled ? dict.musicOn : dict.musicOff;
  soundToggleBtn.setAttribute("aria-pressed", String(soundEnabled));
  soundToggleBtn.textContent = soundEnabled ? dict.sfxOn : dict.sfxOff;
}

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "es";
  localStorage.setItem(LANG_KEY, currentLang);
  document.documentElement.lang = currentLang;

  const dict = t();
  document.title = dict.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  // Estado visual de los botones de idioma (menú y en juego)
  langEsBtn.classList.toggle("is-active", currentLang === "es");
  langEsBtn.setAttribute("aria-pressed", String(currentLang === "es"));
  langEnBtn.classList.toggle("is-active", currentLang === "en");
  langEnBtn.setAttribute("aria-pressed", String(currentLang === "en"));
  langIngameToggleBtn.textContent = currentLang === "es" ? "🌐 EN" : "🌐 ES";

  updateAudioButtons();
  updateHud();
  setDayNight(isNight);

  // Actualizar textos dinámicos en curso según el modo
  if (mode === "gameover") {
    overlayTitle.textContent = lastWasNewRecord
      ? dict.overlayNewRecord
      : dict.overlayDefaultTitle;
    overlayFactEl.textContent = dict.facts[lastFactIndex % dict.facts.length];
    statusElement.textContent = dict.statusGameOver;
  } else if (statusRemaining <= 0) {
    if (isNight && nightsVisited === SANTA_NIGHT) {
      statusElement.textContent = dict.statusSantaIdle;
    } else if (isNight) {
      statusElement.textContent = dict.statusNightIdle;
    } else if (score === 0) {
      statusElement.textContent = dict.statusStart;
    } else {
      statusElement.textContent = dict.statusDayIdle;
    }
  }
}

function blinkMilestoneScore() {
  scoreElement.classList.remove("score-blink");
  void scoreElement.offsetWidth;
  scoreElement.classList.add("score-blink");
}

function showToast(message, durationMs = 2400) {
  milestoneToast.textContent = message;
  milestoneToast.classList.add("is-shown");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    milestoneToast.classList.remove("is-shown");
  }, durationMs);
}

function setStatus(message, duration = 0) {
  statusElement.textContent = message;
  statusRemaining = duration;
}

function setDayNight(night) {
  isNight = night;
  const santaActive = night && nightsVisited === SANTA_NIGHT;
  playfield.classList.toggle("is-night", night);
  document.body.classList.toggle("night-ambient", night && mode !== "start");
  santaSkyLayer.classList.toggle("is-active", santaActive);

  const dict = t();
  if (!night) {
    cycleBadge.textContent = dict.dayBadge;
  } else if (santaActive) {
    cycleBadge.textContent = dict.santaBadge(nightsVisited);
  } else {
    cycleBadge.textContent = dict.nightBadge(nightsVisited);
  }
}

function handleLevelUp(newLevel) {
  level = newLevel;
  icebergRatio = getIcebergRatioForLevel(level);
  applyIcebergVisuals(true);
  blinkMilestoneScore();

  const dict = t();
  // Ciclo Día / Noche estilo Chrome Dino (niveles pares = Noche Polar con nuevos pingüinos al fondo)
  const shouldBeNight = level % 2 === 0;
  if (shouldBeNight && !isNight) {
    nightsVisited += 1;
    setDayNight(true);
    revealMorePenguins();

    if (nightsVisited === SANTA_NIGHT) {
      musicStep = 0; // Inicia la variación navideña desde el compás 1
      playSantaChime();
      showToast(dict.toastSanta, 3800);
      setStatus(dict.statusSanta, 4.2);
    } else {
      playMilestoneSound();
      const msg =
        visiblePenguins === 1
          ? dict.toastNightOne(nightsVisited, level)
          : dict.toastNightMany(nightsVisited, level, visiblePenguins);
      showToast(msg, 2900);
      setStatus(dict.statusNightUp(level), 3.4);
    }
  } else if (!shouldBeNight && isNight) {
    playMilestoneSound();
    setDayNight(false);
    showToast(dict.toastDayUp(level), 2600);
    setStatus(dict.statusDayUp(level), 3);
  } else {
    playMilestoneSound();
    showToast(dict.toastLevelUp(level), 2400);
    setStatus(dict.statusLevelUp(level), 2.8);
  }
}

/* =========================================================================
   BASURA Y COLISIONES
   ========================================================================= */
function createTrash() {
  const bounds = getIcebergBounds();
  const trashW = 40;
  const padding = 34;
  const minSpawn = Math.max(8, bounds.left - padding);
  const maxSpawn = Math.min(fieldWidth() - trashW - 8, bounds.right + padding - trashW);

  let x = minSpawn + Math.random() * Math.max(10, maxSpawn - minSpawn);
  // Evitar dos basuras exactamente pegadas en la misma columna imposible
  if (lastSpawnX >= 0 && Math.abs(x - lastSpawnX) < 36 && maxSpawn - minSpawn > 90) {
    x = x > (minSpawn + maxSpawn) / 2 ? x - 56 : x + 56;
    x = Math.max(minSpawn, Math.min(maxSpawn, x));
  }
  lastSpawnX = x;

  const variantIdx = Math.floor(Math.random() * TRASH_SVGS.length);
  const variant = TRASH_SVGS[variantIdx];
  const element = document.createElement("div");
  element.className = "trash";
  element.innerHTML = variant.svg;
  element.setAttribute("role", "img");
  element.setAttribute("aria-label", t().trashLabels[variantIdx] || variant.label);
  element.style.left = `${x}px`;
  element.style.top = "-46px";
  trashLayer.append(element);

  trashItems.push({
    element,
    x,
    y: -46,
    rot: (Math.random() - 0.5) * 26,
    rotSpeed: (Math.random() - 0.5) * 95,
    speedFactor: 0.92 + Math.random() * 0.22,
  });
}

function overlapsSeal(item) {
  const sW = sealWidth();
  const sH = sealHeight();
  const sealBottomOffset = window.innerWidth <= 680 ? 70 : 72;

  // Hitbox ligeramente más justa para que esquivar se sienta ágil
  const sealLeft = sealX - sW * 0.36;
  const sealRight = sealX + sW * 0.36;
  const sealBottom = fieldHeight() - sealBottomOffset;
  const sealTop = sealBottom - sH * 0.78;

  const itemLeft = item.x + 7;
  const itemRight = item.x + 33;
  const itemTop = item.y + 6;
  const itemBottom = item.y + 38;

  return (
    sealLeft < itemRight &&
    sealRight > itemLeft &&
    sealTop < itemBottom &&
    sealBottom > itemTop
  );
}

function loseLife() {
  if (invulnerableRemaining > 0) return false;

  lives -= 1;
  playHurtSound();
  updateHud();

  if (lives <= 0) {
    triggerGameOver();
    return true;
  }

  invulnerableRemaining = 1.15;
  seal.classList.remove("is-hurt");
  void seal.offsetWidth;
  seal.classList.add("is-hurt");

  setStatus(t().statusHurt(lives), 2);
  return false;
}

function triggerGameOver() {
  mode = "gameover";
  keys.clear();
  touchState.left = false;
  touchState.right = false;
  seal.classList.remove("is-moving");

  const dict = t();
  if (score > highScore) {
    highScore = score;
    localStorage.setItem(HIGH_SCORE_KEY, String(highScore));
    lastWasNewRecord = true;
    overlayTitle.textContent = dict.overlayNewRecord;
  } else {
    lastWasNewRecord = false;
    overlayTitle.textContent = dict.overlayDefaultTitle;
  }

  updateHud();
  finalScoreEl.textContent = String(score);
  finalLevelEl.textContent = String(level);
  finalPenguinsEl.textContent = String(visiblePenguins);
  lastFactIndex = Math.floor(Math.random() * dict.facts.length);
  overlayFactEl.textContent = dict.facts[lastFactIndex];
  gameOverlay.hidden = false;
  setStatus(dict.statusGameOver);
}

/* =========================================================================
   INICIO, REINICIO Y CAMBIO DE PANTALLAS
   ========================================================================= */
function clearTrashAndFx() {
  trashItems.forEach((item) => item.element.remove());
  trashItems.length = 0;
  fxLayer.innerHTML = "";
}

function startNewRun() {
  clearTrashAndFx();
  keys.clear();
  touchState.left = false;
  touchState.right = false;

  rawScore = 0;
  score = 0;
  level = 1;
  lives = STARTING_LIVES;
  nightsVisited = 0;
  visiblePenguins = 0;
  invulnerableRemaining = 0;
  spawnElapsed = 0;
  lastSpawnX = -1;
  icebergRatio = INITIAL_ICEBERG_RATIO;

  penguinElements.forEach((el) => el.classList.remove("is-visible"));
  setDayNight(false);

  sealX = fieldWidth() / 2;
  sealFacing = 1;
  seal.classList.remove("facing-left", "is-moving", "is-hurt");
  seal.classList.add("facing-right");

  applyIcebergVisuals(false);
  updateHud();

  gameOverlay.hidden = true;
  milestoneToast.classList.remove("is-shown");
  setStatus(t().statusStart);

  mode = "playing";
  previousTime = performance.now();
  playfield.focus({ preventScroll: true });
}

function openGameScreen() {
  startScreen.hidden = true;
  gameScreen.hidden = false;
  setSnowActive(false);
  ensureAudioContext();
  startBackgroundMusic();
  window.scrollTo({ top: 0, behavior: "instant" });
  // Esperar un frame para que el playfield tenga dimensiones reales
  window.requestAnimationFrame(() => {
    startNewRun();
  });
}

function returnToStartMenu() {
  mode = "start";
  clearTrashAndFx();
  keys.clear();
  touchState.left = false;
  touchState.right = false;
  gameOverlay.hidden = true;
  whyModal.hidden = true;
  gameScreen.hidden = true;
  startScreen.hidden = false;
  santaSkyLayer.classList.remove("is-active");
  document.body.classList.remove("night-ambient");
  setSnowActive(true);
}

/* =========================================================================
   BUCLE PRINCIPAL DEL JUEGO
   ========================================================================= */
function updateStatus(delta) {
  if (statusRemaining <= 0) return;
  statusRemaining -= delta;
  if (statusRemaining <= 0) {
    const dict = t();
    if (isNight && nightsVisited === SANTA_NIGHT) {
      setStatus(dict.statusSantaIdle);
    } else if (isNight) {
      setStatus(dict.statusNightIdle);
    } else {
      setStatus(dict.statusDayIdle);
    }
  }
}

function update(delta) {
  if (mode !== "playing") return;

  // 1. Movimiento horizontal de la foca + giro de cabeza izquierda/derecha
  const moveRight =
    keys.has("ArrowRight") || keys.has("d") || keys.has("D") || touchState.right;
  const moveLeft =
    keys.has("ArrowLeft") || keys.has("a") || keys.has("A") || touchState.left;
  const direction = Number(moveRight) - Number(moveLeft);

  if (direction !== 0) {
    sealFacing = direction > 0 ? 1 : -1;
    seal.classList.toggle("facing-right", sealFacing === 1);
    seal.classList.toggle("facing-left", sealFacing === -1);
    seal.classList.add("is-moving");

    sealX += direction * SEAL_SPEED * delta;
    clampSealToIceberg();
  } else {
    seal.classList.remove("is-moving");
  }

  if (invulnerableRemaining > 0) {
    invulnerableRemaining = Math.max(0, invulnerableRemaining - delta);
    if (invulnerableRemaining === 0) {
      seal.classList.remove("is-hurt");
    }
  }

  // 2. Progresión continua estilo Chrome Dino (acelera ligeramente con el nivel)
  const passiveRate = 8.5 + (level - 1) * 0.9;
  rawScore += passiveRate * delta;

  // 3. Generación de basura (más frecuente en niveles altos)
  const spawnInterval = Math.max(0.35, 1.05 - (level - 1) * 0.085);
  spawnElapsed += delta;
  if (spawnElapsed >= spawnInterval) {
    spawnElapsed -= spawnInterval;
    createTrash();
  }

  // 4. Caída de basura (acelera progresivamente)
  const baseFallSpeed = Math.min(440, 165 + (level - 1) * 30 + score * 0.06);
  const fHeight = fieldHeight();

  for (let i = trashItems.length - 1; i >= 0; i -= 1) {
    const item = trashItems[i];
    item.y += baseFallSpeed * item.speedFactor * delta;
    item.rot += item.rotSpeed * delta;
    item.element.style.top = `${item.y}px`;
    item.element.style.transform = `rotate(${item.rot.toFixed(1)}deg)`;

    if (overlapsSeal(item)) {
      item.element.remove();
      trashItems.splice(i, 1);
      if (loseLife()) {
        return;
      }
      continue;
    }

    if (item.y > fHeight - 28) {
      // Basura esquivada -> salpicadura y bono de puntos
      spawnScorePopup(item.x + 20, fHeight - 48, `+${DODGE_BONUS}`);
      item.element.remove();
      trashItems.splice(i, 1);
      rawScore += DODGE_BONUS;
    }
  }

  // 5. Actualizar puntaje, récord y comprobar cambio de nivel cada 100 puntos
  const nextScore = Math.floor(rawScore);
  if (nextScore !== score) {
    score = nextScore;
    if (score > highScore) {
      highScore = score;
    }

    const nextLevel = Math.floor(score / POINTS_PER_LEVEL) + 1;
    if (nextLevel > level) {
      handleLevelUp(nextLevel);
    }
    updateHud();
  }

  updateStatus(delta);
}

function gameLoop(time) {
  const delta = Math.min((time - previousTime) / 1000 || 0, 0.05);
  previousTime = time;
  update(delta);
  window.requestAnimationFrame(gameLoop);
}

/* =========================================================================
   EVENTOS DE UI, TECLADO Y CONTROLES TÁCTILES
   ========================================================================= */
playBtn.addEventListener("click", openGameScreen);
retryBtn.addEventListener("click", startNewRun);
backMenuBtn.addEventListener("click", returnToStartMenu);
overlayMenuBtn.addEventListener("click", returnToStartMenu);

// Toggle "¿Por qué este juego?" en pantalla de inicio
whyBtn.addEventListener("click", () => {
  const isHidden = missionPanel.hidden;
  missionPanel.hidden = !isHidden;
  whyBtn.setAttribute("aria-expanded", String(isHidden));
  if (isHidden) {
    missionPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
});

missionClose.addEventListener("click", () => {
  missionPanel.hidden = true;
  whyBtn.setAttribute("aria-expanded", "false");
});

// Modal "¿Por qué?" durante la partida (pausa el juego automáticamente)
function openWhyModal() {
  if (mode === "playing") {
    mode = "paused";
  }
  keys.clear();
  whyModal.hidden = false;
}

function closeWhyModal() {
  whyModal.hidden = true;
  if (mode === "paused") {
    mode = "playing";
    previousTime = performance.now();
    playfield.focus({ preventScroll: true });
  }
}

openWhyIngameBtn.addEventListener("click", openWhyModal);
whyModalClose.addEventListener("click", closeWhyModal);
whyModalResume.addEventListener("click", closeWhyModal);
whyModal.addEventListener("click", (event) => {
  if (event.target === whyModal) closeWhyModal();
});

// Iniciar música de fondo automáticamente tras la primera interacción del usuario
function unlockMusicOnFirstInteraction() {
  if (musicEnabled) {
    ensureAudioContext();
    startBackgroundMusic();
  }
}
window.addEventListener("pointerdown", unlockMusicOnFirstInteraction, { once: true });
window.addEventListener("keydown", unlockMusicOnFirstInteraction, { once: true });

// Cambio de idioma Español / English (desde el menú y desde la partida)
langEsBtn.addEventListener("click", () => applyLanguage("es"));
langEnBtn.addEventListener("click", () => applyLanguage("en"));
langIngameToggleBtn.addEventListener("click", () => {
  applyLanguage(currentLang === "es" ? "en" : "es");
});

// Toggle música de fondo
musicToggleBtn.addEventListener("click", () => {
  musicEnabled = !musicEnabled;
  updateAudioButtons();
  if (musicEnabled) {
    ensureAudioContext();
    startBackgroundMusic();
  } else {
    stopBackgroundMusic();
  }
});

// Toggle efectos de sonido
soundToggleBtn.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  updateAudioButtons();
  if (soundEnabled) {
    playTone(660, 0.09, "triangle", 0.06);
  }
});

// Teclado
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !whyModal.hidden) {
    closeWhyModal();
    return;
  }

  if (mode === "gameover" && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    startNewRun();
    return;
  }

  if (mode === "playing" && ["ArrowLeft", "ArrowRight", "a", "A", "d", "D"].includes(event.key)) {
    event.preventDefault();
    keys.add(event.key);
  }
});

window.addEventListener("keyup", (event) => {
  keys.delete(event.key);
});

window.addEventListener("blur", () => {
  keys.clear();
  touchState.left = false;
  touchState.right = false;
});

// Controles táctiles / pointer
function bindTouchButton(button, side) {
  const activate = (e) => {
    e.preventDefault();
    touchState[side] = true;
  };
  const deactivate = () => {
    touchState[side] = false;
  };
  button.addEventListener("pointerdown", activate);
  button.addEventListener("pointerup", deactivate);
  button.addEventListener("pointerleave", deactivate);
  button.addEventListener("pointercancel", deactivate);
}

bindTouchButton(touchLeftBtn, "left");
bindTouchButton(touchRightBtn, "right");

// Resize
window.addEventListener("resize", () => {
  if (snowRunning) {
    resizeSnowCanvas();
  }
  if (!gameScreen.hidden) {
    icebergRatio = getIcebergRatioForLevel(level);
    applyIcebergVisuals(false);
  }
});

/* =========================================================================
   ARRANQUE INICIAL
   ========================================================================= */
buildStars();
buildPenguinColony();
applyLanguage(currentLang);
highScoreElement.textContent = formatDinoScore(highScore);
runInitialSplash();
window.requestAnimationFrame(gameLoop);
