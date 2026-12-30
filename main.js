const { app, BrowserWindow, WebContentsView, ipcMain, shell, screen, Notification, session } = require("electron");
const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");
const http = require("http");
const https = require("https");
const i18n = require("./i18n");
const { createDiscordRpcClient } = require("./discord-rpc");
let autoUpdater = null;
try {
  ({ autoUpdater } = require("electron-updater"));
} catch (e) {
  autoUpdater = null;
}

const TOPBAR_HEIGHT = 0;
const SIDEBAR_WIDTH = 252;
const SIDEBAR_COLLAPSED_WIDTH = 0;

const DEFAULT_CONFIG = {
  language: "",
  activeProfile: 1,
  profile2Enabled: false,
  profileLabels: { "1": "Principal", "2": "Secundário" },
  profileNicks: { "1": "", "2": "" },
  profileMeta: { "1": null, "2": null },
  lastNick: "",
  appInstanceId: "",
  fpsCap: 0,
  perfLogsEnabled: false,
  hideChat: false,
  hideSystemMsgs: true,
  showClock: true,
  showMiniHud: true,
  discordRpcEnabled: true,
  alertsEnabled: true,
  autoUpdateEnabled: true,
  discordClientId: "",
  chatWidth: 800,
  chatHeight: 150,
  escListHeight: 185,
  zoomFactor: 1.0,
  sidebarOpen: true,
  statusUrl: "http://82.70.91.18:8787/launcher/status",
  discordUrl: "https://discord.gg/ssn8tH3NVX"
};

const MAX_PROFILES = 2;
const PROFILE_PARTITIONS = {
  1: "persist:futsaltuga",
  2: "persist:futsaltuga_p2"
};

function normalizeProfileId(val) {
  return Number(val) === 2 ? 2 : 1;
}

function getProfilePartition(profileId) {
  return PROFILE_PARTITIONS[normalizeProfileId(profileId)] || PROFILE_PARTITIONS[1];
}

function sanitizeProfileNicks(raw, fallbackNick1) {
  const src = raw && typeof raw === "object" ? raw : {};
  let n1 = String(src["1"] || "").trim().slice(0, 40);
  const n2 = String(src["2"] || "").trim().slice(0, 40);
  if (!n1 && fallbackNick1) {
    n1 = String(fallbackNick1 || "").trim().slice(0, 40);
  }
  return { "1": n1, "2": n2 };
}

function sanitizeProfileLabels(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  const l1 = String(src["1"] || "Principal").trim().slice(0, 24) || "Principal";
  const l2 = String(src["2"] || "Secundário").trim().slice(0, 24) || "Secundário";
  return { "1": l1, "2": l2 };
}

function sanitizeSingleMeta(raw, fallbackNick) {
  if (!raw || typeof raw !== "object") {
    return fallbackNick ? { nick: fallbackNick, elo: null, rank: null, extrapolation: "", authPreview: "", hasAuth: false } : null;
  }
  const nick = String(raw.nick || fallbackNick || "").trim().slice(0, 40);
  const elo = (raw.elo !== null && raw.elo !== undefined && Number.isFinite(Number(raw.elo))) ? Math.round(Number(raw.elo)) : null;
  const rank = (raw.rank !== null && raw.rank !== undefined && Number.isFinite(Number(raw.rank)) && Number(raw.rank) > 0) ? Math.round(Number(raw.rank)) : null;
  const extrapolation = String(raw.extrapolation || "").trim().slice(0, 12);
  const authPreview = String(raw.authPreview || "").trim().slice(0, 32);
  const hasAuth = !!raw.hasAuth || !!authPreview;
  if (!nick && elo === null && !extrapolation && !hasAuth) return null;
  return { nick, elo, rank, extrapolation, authPreview, hasAuth };
}

function sanitizeProfileMeta(raw, nicks) {
  const src = raw && typeof raw === "object" ? raw : {};
  return {
    "1": sanitizeSingleMeta(src["1"], nicks && nicks["1"]),
    "2": sanitizeSingleMeta(src["2"], nicks && nicks["2"])
  };
}

const ALLOWED_FPS_CAPS = [0, 200, 240, 300, 400];
function normalizeFpsCap(val) {
  const n = Number(val);
  return Number.isFinite(n) && ALLOWED_FPS_CAPS.includes(n) ? n : 0;
}

function getConfigPath() {
  return path.join(app.getPath("userData"), "config.json");
}

function ensureAppInstanceId() {
  return crypto.randomUUID ? crypto.randomUUID() : crypto.randomBytes(12).toString("hex");
}

function loadConfig() {
  try {
    const raw = fs.readFileSync(getConfigPath(), "utf8");
    const parsed = JSON.parse(raw);
    const merged = Object.assign({}, DEFAULT_CONFIG, parsed);
    merged.fpsCap = normalizeFpsCap(merged.fpsCap);
    merged.language = i18n.normalizeLang(merged.language);
    const legacyNick = String(parsed && parsed.lastNick ? parsed.lastNick : "").trim().slice(0, 40);
    merged.profileNicks = sanitizeProfileNicks(merged.profileNicks, normalizeProfileId(merged.activeProfile) === 1 ? legacyNick : "");
    merged.profileLabels = sanitizeProfileLabels(merged.profileLabels);
    merged.profileMeta = sanitizeProfileMeta(merged.profileMeta, merged.profileNicks);
    merged.profile2Enabled = !!(merged.profile2Enabled || merged.activeProfile === 2 || merged.profileNicks["2"] || (merged.profileMeta["2"] && merged.profileMeta["2"].hasAuth));
    merged.activeProfile = normalizeProfileId(merged.activeProfile);
    if (merged.activeProfile === 2 && !merged.profile2Enabled) merged.activeProfile = 1;
    merged.lastNick = merged.profileNicks[String(merged.activeProfile)] || "";
    merged.appInstanceId = String(merged.appInstanceId || "").trim().slice(0, 48);
    if (!merged.appInstanceId) {
      merged.appInstanceId = ensureAppInstanceId();
      saveConfig(merged);
    }
    return merged;
  } catch (e) {
    const fresh = Object.assign({}, DEFAULT_CONFIG, {
      profileLabels: { "1": "Principal", "2": "Secundário" },
      profileNicks: { "1": "", "2": "" },
      profileMeta: { "1": null, "2": null },
      appInstanceId: ensureAppInstanceId()
    });
    saveConfig(fresh);
    return fresh;
  }
}

function saveConfig(cfg) {
  try {
    fs.mkdirSync(app.getPath("userData"), { recursive: true });
    fs.writeFileSync(getConfigPath(), JSON.stringify(cfg, null, 2), "utf8");
  } catch (e) {
    // ignore
  }
}

let mainWindow = null;
let gameView = null;
let currentConfig = Object.assign({}, loadConfig(), { sidebarOpen: true });
const bootFrameRateLimitDisabled = Number(currentConfig.fpsCap) > 0;
let bootDisplayHz = 144;
let lastStatusData = null;
let hubOpen = false;
let htmlFullscreenActive = false;
let profilesModalOpen = false;
let langPickerOpen = !i18n.normalizeLang(currentConfig.language);
let cachedPlayerNick = currentConfig.lastNick || "";
let roomContext = { inRoom: false, isFutsalTuga: false };

function getPublicConfigPayload() {
  return Object.assign({}, currentConfig, {
    bootFrameRateLimitDisabled,
    bootDisplayHz
  });
}

function rememberPlayerNick(rawNick) {
  const clean = String(rawNick || "").trim().slice(0, 40);
  if (!clean) return "";
  cachedPlayerNick = clean;
  const pKey = String(normalizeProfileId(currentConfig.activeProfile));
  const curNicks = sanitizeProfileNicks(currentConfig.profileNicks);
  const changed = currentConfig.lastNick !== clean || curNicks[pKey] !== clean;
  if (changed) {
    curNicks[pKey] = clean;
    currentConfig = Object.assign({}, currentConfig, {
      lastNick: clean,
      profileNicks: curNicks
    });
    const toSave = Object.assign({}, currentConfig);
    delete toSave.sidebarOpen;
    saveConfig(toSave);
    if (mainWindow && !mainWindow.isDestroyed()) {
      try { mainWindow.webContents.send("config-updated", getPublicConfigPayload()); } catch (e) { /* ignore */ }
    }
  }
  return clean;
}
const sessionStartSec = Math.floor(Date.now() / 1000);
const DEFAULT_DISCORD_CLIENT_ID = "1535059770736902265";
const LAUNCHER_DOWNLOAD_URL = "https://github.com/Crisar004/futsaltuga-launcher/releases/latest";

const discordRpc = createDiscordRpcClient({
  clientId: process.env.FUTSAL_DISCORD_CLIENT_ID || currentConfig.discordClientId || DEFAULT_DISCORD_CLIENT_ID,
  enabled: currentConfig.discordRpcEnabled !== false
});

function getRosterEntryForNick(roster, nick) {
  if (!roster || typeof roster !== "object" || !nick) return null;
  if (roster[nick]) return roster[nick];
  const low = String(nick).trim().toLowerCase();
  const key = Object.keys(roster).find((k) => String(k).trim().toLowerCase() === low);
  return key ? roster[key] : null;
}

function buildDiscordActivityPayload() {
  const st = lastStatusData && typeof lastStatusData === "object" ? lastStatusData : null;
  const isOnline = !!(st && st.online);
  const lm = st && st.liveMatch && typeof st.liveMatch === "object" ? st.liveMatch : null;
  const roster = st && st.roster && typeof st.roster === "object" ? st.roster : null;
  const me = getRosterEntryForNick(roster, cachedPlayerNick);
  const lang = currentConfig.language;

  let details = i18n.tx(lang, "No Lobby FutsalTuga", "En el Lobby FutsalTuga");
  if (isOnline) {
    if (lm && lm.active) {
      const modeTxt = st.mode ? (st.mode + " · ") : "";
      details = modeTxt + "Red " + (Number(lm.scoreRed) || 0) + " - " + (Number(lm.scoreBlue) || 0) + " Blue";
    } else {
      const pCount = typeof st.players === "number" ? st.players : "?";
      const pMax = typeof st.maxPlayers === "number" ? st.maxPlayers : 23;
      details = i18n.tx(lang, "Na sala · " + pCount + "/" + pMax + " jogadores", "En la sala · " + pCount + "/" + pMax + " jugadores");
    }
  }

  let state = isOnline
    ? i18n.tx(lang, "A aguardar partida", "Esperando partido")
    : i18n.tx(lang, "Launcher Oficial", "Launcher Oficial");
  if (me) {
    const teamTxt = me.team === 1
      ? i18n.tx(lang, "Em campo (Red)", "En campo (Red)")
      : (me.team === 2
          ? i18n.tx(lang, "Em campo (Blue)", "En campo (Blue)")
          : (me.team === 0
              ? i18n.tx(lang, "No banco (Spec)", "En banquillo (Spec)")
              : i18n.tx(lang, "Na sala", "En la sala")));
    const parts = [teamTxt];
    if (typeof me.rank === "number") parts.push("#" + me.rank);
    if (typeof me.elo === "number") parts.push(me.elo + " ELO");
    state = parts.join(" · ");
  } else if (isOnline && st.roomStats && st.roomStats.seasonName) {
    state = "FutsalTuga · " + st.roomStats.seasonName;
  }

  const buttons = [];
  if (isOnline && st.roomUrl && /^https:\/\//i.test(st.roomUrl)) {
    buttons.push({ label: i18n.tx(lang, "Entrar na Sala", "Entrar en la Sala"), url: st.roomUrl });
  } else {
    buttons.push({ label: i18n.tx(lang, "Baixar Launcher", "Descargar Launcher"), url: LAUNCHER_DOWNLOAD_URL });
  }
  const discUrl = (currentConfig.discordUrl && /^https:\/\//i.test(currentConfig.discordUrl))
    ? currentConfig.discordUrl
    : "https://discord.gg/ssn8tH3NVX";
  buttons.push({ label: "Discord FutsalTuga", url: discUrl });

  return {
    details: details.slice(0, 128),
    state: state.slice(0, 128),
    timestamps: { start: sessionStartSec },
    assets: {
      large_image: "futsaltuga_logo",
      large_text: "FutsalTuga Launcher"
    },
    buttons: buttons.slice(0, 2)
  };
}

function updateDiscordPresence() {
  if (currentConfig.discordRpcEnabled === false) return;
  discordRpc.setActivity(buildDiscordActivityPayload());
}

let lastActivePlayersForAlert = null;
let lastMyTeamForAlert = null;
let lastEnteredPitchAlertAt = 0;
let last3v3AlertAt = 0;
let lastStatusFetchedAt = 0;

function countActivePlayersFor3v3(statusData) {
  if (!statusData || !statusData.online) return 0;
  const roster = statusData.roster && typeof statusData.roster === "object" ? statusData.roster : null;
  if (roster) {
    const entries = Object.values(roster);
    if (entries.length > 0) {
      return entries.filter((p) => p && !p.afk).length;
    }
  }
  return typeof statusData.players === "number" ? statusData.players : 0;
}

function shouldSendBackgroundAlert() {
  if (currentConfig.alertsEnabled === false) return false;
  if (!mainWindow || mainWindow.isDestroyed()) return false;
  return mainWindow.isMinimized() || !mainWindow.isFocused();
}

function sendLauncherAlert(title, body) {
  if (!shouldSendBackgroundAlert()) return;
  try {
    if (Notification && typeof Notification.isSupported === "function" && Notification.isSupported()) {
      const notif = new Notification({
        title,
        body,
        icon: getAppIconPath(),
        silent: true
      });
      notif.on("click", () => {
        if (mainWindow && !mainWindow.isDestroyed()) {
          if (mainWindow.isMinimized()) mainWindow.restore();
          mainWindow.focus();
          if (!hubOpen && gameView && !gameView.webContents.isDestroyed()) {
            try { gameView.webContents.focus(); } catch (e) { /* ignore */ }
          }
        }
      });
      notif.show();
    }
  } catch (e) { /* ignore */ }
  if (mainWindow && !mainWindow.isDestroyed()) {
    try { mainWindow.webContents.send("play-alert-sound"); } catch (e) { /* ignore */ }
  }
}

function processRoomStatusSideEffects(statusData) {
  if (!statusData || typeof statusData !== "object") return;
  updateDiscordPresence();
  const isOnline = !!statusData.online;
  const playersNow = isOnline && typeof statusData.players === "number" ? statusData.players : 0;
  const activeNow = countActivePlayersFor3v3(statusData);
  const now = Date.now();

  const lang = currentConfig.language;
  if (isOnline && lastActivePlayersForAlert !== null && lastActivePlayersForAlert < 6 && activeNow >= 6 && (now - last3v3AlertAt) > 60000) {
    last3v3AlertAt = now;
    const bodyMsg = playersNow > activeNow
      ? i18n.tx(
          lang,
          "A sala tem " + activeNow + " jogadores ativos (" + playersNow + " na sala) — volta ao jogo!",
          "¡La sala tiene " + activeNow + " jugadores activos (" + playersNow + " en la sala) — vuelve al juego!"
        )
      : i18n.tx(
          lang,
          "A sala chegou a " + activeNow + " jogadores ativos — volta ao jogo!",
          "¡La sala llegó a " + activeNow + " jugadores activos — vuelve al juego!"
        );
    sendLauncherAlert(
      i18n.tx(lang, "🔥 3v3 Ranked pronto!", "🔥 ¡3v3 Ranked listo!"),
      bodyMsg
    );
  }
  lastActivePlayersForAlert = isOnline ? activeNow : 0;

  const roster = statusData.roster && typeof statusData.roster === "object" ? statusData.roster : null;
  const me = (isOnline && cachedPlayerNick) ? getRosterEntryForNick(roster, cachedPlayerNick) : null;
  const myTeamNow = me && typeof me.team === "number" ? me.team : null;
  if (lastMyTeamForAlert === 0 && (myTeamNow === 1 || myTeamNow === 2) && (now - lastEnteredPitchAlertAt) > 12000) {
    lastEnteredPitchAlertAt = now;
    sendLauncherAlert(
      i18n.tx(lang, "⚽ Entraste em campo!", "⚽ ¡Entraste al campo!"),
      i18n.tx(
        lang,
        "Foste chamado para a equipa " + (myTeamNow === 1 ? "Red 🔴" : "Blue 🔵") + " — bom jogo!",
        "Te han llamado al equipo " + (myTeamNow === 1 ? "Red 🔴" : "Blue 🔵") + " — ¡buen partido!"
      )
    );
  }
  lastMyTeamForAlert = myTeamNow;
}

const gotSingleInstanceLock = app.requestSingleInstanceLock();
if (!gotSingleInstanceLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
}

function getApiBaseUrl() {
  try {
    const u = new URL(currentConfig.statusUrl || DEFAULT_CONFIG.statusUrl);
    return u.origin;
  } catch (e) {
    return "http://82.70.91.18:8787";
  }
}

let lastPushedRoomJson = "";
let pushRoomInFlight = false;

function buildStatusUrlWithPresence() {
  const raw = currentConfig.statusUrl || DEFAULT_CONFIG.statusUrl;
  try {
    const u = new URL(raw);
    if (!(roomContext.inRoom && !roomContext.isFutsalTuga)) {
      u.searchParams.set("app", "1");
      if (cachedPlayerNick) {
        u.searchParams.set("nick", cachedPlayerNick);
      }
      u.searchParams.set("v", app.getVersion());
      if (currentConfig.appInstanceId) {
        u.searchParams.set("aid", currentConfig.appInstanceId);
      }
      const activeLang = i18n.resolveLang(currentConfig.language);
      if (activeLang) u.searchParams.set("lang", activeLang);
    }
    return u.toString();
  } catch (e) {
    return raw;
  }
}

function pushRoomDataToGameView(forcePush) {
  if (!lastStatusData || !gameView) return;
  if (pushRoomInFlight && !forcePush) return;
  try {
    const json = JSON.stringify(lastStatusData);
    if (!forcePush && json === lastPushedRoomJson) return;
    lastPushedRoomJson = json;
    pushRoomInFlight = true;
    const t0 = performance.now();
    gameView.webContents.executeJavaScript(
      "window.__futsalSetRoomData && window.__futsalSetRoomData(" + json + ")"
    ).then(() => {
      pushRoomInFlight = false;
      const ms = performance.now() - t0;
      if (ms > 15 && currentConfig.perfLogsEnabled !== false) {
        appendPerfLogLines(["[" + new Date().toISOString() + "] [MAIN_PUSH] bytes=" + json.length + " took=" + ms.toFixed(1) + "ms"]);
      }
    }).catch(() => {
      pushRoomInFlight = false;
      lastPushedRoomJson = "";
    });
  } catch (e) {
    pushRoomInFlight = false;
  }
}

function getPerfLogPath() {
  return path.join(app.getPath("userData"), "logs", "fps-perf.log");
}

let perfLogDirReady = false;
let perfWriteChain = Promise.resolve();
let mainLoopDriftMaxMs = 0;
let lastLoopCheckAt = performance.now();
let lastAppMetricsAt = 0;
let cachedProcStats = { gameCpu: 0, gpuCpu: 0, mainCpu: 0, gameMemMB: 0, gpuMemMB: 0 };

function appendPerfLogLines(lines, forceWrite) {
  if (!forceWrite && currentConfig.perfLogsEnabled === false) return;
  if (!lines || !lines.length) return;
  const text = lines.join("\n") + "\n";
  perfWriteChain = perfWriteChain.then(async () => {
    const logFile = getPerfLogPath();
    if (!perfLogDirReady) {
      await fs.promises.mkdir(path.dirname(logFile), { recursive: true });
      perfLogDirReady = true;
    }
    try {
      const st = await fs.promises.stat(logFile);
      if (st.size > 4 * 1024 * 1024) {
        const oldFile = logFile.replace(/\.log$/, ".old.log");
        await fs.promises.rm(oldFile, { force: true }).catch(() => {});
        await fs.promises.rename(logFile, oldFile).catch(() => {});
      }
    } catch (e) { /* new file */ }
    await fs.promises.appendFile(logFile, text, "utf8");
  }).catch(() => {});
}

function readProcessMetricsSnapshot() {
  const now = Date.now();
  if (now - lastAppMetricsAt < 2000) return cachedProcStats;
  lastAppMetricsAt = now;
  try {
    const metrics = app.getAppMetrics();
    let gameCpu = 0;
    let gpuCpu = 0;
    let mainCpu = 0;
    let gameMemKB = 0;
    let gpuMemKB = 0;
    metrics.forEach((m) => {
      const cpu = m.cpu && typeof m.cpu.percentCPUUsage === "number" ? m.cpu.percentCPUUsage : 0;
      const mem = m.memory && typeof m.memory.workingSetSize === "number" ? m.memory.workingSetSize : 0;
      if (m.type === "Browser") {
        mainCpu += cpu;
      } else if (m.type === "GPU") {
        gpuCpu += cpu;
        gpuMemKB += mem;
      } else if (m.type === "Tab") {
        if (cpu >= gameCpu) {
          gameCpu = cpu;
        }
        if (mem > gameMemKB) gameMemKB = mem;
      }
    });
    cachedProcStats = {
      gameCpu: Number(gameCpu.toFixed(1)),
      gpuCpu: Number(gpuCpu.toFixed(1)),
      mainCpu: Number(mainCpu.toFixed(1)),
      gameMemMB: Math.round(gameMemKB / 1024),
      gpuMemMB: Math.round(gpuMemKB / 1024)
    };
  } catch (e) { /* ignore */ }
  return cachedProcStats;
}

setInterval(() => {
  const now = performance.now();
  const drift = Math.max(0, (now - lastLoopCheckAt) - 500);
  lastLoopCheckAt = now;
  if (currentConfig.perfLogsEnabled !== false && drift > mainLoopDriftMaxMs) {
    mainLoopDriftMaxMs = drift;
  }
}, 500);

app.commandLine.appendSwitch("disable-background-timer-throttling");
app.commandLine.appendSwitch("disable-renderer-backgrounding");
app.commandLine.appendSwitch("disable-backgrounding-occluded-windows");
if (bootFrameRateLimitDisabled) {
  app.commandLine.appendSwitch("force_high_performance_gpu");
  app.commandLine.appendSwitch("disable-frame-rate-limit");
}

function updateGameViewBounds() {
  if (!mainWindow || !gameView || mainWindow.isDestroyed()) return;
  if (hubOpen || langPickerOpen || profilesModalOpen) {
    try { if (typeof gameView.setVisible === "function") gameView.setVisible(false); } catch (e) { /* ignore */ }
    gameView.setBounds({ x: 0, y: 0, width: 0, height: 0 });
    return;
  }
  try { if (typeof gameView.setVisible === "function") gameView.setVisible(true); } catch (e) { /* ignore */ }
  const { width, height } = mainWindow.getContentBounds();
  const sideW = currentConfig.sidebarOpen ? SIDEBAR_WIDTH : SIDEBAR_COLLAPSED_WIDTH;
  gameView.setBounds({
    x: 0,
    y: TOPBAR_HEIGHT,
    width: Math.max(100, width - sideW),
    height: Math.max(100, height - TOPBAR_HEIGHT)
  });
}

function restoreActiveViewFocus() {
  if (hubOpen || langPickerOpen || profilesModalOpen) {
    if (mainWindow && !mainWindow.isDestroyed()) {
      try { mainWindow.webContents.focus(); } catch (e) { /* ignore */ }
    }
  } else if (gameView && gameView.webContents && !gameView.webContents.isDestroyed()) {
    try { gameView.webContents.focus(); } catch (e) { /* ignore */ }
  }
}

function setHubOpenState(nextOpen) {
  hubOpen = !!nextOpen;
  if (!hubOpen) htmlFullscreenActive = false;
  updateGameViewBounds();
  restoreActiveViewFocus();
  return hubOpen;
}

function setProfilesModalOpenState(nextOpen) {
  profilesModalOpen = !!nextOpen;
  updateGameViewBounds();
  restoreActiveViewFocus();
  return profilesModalOpen;
}

function getAppIconPath() {
  const candidates = app.isPackaged
    ? [path.join(process.resourcesPath, "icon.ico"), path.join(__dirname, "assets", "icon.ico")]
    : [path.join(__dirname, "assets", "icon.ico"), path.join(__dirname, "assets", "icon.png")];
  return candidates.find((p) => fs.existsSync(p));
}

function relaunchApp() {
  try { app.releaseSingleInstanceLock(); } catch (e) { /* ignore */ }
  const portableExe = process.env.PORTABLE_EXECUTABLE_FILE;
  if (app.isPackaged && portableExe && fs.existsSync(portableExe)) {
    app.relaunch({ execPath: portableExe, args: [] });
  } else {
    app.relaunch();
  }
  app.exit(0);
}

function toggleSidebarState() {
  currentConfig = Object.assign({}, currentConfig, { sidebarOpen: !currentConfig.sidebarOpen });
  const toSave = Object.assign({}, currentConfig);
  delete toSave.sidebarOpen;
  saveConfig(toSave);
  updateGameViewBounds();
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send("sidebar-toggled", currentConfig.sidebarOpen);
  }
}

function handleGlobalInputShortcut(event, input) {
  if (input.type !== "keyDown" || input.isAutoRepeat) return false;
  if (input.key === "F10") {
    event.preventDefault();
    if (profilesModalOpen) {
      setProfilesModalOpenState(false);
      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.webContents.send("profiles-modal-closed");
      }
      return true;
    }
    setHubOpenState(!hubOpen);
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send("hub-toggled", hubOpen);
    }
    return true;
  }
  if (input.key === "Escape" && profilesModalOpen) {
    event.preventDefault();
    setProfilesModalOpenState(false);
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send("profiles-modal-closed");
    }
    return true;
  }
  if (input.key === "Escape" && htmlFullscreenActive) {
    event.preventDefault();
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send("exit-html-fullscreen");
    }
    return true;
  }
  if (input.key === "Escape" && hubOpen) {
    event.preventDefault();
    setHubOpenState(false);
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send("hub-toggled", false);
    }
    return true;
  }
  if (input.key === "F9") {
    event.preventDefault();
    toggleSidebarState();
    return true;
  }
  if (input.key === "F11") {
    event.preventDefault();
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.setFullScreen(!mainWindow.isFullScreen());
      updateGameViewBounds();
    }
    return true;
  }
  return false;
}

function mountGameView() {
  if (!mainWindow || mainWindow.isDestroyed()) return null;
  const prevView = gameView;
  gameView = null;
  if (prevView) {
    try {
      if (mainWindow.contentView) mainWindow.contentView.removeChildView(prevView);
    } catch (e) { /* ignore */ }
    try {
      if (prevView.webContents && !prevView.webContents.isDestroyed()) {
        prevView.webContents.close({ waitForBeforeUnload: false });
      }
    } catch (e) { /* ignore */ }
  }

  const fpsCapVal = Number(currentConfig.fpsCap) || 0;
  const effBootCap = fpsCapVal === 0 && bootFrameRateLimitDisabled ? bootDisplayHz : fpsCapVal;
  const perfLogsVal = "0";
  const hideChatVal = currentConfig.hideChat ? "1" : "0";
  const hideSysVal = currentConfig.hideSystemMsgs !== false ? "1" : "0";
  const showClockVal = currentConfig.showClock !== false ? "1" : "0";
  const showMiniHudVal = currentConfig.showMiniHud !== false ? "1" : "0";
  const chatW = Number(currentConfig.chatWidth) || 800;
  const chatH = Number(currentConfig.chatHeight) || 150;
  const escH = Number(currentConfig.escListHeight) || 185;
  const activePartition = getProfilePartition(currentConfig.activeProfile);

  const view = new WebContentsView({
    webPreferences: {
      preload: path.join(__dirname, "webview-preload.js"),
      additionalArguments: [
        "--futsal-fps-cap=" + effBootCap,
        "--futsal-display-hz=" + bootDisplayHz,
        "--futsal-perf-logs=" + perfLogsVal,
        "--futsal-hide-chat=" + hideChatVal,
        "--futsal-hide-sys=" + hideSysVal,
        "--futsal-show-clock=" + showClockVal,
        "--futsal-show-minihud=" + showMiniHudVal,
        "--futsal-chat-width=" + chatW,
        "--futsal-chat-height=" + chatH,
        "--futsal-esc-height=" + escH,
        "--futsal-lang=" + i18n.resolveLang(currentConfig.language),
        "--futsal-active-profile=" + normalizeProfileId(currentConfig.activeProfile)
      ],
      partition: activePartition,
      backgroundThrottling: false,
      contextIsolation: false,
      nodeIntegration: false,
      nodeIntegrationInSubFrames: true,
      sandbox: false
    }
  });
  gameView = view;
  try {
    if (typeof view.setBackgroundColor === "function") {
      view.setBackgroundColor("#081512");
    }
  } catch (e) { /* ignore */ }

  mainWindow.contentView.addChildView(view);
  updateGameViewBounds();

  view.webContents.on("did-finish-load", () => {
    if (gameView !== view || view.webContents.isDestroyed()) return;
    const z = Math.min(1.4, Math.max(0.7, Number(currentConfig.zoomFactor) || 1.0));
    try { view.webContents.setZoomFactor(z); } catch (e) { /* ignore */ }
    lastPushedRoomJson = "";
    pushRoomDataToGameView(true);
    setTimeout(() => {
      if (gameView === view && !view.webContents.isDestroyed()) {
        pushRoomDataToGameView(true);
        captureActiveProfileMeta().catch(() => {});
      }
    }, 1200);
  });

  view.webContents.setWindowOpenHandler(({ url }) => {
    if (url && /^https?:\/\//i.test(url)) {
      shell.openExternal(url);
    }
    return { action: "deny" };
  });

  view.webContents.on("before-input-event", (event, input) => {
    if (gameView !== view) return;
    if (handleGlobalInputShortcut(event, input)) return;
    if (input.type === "keyDown" && input.key === "Escape" && !input.isAutoRepeat) {
      fetchJson(buildStatusUrlWithPresence(), 1500).then((res) => {
        if (gameView !== view) return;
        if (res && res.ok && res.data) {
          if (res.data.roomUrl) res.data.roomUrl = normalizeRoomUrl(res.data.roomUrl);
          lastStatusData = res.data;
          pushRoomDataToGameView();
        }
      }).catch(() => {});
    }
  });

  view.webContents.loadURL("https://www.haxball.com/play");
  return view;
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1360,
    height: 820,
    minWidth: 1024,
    minHeight: 680,
    backgroundColor: "#0d1117",
    title: "FutsalTuga Launcher",
    icon: getAppIconPath(),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  });
  try { mainWindow.removeMenu(); } catch (e) { /* ignore */ }

  mainWindow.loadFile(path.join(__dirname, "index.html"));
  mountGameView();

  mainWindow.webContents.on("before-input-event", (event, input) => {
    handleGlobalInputShortcut(event, input);
  });

  mainWindow.on("resize", updateGameViewBounds);
  mainWindow.on("maximize", updateGameViewBounds);
  mainWindow.on("unmaximize", updateGameViewBounds);
  mainWindow.on("enter-full-screen", updateGameViewBounds);
  mainWindow.on("leave-full-screen", updateGameViewBounds);
  mainWindow.webContents.on("enter-html-full-screen", () => {
    htmlFullscreenActive = true;
    updateGameViewBounds();
  });
  mainWindow.webContents.on("leave-html-full-screen", () => {
    htmlFullscreenActive = false;
    updateGameViewBounds();
  });

  mainWindow.on("closed", () => {
    gameView = null;
    mainWindow = null;
  });
}

function fetchBinary(targetUrl, timeoutMs = 6000) {
  return new Promise((resolve) => {
    const lang = i18n.resolveLang(currentConfig && currentConfig.language);
    if (!targetUrl || !/^https?:\/\//i.test(targetUrl)) {
      resolve({ ok: false, error: i18n.tx(lang, "URL inválido", "URL inválida") });
      return;
    }
    const client = targetUrl.startsWith("https://") ? https : http;
    const req = client.get(targetUrl, { timeout: timeoutMs }, (res) => {
      const chunks = [];
      res.on("data", (chunk) => chunks.push(chunk));
      res.on("end", () => {
        if (res.statusCode !== 200) {
          resolve({ ok: false, error: "HTTP " + res.statusCode });
          return;
        }
        resolve({ ok: true, data: new Uint8Array(Buffer.concat(chunks)) });
      });
    });
    req.on("timeout", () => {
      req.destroy();
      resolve({ ok: false, error: "Timeout" });
    });
    req.on("error", (err) => {
      resolve({ ok: false, error: err && err.message ? err.message : i18n.tx(lang, "Erro de ligação", "Error de conexión") });
    });
  });
}

function fetchJson(targetUrl, timeoutMs = 3000) {
  return new Promise((resolve) => {
    const lang = i18n.resolveLang(currentConfig && currentConfig.language);
    if (!targetUrl || !/^https?:\/\//i.test(targetUrl)) {
      resolve({ ok: false, error: i18n.tx(lang, "URL inválido", "URL inválida") });
      return;
    }
    const client = targetUrl.startsWith("https://") ? https : http;
    const req = client.get(targetUrl, { timeout: timeoutMs }, (res) => {
      let body = "";
      res.on("data", (chunk) => { body += chunk; });
      res.on("end", () => {
        if (res.statusCode !== 200) {
          resolve({ ok: false, error: "HTTP " + res.statusCode });
          return;
        }
        try {
          resolve({ ok: true, data: JSON.parse(body) });
        } catch (e) {
          resolve({ ok: false, error: "JSON inválido" });
        }
      });
    });
    req.on("timeout", () => {
      req.destroy();
      resolve({ ok: false, error: "Timeout" });
    });
    req.on("error", (err) => {
      resolve({ ok: false, error: err && err.message ? err.message : i18n.tx(lang, "Erro de ligação", "Error de conexión") });
    });
  });
}

function setupDevHotReload() {
  if (app.isPackaged) return;
  let timer = null;
  const pending = new Set();
  try {
    fs.watch(__dirname, (_evt, filename) => {
      if (!filename) return;
      const f = String(filename).toLowerCase();
      if (!["index.html", "styles.css", "renderer.js", "webview-preload.js", "main.js", "preload.js"].includes(f)) return;
      pending.add(f);
      if (timer) clearTimeout(timer);
      timer = setTimeout(async () => {
        const changed = Array.from(pending);
        pending.clear();
        if (changed.includes("main.js") || changed.includes("preload.js")) {
          relaunchApp();
          return;
        }
        if ((changed.includes("index.html") || changed.includes("styles.css") || changed.includes("renderer.js")) &&
            mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.webContents.reloadIgnoringCache();
        }
        if (changed.includes("webview-preload.js") && gameView) {
          try {
            const inRoom = await gameView.webContents.executeJavaScript(
              "Boolean(document.querySelector('.game-view, .room-view') || Array.from(document.querySelectorAll('iframe')).some(fr => { try { return fr.contentDocument && fr.contentDocument.querySelector('.game-view, .room-view'); } catch(e) { return false; } }))"
            ).catch(() => true);
            if (!inRoom) {
              gameView.webContents.reloadIgnoringCache();
            }
          } catch (e) { /* ignore */ }
        }
      }, 250);
    });
  } catch (e) { /* ignore */ }
}

app.whenReady().then(() => {
  try {
    if (process.platform === "win32") app.setAppUserModelId("com.futsaltuga.launcher");
  } catch (e) { /* ignore */ }
  try {
    const disp = screen.getPrimaryDisplay();
    const dispHz = disp && disp.displayFrequency ? disp.displayFrequency : "?";
    if (typeof dispHz === "number" && dispHz > 30) bootDisplayHz = dispHz;
    const scale = disp && disp.scaleFactor ? disp.scaleFactor : 1;
    const cap = Number(currentConfig.fpsCap) || 0;
    appendPerfLogLines([
      "[" + new Date().toISOString() + "] === SESSION START fpsCap=" + cap +
      " disableFrameRateLimit=" + bootFrameRateLimitDisabled +
      " displayHz=" + dispHz +
      " scale=" + scale +
      " cpus=" + os.cpus().length +
      " electron=" + process.versions.electron +
      " chrome=" + process.versions.chrome + " ==="
    ]);
  } catch (e) { /* ignore */ }
  createWindow();
  setupDevHotReload();
  setupAutoUpdater();
  if (app.isPackaged) {
    setTimeout(() => {
      checkAppUpdates(false).catch(() => {});
    }, 6000);
  }
  updateDiscordPresence();
  setInterval(async () => {
    if (gameView && !gameView.webContents.isDestroyed()) {
      try {
        const nick = await gameView.webContents.executeJavaScript("window.__futsalGetNick ? window.__futsalGetNick() : ''");
        if (nick) rememberPlayerNick(nick);
      } catch (e) { /* ignore */ }
    }
    if ((currentConfig.alertsEnabled !== false || currentConfig.discordRpcEnabled !== false) &&
        (Date.now() - lastStatusFetchedAt) > 4000) {
      const res = await fetchJson(buildStatusUrlWithPresence(), 2500);
      if (res && res.ok && res.data) {
        if (res.data.roomUrl) res.data.roomUrl = normalizeRoomUrl(res.data.roomUrl);
        lastStatusData = res.data;
        lastStatusFetchedAt = Date.now();
        processRoomStatusSideEffects(lastStatusData);
      }
    } else {
      updateDiscordPresence();
    }
  }, 4500);
  setTimeout(async () => {
    try {
      const info = await app.getGPUInfo("complete");
      const gl = (info && info.auxAttributes && info.auxAttributes.glRenderer) || "?";
      const devs = (info && Array.isArray(info.gpuDevice)) ? info.gpuDevice : [];
      const act = devs.find((d) => d && d.active);
      const actStr = act ? ("vendor=0x" + Number(act.vendorId || 0).toString(16) + " dev=0x" + Number(act.deviceId || 0).toString(16) + " drv=" + (act.driverVersion || "?")) : "none";
      appendPerfLogLines([
        "[" + new Date().toISOString() + "] [GPU_INFO] active=(" + actStr + ") glRenderer=" + gl
      ]);
    } catch (e) { /* ignore */ }
  }, 2500);

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  try { discordRpc.destroy(); } catch (e) { /* ignore */ }
  if (process.platform !== "darwin") app.quit();
});

ipcMain.handle("get-config", () => getPublicConfigPayload());

ipcMain.handle("update-config", (_evt, patch) => {
  const previewOnly = !!(patch && patch.__previewOnly);
  const cleanPatch = Object.assign({}, patch || {});
  delete cleanPatch.__previewOnly;
  delete cleanPatch.activeProfile;
  delete cleanPatch.profile2Enabled;
  delete cleanPatch.profileLabels;
  delete cleanPatch.profileNicks;
  delete cleanPatch.profileMeta;
  if (Object.prototype.hasOwnProperty.call(cleanPatch, "fpsCap")) {
    cleanPatch.fpsCap = normalizeFpsCap(cleanPatch.fpsCap);
  }
  if (Object.prototype.hasOwnProperty.call(cleanPatch, "language")) {
    const nextLang = i18n.normalizeLang(cleanPatch.language);
    cleanPatch.language = nextLang;
    if (nextLang && langPickerOpen) {
      langPickerOpen = false;
      updateGameViewBounds();
    }
  }
  currentConfig = Object.assign({}, currentConfig, cleanPatch);
  if (!previewOnly) {
    const toSave = Object.assign({}, currentConfig);
    delete toSave.sidebarOpen;
    saveConfig(toSave);
  }
  if (Object.prototype.hasOwnProperty.call(cleanPatch, "sidebarOpen")) {
    updateGameViewBounds();
  }
  if (Object.prototype.hasOwnProperty.call(cleanPatch, "fpsCap") && gameView) {
    const rawCap = Number(currentConfig.fpsCap) || 0;
    const effCap = rawCap === 0 && bootFrameRateLimitDisabled ? bootDisplayHz : rawCap;
    try {
      gameView.webContents.executeJavaScript(
        "window.__futsalSetFpsCap && window.__futsalSetFpsCap(" + effCap + ")"
      ).catch(() => {});
    } catch (e) { /* ignore */ }
  }
  if (Object.prototype.hasOwnProperty.call(cleanPatch, "discordRpcEnabled")) {
    discordRpc.setEnabled(currentConfig.discordRpcEnabled !== false);
    if (currentConfig.discordRpcEnabled !== false) updateDiscordPresence();
  }
  if (Object.prototype.hasOwnProperty.call(cleanPatch, "discordClientId")) {
    discordRpc.setClientId(process.env.FUTSAL_DISCORD_CLIENT_ID || currentConfig.discordClientId || DEFAULT_DISCORD_CLIENT_ID);
    updateDiscordPresence();
  }
  if (Object.prototype.hasOwnProperty.call(cleanPatch, "zoomFactor") && gameView) {
    const z = Math.min(1.4, Math.max(0.7, Number(currentConfig.zoomFactor) || 1.0));
    try { gameView.webContents.setZoomFactor(z); } catch (e) { /* ignore */ }
  }
  if (Object.prototype.hasOwnProperty.call(cleanPatch, "hideChat") && gameView) {
    try {
      gameView.webContents.executeJavaScript(
        "window.__futsalSetHideChat && window.__futsalSetHideChat(" + (!!currentConfig.hideChat) + ")"
      ).catch(() => {});
    } catch (e) { /* ignore */ }
  }
  if (Object.prototype.hasOwnProperty.call(cleanPatch, "hideSystemMsgs") && gameView) {
    try {
      gameView.webContents.executeJavaScript(
        "window.__futsalSetHideSystemMsgs && window.__futsalSetHideSystemMsgs(" + (!!currentConfig.hideSystemMsgs) + ")"
      ).catch(() => {});
    } catch (e) { /* ignore */ }
  }
  if (Object.prototype.hasOwnProperty.call(cleanPatch, "showClock") && gameView) {
    try {
      gameView.webContents.executeJavaScript(
        "window.__futsalSetShowClock && window.__futsalSetShowClock(" + (!!currentConfig.showClock) + ")"
      ).catch(() => {});
    } catch (e) { /* ignore */ }
  }
  if (Object.prototype.hasOwnProperty.call(cleanPatch, "showMiniHud") && gameView) {
    try {
      gameView.webContents.executeJavaScript(
        "window.__futsalSetShowMiniHud && window.__futsalSetShowMiniHud(" + (!!currentConfig.showMiniHud) + ")"
      ).catch(() => {});
    } catch (e) { /* ignore */ }
  }
  if (Object.prototype.hasOwnProperty.call(cleanPatch, "perfLogsEnabled")) {
    const on = currentConfig.perfLogsEnabled !== false;
    appendPerfLogLines([
      "[" + new Date().toISOString() + "] === PERF LOGS " + (on ? "ENABLED" : "DISABLED") + " ==="
    ], true);
    if (gameView) {
      try {
        gameView.webContents.executeJavaScript(
          "window.__futsalSetPerfLogs && window.__futsalSetPerfLogs(" + on + ")"
        ).catch(() => {});
      } catch (e) { /* ignore */ }
    }
  }
  if ((Object.prototype.hasOwnProperty.call(cleanPatch, "chatWidth") || Object.prototype.hasOwnProperty.call(cleanPatch, "chatHeight")) && gameView) {
    try {
      const cw = Number(currentConfig.chatWidth) || 800;
      const ch = Number(currentConfig.chatHeight) || 150;
      gameView.webContents.executeJavaScript(
        "window.__futsalSetChatSize && window.__futsalSetChatSize(" + cw + ", " + ch + ")"
      ).catch(() => {});
    } catch (e) { /* ignore */ }
  }
  if (Object.prototype.hasOwnProperty.call(cleanPatch, "language")) {
    updateDiscordPresence();
    if (gameView) {
      const rLang = i18n.resolveLang(currentConfig.language);
      try {
        gameView.webContents.executeJavaScript(
          "window.__futsalSetLanguage && window.__futsalSetLanguage(" + JSON.stringify(rLang) + ")"
        ).catch(() => {});
      } catch (e) { /* ignore */ }
    }
  }
  if (Object.prototype.hasOwnProperty.call(cleanPatch, "autoUpdateEnabled") && autoUpdaterReady && autoUpdater) {
    const autoOn = currentConfig.autoUpdateEnabled !== false;
    autoUpdater.autoDownload = autoOn;
    autoUpdater.autoInstallOnAppQuit = autoOn;
    if (autoOn && updateState.status === "available" && updateState.mode !== "portable") {
      try {
        emitUpdateState({ status: "downloading", progress: 0, error: "" });
        autoUpdater.downloadUpdate().catch(() => {});
      } catch (e) { /* ignore */ }
    }
  }
  if (!previewOnly && !Object.prototype.hasOwnProperty.call(cleanPatch, "sidebarOpen") && gameView && !hubOpen && !langPickerOpen && !profilesModalOpen) {
    setTimeout(() => {
      try {
        if (gameView && mainWindow && !mainWindow.isDestroyed() && !hubOpen && !profilesModalOpen) {
          gameView.webContents.focus();
        }
      } catch (e) { /* ignore */ }
    }, 0);
  }
  return getPublicConfigPayload();
});

function normalizeRoomUrl(url) {
  if (!url || typeof url !== "string") return "";
  try {
    const u = new URL(url);
    if (/boltball\.io$/i.test(u.hostname)) {
      const code = u.searchParams.get("t") || u.searchParams.get("c");
      if (code) return "https://www.haxball.com/play?c=" + encodeURIComponent(code);
    }
  } catch (e) { /* ignore */ }
  return url;
}

ipcMain.handle("load-game-url", (_evt, url) => {
  const target = normalizeRoomUrl(url);
  if (!gameView || !target || !/^https:\/\/(www\.)?haxball\.com\/play/i.test(target)) {
    return false;
  }
  gameView.webContents.loadURL(target);
  gameView.webContents.focus();
  return true;
});

ipcMain.handle("join-futsaltuga-from-list", async () => {
  if (!gameView) return { ok: false, reason: "no_view" };
  try {
    const curUrl = gameView.webContents.getURL() || "";
    if (!/^https:\/\/(www\.)?haxball\.com\/play/i.test(curUrl) || curUrl.includes("?c=")) {
      await gameView.webContents.loadURL("https://www.haxball.com/play");
    }
    const res = await gameView.webContents.executeJavaScript(
      "window.__futsalJoinFromRoomList && window.__futsalJoinFromRoomList()"
    );
    gameView.webContents.focus();
    return res || { ok: false, reason: "no_helper" };
  } catch (e) {
    return { ok: false, reason: "error" };
  }
});

ipcMain.handle("send-chat-command", async (_evt, cmd) => {
  if (!gameView || !cmd) return false;
  try {
    const sent = await gameView.webContents.executeJavaScript(
      "window.__futsalSendChat && window.__futsalSendChat(" + JSON.stringify(String(cmd)) + ")"
    );
    restoreActiveViewFocus();
    if (sent) {
      setTimeout(() => {
        if (hubOpen || langPickerOpen || profilesModalOpen) restoreActiveViewFocus();
        fetchJson(buildStatusUrlWithPresence(), 1500).then((res) => {
          if (res && res.ok && res.data) {
            lastStatusData = res.data;
            pushRoomDataToGameView();
          }
        }).catch(() => {});
      }, 250);
    }
    return !!sent;
  } catch (e) {
    restoreActiveViewFocus();
    return false;
  }
});

ipcMain.handle("fetch-room-status", async () => {
  if (!cachedPlayerNick && gameView && !gameView.webContents.isDestroyed()) {
    try {
      const nick = await gameView.webContents.executeJavaScript("window.__futsalGetNick ? window.__futsalGetNick() : ''");
      if (nick) rememberPlayerNick(nick);
    } catch (e) { /* ignore */ }
  }
  const res = await fetchJson(buildStatusUrlWithPresence(), 3000);
  if (res && res.ok && res.data) {
    if (res.data.roomUrl) res.data.roomUrl = normalizeRoomUrl(res.data.roomUrl);
    lastStatusData = res.data;
    lastStatusFetchedAt = Date.now();
    pushRoomDataToGameView();
    processRoomStatusSideEffects(lastStatusData);
  }
  return res;
});

ipcMain.handle("open-external", (_evt, url) => {
  if (url && /^https?:\/\//i.test(url)) {
    shell.openExternal(url);
  }
});

ipcMain.on("chat-height-dragged", (_evt, h) => {
  const val = Math.max(80, Math.min(420, Number(h) || 150));
  if (val === currentConfig.chatHeight) return;
  currentConfig = Object.assign({}, currentConfig, { chatHeight: val });
  const toSave = Object.assign({}, currentConfig);
  delete toSave.sidebarOpen;
  saveConfig(toSave);
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send("chat-height-synced", val);
  }
});

ipcMain.on("esc-height-dragged", (_evt, h) => {
  const val = Math.max(110, Math.min(380, Number(h) || 185));
  if (val === currentConfig.escListHeight) return;
  currentConfig = Object.assign({}, currentConfig, { escListHeight: val });
  const toSave = Object.assign({}, currentConfig);
  delete toSave.sidebarOpen;
  saveConfig(toSave);
});

ipcMain.on("captain-pick-sent", () => {
  setTimeout(() => {
    fetchJson(buildStatusUrlWithPresence(), 1500).then((res) => {
      if (res && res.ok && res.data) {
        if (res.data.roomUrl) res.data.roomUrl = normalizeRoomUrl(res.data.roomUrl);
        lastStatusData = res.data;
        lastStatusFetchedAt = Date.now();
        pushRoomDataToGameView(true);
      }
    }).catch(() => {});
  }, 160);
});

ipcMain.on("room-context-changed", (_evt, ctx) => {
  const next = {
    inRoom: !!(ctx && ctx.inRoom),
    isFutsalTuga: !!(ctx && ctx.isFutsalTuga)
  };
  if (next.inRoom === roomContext.inRoom && next.isFutsalTuga === roomContext.isFutsalTuga) return;
  roomContext = next;
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send("room-context-changed", roomContext);
  }
});

ipcMain.handle("get-room-context", () => roomContext);

ipcMain.handle("set-hub-open", (_evt, open) => setHubOpenState(open));

ipcMain.handle("fetch-hub-rankings", (_evt, cat, q, limit) => {
  const base = getApiBaseUrl();
  const url = base + "/launcher/rankings?cat=" + encodeURIComponent(cat || "elo") +
    "&q=" + encodeURIComponent(q || "") +
    "&limit=" + encodeURIComponent(limit || 50);
  return fetchJson(url, 4000);
});

ipcMain.handle("fetch-hub-suggest", (_evt, q, limit) => {
  const clean = String(q || "").trim();
  if (!clean) return { ok: true, data: { ok: true, q: "", results: [] } };
  const base = getApiBaseUrl();
  const url = base + "/launcher/suggest?q=" + encodeURIComponent(clean) +
    "&limit=" + encodeURIComponent(limit || 8);
  return fetchJson(url, 3000);
});

ipcMain.handle("fetch-hub-profile", (_evt, name, requesterArg) => {
  const base = getApiBaseUrl();
  const reqNick = String(requesterArg || "").trim() || cachedPlayerNick || currentConfig.lastNick || "";
  const url = base + "/launcher/profile?name=" + encodeURIComponent(name || "") +
    (reqNick ? ("&requester=" + encodeURIComponent(reqNick)) : "");
  return fetchJson(url, 4000);
});

ipcMain.handle("fetch-hub-h2h", (_evt, a, b) => {
  const base = getApiBaseUrl();
  const url = base + "/launcher/h2h?a=" + encodeURIComponent(a || "") + "&b=" + encodeURIComponent(b || "");
  return fetchJson(url, 4000);
});

ipcMain.handle("fetch-hub-mod", (_evt, requesterArg) => {
  const base = getApiBaseUrl();
  const reqNick = String(requesterArg || "").trim() || cachedPlayerNick || currentConfig.lastNick || "";
  if (!reqNick) return { ok: false, forbidden: true };
  return fetchJson(base + "/launcher/mod?requester=" + encodeURIComponent(reqNick), 4000);
});

ipcMain.handle("fetch-app-users", (_evt, nickArg) => {
  const base = getApiBaseUrl();
  const reqNick = String(nickArg || "").trim() || cachedPlayerNick || currentConfig.lastNick || "";
  if (!reqNick) return { ok: false, forbidden: true };
  return fetchJson(base + "/launcher/app-users?requester=" + encodeURIComponent(reqNick), 4000);
});

ipcMain.handle("fetch-hub-goals", () => {
  const base = getApiBaseUrl();
  return fetchJson(base + "/launcher/goals", 5000);
});

ipcMain.handle("fetch-hub-goal-replay", (_evt, id) => {
  const base = getApiBaseUrl();
  return fetchBinary(base + "/launcher/goal-replay?id=" + encodeURIComponent(String(id || "")), 6000);
});

ipcMain.handle("render-hub-goal", (_evt, id) => {
  const base = getApiBaseUrl();
  return fetchJson(base + "/launcher/goal-render?id=" + encodeURIComponent(String(id || "")), 95000);
});

ipcMain.handle("get-api-base-url", () => getApiBaseUrl());

ipcMain.handle("get-player-nick", async () => {
  if (gameView && !gameView.webContents.isDestroyed()) {
    try {
      const nick = await gameView.webContents.executeJavaScript("window.__futsalGetNick ? window.__futsalGetNick() : ''");
      const clean = rememberPlayerNick(nick);
      if (clean) return clean;
    } catch (e) {
      // fallback to remembered nick
    }
  }
  return cachedPlayerNick || currentConfig.lastNick || "";
});

ipcMain.on("perf-log-sample", (_evt, s) => {
  if (!s || typeof s !== "object") return;
  const proc = readProcessMetricsSnapshot();
  const driftMs = Number(mainLoopDriftMaxMs.toFixed(1));
  mainLoopDriftMaxMs = 0;
  const ts = new Date().toISOString();
  if (s.kind === "spike") {
    appendPerfLogLines([
      "[" + ts + "] [SPIKE " + (s.frame || "?") + " cap=" + (s.cap || 0) + " canvas=" + (s.hasCanvas ? 1 : 0) + "]" +
      " reason=" + (s.reason || "?") +
      " delta=" + s.deltaMs + "ms" +
      " toWait=" + (s.toWaitMs != null ? s.toWaitMs : 0) + "ms" +
      " rafWait=" + (s.rafWaitMs != null ? s.rafWaitMs : s.waitMs) + "ms" +
      " work=" + s.workMs + "ms" +
      " inDelay=" + s.inDelayMs + "ms" +
      " focus=" + (s.focused === false ? 0 : 1) +
      " hookMax=" + s.hookMaxMs + "ms(" + (s.hookMaxName || "-") + ")" +
      " cpu(game=" + proc.gameCpu + "% gpu=" + proc.gpuCpu + "% main=" + proc.mainCpu + "%)" +
      " mainDrift=" + driftMs + "ms"
    ]);
    return;
  }
  appendPerfLogLines([
    "[" + ts + "] [PERF " + (s.frame || "?") + " cap=" + (s.cap || 0) + " canvas=" + (s.hasCanvas ? 1 : 0) + "]" +
    " fps=" + s.fps +
    " n=" + s.frames +
    " p50=" + s.p50Ms + "ms" +
    " p95=" + s.p95Ms + "ms" +
    " max=" + s.maxMs + "ms(>8:" + s.gt8 + " >16:" + s.gt16 + " >33:" + s.gt33 + ")" +
    " wait95=" + s.wait95Ms + "ms(toMax=" + (s.toActualMaxMs || 0) + " rafMax=" + (s.rafWaitMaxMs || 0) + ")" +
    " workMax=" + s.workMaxMs + "ms" +
    " rAF_to=" + s.timeoutHits + "/" + s.rafTotal + "(avg=" + s.toAvgMs + "ms)" +
    " cancel=" + s.cancelHits +
    " | in(n=" + s.inCount + " p95=" + s.in95Ms + "ms max=" + s.inMaxMs + "ms)" +
    " | mut=" + s.muts + " hook=" + s.hookTotalMs + "ms(max=" + s.hookMaxMs + "ms@" + (s.hookMaxName || "-") + ")" +
    " lt=" + s.longTasks + "(max=" + s.longTaskMaxMs + "ms)" +
    " | cpu(game=" + proc.gameCpu + "% gpu=" + proc.gpuCpu + "% main=" + proc.mainCpu + "%)" +
    " mem=" + proc.gameMemMB + "MB(gpu=" + proc.gpuMemMB + "MB)" +
    " mainDrift=" + driftMs + "ms"
  ]);
  if (mainWindow && !mainWindow.isDestroyed() && (s.hasCanvas || s.frame === "sub")) {
    mainWindow.webContents.send("perf-live-stats", {
      fps: s.fps,
      p95Ms: s.p95Ms,
      maxMs: s.maxMs,
      inMaxMs: s.inMaxMs,
      in95Ms: s.in95Ms,
      timeoutHits: s.timeoutHits,
      cap: s.cap,
      gameCpu: proc.gameCpu,
      gpuCpu: proc.gpuCpu
    });
  }
});

ipcMain.handle("open-perf-log", async () => {
  const logFile = getPerfLogPath();
  try {
    await fs.promises.mkdir(path.dirname(logFile), { recursive: true });
    if (!fs.existsSync(logFile)) {
      await fs.promises.writeFile(logFile, "[" + new Date().toISOString() + "] === LOG INITIALIZED ===\n", "utf8");
    }
    shell.showItemInFolder(logFile);
  } catch (e) { /* ignore */ }
  return logFile;
});

ipcMain.handle("relaunch-app", () => {
  relaunchApp();
});

async function captureActiveProfileMeta() {
  if (!gameView || !gameView.webContents || gameView.webContents.isDestroyed()) return null;
  try {
    const raw = await gameView.webContents.executeJavaScript("window.__futsalGetProfileMeta ? window.__futsalGetProfileMeta() : null");
    if (!raw || typeof raw !== "object") return null;
    const activeKey = String(normalizeProfileId(currentConfig.activeProfile));
    const curNicks = sanitizeProfileNicks(currentConfig.profileNicks);
    const curMeta = sanitizeProfileMeta(currentConfig.profileMeta, curNicks);
    const cleanNick = String(raw.nick || "").trim().slice(0, 40);
    if (cleanNick) curNicks[activeKey] = cleanNick;
    const prevMeta = curMeta[activeKey];
    const sameNickAsPrev = !!(prevMeta && prevMeta.nick && cleanNick && prevMeta.nick.toLowerCase() === cleanNick.toLowerCase());
    const mergedRaw = Object.assign({}, raw, {
      elo: sameNickAsPrev && typeof prevMeta.elo === "number" ? prevMeta.elo : raw.elo,
      rank: sameNickAsPrev && typeof prevMeta.rank === "number" ? prevMeta.rank : raw.rank
    });
    const nextMeta = sanitizeSingleMeta(mergedRaw, curNicks[activeKey]);
    curMeta[activeKey] = nextMeta;
    if (cleanNick) cachedPlayerNick = cleanNick;
    currentConfig = Object.assign({}, currentConfig, {
      profileNicks: curNicks,
      profileMeta: curMeta,
      lastNick: curNicks[activeKey] || currentConfig.lastNick || ""
    });
    const toSave = Object.assign({}, currentConfig);
    delete toSave.sidebarOpen;
    saveConfig(toSave);
    if (mainWindow && !mainWindow.isDestroyed()) {
      try { mainWindow.webContents.send("config-updated", getPublicConfigPayload()); } catch (e) { /* ignore */ }
    }
    return nextMeta;
  } catch (e) {
    return null;
  }
}

async function fetchProfileEloByNick(nick) {
  const clean = String(nick || "").trim();
  if (!clean) return null;
  const roster = lastStatusData && lastStatusData.online && lastStatusData.roster && typeof lastStatusData.roster === "object"
    ? lastStatusData.roster
    : null;
  const onlineMe = getRosterEntryForNick(roster, clean);
  if (onlineMe && typeof onlineMe.elo === "number") {
    return {
      elo: Math.round(onlineMe.elo),
      rank: typeof onlineMe.rank === "number" ? Math.round(onlineMe.rank) : null
    };
  }
  const base = getApiBaseUrl();
  const res = await fetchJson(base + "/launcher/profile?name=" + encodeURIComponent(clean), 1800);
  if (res && res.ok && res.data && res.data.found && res.data.player) {
    const p = res.data.player;
    return {
      elo: Number.isFinite(Number(p.elo)) ? Math.round(Number(p.elo)) : null,
      rank: Number.isFinite(Number(p.rank)) && Number(p.rank) > 0 ? Math.round(Number(p.rank)) : null
    };
  }
  return null;
}

async function refreshProfilesElo() {
  const curNicks = sanitizeProfileNicks(currentConfig.profileNicks);
  const curMeta = sanitizeProfileMeta(currentConfig.profileMeta, curNicks);
  const nick1 = String((curMeta["1"] && curMeta["1"].nick) || curNicks["1"] || "").trim();
  const nick2 = currentConfig.profile2Enabled
    ? String((curMeta["2"] && curMeta["2"].nick) || curNicks["2"] || "").trim()
    : "";

  const targets = [];
  if (nick1) targets.push({ key: "1", nick: nick1 });
  if (nick2 && nick2.toLowerCase() !== nick1.toLowerCase()) {
    targets.push({ key: "2", nick: nick2 });
  }
  if (!targets.length) return;

  let changed = false;
  await Promise.all(targets.map(async (t) => {
    const info = await fetchProfileEloByNick(t.nick).catch(() => null);
    if (!info) return;
    const baseMeta = curMeta[t.key] || { nick: t.nick, elo: null, rank: null, extrapolation: "", authPreview: "", hasAuth: false };
    if (baseMeta.elo !== info.elo || baseMeta.rank !== info.rank) {
      curMeta[t.key] = Object.assign({}, baseMeta, { elo: info.elo, rank: info.rank });
      changed = true;
    }
  }));

  if (changed) {
    currentConfig = Object.assign({}, currentConfig, { profileMeta: curMeta });
    const toSave = Object.assign({}, currentConfig);
    delete toSave.sidebarOpen;
    saveConfig(toSave);
  }
}

ipcMain.handle("set-profiles-modal-open", async (_evt, open) => {
  const next = !!open;
  if (next) {
    await captureActiveProfileMeta();
    await refreshProfilesElo();
  }
  setProfilesModalOpenState(next);
  return { open: profilesModalOpen, config: getPublicConfigPayload() };
});

ipcMain.on("open-profiles-modal", async () => {
  await captureActiveProfileMeta();
  await refreshProfilesElo();
  setProfilesModalOpenState(true);
  if (mainWindow && !mainWindow.isDestroyed()) {
    try { mainWindow.webContents.send("open-profiles-modal", getPublicConfigPayload()); } catch (e) { /* ignore */ }
  }
});

ipcMain.handle("create-second-profile", (_evt, rawLabel) => {
  if (currentConfig.profile2Enabled) {
    return { ok: false, reason: "max_profiles_reached", config: getPublicConfigPayload() };
  }
  const cleanLabel = String(rawLabel || "").trim().slice(0, 24) || "Secundário";
  const labels = sanitizeProfileLabels(currentConfig.profileLabels);
  labels["2"] = cleanLabel;
  currentConfig = Object.assign({}, currentConfig, {
    profile2Enabled: true,
    profileLabels: labels
  });
  const toSave = Object.assign({}, currentConfig);
  delete toSave.sidebarOpen;
  saveConfig(toSave);
  if (mainWindow && !mainWindow.isDestroyed()) {
    try { mainWindow.webContents.send("config-updated", getPublicConfigPayload()); } catch (e) { /* ignore */ }
  }
  return { ok: true, config: getPublicConfigPayload() };
});

async function activateProfileId(nextProfile) {
  const curNicks = sanitizeProfileNicks(currentConfig.profileNicks);
  const nextNick = curNicks[String(nextProfile)] || "";
  cachedPlayerNick = nextNick;
  profilesModalOpen = false;
  const wasHubOpen = hubOpen;
  hubOpen = false;
  currentConfig = Object.assign({}, currentConfig, {
    activeProfile: nextProfile,
    profileNicks: curNicks,
    lastNick: nextNick
  });
  const toSave = Object.assign({}, currentConfig);
  delete toSave.sidebarOpen;
  saveConfig(toSave);

  roomContext = { inRoom: false, isFutsalTuga: false };
  lastStatusData = null;
  lastPushedRoomJson = "";
  lastActivePlayersForAlert = null;
  lastMyTeamForAlert = null;
  if (mainWindow && !mainWindow.isDestroyed()) {
    if (wasHubOpen) {
      try { mainWindow.webContents.send("hub-toggled", false); } catch (e) { /* ignore */ }
    }
    try { mainWindow.webContents.send("room-context-changed", roomContext); } catch (e) { /* ignore */ }
    try { mainWindow.webContents.send("config-updated", getPublicConfigPayload()); } catch (e) { /* ignore */ }
  }
  updateDiscordPresence();
  mountGameView();
}

ipcMain.handle("delete-second-profile", async () => {
  const wasActive = normalizeProfileId(currentConfig.activeProfile) === 2;
  const curNicks = sanitizeProfileNicks(currentConfig.profileNicks);
  const curMeta = sanitizeProfileMeta(currentConfig.profileMeta, curNicks);
  const labels = sanitizeProfileLabels(currentConfig.profileLabels);
  curNicks["2"] = "";
  curMeta["2"] = null;
  labels["2"] = "Secundário";
  currentConfig = Object.assign({}, currentConfig, {
    profile2Enabled: false,
    profileLabels: labels,
    profileNicks: curNicks,
    profileMeta: curMeta
  });
  try {
    const p2Session = session.fromPartition(PROFILE_PARTITIONS[2]);
    if (p2Session) {
      await p2Session.clearStorageData();
    }
  } catch (e) { /* ignore */ }
  if (wasActive) {
    await activateProfileId(1);
  } else {
    const toSave = Object.assign({}, currentConfig);
    delete toSave.sidebarOpen;
    saveConfig(toSave);
    if (mainWindow && !mainWindow.isDestroyed()) {
      try { mainWindow.webContents.send("config-updated", getPublicConfigPayload()); } catch (e) { /* ignore */ }
    }
  }
  return { ok: true, switchedTo1: wasActive, config: getPublicConfigPayload() };
});

ipcMain.handle("switch-profile", async (_evt, rawProfileId) => {
  const nextProfile = normalizeProfileId(rawProfileId);
  if (nextProfile === 2 && !currentConfig.profile2Enabled) {
    return { ok: false, reason: "profile2_not_created", config: getPublicConfigPayload() };
  }
  await captureActiveProfileMeta();
  const prevProfile = normalizeProfileId(currentConfig.activeProfile);
  if (nextProfile === prevProfile) {
    setProfilesModalOpenState(false);
    return { ok: true, unchanged: true, activeProfile: nextProfile, config: getPublicConfigPayload() };
  }
  await activateProfileId(nextProfile);
  return { ok: true, unchanged: false, activeProfile: nextProfile, config: getPublicConfigPayload() };
});

const GITHUB_UPDATE_REPO = "Crisar004/futsaltuga-launcher";
let updateState = { status: "idle", version: "", progress: 0, mode: "nsis", releaseUrl: "", error: "" };
let manualUpdateCheck = false;
let autoUpdaterReady = false;
let userInitiatedUpdateDownload = false;

function emitUpdateState(patch) {
  updateState = Object.assign({}, updateState, patch || {});
  if (mainWindow && !mainWindow.isDestroyed()) {
    try { mainWindow.webContents.send("update-state", updateState); } catch (e) { /* ignore */ }
  }
}

function isNewerSemver(candidate, current) {
  const a = String(candidate || "").replace(/^v/i, "").split(".").map((x) => parseInt(x, 10) || 0);
  const b = String(current || "").replace(/^v/i, "").split(".").map((x) => parseInt(x, 10) || 0);
  const len = Math.max(a.length, b.length, 3);
  for (let i = 0; i < len; i++) {
    const av = a[i] || 0;
    const bv = b[i] || 0;
    if (av > bv) return true;
    if (av < bv) return false;
  }
  return false;
}

function fetchGitHubLatestRelease() {
  return new Promise((resolve) => {
    const req = https.get(
      "https://api.github.com/repos/" + GITHUB_UPDATE_REPO + "/releases/latest",
      {
        timeout: 4500,
        headers: { "User-Agent": "FutsalTuga-Launcher/" + app.getVersion(), Accept: "application/vnd.github+json" }
      },
      (res) => {
        let body = "";
        res.on("data", (c) => { body += c; });
        res.on("end", () => {
          if (res.statusCode !== 200) {
            resolve({ ok: false, statusCode: res.statusCode });
            return;
          }
          try {
            const j = JSON.parse(body);
            resolve({
              ok: true,
              version: String(j.tag_name || j.name || "").replace(/^v/i, ""),
              releaseUrl: String(j.html_url || ("https://github.com/" + GITHUB_UPDATE_REPO + "/releases/latest"))
            });
          } catch (e) {
            resolve({ ok: false, statusCode: 0 });
          }
        });
      }
    );
    req.on("timeout", () => { req.destroy(); resolve({ ok: false, statusCode: 0 }); });
    req.on("error", () => resolve({ ok: false, statusCode: 0 }));
  });
}

function setupAutoUpdater() {
  if (autoUpdaterReady || !autoUpdater || !app.isPackaged || process.env.PORTABLE_EXECUTABLE_FILE) return;
  autoUpdaterReady = true;
  const autoOn = currentConfig.autoUpdateEnabled !== false;
  autoUpdater.autoDownload = autoOn;
  autoUpdater.autoInstallOnAppQuit = autoOn;
  autoUpdater.on("update-available", (info) => {
    const ver = String(info && info.version ? info.version : "");
    const willAutoDl = currentConfig.autoUpdateEnabled !== false;
    emitUpdateState({
      status: willAutoDl ? "downloading" : "available",
      version: ver,
      progress: 0,
      mode: "nsis",
      releaseUrl: "",
      error: ""
    });
  });
  autoUpdater.on("update-not-available", () => {
    userInitiatedUpdateDownload = false;
    if (updateState.status !== "available" && updateState.status !== "downloading" && updateState.status !== "downloaded") {
      emitUpdateState({ status: "idle", version: "", progress: 0, error: "" });
    }
  });
  autoUpdater.on("download-progress", (p) => {
    emitUpdateState({
      status: "downloading",
      progress: Math.max(0, Math.min(100, Math.round(Number(p && p.percent) || 0))),
      error: ""
    });
  });
  autoUpdater.on("update-downloaded", (info) => {
    const shouldRestartNow = userInitiatedUpdateDownload;
    userInitiatedUpdateDownload = false;
    emitUpdateState({
      status: "downloaded",
      version: String((info && info.version) || updateState.version || ""),
      progress: 100,
      error: ""
    });
    if (shouldRestartNow) {
      setTimeout(() => {
        try { app.releaseSingleInstanceLock(); } catch (e) { /* ignore */ }
        try { autoUpdater.quitAndInstall(true, true); } catch (e) { /* ignore */ }
      }, 350);
    }
  });
  autoUpdater.on("error", (err) => {
    const wasDownloading = updateState.status === "downloading";
    userInitiatedUpdateDownload = false;
    if (manualUpdateCheck || wasDownloading) {
      const lang = i18n.resolveLang(currentConfig && currentConfig.language);
      emitUpdateState({
        status: "error",
        error: String(err && err.message ? err.message : i18n.tx(lang, "Erro ao verificar atualização", "Error al comprobar actualización")).slice(0, 80)
      });
    }
  });
}

async function checkAppUpdates(isManual) {
  manualUpdateCheck = !!isManual;
  const lang = i18n.resolveLang(currentConfig && currentConfig.language);
  if (autoUpdater && app.isPackaged && !process.env.PORTABLE_EXECUTABLE_FILE) {
    setupAutoUpdater();
    try {
      await autoUpdater.checkForUpdates();
    } catch (e) {
      if (isManual) {
        emitUpdateState({ status: "error", error: i18n.tx(lang, "Sem ligação ou sem releases no GitHub", "Sin conexión o sin releases en GitHub") });
      }
    }
    manualUpdateCheck = false;
    return updateState;
  }
  const gh = await fetchGitHubLatestRelease();
  manualUpdateCheck = false;
  if (gh && gh.ok && gh.version && isNewerSemver(gh.version, app.getVersion())) {
    emitUpdateState({
      status: "available",
      version: gh.version,
      progress: 0,
      mode: "portable",
      releaseUrl: gh.releaseUrl,
      error: ""
    });
  } else if (isManual && !gh.ok && gh.statusCode !== 404) {
    emitUpdateState({ status: "error", error: i18n.tx(lang, "Falha ao contactar GitHub Releases", "Fallo al contactar GitHub Releases") });
  } else if (updateState.status !== "downloading") {
    emitUpdateState({ status: "idle", version: "", progress: 0, error: "" });
  }
  return updateState;
}

ipcMain.handle("get-app-version", () => app.getVersion());
ipcMain.handle("get-update-state", () => updateState);
ipcMain.handle("check-for-updates", async () => {
  const st = await checkAppUpdates(true);
  return st;
});
ipcMain.handle("start-app-update", async () => {
  if (updateState.mode === "portable" && updateState.releaseUrl) {
    shell.openExternal(updateState.releaseUrl);
    return true;
  }
  if (updateState.status === "downloaded" && autoUpdater) {
    try { app.releaseSingleInstanceLock(); } catch (e) { /* ignore */ }
    autoUpdater.quitAndInstall(true, true);
    return true;
  }
  if (autoUpdater && app.isPackaged && !process.env.PORTABLE_EXECUTABLE_FILE) {
    try {
      userInitiatedUpdateDownload = true;
      emitUpdateState({ status: "downloading", progress: 0, error: "" });
      await autoUpdater.downloadUpdate();
      return true;
    } catch (e) {
      userInitiatedUpdateDownload = false;
      const lang = i18n.resolveLang(currentConfig && currentConfig.language);
      emitUpdateState({ status: "error", error: i18n.tx(lang, "Erro ao transferir atualização", "Error al descargar la actualización") });
      return false;
    }
  }
  if (updateState.releaseUrl) {
    shell.openExternal(updateState.releaseUrl);
  }
  return false;
});
