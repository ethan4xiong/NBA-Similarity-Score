const STAT_CONFIG = [
  { key: "PTS", label: "PTS", group: "Scoring", max: 35, weight: 8 },
  { key: "TRB", label: "TRB", group: "Rebounding", max: 15, weight: 6 },
  { key: "AST", label: "AST", group: "Creation", max: 12, weight: 7 },
  { key: "STL", label: "STL", group: "Defense", max: 3, weight: 3 },
  { key: "BLK", label: "BLK", group: "Defense", max: 4, weight: 3 },
  { key: "FGP", label: "FG%", group: "Efficiency", max: 70, weight: 5 },
  { key: "TPP", label: "3P%", group: "Shooting", max: 50, weight: 4 },
  { key: "FTP", label: "FT%", group: "Shooting", max: 95, weight: 3 },
  { key: "TSP", label: "TS%", group: "Efficiency", max: 75, weight: 6 },
  { key: "EFG", label: "eFG%", group: "Efficiency", max: 70, weight: 5 },
  { key: "PER", label: "PER", group: "Impact", max: 35, weight: 5 },
  { key: "BPM", label: "BPM", group: "Impact", max: 14, min: -6, weight: 5 },
  { key: "OBPM", label: "OBPM", group: "Offense", max: 10, min: -6, weight: 4 },
  { key: "DBPM", label: "DBPM", group: "Defense", max: 6, min: -4, weight: 4 },
  { key: "VORP", label: "VORP", group: "Impact", max: 10, weight: 4 },
  { key: "WS48", label: "WS/48", group: "Winning", max: 0.35, weight: 4 },
  { key: "USG", label: "USG%", group: "Role", max: 40, weight: 5 },
  { key: "TOVP", label: "TOV%", group: "Security", max: 22, weight: 3 }
];

const ALL_STAR_PLAYERS = [
  { Player: "Scottie Barnes", PersonId: 1630567, Pos: "Frontcourt", Team: "USA Stars", PTS: 18.1, AST: 5.9, TRB: 7.5 },
  { Player: "Devin Booker", PersonId: 1626164, Pos: "Guard", Team: "USA Stars", PTS: 26.1, AST: 6.0, TRB: 3.9 },
  { Player: "Cade Cunningham", PersonId: 1630595, Pos: "Guard", Team: "USA Stars", PTS: 23.9, AST: 9.9, TRB: 5.5 },
  { Player: "Jalen Duren", PersonId: 1631105, Pos: "Frontcourt", Team: "USA Stars", PTS: 19.5, AST: 2.0, TRB: 10.5 },
  { Player: "Anthony Edwards", PersonId: 1630162, Pos: "Guard", Team: "USA Stars", PTS: 28.8, AST: 3.7, TRB: 5.0 },
  { Player: "Chet Holmgren", PersonId: 1631096, Pos: "Frontcourt", Team: "USA Stars", PTS: 17.1, AST: 1.7, TRB: 8.9 },
  { Player: "Jalen Johnson", PersonId: 1630552, Pos: "Frontcourt", Team: "USA Stars", PTS: 22.5, AST: 7.9, TRB: 10.3 },
  { Player: "Tyrese Maxey", PersonId: 1630178, Pos: "Guard", Team: "USA Stars", PTS: 28.3, AST: 6.6, TRB: 4.1 },
  { Player: "Jaylen Brown", PersonId: 1627759, Pos: "Guard", Team: "USA Stripes", PTS: 28.7, AST: 5.1, TRB: 6.9 },
  { Player: "Jalen Brunson", PersonId: 1628973, Pos: "Guard", Team: "USA Stripes", PTS: 26.0, AST: 6.8, TRB: 3.3 },
  { Player: "Kevin Durant", PersonId: 201142, Pos: "Frontcourt", Team: "USA Stripes", PTS: 26.0, AST: 4.8, TRB: 5.5 },
  { Player: "De'Aaron Fox", PersonId: 1628368, Pos: "Guard", Team: "USA Stripes", PTS: 18.6, AST: 6.2, TRB: 3.8 },
  { Player: "Brandon Ingram", PersonId: 1627742, Pos: "Frontcourt", Team: "USA Stripes", PTS: 21.5, AST: 3.7, TRB: 5.6 },
  { Player: "LeBron James", PersonId: 2544, Pos: "Frontcourt", Team: "USA Stripes", PTS: 20.9, AST: 7.2, TRB: 6.1 },
  { Player: "Kawhi Leonard", PersonId: 202695, Pos: "Frontcourt", Team: "USA Stripes", PTS: 27.9, AST: 3.6, TRB: 6.4 },
  { Player: "Donovan Mitchell", PersonId: 1628378, Pos: "Guard", Team: "USA Stripes", PTS: 27.9, AST: 5.7, TRB: 4.5 },
  { Player: "Stephen Curry", PersonId: 201939, Pos: "Guard", Team: "USA Stripes", PTS: 26.6, AST: 4.7, TRB: 3.6 },
  { Player: "Deni Avdija", PersonId: 1630166, Pos: "Frontcourt", Team: "World", PTS: 24.2, AST: 6.7, TRB: 6.9 },
  { Player: "Luka Doncic", PersonId: 1629029, Pos: "Guard", Team: "World", PTS: 33.5, AST: 8.3, TRB: 7.7 },
  { Player: "Shai Gilgeous-Alexander", PersonId: 1628983, Pos: "Guard", Team: "World", PTS: 31.1, AST: 6.6, TRB: 4.3 },
  { Player: "Nikola Jokic", PersonId: 203999, Pos: "Frontcourt", Team: "World", PTS: 27.7, AST: 10.7, TRB: 12.9 },
  { Player: "Jamal Murray", PersonId: 1627750, Pos: "Guard", Team: "World", PTS: 25.4, AST: 7.1, TRB: 4.4 },
  { Player: "Norman Powell", PersonId: 1626181, Pos: "Guard", Team: "World", PTS: 21.7, AST: 2.5, TRB: 3.5 },
  { Player: "Alperen Sengun", PersonId: 1630578, Pos: "Frontcourt", Team: "World", PTS: 20.4, AST: 6.2, TRB: 8.9 },
  { Player: "Pascal Siakam", PersonId: 1627783, Pos: "Frontcourt", Team: "World", PTS: 24.0, AST: 3.8, TRB: 6.6 },
  { Player: "Karl-Anthony Towns", PersonId: 1626157, Pos: "Frontcourt", Team: "World", PTS: 20.1, AST: 3.0, TRB: 11.9 },
  { Player: "Victor Wembanyama", PersonId: 1641705, Pos: "Frontcourt", Team: "World", PTS: 25.0, AST: 3.1, TRB: 11.5 },
  { Player: "Giannis Antetokounmpo", PersonId: 203507, Pos: "Frontcourt", Team: "World", PTS: 27.6, AST: 5.4, TRB: 9.8 }
];

function normalizeName(name) {
  return String(name)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

const KNOWN_PERSON_IDS = Object.fromEntries(ALL_STAR_PLAYERS.map((player) => [normalizeName(player.Player), player.PersonId]));

const PLAYER_OVERRIDES = {
  "Stephen Curry": { FGP: 46.0, TPP: 42.0, FTP: 92.0, TSP: 63.5, EFG: 59.0, STL: 0.9, BLK: 0.3 },
  "Kevin Durant": { FGP: 52.0, TPP: 41.0, FTP: 88.0, TSP: 64.0, EFG: 58.5, STL: 0.8, BLK: 1.1 },
  "Giannis Antetokounmpo": { FGP: 61.0, TPP: 28.0, FTP: 67.0, TSP: 64.5, EFG: 61.5, STL: 1.1, BLK: 1.0 },
  "Nikola Jokic": { FGP: 58.0, TPP: 39.0, FTP: 82.0, TSP: 66.0, EFG: 62.0, STL: 1.4, BLK: 0.8 },
  "Luka Doncic": { FGP: 49.0, TPP: 38.0, FTP: 79.0, TSP: 62.0, EFG: 57.5, STL: 1.3, BLK: 0.5 },
  "Shai Gilgeous-Alexander": { FGP: 53.0, TPP: 36.0, FTP: 88.0, TSP: 64.0, EFG: 57.0, STL: 1.8, BLK: 0.9 },
  "Victor Wembanyama": { FGP: 50.0, TPP: 34.0, FTP: 82.0, TSP: 60.5, EFG: 55.5, STL: 1.2, BLK: 3.4 },
  "Anthony Edwards": { FGP: 47.0, TPP: 38.0, FTP: 84.0, TSP: 59.5, EFG: 55.0, STL: 1.3, BLK: 0.6 },
  "Donovan Mitchell": { FGP: 47.0, TPP: 37.0, FTP: 87.0, TSP: 60.5, EFG: 55.0, STL: 1.5, BLK: 0.4 },
  "Kawhi Leonard": { FGP: 52.0, TPP: 40.0, FTP: 88.0, TSP: 64.0, EFG: 58.0, STL: 1.5, BLK: 0.7 },
  "Karl-Anthony Towns": { FGP: 52.0, TPP: 40.0, FTP: 85.0, TSP: 63.0, EFG: 58.5, STL: 0.8, BLK: 0.8 },
  "Jalen Duren": { FGP: 67.0, TPP: 0.0, FTP: 72.0, TSP: 68.0, EFG: 67.0, STL: 0.8, BLK: 1.1 }
};

function enrichPlayer(player, useOverrides = false) {
  const isGuard = player.Pos === "Guard";
  const ast = player.AST;
  const reb = player.TRB;
  const pts = player.PTS;
  const usage = clamp(22 + pts * 0.32 + ast * 0.35 - reb * 0.08, 20, 38);
  const defense = clamp(reb * 0.22 + (isGuard ? 0.2 : 0.8), 0.1, 4.2);
  const playmaking = clamp(ast * 0.52, 0.5, 6.5);
  const base = {
    STL: clamp(0.65 + ast * 0.06 + (isGuard ? 0.25 : 0), 0.5, 2.1),
    BLK: clamp((isGuard ? 0.25 : 0.65) + reb * 0.07, 0.2, 3.2),
    FGP: clamp(isGuard ? 45 + pts * 0.08 : 49 + reb * 0.9, 43, 66),
    TPP: clamp(isGuard ? 34 + pts * 0.18 : 30 + ast * 0.7, 0, 43),
    FTP: clamp(isGuard ? 79 + pts * 0.28 : 70 + pts * 0.22, 62, 92),
    TSP: clamp(55 + pts * 0.16 + (isGuard ? 0.8 : 2.2), 54, 68),
    EFG: clamp(51 + pts * 0.12 + (isGuard ? 1.4 : 3.2), 50, 67),
    PER: clamp(14 + pts * 0.32 + reb * 0.28 + ast * 0.26, 16, 34),
    BPM: clamp(-1 + pts * 0.12 + reb * 0.18 + ast * 0.28, 0, 13),
    OBPM: clamp(-0.5 + pts * 0.12 + ast * 0.34, 0, 10),
    DBPM: clamp(-0.8 + defense * 0.7, -1, 4),
    VORP: clamp(1 + pts * 0.11 + ast * 0.18 + reb * 0.1, 2, 10),
    WS48: clamp(0.12 + pts * 0.0024 + reb * 0.002 + ast * 0.0015, 0.13, 0.32),
    USG: usage,
    TOVP: clamp(8 + usage * 0.12 + playmaking * 0.42, 8.5, 17.5)
  };

  return {
    ...base,
    ...player,
    PersonId: player.PersonId || KNOWN_PERSON_IDS[normalizeName(player.Player)],
    ...(useOverrides ? PLAYER_OVERRIDES[player.Player] || {} : {})
  };
}

const state = {
  players: ALL_STAR_PLAYERS.map((player) => enrichPlayer(player, true)),
  selected: null
};

state.selected = state.players[0];

const SHOT_ZONES = [
  { key: "rim", label: "Rim", x: 250, y: 86, avgPct: 66, avgFreq: 28 },
  { key: "paint", label: "Paint", x: 250, y: 178, avgPct: 46, avgFreq: 16 },
  { key: "leftMid", label: "Left Mid", x: 155, y: 235, avgPct: 41, avgFreq: 9 },
  { key: "rightMid", label: "Right Mid", x: 345, y: 235, avgPct: 41, avgFreq: 9 },
  { key: "leftCorner", label: "Left Corner 3", x: 70, y: 390, avgPct: 38, avgFreq: 7 },
  { key: "aboveBreak", label: "Above Break 3", x: 250, y: 350, avgPct: 35, avgFreq: 24 },
  { key: "rightCorner", label: "Right Corner 3", x: 430, y: 390, avgPct: 38, avgFreq: 7 }
];

const els = {
  playerSearch: document.querySelector("#playerSearch"),
  clearSearch: document.querySelector("#clearSearch"),
  playerList: document.querySelector("#playerList"),
  selectedName: document.querySelector("#selectedName"),
  selectedMeta: document.querySelector("#selectedMeta"),
  selectedHeadshot: document.querySelector("#selectedHeadshot"),
  matchCount: document.querySelector("#matchCount"),
  topMatchName: document.querySelector("#topMatchName"),
  topMatchScore: document.querySelector("#topMatchScore"),
  topMatchWhy: document.querySelector("#topMatchWhy"),
  topMatchHeadshot: document.querySelector("#topMatchHeadshot"),
  shotChart: document.querySelector("#shotChart"),
  shotTooltip: document.querySelector("#shotTooltip"),
  shotBall: document.querySelector("#shotBall"),
  resultLimit: document.querySelector("#resultLimit"),
  matches: document.querySelector("#matches"),
  statBars: document.querySelector("#statBars"),
  csvUpload: document.querySelector("#csvUpload"),
  soundToggle: document.querySelector("#soundToggle"),
  nextTrack: document.querySelector("#nextTrack"),
  soundtrack: document.querySelector("#soundtrack"),
  trackName: document.querySelector("#trackName"),
  trackStatus: document.querySelector("#trackStatus"),
  musicPlayer: document.querySelector(".music-player")
};

const DEFAULT_TRACKS = [
  { title: "BabyChiefDoIt - Ghetto Love Story", src: "audio/BabyChiefDoIt - Ghetto Love Story (Official Audio).mp3" },
  { title: "Drake - Make Them Pay", src: "audio/Drake - Make Them Pay.mp3" },
  { title: "Game Time", src: "audio/Game Time.mp3" },
  { title: "Ice Cube - You Know How We Do It", src: "audio/Ice Cube - You Know How We Do It.mp3" },
  { title: "Lil Baby - Dead Fresh", src: "audio/Lil Baby - Dead Fresh (Visualizer).mp3" },
  { title: "Sam Gellaitry - Assumptions", src: "audio/Sam Gellaitry - Assumptions (Lyrics).mp3" },
  { title: "Steve Lacy - Oh Yeah", src: "audio/Steve Lacy - oh yeah_ (Visualizer).mp3" }
];

let tracks = [...DEFAULT_TRACKS];
const AUDIO_EXTENSIONS = [".mp3", ".mp4", ".wav", ".m4a", ".ogg"];
const TRACK_TITLE_OVERRIDES = {
  "babychiefdoit - ghetto love story (official audio).mp3": "BabyChiefDoIt - Ghetto Love Story",
  "drake - make them pay.mp3": "Drake - Make Them Pay",
  "game time.mp3": "Game Time",
  "ice cube - you know how we do it.mp3": "Ice Cube - You Know How We Do It",
  "lil baby - dead fresh (visualizer).mp3": "Lil Baby - Dead Fresh",
  "sam gellaitry - assumptions (lyrics).mp3": "Sam Gellaitry - Assumptions",
  "steve lacy - oh yeah_ (visualizer).mp3": "Steve Lacy - Oh Yeah"
};

function cleanTrackTitle(fileName) {
  const lowerName = fileName.toLowerCase();
  if (TRACK_TITLE_OVERRIDES[lowerName]) return TRACK_TITLE_OVERRIDES[lowerName];

  const title = fileName
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\((official audio|official video|visualizer|lyrics|audio)\)/gi, "")
    .replace(/\s+/g, " ")
    .trim();

  return title;
}

function normalizeHeader(header) {
  return header.trim().toUpperCase().replaceAll(" ", "").replaceAll("_", "").replaceAll("-", "");
}

function valueFor(player, key) {
  return Number(player[key] ?? 0);
}

function statRange(stat) {
  return (stat.max ?? 1) - (stat.min ?? 0);
}

function similarityScore(a, b) {
  let weightedScore = 0;
  let totalWeight = 0;

  STAT_CONFIG.forEach((stat) => {
    const weight = stat.weight ?? 0;
    if (weight <= 0) return;

    const av = valueFor(a, stat.key);
    const bv = valueFor(b, stat.key);
    const range = statRange(stat);
    const statScore = Math.max(0, 1 - Math.abs(av - bv) / range);

    weightedScore += statScore * weight;
    totalWeight += weight;
  });

  return totalWeight ? Math.round((weightedScore / totalWeight) * 100) : 0;
}

function getMatches() {
  return state.players
    .filter((player) => player.Player !== state.selected.Player)
    .map((player) => ({ player, score: similarityScore(state.selected, player) }))
    .sort((a, b) => b.score - a.score);
}

function formatValue(key, value) {
  if (["FGP", "TPP", "FTP", "TSP", "EFG", "USG", "TOVP"].includes(key)) {
    return `${Number(value).toFixed(1)}%`;
  }

  if (key === "WS48") return Number(value).toFixed(3);
  return Number(value).toFixed(1);
}

function playerSubline(player) {
  return `${player.Team || "NBA"} | ${player.Pos || "Player"}`;
}

function headshotUrl(player) {
  if (!player.PersonId) return "";
  return `https://cdn.nba.com/headshots/nba/latest/1040x760/${player.PersonId}.png`;
}

function playerInitials(player) {
  return String(player.Player || "NBA")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function headshotMarkup(player, className) {
  const url = headshotUrl(player);
  if (!url) return `<div class="player-headshot ${className} headshot-fallback">${playerInitials(player)}</div>`;
  return `<img class="player-headshot ${className}" src="${url}" alt="${player.Player} headshot">`;
}

function setHeadshot(img, player) {
  const url = headshotUrl(player);
  img.onerror = () => {
    img.hidden = true;
  };
  img.src = url;
  img.alt = `${player.Player} headshot`;
  img.hidden = !url;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function estimatedFga(player) {
  const direct = Number(player.FGA ?? player.Fga ?? 0);
  if (direct > 0) return direct;

  const ts = clamp(valueFor(player, "TSP") / 100 || 0.56, 0.42, 0.7);
  return clamp(valueFor(player, "PTS") / (2 * ts), 6, 28);
}

function estimatedThreeRate(player) {
  const fga = estimatedFga(player);
  const direct3pa = Number(player.TPA ?? player["3PA"] ?? player.FG3A ?? 0);
  if (direct3pa > 0 && fga > 0) return clamp(direct3pa / fga, 0.04, 0.72);

  const pos = String(player.Pos || "").toUpperCase();
  const shooting = valueFor(player, "TPP");
  const usage = valueFor(player, "USG");
  let rate = 0.28 + (shooting - 34) / 110 + (usage - 24) / 260;

  if (pos.includes("PG") || pos.includes("SG")) rate += 0.07;
  if (pos.includes("C")) rate -= 0.12;
  if (player.Player === "Stephen Curry") rate += 0.16;
  if (player.Player === "Giannis Antetokounmpo") rate -= 0.12;

  return clamp(rate, 0.08, 0.64);
}

function shotProfile(player) {
  const pos = String(player.Pos || "").toUpperCase();
  const fga = estimatedFga(player);
  const threeRate = estimatedThreeRate(player);
  const rimBias = (valueFor(player, "FGP") - 49) / 160 + (valueFor(player, "TRB") - 6) / 170;
  const creatorBias = (valueFor(player, "AST") - 4) / 160;
  const centerBonus = pos.includes("C") || pos.includes("PF") ? 0.08 : 0;
  const guardBonus = pos.includes("PG") || pos.includes("SG") ? 0.05 : 0;

  const rim = clamp(0.25 + rimBias + centerBonus - threeRate * 0.16, 0.12, 0.48);
  const three = clamp(threeRate, 0.08, 0.64);
  const paint = clamp(0.17 + centerBonus * 0.4 - guardBonus * 0.4, 0.08, 0.26);
  const remaining = clamp(1 - rim - paint - three, 0.08, 0.34);
  const leftRightTilt = clamp((valueFor(player, "AST") - valueFor(player, "TRB")) / 80, -0.08, 0.08);
  const cornerShare = clamp(three * (0.27 - guardBonus), 0.04, 0.16);
  const aboveBreak = clamp(three - cornerShare * 2, 0.04, 0.42);

  const raw = {
    rim,
    paint,
    leftMid: remaining * (0.5 - leftRightTilt),
    rightMid: remaining * (0.5 + leftRightTilt),
    leftCorner: cornerShare * (0.95 + creatorBias),
    aboveBreak,
    rightCorner: cornerShare * (1.05 - creatorBias)
  };

  const total = Object.values(raw).reduce((sum, value) => sum + value, 0);

  return SHOT_ZONES.map((zone) => {
    const frequency = (raw[zone.key] / total) * 100;
    const isThree = zone.key.includes("Corner") || zone.key === "aboveBreak";
    const basePct = isThree ? valueFor(player, "TPP") : valueFor(player, "FGP");
    const zoneBoost = zone.key === "rim" ? 12 : zone.key === "paint" ? -4 : zone.key.includes("Mid") ? -9 : 0;
    const usagePenalty = Math.max(0, valueFor(player, "USG") - 30) * 0.28;
    const pct = clamp(basePct + zoneBoost - usagePenalty + (valueFor(player, "TSP") - 58) * 0.28, 22, 78);

    return {
      ...zone,
      frequency,
      attempts: frequency * fga / 100,
      pct,
      pctDiff: pct - zone.avgPct,
      freqDiff: frequency - zone.avgFreq
    };
  });
}

function shotColor(diff) {
  if (diff >= 4) return "#36d399";
  if (diff >= 0) return "#ffbf47";
  if (diff >= -4) return "#ff8a3d";
  return "#ff5c63";
}

function signedPercent(value) {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(1)}%`;
}

function renderShotChart() {
  const zones = shotProfile(state.selected);
  const zoneDots = zones.map((zone) => {
    const radius = clamp(12 + zone.frequency * 0.68, 15, 36);
    const color = shotColor(zone.pctDiff);
    const details = encodeURIComponent(JSON.stringify(zone));

    return `
      <g>
        <circle class="shot-dot" tabindex="0" cx="${zone.x}" cy="${zone.y}" r="${radius}" fill="${color}" data-shot="${details}" aria-label="${zone.label}: ${zone.pct.toFixed(1)} percent, ${zone.frequency.toFixed(1)} percent frequency"></circle>
        <text class="shot-label" x="${zone.x}" y="${zone.y + 4}">${zone.pct.toFixed(0)}%</text>
      </g>
    `;
  }).join("");

  els.shotChart.innerHTML = `
    <defs>
      <linearGradient id="courtGrain" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stop-color="#24314a"></stop>
        <stop offset="48%" stop-color="#182235"></stop>
        <stop offset="100%" stop-color="#101827"></stop>
      </linearGradient>
      <pattern id="courtBoards" width="42" height="470" patternUnits="userSpaceOnUse">
        <rect width="42" height="470" fill="transparent"></rect>
        <path d="M0 0 V470" stroke="rgba(255,255,255,0.035)" stroke-width="2"></path>
      </pattern>
    </defs>
    <rect class="court-wood" x="16" y="16" width="468" height="438" rx="8"></rect>
    <rect x="16" y="16" width="468" height="438" rx="8" fill="url(#courtBoards)"></rect>
    <line class="court-line" x1="16" y1="16" x2="484" y2="16"></line>
    <line class="court-line" x1="16" y1="454" x2="484" y2="454"></line>
    <line class="court-line-soft" x1="16" y1="440" x2="484" y2="440"></line>
    <circle class="court-line-soft" cx="250" cy="454" r="70"></circle>
    <rect class="court-line" x="170" y="16" width="160" height="190"></rect>
    <rect class="court-line-soft" x="202" y="16" width="96" height="190"></rect>
    <circle class="court-line" cx="250" cy="206" r="58"></circle>
    <path class="court-line-soft" d="M192 206 C206 248 294 248 308 206"></path>
    <path class="court-line" d="M210 78 C210 56 290 56 290 78"></path>
    <path class="court-line" d="M218 96 C226 126 274 126 282 96"></path>
    <line class="court-line" x1="210" y1="48" x2="290" y2="48"></line>
    <circle class="court-line" cx="250" cy="78" r="18"></circle>
    <circle cx="250" cy="78" r="7" fill="#ff5c63"></circle>
    <line class="court-line" x1="56" y1="16" x2="56" y2="174"></line>
    <line class="court-line" x1="444" y1="16" x2="444" y2="174"></line>
    <path class="court-line" d="M56 174 C85 348 415 348 444 174"></path>
    ${zoneDots}
  `;
}

function renderPlayerList() {
  const query = els.playerSearch.value.trim().toLowerCase();
  const players = state.players.filter((player) => player.Player.toLowerCase().includes(query));

  els.playerList.innerHTML = players
    .map((player) => `
      <button class="player-button ${player.Player === state.selected.Player ? "active" : ""}" type="button" data-player="${player.Player}">
        <span>
          <strong>${player.Player}</strong>
          <span>${playerSubline(player)}</span>
        </span>
        <strong>${formatValue("PTS", player.PTS)}</strong>
      </button>
    `)
    .join("");
}

function renderStats() {
  els.statBars.innerHTML = STAT_CONFIG.map((stat) => {
    const rawValue = valueFor(state.selected, stat.key);
    const min = stat.min ?? 0;
    const percent = Math.max(0, Math.min(100, ((rawValue - min) / statRange(stat)) * 100));

    return `
      <div class="stat-row">
        <label>${stat.label}</label>
        <div class="bar-track"><span style="width: ${percent}%"></span></div>
        <strong>${formatValue(stat.key, rawValue)}</strong>
      </div>
    `;
  }).join("");
}

function renderMatches() {
  const matches = getMatches();
  const limit = Number(els.resultLimit.value);
  const shown = matches.slice(0, limit);
  const top = shown[0];

  if (els.matchCount) {
    els.matchCount.textContent = matches.length;
  }

  if (top) {
    els.topMatchName.textContent = top.player.Player;
    els.topMatchScore.textContent = top.score;
    els.topMatchWhy.textContent = `${playerSubline(top.player)} with close overlap across scoring, creation, efficiency, and impact traits.`;
    setHeadshot(els.topMatchHeadshot, top.player);
  }

  els.matches.innerHTML = shown.map((match, index) => `
    <div class="match-row">
      <div class="rank">${index + 1}</div>
      ${headshotMarkup(match.player, "row-headshot")}
      <div class="match-name">
        <strong>${match.player.Player}</strong>
        <span>${playerSubline(match.player)}</span>
      </div>
      <div class="meter"><span style="width: ${match.score}%"></span></div>
      <div class="percent">${match.score}%</div>
    </div>
  `).join("");
}

function renderSelected() {
  els.selectedName.textContent = state.selected.Player;
  els.selectedMeta.textContent = `${playerSubline(state.selected)} | ${formatValue("PTS", state.selected.PTS)} PTS, ${formatValue("TRB", state.selected.TRB)} TRB, ${formatValue("AST", state.selected.AST)} AST`;
  setHeadshot(els.selectedHeadshot, state.selected);
  renderPlayerList();
  renderShotChart();
  renderStats();
  renderMatches();
}

async function loadSeasonDataset() {
  try {
    const response = await fetch("data/nba-2025-26-players.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Dataset not found");

    const dataset = await response.json();
    if (!Array.isArray(dataset.players) || dataset.players.length < 2) {
      throw new Error("Dataset has no players");
    }

    state.players = dataset.players.map((player) => enrichPlayer(player));
    state.selected = state.players[0];
    els.playerSearch.value = "";
    renderSelected();
  } catch (error) {
    renderSelected();
  }
}

function parseCsv(text) {
  const rows = text.trim().split(/\r?\n/).map((row) => row.split(",").map((cell) => cell.trim()));
  const headers = rows.shift().map(normalizeHeader);

  const aliases = {
    PLAYER: "Player",
    NAME: "Player",
    POS: "Pos",
    POSITION: "Pos",
    TEAM: "Team",
    TM: "Team",
    REB: "TRB",
    TRB: "TRB",
    FG: "FGP",
    "FG%": "FGP",
    FGP: "FGP",
    THREEP: "TPP",
    "3P%": "TPP",
    FG3: "TPP",
    FG3P: "TPP",
    "3PA": "TPA",
    THREEPA: "TPA",
    FG3A: "TPA",
    FGA: "FGA",
    TSP: "TSP",
    "TS%": "TSP",
    EFG: "EFG",
    "EFG%": "EFG",
    USG: "USG",
    "USG%": "USG",
    TOVP: "TOVP",
    "TOV%": "TOVP",
    WS48: "WS48",
    "WS/48": "WS48"
  };

  return rows.map((row) => {
    const player = {};
    headers.forEach((header, index) => {
      const direct = STAT_CONFIG.find((stat) => normalizeHeader(stat.key) === header);
      const key = aliases[header] || direct?.key || header;
      const value = row[index];
      player[key] = Number.isFinite(Number(value)) && value !== "" ? Number(value) : value;
    });

    return player;
  }).filter((player) => player.Player);
}

els.playerList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-player]");
  if (!button) return;

  state.selected = state.players.find((player) => player.Player === button.dataset.player);
  renderSelected();
});

els.playerSearch.addEventListener("input", renderPlayerList);

els.clearSearch.addEventListener("click", () => {
  els.playerSearch.value = "";
  renderPlayerList();
});

els.resultLimit.addEventListener("change", renderMatches);

function showShotDetails(target) {
  const zone = JSON.parse(decodeURIComponent(target.dataset.shot));
  const dotRect = target.getBoundingClientRect();
  const wrapRect = target.closest(".shot-chart-wrap").getBoundingClientRect();
  const chartRect = els.shotChart.getBoundingClientRect();
  const x = dotRect.left + dotRect.width / 2 - wrapRect.left;
  const y = dotRect.top + dotRect.height / 2 - wrapRect.top;
  const rimX = chartRect.left + chartRect.width * 0.5 - wrapRect.left;
  const rimY = chartRect.top + chartRect.height * (78 / 470) - wrapRect.top;
  const midX = (x + rimX) / 2;
  const arcY = Math.min(y, rimY) - 70;

  els.shotTooltip.style.left = `${x}px`;
  els.shotTooltip.style.top = `${y}px`;
  els.shotTooltip.innerHTML = `
    <strong>${zone.label}</strong>
    <div class="tooltip-stat">
      <span>Make %</span>
      <b>${zone.pct.toFixed(1)}%</b>
      <small>${signedPercent(zone.pctDiff)} vs avg</small>
    </div>
    <div class="tooltip-stat">
      <span>Shot Frequency</span>
      <b>${zone.frequency.toFixed(1)}%</b>
      <small>${signedPercent(zone.freqDiff)} vs avg</small>
    </div>
    <div class="tooltip-stat">
      <span>Volume</span>
      <b>${zone.attempts.toFixed(1)}</b>
      <small>attempts per game est.</small>
    </div>
  `;
  els.shotTooltip.classList.add("visible");

  els.shotBall.style.setProperty("--ball-start-x", `${x}px`);
  els.shotBall.style.setProperty("--ball-start-y", `${y}px`);
  els.shotBall.style.setProperty("--ball-mid-x", `${midX}px`);
  els.shotBall.style.setProperty("--ball-arc-y", `${arcY}px`);
  els.shotBall.style.setProperty("--ball-end-x", `${rimX}px`);
  els.shotBall.style.setProperty("--ball-end-y", `${rimY}px`);
  els.shotBall.classList.remove("fly");
  void els.shotBall.offsetWidth;
  els.shotBall.classList.add("fly");
}

function hideShotDetails() {
  els.shotTooltip.classList.remove("visible");
}

els.shotChart.addEventListener("pointerover", (event) => {
  const target = event.target.closest(".shot-dot");
  if (target) showShotDetails(target);
});

els.shotChart.addEventListener("pointerout", (event) => {
  if (event.target.closest(".shot-dot")) hideShotDetails();
});

els.shotChart.addEventListener("focusin", (event) => {
  const target = event.target.closest(".shot-dot");
  if (target) showShotDetails(target);
});

els.shotChart.addEventListener("focusout", hideShotDetails);

els.csvUpload.addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const loaded = parseCsv(await file.text());
  if (loaded.length < 2) return;

  state.players = loaded.map((player) => enrichPlayer({ Team: "NBA", Pos: "Player", ...player }));
  state.selected = state.players[0];
  els.playerSearch.value = "";
  renderSelected();
});

loadSeasonDataset();

let currentTrackIndex = 0;

function updateMusicUi(status) {
  const track = tracks[currentTrackIndex];
  els.trackName.textContent = track.title;
  els.trackStatus.textContent = status;
  els.soundToggle.textContent = els.soundtrack.paused ? "Play" : "Pause";
  els.soundToggle.setAttribute("aria-label", els.soundtrack.paused ? "Play soundtrack" : "Pause soundtrack");
  els.soundToggle.setAttribute("aria-pressed", String(!els.soundtrack.paused));
  els.musicPlayer.classList.toggle("playing", !els.soundtrack.paused);
}

function loadTrack(index, autoplay = false) {
  currentTrackIndex = (index + tracks.length) % tracks.length;
  const track = tracks[currentTrackIndex];
  els.soundtrack.src = track.src;
  els.soundtrack.load();
  updateMusicUi("Ready");

  if (autoplay) {
    playCurrentTrack();
  }
}

async function playCurrentTrack() {
  try {
    await els.soundtrack.play();
    updateMusicUi("Playing");
  } catch (error) {
    updateMusicUi("File missing in audio folder");
  }
}

function pauseCurrentTrack() {
  els.soundtrack.pause();
  updateMusicUi("Paused");
}

function toggleSoundtrack() {
  if (els.soundtrack.paused) {
    playCurrentTrack();
  } else {
    pauseCurrentTrack();
  }
}

function nextTrack() {
  const shouldAutoplay = !els.soundtrack.paused;
  loadTrack(currentTrackIndex + 1, shouldAutoplay);
}

function loadUserTracks(files) {
  tracks.forEach((track) => {
    if (track.objectUrl) URL.revokeObjectURL(track.objectUrl);
  });

  tracks = Array.from(files).map((file) => {
    const objectUrl = URL.createObjectURL(file);
    const title = file.name.replace(/\.[^.]+$/, "");
    return { title, src: objectUrl, objectUrl };
  });

  if (!tracks.length) {
    tracks = [...DEFAULT_TRACKS];
  }

  loadTrack(0, false);
  updateMusicUi(files.length ? "Loaded from your files" : "Choose files");
}

async function loadAudioFolderTracks() {
  try {
    const manifestResponse = await fetch("audio/tracks.json", { cache: "no-store" });
    if (manifestResponse.ok) {
      const manifestTracks = await manifestResponse.json();
      if (Array.isArray(manifestTracks) && manifestTracks.length) {
        tracks = manifestTracks;
        loadTrack(0, false);
        updateMusicUi(`${tracks.length} songs in audio folder`);
        return true;
      }
    }

    const response = await fetch("audio/", { cache: "no-store" });
    if (!response.ok) return false;

    const html = await response.text();
    const doc = new DOMParser().parseFromString(html, "text/html");
    const foundTracks = Array.from(doc.querySelectorAll("a"))
      .map((link) => link.getAttribute("href") || "")
      .filter((href) => {
        const cleanHref = decodeURIComponent(href.split("?")[0]).toLowerCase();
        return AUDIO_EXTENSIONS.some((extension) => cleanHref.endsWith(extension));
      })
      .map((href) => {
        const decoded = decodeURIComponent(href);
        const fileName = decoded.split("/").filter(Boolean).pop() || decoded;
        const title = cleanTrackTitle(fileName);
        return {
          title,
          src: new URL(decoded, new URL("audio/", window.location.href)).toString()
        };
      });

    if (!foundTracks.length) return false;

    tracks = foundTracks;
    loadTrack(0, false);
    updateMusicUi(`${foundTracks.length} song${foundTracks.length === 1 ? "" : "s"} in audio folder`);
    return true;
  } catch (error) {
    return false;
  }
}

els.soundToggle.addEventListener("click", toggleSoundtrack);
els.nextTrack.addEventListener("click", nextTrack);
els.soundtrack.addEventListener("ended", nextTrack);
els.soundtrack.addEventListener("error", () => updateMusicUi("File missing in audio folder"));
els.soundtrack.addEventListener("play", () => updateMusicUi("Playing"));
els.soundtrack.addEventListener("pause", () => updateMusicUi("Paused"));

loadAudioFolderTracks().then((foundAudio) => {
  if (!foundAudio) {
    loadTrack(0);
  }
});
