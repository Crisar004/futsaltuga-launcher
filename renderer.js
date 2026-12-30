(async function () {
  const api = window.futsalLauncher;
  const i18n = window.FutsalI18n;
  const statusPill = document.getElementById("room-status-pill");
  const btnJoinRoom = document.getElementById("btn-join-room");
  const btnOpenHub = document.getElementById("btn-open-hub");
  const btnZoomOut = document.getElementById("btn-zoom-out");
  const btnZoomIn = document.getElementById("btn-zoom-in");
  const zoomLabel = document.getElementById("zoom-label");
  const sidebar = document.getElementById("sidebar");
  const fpsCapBadge = document.getElementById("fps-cap-badge");
  const fpsPillBtns = Array.from(document.querySelectorAll(".fps-pill-btn"));
  const chkHideChat = document.getElementById("chk-hide-chat");
  const chkHideSysMsgs = document.getElementById("chk-hide-sys-msgs");
  const chkShowClock = document.getElementById("chk-show-clock");
  const chkShowMiniHud = document.getElementById("chk-show-minihud");
  const chkDiscordRpc = document.getElementById("chk-discord-rpc");
  const chkAlerts = document.getElementById("chk-alerts");
  const chkAutoUpdate = document.getElementById("chk-auto-update");
  const quickBetCoins = document.getElementById("quick-bet-coins");
  const quickShopCoins = document.getElementById("quick-shop-coins");
  const rangeChatWidth = document.getElementById("range-chat-width");
  const rangeChatHeight = document.getElementById("range-chat-height");
  const chatWidthVal = document.getElementById("chat-width-val");
  const chatHeightVal = document.getElementById("chat-height-val");
  const btnResetChatSize = document.getElementById("btn-reset-chat-size");
  const btnRelaunch = document.getElementById("btn-relaunch");
  const btnDiscord = document.getElementById("btn-discord");
  const toastEl = document.getElementById("toast-msg");
  const hubShopFeedbackEl = document.getElementById("hub-shop-feedback");
  const hubVipFeedbackEl = document.getElementById("hub-vip-feedback");
  const updateBanner = document.getElementById("update-banner");
  const updateBannerText = document.getElementById("update-banner-text");
  const btnUpdateAction = document.getElementById("btn-update-action");
  const updateProgressWrap = document.getElementById("update-progress-wrap");
  const updateProgressBar = document.getElementById("update-progress-bar");
  const appVersionLabel = document.getElementById("app-version-label");
  const btnCheckUpdates = document.getElementById("btn-check-updates");
  const hubProfileChip = document.getElementById("hub-profile-chip");
  const btnHubOpenProfiles = document.getElementById("btn-hub-open-profiles");
  const profilesModalOverlay = document.getElementById("profiles-modal-overlay");
  const profilesModalTitle = document.getElementById("profiles-modal-title");
  const profilesCountBadge = document.getElementById("profiles-count-badge");
  const btnCloseProfilesModal = document.getElementById("btn-close-profiles-modal");
  const profilesCreateRow = document.getElementById("profiles-create-row");
  const inputProfile2Name = document.getElementById("input-profile2-name");
  const btnCreateProfile2 = document.getElementById("btn-create-profile2");
  const profilesLimitPill = document.getElementById("profiles-limit-pill");
  const profilesExplicitWarning = document.getElementById("profiles-explicit-warning");
  const profilesModalList = document.getElementById("profiles-modal-list");
  const profilesDeleteConfirm = document.getElementById("profiles-delete-confirm");
  const profilesDeleteConfirmText = document.getElementById("profiles-delete-confirm-text");
  const btnProfileDeleteGo = document.getElementById("btn-profile-delete-go");
  const btnProfileDeleteCancel = document.getElementById("btn-profile-delete-cancel");
  const btnProfilesApply = document.getElementById("btn-profiles-apply");
  const btnProfilesCloseFooter = document.getElementById("btn-profiles-close-footer");
  const btnBoxOdds = document.getElementById("btn-box-odds");
  const boxOddsModalOverlay = document.getElementById("box-odds-modal-overlay");
  const boxOddsModalTitle = document.getElementById("box-odds-modal-title");
  const boxOddsWinBadge = document.getElementById("box-odds-win-badge");
  const btnCloseBoxOddsModal = document.getElementById("btn-close-box-odds-modal");
  const boxOddsModalList = document.getElementById("box-odds-modal-list");
  const boxOddsModalNote = document.getElementById("box-odds-modal-note");
  const btnBoxOddsCloseFooter = document.getElementById("btn-box-odds-close-footer");
  const hubGoalStage = document.getElementById("hub-goal-stage");
  const hubGoalPlayerWrap = document.getElementById("hub-goal-player-wrap");
  const btnGoalFullscreen = document.getElementById("btn-goal-fullscreen");

  const MYSTERY_BOX_ODDS = [
    {
      pct: 1,
      color: "#e879f9",
      ptName: "💎 VIP 7 dias",
      esName: "💎 VIP 7 días",
      ptSub: "Raro · Para admin/master converte em 3500🪙",
      esSub: "Raro · Para admin/master se convierte en 3500🪙"
    },
    {
      pct: 2,
      color: "#c084fc",
      ptName: "💎 VIP 3 dias",
      esName: "💎 VIP 3 días",
      ptSub: "Raro · Para admin/master converte em 2500🪙",
      esSub: "Raro · Para admin/master se convierte en 2500🪙"
    },
    {
      pct: 3,
      color: "#fbbf24",
      ptName: "💰 Jackpot 5000–7000 🪙",
      esName: "💰 Jackpot 5000–7000 🪙",
      ptSub: "Valores aleatórios de 100 em 100",
      esSub: "Valores aleatorios en múltiplos de 100"
    },
    {
      pct: 12,
      color: "#22d3ee",
      ptName: "⚡ Boost ELO ×1.5 (1h)",
      esName: "⚡ Boost ELO ×1.5 (1h)",
      ptSub: "+50% ELO nas vitórias e bónus MVP",
      esSub: "+50% ELO en victorias y bonus MVP"
    },
    {
      pct: 12,
      color: "#60a5fa",
      ptName: "🎨 Avatar Custom (7 dias)",
      esName: "🎨 Avatar Custom (7 días)",
      ptSub: "Permite usar !avatar personalizado durante 7 dias",
      esSub: "Permite usar !avatar personalizado durante 7 días"
    },
    {
      pct: 20,
      color: "#4ade80",
      ptName: "✂️ 1× !cut",
      esName: "✂️ 1× !cut",
      ptSub: "Adiciona +1 crédito para cortar fila em segurança",
      esSub: "Añade +1 crédito para colarse en la fila sin riesgo"
    },
    {
      pct: 25,
      color: "#fcd34d",
      ptName: "🪙 1200–2200 🪙",
      esName: "🪙 1200–2200 🪙",
      ptSub: "Valores aleatórios de 100 em 100",
      esSub: "Valores aleatorios en múltiplos de 100"
    },
    {
      pct: 25,
      color: "#f87171",
      ptName: "💨 Caixa Vazia",
      esName: "💨 Caja Vacía",
      ptSub: "Sem prémio desta vez",
      esSub: "Sin premio esta vez"
    }
  ];

  // Quick bet (Sidebar)
  const activePerksCmdGrid = document.getElementById("active-perks-cmd-grid");
  const quickBetSection = document.getElementById("quick-bet-section");
  const quickBetAmount = document.getElementById("quick-bet-amount");
  const quickBetMvpNick = document.getElementById("quick-bet-mvp-nick");
  const quickBetScore = document.getElementById("quick-bet-score");
  const btnQuickBetRed = document.getElementById("btn-quick-bet-red");
  const btnQuickBetBlue = document.getElementById("btn-quick-bet-blue");
  const btnQuickBetMvp = document.getElementById("btn-quick-bet-mvp");
  const btnQuickBetScore = document.getElementById("btn-quick-bet-score");

  // Quick VIP (Sidebar)
  const vipQuickSection = document.getElementById("vip-quick-section");
  const vipQuickKitsRow = document.getElementById("vip-quick-kits-row");
  const vipSubBox = document.getElementById("vip-sub-box");
  const vipSubMatesEl = document.getElementById("vip-sub-mates");
  const vipSubInSelect = document.getElementById("vip-sub-in-select");
  const btnVipSubGo = document.getElementById("btn-vip-sub-go");

  // Staff-only App Users (Sidebar)
  const quickAppUsersSection = document.getElementById("quick-app-users-section");
  const quickAppUsersHdr = document.getElementById("quick-app-users-hdr");
  const quickAppUsersCount = document.getElementById("quick-app-users-count");
  const quickAppUsersBody = document.getElementById("quick-app-users-body");
  const quickAppUsersList = document.getElementById("quick-app-users-list");
  const btnAppUsersAll = document.getElementById("btn-app-users-all");
  const btnAppUsersOnline = document.getElementById("btn-app-users-online");
  const btnAppUsersRefresh = document.getElementById("btn-app-users-refresh");

  // Hub elements
  const hubOverlay = document.getElementById("hub-overlay");
  const hubRoomSummary = document.getElementById("hub-room-summary");
  const btnHubRefresh = document.getElementById("btn-hub-refresh");
  const btnHubClose = document.getElementById("btn-hub-close");
  const hubProfileInput = document.getElementById("hub-profile-input");
  const btnHubProfileSearch = document.getElementById("btn-hub-profile-search");
  const btnHubProfileMe = document.getElementById("btn-hub-profile-me");
  const hubProfileContent = document.getElementById("hub-profile-content");
  const hubH2hA = document.getElementById("hub-h2h-a");
  const hubH2hB = document.getElementById("hub-h2h-b");
  const btnHubH2hSwap = document.getElementById("btn-hub-h2h-swap");
  const btnHubH2hGo = document.getElementById("btn-hub-h2h-go");
  const hubH2hQuick = document.getElementById("hub-h2h-quick");
  const hubH2hResult = document.getElementById("hub-h2h-result");
  const hubSeasonBanner = document.getElementById("hub-season-banner");
  const hubRkSearch = document.getElementById("hub-rk-search");
  const hubRkTableWrap = document.getElementById("hub-rk-table-wrap");
  const hubShopWallet = document.getElementById("hub-shop-wallet");
  const hubMissionsList = document.getElementById("hub-missions-list");
  const hubKitsList = document.getElementById("hub-kits-list");
  const hubModRoleBadge = document.getElementById("hub-mod-role-badge");
  const hubModRosterHdr = document.getElementById("hub-mod-roster-hdr");
  const hubModRoster = document.getElementById("hub-mod-roster");
  const hubModTargetInput = document.getElementById("hub-mod-target");
  const hubModValInput = document.getElementById("hub-mod-val");
  const btnHubModClearTarget = document.getElementById("btn-hub-mod-clear-target");
  const hubModActions = document.getElementById("hub-mod-actions");
  const hubModSubtabs = document.getElementById("hub-mod-subtabs");
  const hubModContent = document.getElementById("hub-mod-content");

  let config = await api.getConfig();
  let lastStatus = null;
  let myProfileData = null;
  let myProfileNick = "";
  let lastMyProfileFetchAt = 0;
  let myProfileFetchInFlight = null;
  let myProfileForceQueued = false;
  let cmdProfileRefreshTimers = [];
  let lastVipKitsKey = "";
  let h2hManuallyEdited = false;
  let lastH2hPairKey = "";
  let hubIsOpen = false;
  let roomContext = { inRoom: false, isFutsalTuga: false };
  const otherRoomNotice = document.getElementById("other-room-notice");
  const quickMatchSection = document.getElementById("quick-match-section");
  const quickRoomInfoSection = document.getElementById("quick-room-info-section");
  const quickShopSection = document.getElementById("quick-shop-section");
  let activeHubTab = "profile";
  let activeRkCat = "elo";
  let rkTimer = null;
  let toastTimer = null;
  let lastUpdateStateObj = null;
  let profilesModalOpenUi = false;
  let selectedModalProfile = null;
  let deleteProfile2Armed = false;
  let profileSwitchBusy = false;
  let lastMvpSelectKey = "";
  let selectedVipSubOut = "";
  let lastVipSubMatesKey = "";
  let lastVipSubBenchKey = "";
  let lastActivePerksKey = "";
  const langOnboardingOverlay = document.getElementById("lang-onboarding-overlay");
  const cfgLanguageSelect = document.getElementById("cfg-language-select");

  function tr(pt, es) {
    return i18n ? i18n.tx(config && config.language, pt, es) : pt;
  }

  function dl() {
    return i18n ? i18n.dateLocale(config && config.language) : "pt-PT";
  }

  function applyLanguageUi(rerenderDynamic) {
    const active = i18n ? i18n.resolveLang(config && config.language) : "pt";
    if (i18n) i18n.applyDomLanguage(document, active);
    if (cfgLanguageSelect) cfgLanguageSelect.value = active;
    if (typeof renderProfilesUi === "function") renderProfilesUi();
    if (typeof renderBoxOddsModal === "function") renderBoxOddsModal();
    if (typeof updateGoalFullscreenBtn === "function") updateGoalFullscreenBtn();
    lastMvpSelectKey = "";
    lastActivePerksKey = "";
    lastVipSubMatesKey = "";
    lastVipSubBenchKey = "";
    if (rerenderDynamic) {
      updateQuickBetMvpOptions();
      updateQuickVipSection();
      renderQuickAppUsersList();
      renderUpdateState(lastUpdateStateObj);
      refreshRoomStatus();
      if (typeof renderModPanelForRole === "function") renderModPanelForRole();
      if (typeof renderModRoster === "function") renderModRoster();
      if (typeof renderModRightPanel === "function" && modCacheData) renderModRightPanel();
      if (hubIsOpen) loadHubDataForCurrentTab(true, false);
    }
  }

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function intToHexColor(num) {
    if (typeof num !== "number" || !Number.isFinite(num)) return "#334155";
    return "#" + (num >>> 0).toString(16).padStart(6, "0").slice(-6);
  }

  const HUB_CMD_FEEDBACK_RULES = [
    { re: /^!(caixa|boostelomoedas|protecaomoedas|cutmoedas|avatarmoedas|vipmoedas)\b/i, msg: (c) => tr("Compra enviada no chat (" + c + ") — vê o resultado no chat!", "¡Compra enviada al chat (" + c + ") — mira el resultado en el chat!") },
    { re: /^!vipcolor\b/i, msg: (c) => tr("Cor do nome VIP enviada (" + c + ") — confirma no chat da sala!", "¡Color VIP enviado (" + c + ") — confirma en el chat de la sala!") },
    { re: /^!avatar\s+clear\b/i, msg: () => tr("Avatar personalizado removido (!avatar clear) — confirma no chat!", "¡Avatar personalizado eliminado (!avatar clear) — confirma en el chat!") },
    { re: /^!avatar\b/i, msg: (c) => tr("Avatar atualizado (" + c + ") — confirma no chat da sala!", "¡Avatar actualizado (" + c + ") — confirma en el chat de la sala!") },
    { re: /^!natal\b/i, msg: () => tr("Alternado modo/kit Natal (!natal) — vê confirmação no chat!", "¡Cambiado modo/kit Navidad (!natal) — mira confirmación en el chat!") },
    { re: /^!(savekit|guardarkit)\b/i, msg: (c) => tr("Pedido para guardar kit atual enviado (" + c + ") — vê no chat!", "¡Solicitud para guardar kit enviada (" + c + ") — mira en el chat!") },
    { re: /^!(loadkit|usarkit)\b/i, msg: (c) => tr("Kit aplicado (" + c + ") — confirma no chat da sala!", "¡Kit aplicado (" + c + ") — confirma en el chat de la sala!") },
    { re: /^!(deletekit|apagarkit)\b/i, msg: (c) => tr("Pedido para apagar kit enviado (" + c + ") — vê no chat!", "¡Solicitud para borrar kit enviada (" + c + ") — mira en el chat!") },
    { re: /^!kits\b/i, msg: () => tr("Lista de kits da sala pedida (!kits) — vê no chat!", "¡Lista de kits pedida (!kits) — mira en el chat!") },
    { re: /^!definircodigo\b/i, msg: () => tr("Código secreto enviado (!definircodigo) — confirma em privado no chat!", "¡Código secreto enviado (!definircodigo) — confirma en privado!") },
    { re: /^!recuperar\b/i, msg: () => tr("Pedido de recuperação de conta enviado (!recuperar) — vê o resultado no chat!", "¡Recuperación enviada (!recuperar) — mira el resultado en el chat!") },
    { re: /^!(ativarvip|activatevip|redeemvip)\b/i, msg: () => tr("Código VIP enviado (!ativarvip) — vê a confirmação no chat!", "¡Código VIP enviado (!ativarvip) — mira la confirmación en el chat!") },
    { re: /^!(codigo|vercodigo)\b/i, msg: () => tr("O teu código pessoal foi pedido (!codigo) — vê em privado no chat!", "¡Tu código personal fue pedido (!codigo) — mira en privado!") },
    { re: /^!(vipinfo|vipexpires|vipvantagens)\b/i, msg: (c) => tr("Informação VIP pedida (" + c + ") — vê a resposta no chat!", "¡Info VIP pedida (" + c + ") — mira la respuesta en el chat!") },
    { re: /^!chatignore\b/i, msg: (c) => tr("Jogador silenciado no teu chat (" + c + ") — vê confirmação no chat!", "¡Jugador silenciado en tu chat (" + c + ") — mira confirmación!") },
    { re: /^!chatunignore\b/i, msg: (c) => tr("Jogador desbloqueado no teu chat (" + c + ") — vê confirmação no chat!", "¡Jugador desbloqueado en tu chat (" + c + ") — mira confirmación!") },
    { re: /^!chatignorelist\b/i, msg: () => tr("Lista de ignorados pedida (!chatignorelist) — vê no chat!", "¡Lista de silenciados pedida (!chatignorelist) — mira en el chat!") },
    { re: /^!limparcls\b/i, msg: () => tr("Limpeza de derrotas seguidas enviada (!limparcls) — vê o resultado no chat!", "¡Limpieza de derrotas enviada (!limparcls) — mira el resultado!") }
  ];

  function describeSentCmdFeedback(cmd) {
    const clean = String(cmd || "").trim();
    const rule = HUB_CMD_FEEDBACK_RULES.find((r) => r.re.test(clean));
    return rule ? rule.msg(clean) : tr("Enviado: " + clean, "Enviado: " + clean);
  }

  function getHubCommandBlockReason(cmd) {
    if (activeHubTab !== "vip" && activeHubTab !== "shop") return "";
    const p = myProfileData && myProfileData.found && myProfileData.player ? myProfileData.player : null;
    if (!p) return "";
    const roleLow = String(p.role || "").toLowerCase();
    const isVip = !!(p.vip && p.vip.active);
    const isAdminOrMaster = ADMIN_ROLES.has(roleLow);
    const isStaff = STAFF_ROLES.has(roleLow);
    const hasAvatarPerk = isVip || isAdminOrMaster || !!(p.perks && p.perks.avatarUntil > Date.now());
    const clean = String(cmd || "").trim();
    if (/^!(vipcolor|natal|savekit|guardarkit|loadkit|usarkit|deletekit|apagarkit|meuskits)\b/i.test(clean)) {
      if (!isVip && !isAdminOrMaster) {
        return tr("Exclusivo 💎 VIP — ativa VIP na Loja (20 000 🪙) ou usa !comprarvip na sala.", "Exclusivo 💎 VIP — activa VIP en la Tienda (20 000 🪙) o usa !comprarvip.");
      }
    } else if (/^!(chatignore|chatunignore|chatignorelist)\b/i.test(clean)) {
      if (!isVip && !isStaff) {
        return tr("Exclusivo 💎 VIP — ativa VIP para silenciar jogadores só no teu chat.", "Exclusivo 💎 VIP — activa VIP para silenciar jugadores solo en tu chat.");
      }
    } else if (/^!avatar\b/i.test(clean) && !/^!avatar\s+clear\b/i.test(clean)) {
      if (!hasAvatarPerk) {
        return tr("Precisas de 💎 VIP ou Avatar Custom (1 000 🪙 na Loja) para usar !avatar.", "Necesitas 💎 VIP o Avatar Custom (1 000 🪙 en Tienda) para usar !avatar.");
      }
    } else if (/^!limparcls\b/i.test(clean)) {
      if (typeof p.coins === "number" && p.coins < 1000) {
        return tr("Moedas insuficientes — precisas de 1 000 🪙 para limpar o !cls (tens " + p.coins + " 🪙).", "Monedas insuficientes — necesitas 1 000 🪙 para limpiar !cls (tienes " + p.coins + " 🪙).");
      }
    }
    return "";
  }

  function showToast(msg, isError) {
    toastEl.textContent = msg || "";
    toastEl.style.color = isError ? "#f85149" : "#56d364";
    const feedbackEls = { shop: hubShopFeedbackEl, vip: hubVipFeedbackEl };
    Object.keys(feedbackEls).forEach((tabKey) => {
      const el = feedbackEls[tabKey];
      if (!el) return;
      if (msg && activeHubTab === tabKey) {
        el.textContent = (isError ? "⚠️ " : "✅ ") + msg;
        el.classList.toggle("error", !!isError);
        el.classList.remove("hidden");
      } else {
        el.classList.add("hidden");
      }
    });
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.textContent = "";
      Object.keys(feedbackEls).forEach((tabKey) => {
        if (feedbackEls[tabKey]) feedbackEls[tabKey].classList.add("hidden");
      });
    }, 4000);
  }

  function scheduleCmdProfileRefresh(delays) {
    cmdProfileRefreshTimers.forEach((t) => clearTimeout(t));
    cmdProfileRefreshTimers = [];
    (delays || [350, 950, 2200]).forEach((ms) => {
      cmdProfileRefreshTimers.push(setTimeout(() => {
        ensureMyProfileLoaded(true);
      }, ms));
    });
  }

  async function sendCmd(cmd) {
    if (!cmd) return false;
    const blockReason = getHubCommandBlockReason(cmd);
    if (blockReason) {
      showToast(blockReason, true);
      return false;
    }
    const sent = await api.sendChatCommand(cmd);
    if (sent) {
      showToast(describeSentCmdFeedback(cmd));
      if (/^!(bet|caixa|boostelomoedas|protecaomoedas|cutmoedas|avatarmoedas|vipmoedas|limparcls|ativarvip|activatevip|vipcolor|avatar)\b/i.test(cmd)) {
        scheduleCmdProfileRefresh([350, 950, 2200]);
      }
    } else {
      showToast(tr("Entra na sala primeiro para usar ", "¡Entra en la sala primero para usar ") + cmd.split(/\s+/)[0] + "!", true);
    }
    return sent;
  }

  // Sidebar tabs
  document.querySelectorAll(".tab-btn").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      const target = tabBtn.getAttribute("data-tab");
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-pane").forEach((p) => p.classList.remove("active"));
      tabBtn.classList.add("active");
      const pane = document.getElementById("tab-" + target);
      if (pane) pane.classList.add("active");
    });
  });

  function applyZoomLabel() {
    const z = Math.min(1.4, Math.max(0.7, Number(config.zoomFactor) || 1.0));
    zoomLabel.textContent = Math.round(z * 100) + "%";
  }

  function applySidebar() {
    if (config.sidebarOpen) {
      sidebar.classList.remove("collapsed");
    } else {
      sidebar.classList.add("collapsed");
    }
  }

  function formatFpsLabel(capVal) {
    const n = Number(capVal) || 0;
    if (n <= 0) return "Monitor";
    return n + " FPS";
  }

  function renderFpsPills(capVal) {
    const valid = [0, 200, 240, 300, 400];
    const n = Number(capVal) || 0;
    const norm = valid.includes(n) ? n : 0;
    if (fpsCapBadge) fpsCapBadge.textContent = formatFpsLabel(norm);
    fpsPillBtns.forEach((b) => {
      const bf = Number(b.getAttribute("data-fps"));
      b.classList.toggle("active", bf === norm);
    });
  }

  renderFpsPills(config.fpsCap);
  chkHideChat.checked = !!config.hideChat;
  if (chkHideSysMsgs) chkHideSysMsgs.checked = config.hideSystemMsgs !== false;
  if (chkShowClock) chkShowClock.checked = config.showClock !== false;
  if (chkShowMiniHud) chkShowMiniHud.checked = config.showMiniHud !== false;
  if (chkDiscordRpc) chkDiscordRpc.checked = config.discordRpcEnabled !== false;
  if (chkAlerts) chkAlerts.checked = config.alertsEnabled !== false;
  if (chkAutoUpdate) chkAutoUpdate.checked = config.autoUpdateEnabled !== false;
  const cwInit = Number(config.chatWidth) || 800;
  const chInit = Number(config.chatHeight) || 150;
  rangeChatWidth.value = String(cwInit);
  rangeChatHeight.value = String(chInit);
  chatWidthVal.textContent = cwInit + "px";
  chatHeightVal.textContent = chInit + "px";
  applySidebar();
  applyZoomLabel();
  applyLanguageUi(false);

  if (langOnboardingOverlay) {
    if (!config.language) {
      langOnboardingOverlay.classList.remove("hidden");
    }
    langOnboardingOverlay.querySelectorAll("[data-choose-lang]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const chosen = btn.getAttribute("data-choose-lang") === "es" ? "es" : "pt";
        config = await api.updateConfig({ language: chosen });
        langOnboardingOverlay.classList.add("hidden");
        applyLanguageUi(true);
        showToast(chosen === "es" ? "Idioma guardado: Español" : "Idioma guardado: Português");
      });
    });
  }

  if (cfgLanguageSelect) {
    cfgLanguageSelect.value = i18n ? i18n.resolveLang(config && config.language) : "pt";
    cfgLanguageSelect.addEventListener("change", async () => {
      const chosen = cfgLanguageSelect.value === "es" ? "es" : "pt";
      config = await api.updateConfig({ language: chosen });
      applyLanguageUi(true);
      showToast(chosen === "es" ? "Idioma: Español" : "Idioma: Português");
    });
  }

  let chatDragTimer = null;
  let lastChatPreviewAt = 0;
  function previewChatSizeDebounced() {
    const w = Number(rangeChatWidth.value) || 800;
    const h = Number(rangeChatHeight.value) || 150;
    const now = Date.now();
    if (now - lastChatPreviewAt >= 45) {
      lastChatPreviewAt = now;
      api.updateConfig({ chatWidth: w, chatHeight: h, __previewOnly: true });
    } else {
      if (chatDragTimer) clearTimeout(chatDragTimer);
      chatDragTimer = setTimeout(() => {
        lastChatPreviewAt = Date.now();
        api.updateConfig({
          chatWidth: Number(rangeChatWidth.value) || 800,
          chatHeight: Number(rangeChatHeight.value) || 150,
          __previewOnly: true
        });
      }, 45);
    }
  }
  function commitChatSize() {
    if (chatDragTimer) {
      clearTimeout(chatDragTimer);
      chatDragTimer = null;
    }
    const w = Number(rangeChatWidth.value) || 800;
    const h = Number(rangeChatHeight.value) || 150;
    api.updateConfig({ chatWidth: w, chatHeight: h }).then((next) => { config = next; });
  }

  rangeChatWidth.addEventListener("input", () => {
    const w = Number(rangeChatWidth.value) || 800;
    chatWidthVal.textContent = w + "px";
    previewChatSizeDebounced();
  });
  rangeChatWidth.addEventListener("change", commitChatSize);

  rangeChatHeight.addEventListener("input", () => {
    const h = Number(rangeChatHeight.value) || 150;
    chatHeightVal.textContent = h + "px";
    previewChatSizeDebounced();
  });
  rangeChatHeight.addEventListener("change", commitChatSize);

  api.onChatHeightSynced((h) => {
    const val = Math.max(80, Math.min(420, Number(h) || 150));
    rangeChatHeight.value = String(val);
    chatHeightVal.textContent = val + "px";
    config.chatHeight = val;
  });

  btnResetChatSize.addEventListener("click", async () => {
    rangeChatWidth.value = "800";
    rangeChatHeight.value = "150";
    chatWidthVal.textContent = "800px";
    chatHeightVal.textContent = "150px";
    config = await api.updateConfig({ chatWidth: 800, chatHeight: 150 });
    showToast(tr("Tamanho do chat reposto", "Tamaño del chat restablecido"));
  });

  chkHideChat.addEventListener("change", async () => {
    config = await api.updateConfig({ hideChat: chkHideChat.checked });
    showToast(chkHideChat.checked ? tr("Chat escondido", "Chat oculto") : tr("Chat visível", "Chat visible"));
  });

  if (chkHideSysMsgs) {
    chkHideSysMsgs.addEventListener("change", async () => {
      config = await api.updateConfig({ hideSystemMsgs: chkHideSysMsgs.checked });
      showToast(chkHideSysMsgs.checked ? tr("Mensagens de sistema ocultas", "Mensajes de sistema ocultos") : tr("Mensagens de sistema visíveis", "Mensajes de sistema visibles"));
    });
  }

  if (chkShowClock) {
    chkShowClock.addEventListener("change", async () => {
      config = await api.updateConfig({ showClock: chkShowClock.checked });
      showToast(chkShowClock.checked ? tr("Relógio visível", "Reloj visible") : tr("Relógio escondido", "Reloj oculto"));
    });
  }
  if (chkShowMiniHud) {
    chkShowMiniHud.addEventListener("change", async () => {
      config = await api.updateConfig({ showMiniHud: chkShowMiniHud.checked });
      showToast(chkShowMiniHud.checked ? tr("Mini-HUD visível", "Mini-HUD visible") : tr("Mini-HUD escondido", "Mini-HUD oculto"));
    });
  }

  if (chkDiscordRpc) {
    chkDiscordRpc.addEventListener("change", async () => {
      config = await api.updateConfig({ discordRpcEnabled: chkDiscordRpc.checked });
      showToast(chkDiscordRpc.checked ? tr("Estado no Discord ativo", "Estado en Discord activado") : tr("Estado no Discord desligado", "Estado en Discord desactivado"));
    });
  }

  if (chkAlerts) {
    chkAlerts.addEventListener("change", async () => {
      config = await api.updateConfig({ alertsEnabled: chkAlerts.checked });
      showToast(chkAlerts.checked ? tr("Alertas ativos", "Alertas activadas") : tr("Alertas desligados", "Alertas desactivadas"));
    });
  }

  if (chkAutoUpdate) {
    chkAutoUpdate.addEventListener("change", async () => {
      config = await api.updateConfig({ autoUpdateEnabled: chkAutoUpdate.checked });
      showToast(chkAutoUpdate.checked
        ? tr("Atualizações automáticas ativas", "Actualizaciones automáticas activadas")
        : tr("Atualizações manuais", "Actualizaciones manuales"));
    });
  }

  let alertAudioCtx = null;
  function playSoftAlertChime() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!alertAudioCtx) alertAudioCtx = new Ctx();
      if (alertAudioCtx.state === "suspended") alertAudioCtx.resume().catch(() => {});
      const now = alertAudioCtx.currentTime;
      [[587.33, 0, 0.14], [880, 0.11, 0.22]].forEach(([freq, offset, dur]) => {
        const osc = alertAudioCtx.createOscillator();
        const gain = alertAudioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + offset);
        gain.gain.setValueAtTime(0.001, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.11, now + offset + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
        osc.connect(gain);
        gain.connect(alertAudioCtx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + dur + 0.02);
      });
    } catch (e) { /* ignore */ }
  }
  if (api.onPlayAlertSound) api.onPlayAlertSound(playSoftAlertChime);

  fpsPillBtns.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const nextCap = Number(btn.getAttribute("data-fps")) || 0;
      renderFpsPills(nextCap);
      config = await api.updateConfig({ fpsCap: nextCap });
      const wantUnlocked = nextCap !== 0;
      const needRestart = !!config.bootFrameRateLimitDisabled !== wantUnlocked;
      if (needRestart) {
        btnRelaunch.classList.remove("hidden");
        showToast(wantUnlocked
          ? (tr("Clica Reiniciar para aplicar ", "Pulsa Reiniciar para aplicar ") + formatFpsLabel(nextCap))
          : tr("Clica Reiniciar para ativar modo leve (Monitor)", "Pulsa Reiniciar para activar modo ligero (Monitor)"));
      } else {
        btnRelaunch.classList.add("hidden");
        const msgLabel = nextCap === 0 && config.bootDisplayHz
          ? ("Monitor (" + config.bootDisplayHz + " Hz)")
          : formatFpsLabel(nextCap);
        showToast(msgLabel + tr(" aplicado!", " ¡aplicado!"));
      }
    });
  });

  btnRelaunch.addEventListener("click", () => api.relaunchApp());

  function resetClientIdentityUi() {
    myProfileData = null;
    myProfileNick = "";
    if (typeof modCacheData !== "undefined") modCacheData = null;
    const modTabBtn = document.querySelector('.hub-tab-btn[data-hub-tab="mod"]');
    if (modTabBtn) modTabBtn.classList.add("hidden");
    if (quickAppUsersSection) quickAppUsersSection.classList.add("hidden");
    if (vipQuickSection) vipQuickSection.classList.add("hidden");
    if (quickBetCoins) quickBetCoins.textContent = "🪙 —";
    if (quickShopCoins) quickShopCoins.textContent = "🪙 —";
    if (activeHubTab === "mod") switchHubTab("profile");
  }

  function renderProfileChipCompact() {
    if (!hubProfileChip) return;
    const activeProf = Number(config && config.activeProfile) === 2 && config.profile2Enabled ? 2 : 1;
    const nicks = (config && config.profileNicks && typeof config.profileNicks === "object") ? config.profileNicks : {};
    const curNick = String(nicks[String(activeProf)] || (config && config.lastNick) || "").trim();
    hubProfileChip.textContent = curNick ? ("P" + activeProf + " · " + curNick) : ("Perfil " + activeProf);
  }

  function renderProfilesModal() {
    renderProfileChipCompact();
    if (!profilesModalOverlay) return;
    const hasP2 = !!(config && config.profile2Enabled);
    const activeProf = Number(config && config.activeProfile) === 2 && hasP2 ? 2 : 1;
    const labels = (config && config.profileLabels && typeof config.profileLabels === "object") ? config.profileLabels : {};
    const nicks = (config && config.profileNicks && typeof config.profileNicks === "object") ? config.profileNicks : {};
    const metas = (config && config.profileMeta && typeof config.profileMeta === "object") ? config.profileMeta : {};

    if (profilesModalTitle) profilesModalTitle.textContent = tr("👤 Gerir Perfis", "👤 Gestionar Perfiles");
    if (profilesCountBadge) profilesCountBadge.textContent = (hasP2 ? "2 / 2" : "1 / 2");
    if (inputProfile2Name) inputProfile2Name.placeholder = tr("Nome do 2.º perfil (ex: Secundário)", "Nombre del 2.º perfil (ej: Secundario)");
    if (btnCreateProfile2) btnCreateProfile2.textContent = tr("➕ Criar Novo Perfil", "➕ Crear Nuevo Perfil");

    if (profilesCreateRow) profilesCreateRow.classList.toggle("hidden", hasP2);
    if (profilesLimitPill) {
      profilesLimitPill.classList.toggle("hidden", !hasP2);
      profilesLimitPill.textContent = tr("Limite máximo atingido (2 / 2 perfis)", "Límite máximo alcanzado (2 / 2 perfiles)");
    }
    if (profilesExplicitWarning) {
      profilesExplicitWarning.innerHTML = tr(
        "⚠️ <b>Máximo 2 perfis · Auth diferente por perfil:</b> Se entrares noutro perfil com o <b>mesmo nick</b> da conta principal, a sala deteta outra auth e coloca-te como <b>Visitante</b> (ELO máx. 0, sem VIP/moedas — a conta não se perde, basta voltar ao Perfil 1 ou usar <code>!recuperar</code>).",
        "⚠️ <b>Máximo 2 perfiles · Auth diferente por perfil:</b> Si entras en otro perfil con el <b>mismo nick</b> de la cuenta principal, la sala detectará otra auth y entrarás como <b>Visitante</b> (ELO máx. 0, sin VIP/monedas — no pierdes la cuenta, basta volver al Perfil 1 o usar <code>!recuperar</code>)."
      );
    }

    const idsToShow = hasP2 ? [1, 2] : [1];
    const m1 = (metas["1"] && typeof metas["1"] === "object") ? metas["1"] : {};
    const nick1 = String(m1.nick || nicks["1"] || (activeProf === 1 ? (config && config.lastNick) || "" : "")).trim();
    if (profilesModalList) {
      profilesModalList.innerHTML = idsToShow.map((pid) => {
        const key = String(pid);
        const isActive = pid === activeProf;
        const isPendingSel = selectedModalProfile === pid && pid !== activeProf;
        const label = String(labels[key] || (pid === 1 ? "Principal" : tr("Secundário", "Secundario"))).trim();
        const m = (metas[key] && typeof metas[key] === "object") ? metas[key] : {};
        const nick = String(m.nick || nicks[key] || (isActive ? (config && config.lastNick) || "" : "")).trim();
        const extrap = String(m.extrapolation || "").trim();
        const isVisitorSameNick = pid === 2 && !!nick1 && !!nick && nick.toLowerCase() === nick1.toLowerCase();
        let eloHtml = '<span style="color:#64748b">&mdash;</span>';
        if (nick) {
          if (isVisitorSameNick) {
            eloHtml = '<span class="profile-meta-elo">0</span> <span style="color:#fbbf24">' + tr("(Visitante — mesmo nick)", "(Visitante — mismo nick)") + '</span>';
          } else if (typeof m.elo === "number" && isFinite(m.elo)) {
            const rankSuffix = (typeof m.rank === "number" && m.rank > 0)
              ? (' <span style="color:#94a3b8">(#' + Math.round(m.rank) + ')</span>')
              : "";
            eloHtml = '<span class="profile-meta-elo">' + Math.round(m.elo) + '</span>' + rankSuffix;
          } else {
            eloHtml = '<span style="color:#64748b">' + tr("Sem registo (0)", "Sin registro (0)") + '</span>';
          }
        }
        const authTxt = m.authPreview
          ? escHtml(m.authPreview)
          : tr("Nova auth gerada ao entrar", "Nueva auth generada al entrar");

        const statusBadge = isActive
          ? ('<span class="profile-status-pill active">' + tr("Ativo", "Activo") + '</span>')
          : (isPendingSel
              ? ('<span class="profile-status-pill pending">' + tr("Selecionado", "Seleccionado") + '</span>')
              : ('<span class="profile-status-pill inactive">' + tr("Inativo", "Inactivo") + '</span>'));

        const selBtnLabel = isActive
          ? tr("Em uso", "En uso")
          : (isPendingSel ? tr("✓ Selecionado", "✓ Seleccionado") : tr("Selecionar", "Seleccionar"));

        const deleteBtnHtml = pid === 2
          ? ('<button type="button" class="btn btn-danger-soft" data-profile-delete="2">' + tr("Apagar", "Borrar") + '</button>')
          : "";

        return (
          '<div class="profile-modal-item ' + (isActive ? "is-active" : (isPendingSel ? "is-selected" : "")) + '">' +
            '<div class="profile-modal-item-hdr">' +
              '<span class="profile-modal-item-name">Perfil ' + pid + ' · ' + escHtml(label) + '</span>' +
              statusBadge +
            '</div>' +
            '<div class="profile-meta-lines">' +
              '<div><b>Nickname:</b> ' + (nick ? escHtml(nick) : '<span style="color:#64748b">' + tr("(sem nick)", "(sin nick)") + '</span>') + '</div>' +
              '<div><b>ELO:</b> ' + eloHtml + '</div>' +
              '<div><b>Extrapolation:</b> ' + (extrap ? escHtml(extrap) : tr("Padrão", "Por defecto")) + '</div>' +
              '<div><b>Auth:</b> <span class="profile-meta-auth">' + authTxt + '</span></div>' +
            '</div>' +
            '<div class="profile-modal-item-actions">' +
              '<button type="button" class="btn ' + (isActive ? "btn-secondary" : "btn-primary") + '" data-profile-select="' + pid + '"' + (isActive ? " disabled" : "") + '>' + selBtnLabel + '</button>' +
              deleteBtnHtml +
            '</div>' +
          '</div>'
        );
      }).join("");

      profilesModalList.querySelectorAll("[data-profile-select]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (profileSwitchBusy) return;
          const pid = Number(btn.getAttribute("data-profile-select")) === 2 ? 2 : 1;
          if (pid === activeProf) return;
          selectedModalProfile = pid;
          deleteProfile2Armed = false;
          renderProfilesModal();
        });
      });

      profilesModalList.querySelectorAll("[data-profile-delete]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (profileSwitchBusy) return;
          deleteProfile2Armed = !deleteProfile2Armed;
          renderProfilesModal();
        });
      });
    }

    if (profilesDeleteConfirm) {
      profilesDeleteConfirm.classList.toggle("hidden", !(hasP2 && deleteProfile2Armed));
      if (profilesDeleteConfirmText) {
        profilesDeleteConfirmText.innerHTML = tr(
          "Apagar o <b>Perfil 2</b> limpa a auth, nick e dados guardados desse perfil (o Perfil 1 continua intacto).",
          "Borrar el <b>Perfil 2</b> elimina la auth, nick y datos guardados de ese perfil (el Perfil 1 sigue intacto)."
        );
      }
      if (btnProfileDeleteGo) {
        btnProfileDeleteGo.disabled = profileSwitchBusy;
        btnProfileDeleteGo.textContent = tr("Confirmar apagar", "Confirmar borrado");
      }
      if (btnProfileDeleteCancel) {
        btnProfileDeleteCancel.disabled = profileSwitchBusy;
        btnProfileDeleteCancel.textContent = tr("Cancelar", "Cancelar");
      }
    }

    const canApply = !!(selectedModalProfile && selectedModalProfile !== activeProf && (!hasP2 ? selectedModalProfile === 1 : true));
    if (btnProfilesApply) {
      btnProfilesApply.classList.toggle("hidden", !canApply);
      btnProfilesApply.disabled = profileSwitchBusy;
      btnProfilesApply.textContent = profileSwitchBusy
        ? tr("A trocar…", "Cambiando…")
        : tr("Aplicar e Trocar (Perfil " + selectedModalProfile + ")", "Aplicar y Cambiar (Perfil " + selectedModalProfile + ")");
    }
    if (btnProfilesCloseFooter) {
      btnProfilesCloseFooter.disabled = profileSwitchBusy;
      btnProfilesCloseFooter.textContent = tr("Fechar", "Cerrar");
    }
  }

  function renderProfilesUi() {
    renderProfilesModal();
  }

  async function openProfilesModal() {
    if (!profilesModalOverlay || !api.setProfilesModalOpen) return;
    selectedModalProfile = null;
    deleteProfile2Armed = false;
    profilesModalOpenUi = true;
    const res = await api.setProfilesModalOpen(true);
    if (res && res.config) config = res.config;
    renderProfilesModal();
    profilesModalOverlay.classList.remove("hidden");
  }

  async function closeProfilesModal() {
    if (!profilesModalOverlay || profileSwitchBusy) return;
    profilesModalOpenUi = false;
    selectedModalProfile = null;
    deleteProfile2Armed = false;
    profilesModalOverlay.classList.add("hidden");
    if (api.setProfilesModalOpen) {
      await api.setProfilesModalOpen(false).catch(() => {});
    }
  }

  if (btnHubOpenProfiles) {
    btnHubOpenProfiles.addEventListener("click", () => { openProfilesModal(); });
  }
  if (api.onOpenProfilesModal) {
    api.onOpenProfilesModal((nextCfg) => {
      if (nextCfg && typeof nextCfg === "object") config = nextCfg;
      if (!profilesModalOverlay) return;
      selectedModalProfile = null;
      deleteProfile2Armed = false;
      profilesModalOpenUi = true;
      renderProfilesModal();
      profilesModalOverlay.classList.remove("hidden");
    });
  }
  if (btnCloseProfilesModal) {
    btnCloseProfilesModal.addEventListener("click", () => { closeProfilesModal(); });
  }
  if (btnProfilesCloseFooter) {
    btnProfilesCloseFooter.addEventListener("click", () => { closeProfilesModal(); });
  }
  if (profilesModalOverlay) {
    profilesModalOverlay.addEventListener("click", (e) => {
      if (e.target === profilesModalOverlay) closeProfilesModal();
    });
  }
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isGoalFullscreenActive()) {
      e.preventDefault();
      e.stopPropagation();
      exitGoalFullscreen();
      return;
    }
    if (e.key === "Escape" && boxOddsModalOpenUi) {
      e.preventDefault();
      e.stopPropagation();
      closeBoxOddsModal();
      return;
    }
    if (e.key === "Escape" && profilesModalOpenUi) closeProfilesModal();
  });

  // =========================================================
  // MODAL PROBABILIDADES CAIXA MISTÉRIO
  // =========================================================
  let boxOddsModalOpenUi = false;
  function renderBoxOddsModal() {
    if (!boxOddsModalList) return;
    if (boxOddsModalTitle) {
      boxOddsModalTitle.textContent = tr("🎁 Probabilidades da Caixa", "🎁 Probabilidades de la Caja");
    }
    if (boxOddsWinBadge) {
      boxOddsWinBadge.textContent = tr("75% prémio", "75% premio");
    }
    const maxPct = Math.max(25, ...MYSTERY_BOX_ODDS.map((x) => Number(x.pct) || 0));
    boxOddsModalList.innerHTML = MYSTERY_BOX_ODDS.map((item) => {
      const w = Math.max(4, Math.min(100, Math.round((item.pct / maxPct) * 100)));
      return (
        '<div class="box-odds-row" style="--tier-color:' + item.color + ';">' +
          '<div class="box-odds-info">' +
            '<span class="box-odds-name">' + escHtml(tr(item.ptName, item.esName)) + '</span>' +
            '<span class="box-odds-sub">' + escHtml(tr(item.ptSub, item.esSub)) + '</span>' +
          '</div>' +
          '<div class="box-odds-pct-wrap">' +
            '<div class="box-odds-bar-track"><div class="box-odds-bar-fill" style="width:' + w + '%;"></div></div>' +
            '<span class="box-odds-pct">' + item.pct + '%</span>' +
          '</div>' +
        '</div>'
      );
    }).join("");
    if (boxOddsModalNote) {
      boxOddsModalNote.textContent = tr(
        "💡 Custo: 2000 🪙 (!caixa) · Ao fazer 15 jogos 3v3 na semana pelo Launcher ganhas 1 caixa grátis!",
        "💡 Coste: 2000 🪙 (!caixa) · ¡Al jugar 15 partidos 3v3 en la semana desde el Launcher ganas 1 caja gratis!"
      );
    }
    if (btnBoxOddsCloseFooter) {
      btnBoxOddsCloseFooter.textContent = tr("Fechar", "Cerrar");
    }
  }
  function openBoxOddsModal() {
    if (!boxOddsModalOverlay) return;
    boxOddsModalOpenUi = true;
    renderBoxOddsModal();
    boxOddsModalOverlay.classList.remove("hidden");
  }
  function closeBoxOddsModal() {
    boxOddsModalOpenUi = false;
    if (boxOddsModalOverlay) boxOddsModalOverlay.classList.add("hidden");
  }
  if (btnBoxOdds) {
    btnBoxOdds.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openBoxOddsModal();
    });
  }
  if (btnCloseBoxOddsModal) btnCloseBoxOddsModal.addEventListener("click", closeBoxOddsModal);
  if (btnBoxOddsCloseFooter) btnBoxOddsCloseFooter.addEventListener("click", closeBoxOddsModal);
  if (boxOddsModalOverlay) {
    boxOddsModalOverlay.addEventListener("click", (e) => {
      if (e.target === boxOddsModalOverlay) closeBoxOddsModal();
    });
  }
  renderBoxOddsModal();
  if (api.onProfilesModalClosed) {
    api.onProfilesModalClosed(() => {
      profilesModalOpenUi = false;
      selectedModalProfile = null;
      deleteProfile2Armed = false;
      if (profilesModalOverlay) profilesModalOverlay.classList.add("hidden");
    });
  }

  if (btnCreateProfile2 && api.createSecondProfile) {
    btnCreateProfile2.addEventListener("click", async () => {
      if (profileSwitchBusy) return;
      const lbl = inputProfile2Name ? String(inputProfile2Name.value || "").trim() : "";
      const res = await api.createSecondProfile(lbl);
      if (res && res.config) config = res.config;
      if (res && res.ok) {
        if (inputProfile2Name) inputProfile2Name.value = "";
        selectedModalProfile = 2;
        renderProfilesModal();
        showToast(tr("Perfil 2 criado! Clica Aplicar para usar.", "¡Perfil 2 creado! Pulsa Aplicar para usarlo."));
      } else {
        showToast(tr("Máximo de 2 perfis atingido.", "Máximo de 2 perfiles alcanzado."), true);
      }
    });
  }

  if (btnProfileDeleteCancel) {
    btnProfileDeleteCancel.addEventListener("click", () => {
      if (profileSwitchBusy) return;
      deleteProfile2Armed = false;
      renderProfilesModal();
    });
  }

  if (btnProfileDeleteGo && api.deleteSecondProfile) {
    btnProfileDeleteGo.addEventListener("click", async () => {
      if (profileSwitchBusy) return;
      profileSwitchBusy = true;
      renderProfilesModal();
      try {
        const res = await api.deleteSecondProfile();
        if (res && res.config) config = res.config;
        deleteProfile2Armed = false;
        selectedModalProfile = null;
        if (res && res.switchedTo1) {
          profilesModalOpenUi = false;
          if (profilesModalOverlay) profilesModalOverlay.classList.add("hidden");
          if (hubIsOpen) {
            hubIsOpen = false;
            if (typeof pauseGoalVideoPlayer === "function") pauseGoalVideoPlayer();
            if (hubOverlay) hubOverlay.classList.add("hidden");
          }
          resetClientIdentityUi();
          refreshRoomStatus();
        }
        renderProfilesModal();
        showToast(tr("Perfil 2 apagado.", "Perfil 2 borrado."));
      } catch (e) {
        showToast(tr("Erro ao apagar Perfil 2.", "Error al borrar Perfil 2."), true);
      } finally {
        profileSwitchBusy = false;
        renderProfilesModal();
      }
    });
  }

  if (btnProfilesApply && api.switchProfile) {
    btnProfilesApply.addEventListener("click", async () => {
      if (profileSwitchBusy || !selectedModalProfile) return;
      const targetProf = selectedModalProfile;
      profileSwitchBusy = true;
      renderProfilesModal();
      try {
        const res = await api.switchProfile(targetProf);
        if (res && res.config) config = res.config;
        profilesModalOpenUi = false;
        selectedModalProfile = null;
        deleteProfile2Armed = false;
        if (profilesModalOverlay) profilesModalOverlay.classList.add("hidden");
        if (hubIsOpen) {
          hubIsOpen = false;
          if (typeof pauseGoalVideoPlayer === "function") pauseGoalVideoPlayer();
          if (hubOverlay) hubOverlay.classList.add("hidden");
        }
        resetClientIdentityUi();
        renderProfilesModal();
        refreshRoomStatus();
        showToast(tr(
          "Perfil " + targetProf + " ativo — a abrir HaxBall com esta auth.",
          "Perfil " + targetProf + " activo — abriendo HaxBall con esta auth."
        ));
      } catch (e) {
        showToast(tr("Erro ao trocar de perfil.", "Error al cambiar de perfil."), true);
      } finally {
        profileSwitchBusy = false;
        renderProfilesModal();
      }
    });
  }

  if (api.onConfigUpdated) {
    api.onConfigUpdated((nextCfg) => {
      if (nextCfg && typeof nextCfg === "object") {
        config = nextCfg;
        renderProfilesModal();
      }
    });
  }
  renderProfilesModal();

  function renderUpdateState(st) {
    lastUpdateStateObj = st || null;
    if (!updateBanner || !st) return;
    if (!st.status || st.status === "idle") {
      updateBanner.classList.add("hidden");
      return;
    }
    updateBanner.classList.remove("hidden");
    const verLabel = st.version ? ("v" + st.version) : tr("nova versão", "nueva versión");
    if (st.status === "available") {
      if (updateBannerText) updateBannerText.textContent = tr("⬆️ Nova versão ", "⬆️ Nueva versión ") + verLabel;
      if (btnUpdateAction) {
        btnUpdateAction.disabled = false;
        btnUpdateAction.textContent = st.mode === "portable" ? tr("Descarregar", "Descargar") : tr("Atualizar", "Actualizar");
      }
      if (updateProgressWrap) updateProgressWrap.classList.add("hidden");
    } else if (st.status === "downloading") {
      const pct = Math.max(0, Math.min(100, Number(st.progress) || 0));
      if (updateBannerText) updateBannerText.textContent = tr("⏳ A transferir ", "⏳ Descargando ") + verLabel + " (" + pct + "%)";
      if (btnUpdateAction) {
        btnUpdateAction.disabled = true;
        btnUpdateAction.textContent = pct + "%";
      }
      if (updateProgressWrap) updateProgressWrap.classList.remove("hidden");
      if (updateProgressBar) updateProgressBar.style.width = pct + "%";
    } else if (st.status === "downloaded") {
      if (updateBannerText) updateBannerText.textContent = "✅ " + verLabel + tr(" pronta", " lista");
      if (btnUpdateAction) {
        btnUpdateAction.disabled = false;
        btnUpdateAction.textContent = tr("Instalar", "Instalar");
      }
      if (updateProgressWrap) updateProgressWrap.classList.add("hidden");
    } else if (st.status === "error") {
      if (updateBannerText) updateBannerText.textContent = "⚠️ " + (st.error || tr("Erro no update", "Error en update"));
      if (btnUpdateAction) {
        btnUpdateAction.disabled = false;
        btnUpdateAction.textContent = tr("Tentar", "Reintentar");
      }
      if (updateProgressWrap) updateProgressWrap.classList.add("hidden");
    }
  }

  if (api.getAppVersion && appVersionLabel) {
    api.getAppVersion().then((v) => {
      if (v) appVersionLabel.textContent = "v" + v;
    }).catch(() => {});
  }
  if (api.onUpdateState) api.onUpdateState(renderUpdateState);
  if (api.getUpdateState) api.getUpdateState().then(renderUpdateState).catch(() => {});
  if (btnUpdateAction && api.startAppUpdate) {
    btnUpdateAction.addEventListener("click", () => {
      api.startAppUpdate();
    });
  }
  if (btnCheckUpdates && api.checkForUpdates) {
    btnCheckUpdates.addEventListener("click", async () => {
      btnCheckUpdates.disabled = true;
      btnCheckUpdates.textContent = tr("A verificar…", "Comprobando…");
      try {
        const st = await api.checkForUpdates();
        renderUpdateState(st);
        if (!st || st.status === "idle") {
          showToast(tr("Já tens a versão mais recente!", "¡Ya tienes la versión más reciente!"));
        }
      } catch (e) {
        showToast(tr("Erro ao verificar updates", "Error al buscar updates"), true);
      } finally {
        btnCheckUpdates.disabled = false;
        btnCheckUpdates.textContent = tr("🔄 Procurar updates", "🔄 Buscar updates");
      }
    });
  }

  function updateQuickBetMvpOptions() {
    if (!quickBetMvpNick) return;
    const lm = (lastStatus && lastStatus.liveMatch && typeof lastStatus.liveMatch === "object") ? lastStatus.liveMatch : null;
    const roster = (lastStatus && lastStatus.roster && typeof lastStatus.roster === "object") ? lastStatus.roster : null;
    const reds = [];
    const blues = [];
    if (lm && (Array.isArray(lm.red) || Array.isArray(lm.blue))) {
      (Array.isArray(lm.red) ? lm.red : []).forEach((p) => { if (p && p.name) reds.push(String(p.name)); });
      (Array.isArray(lm.blue) ? lm.blue : []).forEach((p) => { if (p && p.name) blues.push(String(p.name)); });
    }
    if (!reds.length && !blues.length && roster) {
      Object.keys(roster).forEach((n) => {
        const info = roster[n] || {};
        if (info.team === 1) reds.push(n);
        else if (info.team === 2) blues.push(n);
      });
    }
    const byName = (a, b) => a.localeCompare(b);
    reds.sort(byName);
    blues.sort(byName);
    const hasFieldPlayers = reds.length > 0 || blues.length > 0;
    const nextKey = "R:" + reds.join("\t") + "|B:" + blues.join("\t");
    if (nextKey === lastMvpSelectKey) return;
    lastMvpSelectKey = nextKey;

    const prevVal = quickBetMvpNick.value;
    const valid = new Set();
    let html = '<option value="">' + (hasFieldPlayers ? tr("Escolher MVP…", "Elegir MVP…") : tr("Sem jogadores em campo", "Sin jugadores en campo")) + "</option>";
    if (reds.length) {
      html += '<optgroup label="🔴 Red">' + reds.map((n) => {
        valid.add(n);
        return '<option value="' + escHtml(n) + '">🔴 ' + escHtml(n) + "</option>";
      }).join("") + "</optgroup>";
    }
    if (blues.length) {
      html += '<optgroup label="🔵 Blue">' + blues.map((n) => {
        valid.add(n);
        return '<option value="' + escHtml(n) + '">🔵 ' + escHtml(n) + "</option>";
      }).join("") + "</optgroup>";
    }
    quickBetMvpNick.innerHTML = html;
    if (prevVal && valid.has(prevVal)) {
      quickBetMvpNick.value = prevVal;
    }
  }

  function applyRoomContextToSidebar() {
    const inOther = !!(roomContext && roomContext.inRoom && !roomContext.isFutsalTuga);
    if (otherRoomNotice) otherRoomNotice.classList.toggle("hidden", !inOther);
    if (quickMatchSection) quickMatchSection.classList.toggle("hidden", inOther);
    if (quickRoomInfoSection) quickRoomInfoSection.classList.toggle("hidden", inOther);
    if (quickShopSection) quickShopSection.classList.toggle("hidden", inOther);
    if (inOther) {
      if (quickBetSection) quickBetSection.classList.add("hidden");
      if (vipQuickSection) vipQuickSection.classList.add("hidden");
      if (quickAppUsersSection) quickAppUsersSection.classList.add("hidden");
    }
  }

  if (api.getRoomContext) {
    api.getRoomContext().then((ctx) => {
      if (ctx) {
        roomContext = { inRoom: !!ctx.inRoom, isFutsalTuga: !!ctx.isFutsalTuga };
        applyRoomContextToSidebar();
      }
    }).catch(() => {});
  }
  if (api.onRoomContextChanged) {
    api.onRoomContextChanged((ctx) => {
      roomContext = { inRoom: !!(ctx && ctx.inRoom), isFutsalTuga: !!(ctx && ctx.isFutsalTuga) };
      applyRoomContextToSidebar();
      if (!(roomContext.inRoom && !roomContext.isFutsalTuga)) {
        updateQuickVipSection();
      }
    });
  }

  let fastChooseTimer = null;
  async function refreshRoomStatus() {
    const res = await api.fetchRoomStatus();
    if (res && res.ok && res.data) {
      lastStatus = res.data;
    }
    if (lastStatus && lastStatus.chooseMode && lastStatus.chooseMode.active) {
      if (!fastChooseTimer) {
        fastChooseTimer = setTimeout(() => {
          fastChooseTimer = null;
          refreshRoomStatus();
        }, 700);
      }
    } else if (fastChooseTimer) {
      clearTimeout(fastChooseTimer);
      fastChooseTimer = null;
    }
    updateQuickBetMvpOptions();
    const lmOdds = (lastStatus && lastStatus.liveMatch && typeof lastStatus.liveMatch === "object") ? lastStatus.liveMatch : null;
    let rawNickForBet = "";
    try {
      rawNickForBet = api.getPlayerNick ? await api.getPlayerNick() : "";
    } catch (eNick) { rawNickForBet = ""; }
    const myNickLow = String(rawNickForBet || myProfileNick || "").trim().toLowerCase();
    let isPlayingInMatch = false;
    if (myNickLow) {
      if (lmOdds && lmOdds.active) {
        const inField = (Array.isArray(lmOdds.red) ? lmOdds.red : []).concat(Array.isArray(lmOdds.blue) ? lmOdds.blue : []);
        isPlayingInMatch = inField.some((p) => p && p.name && String(p.name).trim().toLowerCase() === myNickLow);
      }
      if (!isPlayingInMatch && lastStatus && lastStatus.roster && typeof lastStatus.roster === "object") {
        const rKey = Object.keys(lastStatus.roster).find((k) => String(k).trim().toLowerCase() === myNickLow);
        const rInfo = rKey ? lastStatus.roster[rKey] : null;
        if (rInfo && (rInfo.team === 1 || rInfo.team === 2)) isPlayingInMatch = true;
      }
    }
    const isInOtherRoom = !!(roomContext && roomContext.inRoom && !roomContext.isFutsalTuga);
    const is3v3Room = !!(lastStatus && lastStatus.online && String(lastStatus.mode || "").toLowerCase() === "3v3");
    if (quickBetSection) {
      quickBetSection.classList.toggle("hidden", isInOtherRoom || !(is3v3Room && !isPlayingInMatch));
    }
    updateVipSubWidget(myNickLow);
    applyRoomContextToSidebar();
    const lmActiveOdds = (lmOdds && lmOdds.active) ? lmOdds : null;
    if (btnQuickBetRed) {
      const rOdd = lmActiveOdds && typeof lmActiveOdds.oddsRed === "number" && lmActiveOdds.oddsRed > 1 ? (" · " + lmActiveOdds.oddsRed.toFixed(2)) : "";
      const rTxt = "🔴 Red" + rOdd;
      if (btnQuickBetRed.textContent !== rTxt) btnQuickBetRed.textContent = rTxt;
    }
    if (btnQuickBetBlue) {
      const bOdd = lmActiveOdds && typeof lmActiveOdds.oddsBlue === "number" && lmActiveOdds.oddsBlue > 1 ? (" · " + lmActiveOdds.oddsBlue.toFixed(2)) : "";
      const bTxt = "🔵 Blue" + bOdd;
      if (btnQuickBetBlue.textContent !== bTxt) btnQuickBetBlue.textContent = bTxt;
    }
    if (lastStatus && lastStatus.online && lastStatus.roomUrl) {
      const pCount = typeof lastStatus.players === "number" ? lastStatus.players : "?";
      const pMax = typeof lastStatus.maxPlayers === "number" ? lastStatus.maxPlayers : 23;
      const mode = lastStatus.mode ? " · " + lastStatus.mode : "";
      statusPill.textContent = "🟢 Online · " + pCount + "/" + pMax + mode;
      statusPill.className = "status-pill online";
      if (hubRoomSummary) {
        const rs = lastStatus.roomStats;
        const seasonTxt = rs ? (" · Season: " + rs.seasonGames + "/2000 " + tr("jogos", "partidos") + " · " + tr("Hoje", "Hoy") + ": " + rs.todayGames) : "";
        hubRoomSummary.textContent = "🟢 " + pCount + "/" + pMax + " " + tr("jogadores", "jugadores") + mode + seasonTxt;
      }
    } else {
      statusPill.textContent = "Lista HaxBall / Link Manual";
      statusPill.className = "status-pill offline";
      if (hubRoomSummary) hubRoomSummary.textContent = tr("A aguardar estado da sala…", "Esperando estado de la sala…");
    }
    if (hubIsOpen && activeHubTab === "shop") {
      renderShopMissionsAndWallet();
    } else if (hubIsOpen && activeHubTab === "mod" && typeof renderModRoster === "function") {
      renderModRoster();
    }
    syncMyProfileBackground();
  }

  refreshRoomStatus();
  setInterval(refreshRoomStatus, 2000);

  btnJoinRoom.addEventListener("click", async () => {
    if (hubIsOpen) await setHubVisible(false);
    showToast(tr("A procurar FutsalTuga…", "Buscando FutsalTuga…"));
    const res = await api.joinFutsalTugaFromList();
    if (res && res.ok) {
      showToast(tr("A entrar na FutsalTuga!", "¡Entrando en FutsalTuga!"));
    } else if (res && res.reason === "nickname") {
      showToast(tr("Escreve o teu nick primeiro!", "¡Escribe tu nick primero!"), true);
    } else {
      showToast(tr("A carregar lista do HaxBall… clica outra vez em 1s", "Cargando lista de HaxBall… haz clic otra vez en 1s"), true);
    }
  });

  btnZoomOut.addEventListener("click", async () => {
    config = await api.updateConfig({ zoomFactor: Math.max(0.7, Number((config.zoomFactor - 0.1).toFixed(2))) });
    applyZoomLabel();
  });

  btnZoomIn.addEventListener("click", async () => {
    config = await api.updateConfig({ zoomFactor: Math.min(1.4, Number((config.zoomFactor + 0.1).toFixed(2))) });
    applyZoomLabel();
  });

  async function toggleSidebar() {
    config = await api.updateConfig({ sidebarOpen: !config.sidebarOpen });
    applySidebar();
  }

  api.onSidebarToggled((open) => {
    config.sidebarOpen = !!open;
    applySidebar();
  });

  btnDiscord.addEventListener("click", () => {
    api.openExternal(config.discordUrl || "https://discord.gg/futsaltuga");
  });

  document.querySelectorAll(".cmd-btn, .hub-cmd-btn").forEach((btn) => {
    const cmd = btn.getAttribute("data-cmd");
    if (cmd) {
      btn.addEventListener("click", () => {
        if ((btn.classList.contains("btn-shop-locked") || btn.classList.contains("locked")) && cmd !== "!caixa") {
          const price = Number(btn.getAttribute("data-price")) || 0;
          showToast(tr("Moedas insuficientes (precisas de " + price + " 🪙)", "Monedas insuficientes (necesitas " + price + " 🪙)"), true);
          return;
        }
        sendCmd(cmd);
      });
    }
  });

  function getQuickBetAmount() {
    return Math.max(10, Number(quickBetAmount.value) || 20);
  }

  btnQuickBetRed.addEventListener("click", () => {
    sendCmd("!bet red " + getQuickBetAmount());
  });

  btnQuickBetBlue.addEventListener("click", () => {
    sendCmd("!bet blue " + getQuickBetAmount());
  });

  function sendQuickBetMvp() {
    const nick = (quickBetMvpNick && quickBetMvpNick.value || "").trim();
    if (!nick) return showToast(tr("Escolhe um jogador para MVP!", "¡Elige un jugador para MVP!"), true);
    sendCmd("!bet mvp " + nick + " " + getQuickBetAmount());
  }

  function sendQuickBetScore() {
    const sc = (quickBetScore && quickBetScore.value || "").trim();
    if (!/^\d+\s*-\s*\d+$/.test(sc)) return showToast(tr("Formato: ex 3-1", "Formato: ej 3-1"), true);
    sendCmd("!bet score " + sc.replace(/\s+/g, "") + " " + getQuickBetAmount());
  }

  if (btnQuickBetMvp) btnQuickBetMvp.addEventListener("click", sendQuickBetMvp);
  if (btnQuickBetScore) btnQuickBetScore.addEventListener("click", sendQuickBetScore);
  if (quickBetMvpNick) quickBetMvpNick.addEventListener("keydown", (e) => { if (e.key === "Enter") sendQuickBetMvp(); });
  if (quickBetScore) quickBetScore.addEventListener("keydown", (e) => { if (e.key === "Enter") sendQuickBetScore(); });

  // =========================================================
  // HUB FUTSALTUGA (F10)
  // =========================================================
  async function setHubVisible(open) {
    hubIsOpen = !!open;
    await api.setHubOpen(hubIsOpen);
    if (hubIsOpen) {
      hubOverlay.classList.remove("hidden");
      await loadHubDataForCurrentTab(true);
    } else {
      exitGoalFullscreen();
      closeBoxOddsModal();
      pauseGoalVideoPlayer();
      hubOverlay.classList.add("hidden");
    }
  }

  btnOpenHub.addEventListener("click", () => setHubVisible(!hubIsOpen));
  btnHubClose.addEventListener("click", () => setHubVisible(false));
  btnHubRefresh.addEventListener("click", () => loadHubDataForCurrentTab(true));

  api.onHubToggled((open) => {
    hubIsOpen = !!open;
    if (hubIsOpen) {
      hubOverlay.classList.remove("hidden");
      loadHubDataForCurrentTab(true);
    } else {
      exitGoalFullscreen();
      closeBoxOddsModal();
      pauseGoalVideoPlayer();
      hubOverlay.classList.add("hidden");
    }
  });

  function switchHubTab(tabName) {
    if (tabName === "mod") {
      const p = myProfileData && myProfileData.player ? myProfileData.player : null;
      if (myProfileData && !isStaffPlayer(p)) {
        tabName = "profile";
      }
    }
    if (activeHubTab === "goals" && tabName !== "goals") {
      exitGoalFullscreen();
      pauseGoalVideoPlayer();
    }
    activeHubTab = tabName;
    if (hubShopFeedbackEl) hubShopFeedbackEl.classList.add("hidden");
    if (hubVipFeedbackEl) hubVipFeedbackEl.classList.add("hidden");
    document.querySelectorAll(".ft-suggest-menu").forEach((m) => m.classList.add("hidden"));
    document.querySelectorAll(".hub-tab-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-hub-tab") === tabName);
    });
    document.querySelectorAll(".hub-pane").forEach((p) => {
      p.classList.toggle("active", p.id === "hub-tab-" + tabName);
    });
    loadHubDataForCurrentTab(true);
  }

  document.querySelectorAll(".hub-tab-btn").forEach((b) => {
    b.addEventListener("click", () => switchHubTab(b.getAttribute("data-hub-tab")));
  });

  function renderVipSubMateButtons(mates) {
    if (!vipSubMatesEl) return;
    lastVipSubMatesKey = (config.language || "pt") + "|" + mates.join("\t") + "|" + selectedVipSubOut;
    vipSubMatesEl.innerHTML = mates.map((mName) => {
      const isActive = selectedVipSubOut && selectedVipSubOut.toLowerCase() === mName.toLowerCase();
      return '<button type="button" class="vip-sub-mate' + (isActive ? ' active' : '') + '" data-sub-mate="' + escHtml(mName) + '" title="' + tr("Substituir ", "Sustituir a ") + escHtml(mName) + '">' + (isActive ? '✓ ' : '') + escHtml(mName) + '</button>';
    }).join("");
    vipSubMatesEl.querySelectorAll(".vip-sub-mate").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nick = btn.getAttribute("data-sub-mate") || "";
        selectedVipSubOut = (selectedVipSubOut && selectedVipSubOut.toLowerCase() === nick.toLowerCase()) ? "" : nick;
        renderVipSubMateButtons(mates);
      });
    });
  }

  function updateVipSubWidget(nickOverrideLow) {
    if (!vipSubBox) return;
    const p = myProfileData && myProfileData.player ? myProfileData.player : null;
    const roster = (lastStatus && lastStatus.roster && typeof lastStatus.roster === "object") ? lastStatus.roster : null;
    const myNickLow = String(nickOverrideLow || myProfileNick || "").trim().toLowerCase();
    const myRosterEntry = (myNickLow && roster)
      ? (() => {
          const rk = Object.keys(roster).find((k) => String(k).trim().toLowerCase() === myNickLow);
          return rk ? roster[rk] : null;
        })()
      : null;
    const explicitNotVip = !!(myRosterEntry && myRosterEntry.vip === false);
    const isVip = !explicitNotVip && (!!(p && p.vip && p.vip.active) || !!(myRosterEntry && myRosterEntry.vip));
    if (vipQuickSection && isVip) {
      vipQuickSection.classList.remove("hidden");
    }

    const lm = (lastStatus && lastStatus.liveMatch && lastStatus.liveMatch.active) ? lastStatus.liveMatch : null;
    const cm = (lastStatus && lastStatus.chooseMode && lastStatus.chooseMode.active) ? lastStatus.chooseMode : null;
    const reds = lm && Array.isArray(lm.red) ? lm.red.map((x) => String((x && x.name) || "").trim()).filter(Boolean) : [];
    const blues = lm && Array.isArray(lm.blue) ? lm.blue.map((x) => String((x && x.name) || "").trim()).filter(Boolean) : [];
    const isFull3v3Live = !!(lastStatus && lastStatus.online && !cm && reds.length === 3 && blues.length === 3);

    const onRed = !!(myNickLow && reds.some((n) => n.toLowerCase() === myNickLow));
    const onBlue = !!(!onRed && myNickLow && blues.some((n) => n.toLowerCase() === myNickLow));
    const mates = onRed
      ? reds.filter((n) => n.toLowerCase() !== myNickLow)
      : (onBlue ? blues.filter((n) => n.toLowerCase() !== myNickLow) : []);

    const fieldSet = new Set(reds.concat(blues).map((n) => n.toLowerCase()));
    const bench = [];
    if (isVip && isFull3v3Live && (onRed || onBlue) && mates.length === 2 && roster) {
      Object.keys(roster).forEach((rName) => {
        const cleanName = String(rName || "").trim();
        const low = cleanName.toLowerCase();
        if (!cleanName || low.includes("bot futsaltuga") || fieldSet.has(low)) return;
        const info = roster[rName] || {};
        if (info.afk) return;
        if (typeof info.team === "number" && info.team !== 0) return;
        bench.push({
          name: cleanName,
          elo: typeof info.elo === "number" ? info.elo : 0,
          queuePos: typeof info.queuePos === "number" ? info.queuePos : null,
          queueOrder: typeof info.queueOrder === "number" ? info.queueOrder : null
        });
      });
      bench.sort((a, b) => {
        const qa = a.queuePos != null ? a.queuePos : (a.queueOrder != null ? a.queueOrder : 9999);
        const qb = b.queuePos != null ? b.queuePos : (b.queueOrder != null ? b.queueOrder : 9999);
        if (qa !== qb) return qa - qb;
        return b.elo - a.elo;
      });
    }

    const canShow = !!(isVip && isFull3v3Live && (onRed || onBlue) && mates.length === 2 && bench.length > 0);
    vipSubBox.classList.toggle("hidden", !canShow);
    if (!canShow) {
      selectedVipSubOut = "";
      lastVipSubMatesKey = "";
      lastVipSubBenchKey = "";
      return;
    }

    if (selectedVipSubOut && !mates.some((m) => m.toLowerCase() === selectedVipSubOut.toLowerCase())) {
      selectedVipSubOut = "";
    }
    const matesKey = (config.language || "pt") + "|" + mates.join("\t") + "|" + selectedVipSubOut;
    if (matesKey !== lastVipSubMatesKey) {
      renderVipSubMateButtons(mates);
    }

    if (vipSubInSelect) {
      const benchKey = bench.map((b, idx) => (b.queuePos != null ? b.queuePos : (idx + 1)) + ":" + b.name + ":" + b.elo).join("|");
      if (benchKey !== lastVipSubBenchKey) {
        lastVipSubBenchKey = benchKey;
        const prevName = vipSubInSelect.selectedOptions && vipSubInSelect.selectedOptions[0]
          ? (vipSubInSelect.selectedOptions[0].getAttribute("data-nick") || "")
          : "";
        vipSubInSelect.innerHTML = bench.map((b, idx) => {
          const num = b.queuePos != null ? b.queuePos : (idx + 1);
          const prefix = (b.queuePos != null || bench.length === 1) ? ("#" + num) : ("~#" + num);
          return '<option value="' + num + '" data-nick="' + escHtml(b.name) + '">' + prefix + " " + escHtml(b.name) + " (" + Math.round(b.elo) + ")</option>";
        }).join("");
        if (prevName) {
          const matchOpt = Array.from(vipSubInSelect.options).find((o) => (o.getAttribute("data-nick") || "").toLowerCase() === prevName.toLowerCase());
          if (matchOpt) vipSubInSelect.value = matchOpt.value;
        }
      }
    }
  }

  if (btnVipSubGo) {
    btnVipSubGo.addEventListener("click", () => {
      if (!selectedVipSubOut) return showToast(tr("Escolhe primeiro qual colega sai!", "¡Elige primero qué compañero sale!"), true);
      const benchNum = vipSubInSelect ? Number(vipSubInSelect.value) : 0;
      if (!Number.isFinite(benchNum) || benchNum < 1) return showToast(tr("Escolhe quem entra do banco!", "¡Elige quién entra del banquillo!"), true);
      const cmd = "!s " + selectedVipSubOut + " " + benchNum;
      selectedVipSubOut = "";
      lastVipSubMatesKey = "";
      updateVipSubWidget();
      sendCmd(cmd);
    });
  }

  function updateActivePerksCmdGrid(p) {
    if (!activePerksCmdGrid) return;
    const pk = p && p.perks ? p.perks : null;
    const now = Date.now();
    const btns = [];
    if (pk) {
      const cuts = Number(pk.cutCredits) || 0;
      if (cuts > 0) {
        btns.push({
          cmd: "!cut",
          label: cuts > 1 ? ("!cut (×" + cuts + ")") : "!cut",
          title: tr(
            "Usar crédito !cut ganho/comprado (" + cuts + " disponível" + (cuts > 1 ? "is" : "") + ")",
            "Usar crédito !cut ganado/comprado (" + cuts + " disponible" + (cuts > 1 ? "s" : "") + ")"
          )
        });
      }
      const boxes = Number(pk.freeBoxes) || 0;
      if (boxes > 0) {
        btns.push({
          cmd: "!caixa",
          label: boxes > 1 ? ("!caixa (×" + boxes + ")") : "!caixa",
          title: tr(
            "Abrir Caixa Mistério grátis da App (" + boxes + " disponível" + (boxes > 1 ? "is" : "") + ")",
            "Abrir Caja Misteriosa gratis de la App (" + boxes + " disponible" + (boxes > 1 ? "s" : "") + ")"
          )
        });
      }
      const avUntil = Number(pk.avatarUntil) || 0;
      if (avUntil > now) {
        const dt = new Date(avUntil).toLocaleDateString(dl());
        btns.push({
          cmd: "!avatar",
          label: "!avatar",
          title: tr("Avatar personalizado ativo até ", "Avatar personalizado activo hasta ") + dt + " (!avatar)"
        });
      }
      const boostUntil = Number(pk.eloBoostUntil) || 0;
      if (boostUntil > now) {
        const dt = new Date(boostUntil).toLocaleTimeString(dl(), { hour: "2-digit", minute: "2-digit" });
        btns.push({
          cmd: "!elo",
          label: "⚡ Boost ELO",
          title: tr("Boost ELO 2x ativo até às ", "Boost ELO 2x activo hasta las ") + dt + tr(" (ver !elo)", " (ver !elo)")
        });
      }
      const lowCh = Number(pk.lowEloCharges) || 0;
      if (lowCh > 0) {
        btns.push({
          cmd: "!checklowelo",
          label: lowCh > 1 ? ("🛡️ Prot. (×" + lowCh + ")") : tr("🛡️ Proteção", "🛡️ Protección"),
          title: tr(
            "Proteção ELO baixo ativa (" + lowCh + " carga" + (lowCh > 1 ? "s" : "") + ") — ver !checklowelo",
            "Protección ELO bajo activa (" + lowCh + " carga" + (lowCh > 1 ? "s" : "") + ") — ver !checklowelo"
          )
        });
      }
    }
    const nextKey = (config.language || "pt") + "|" + btns.map((b) => b.cmd + ":" + b.label).join("|");
    if (nextKey === lastActivePerksKey) return;
    lastActivePerksKey = nextKey;
    if (!btns.length) {
      activePerksCmdGrid.innerHTML = "";
      activePerksCmdGrid.classList.add("hidden");
      return;
    }
    activePerksCmdGrid.innerHTML = btns.map((b) =>
      '<button type="button" class="cmd-btn" data-perk-cmd="' + escHtml(b.cmd) + '" title="' + escHtml(b.title) + '">' +
        escHtml(b.label) +
      '</button>'
    ).join("");
    activePerksCmdGrid.classList.remove("hidden");
    activePerksCmdGrid.querySelectorAll(".cmd-btn[data-perk-cmd]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cmd = btn.getAttribute("data-perk-cmd");
        if (cmd) sendCmd(cmd);
      });
    });
  }

  function updateQuickVipSection() {
    const p = myProfileData && myProfileData.player ? myProfileData.player : null;
    updateActivePerksCmdGrid(p);
    const cTxt = (p && typeof p.coins === "number") ? (p.coins + " 🪙") : "";
    if (quickBetCoins) {
      if (cTxt) {
        if (quickBetCoins.textContent !== cTxt) quickBetCoins.textContent = cTxt;
        quickBetCoins.classList.remove("hidden");
      } else {
        quickBetCoins.classList.add("hidden");
      }
    }
    if (quickShopCoins) {
      if (cTxt) {
        if (quickShopCoins.textContent !== cTxt) quickShopCoins.textContent = cTxt;
        quickShopCoins.classList.remove("hidden");
      } else {
        quickShopCoins.classList.add("hidden");
      }
    }
    const shopBalance = (p && typeof p.coins === "number") ? p.coins : null;
    document.querySelectorAll("#quick-shop-section .quick-shop-btn[data-price]").forEach((btn) => {
      const price = Number(btn.getAttribute("data-price")) || 0;
      const canBuy = shopBalance !== null && shopBalance >= price;
      btn.classList.toggle("can-buy", canBuy);
      btn.classList.toggle("locked", shopBalance !== null && !canBuy);
    });
    const modTabBtn = document.querySelector('.hub-tab-btn[data-hub-tab="mod"]');
    if (modTabBtn) {
      const staffAllowed = isStaffPlayer(p);
      modTabBtn.classList.toggle("hidden", !staffAllowed);
      if (!staffAllowed && activeHubTab === "mod") {
        switchHubTab("profile");
      }
    }
    if (!vipQuickSection) return;
    if (roomContext && roomContext.inRoom && !roomContext.isFutsalTuga) {
      vipQuickSection.classList.add("hidden");
      updateQuickAppUsersSection(false);
      return;
    }
    const isVip = !!(p && p.vip && p.vip.active);
    vipQuickSection.classList.toggle("hidden", !isVip);
    updateQuickAppUsersSection(false);
    updateVipSubWidget(myProfileNick ? myProfileNick.trim().toLowerCase() : "");
    if (!vipQuickKitsRow) return;
    if (!isVip || !Array.isArray(p.kits) || !p.kits.length) {
      if (lastVipKitsKey !== "") {
        lastVipKitsKey = "";
        vipQuickKitsRow.innerHTML = "";
        vipQuickKitsRow.classList.add("hidden");
      }
      return;
    }
    const kitsKey = p.kits.map((k, idx) => idx + ":" + (Array.isArray(k.kit) ? k.kit[0] : "")).join("|");
    if (kitsKey === lastVipKitsKey) return;
    lastVipKitsKey = kitsKey;
    vipQuickKitsRow.innerHTML = p.kits.map((k, idx) => {
      const col = Array.isArray(k.kit) && k.kit.length ? intToHexColor(k.kit[0]) : "#38bdf8";
      return '<button class="vip-kit-pill" data-kit-idx="' + (idx + 1) + '" title="Aplicar Kit #' + (idx + 1) + ' (!usarkit ' + (idx + 1) + ')">' +
        '<span class="vip-kit-dot" style="background:' + col + ';"></span>Kit #' + (idx + 1) + '</button>';
    }).join("");
    vipQuickKitsRow.classList.remove("hidden");
    vipQuickKitsRow.querySelectorAll(".vip-kit-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = btn.getAttribute("data-kit-idx");
        if (idx) sendCmd("!usarkit " + idx);
      });
    });
  }

  async function ensureMyProfileLoaded(force) {
    const nick = String((await api.getPlayerNick()) || "").trim();
    if (!nick) {
      myProfileData = null;
      myProfileNick = "";
      updateQuickVipSection();
      return null;
    }
    if (!hubProfileInput.value) hubProfileInput.value = nick;
    if (!hubH2hA.value) hubH2hA.value = nick;
    if (!force && myProfileData && myProfileNick.toLowerCase() === nick.toLowerCase()) {
      updateQuickVipSection();
      return myProfileData;
    }
    if (myProfileFetchInFlight) {
      if (force) myProfileForceQueued = true;
      return myProfileFetchInFlight;
    }
    myProfileFetchInFlight = (async () => {
      try {
        const res = await api.fetchHubProfile(nick);
        if (res && res.ok) {
          myProfileNick = nick;
          lastMyProfileFetchAt = Date.now();
          const p = res.data && res.data.found && res.data.player ? res.data.player : null;
          const isExact = !!(p && String(p.name || "").trim().toLowerCase() === nick.toLowerCase());
          myProfileData = isExact ? res.data : null;
        } else {
          lastMyProfileFetchAt = Date.now() - 2500;
        }
        updateQuickVipSection();
        if (hubIsOpen && activeHubTab === "shop") {
          renderShopMissionsAndWallet();
        }
        return myProfileData;
      } finally {
        myProfileFetchInFlight = null;
        if (myProfileForceQueued) {
          myProfileForceQueued = false;
          setTimeout(() => ensureMyProfileLoaded(true), 50);
        }
      }
    })();
    return myProfileFetchInFlight;
  }

  async function syncMyProfileBackground() {
    const nickNow = String((await api.getPlayerNick()) || "").trim();
    if (!nickNow) {
      if (myProfileData || myProfileNick) {
        myProfileData = null;
        myProfileNick = "";
        updateQuickVipSection();
      }
      return;
    }
    const nickChanged = nickNow.toLowerCase() !== myProfileNick.toLowerCase();
    const stale = (Date.now() - lastMyProfileFetchAt) > 4000;
    if (nickChanged || stale) {
      await ensureMyProfileLoaded(true);
    } else if (isStaffPlayer(myProfileData && myProfileData.player)) {
      await loadAppUsers(false);
    }
  }

  // =========================================================
  // STAFF-ONLY APP USERS PRESENCE (Sidebar F9)
  // =========================================================
  const STAFF_ROLES = new Set(["helper", "moderator", "mod", "admin", "master"]);
  const ADMIN_ROLES = new Set(["admin", "master"]);
  let appUsersData = null;
  let lastAppUsersFetchAt = 0;
  let appUsersFetchInFlight = null;
  let appUsersFilter = "all";
  let appUsersCollapsed = false;
  try {
    appUsersCollapsed = localStorage.getItem("ft_app_users_collapsed") === "1";
  } catch (e) { appUsersCollapsed = false; }

  function getModTierRank(roleStr) {
    const r = String(roleStr || "").trim().toLowerCase();
    if (r === "master") return 3;
    if (r === "admin") return 2;
    if (r === "helper" || r === "moderator" || r === "mod") return 1;
    return 0;
  }

  function isStaffPlayer(p) {
    return !!(p && p.role && STAFF_ROLES.has(String(p.role).trim().toLowerCase()));
  }

  function applyAppUsersCollapsedUi() {
    if (quickAppUsersHdr) quickAppUsersHdr.classList.toggle("is-collapsed", appUsersCollapsed);
    if (quickAppUsersBody) quickAppUsersBody.classList.toggle("hidden", appUsersCollapsed);
  }
  applyAppUsersCollapsedUi();

  function formatAppLastSeen(ts) {
    const n = Number(ts) || 0;
    if (!n) return "—";
    const diffMs = Math.max(0, Date.now() - n);
    const min = Math.floor(diffMs / 60000);
    if (min < 1) return tr("agora", "ahora");
    if (min < 60) return tr("há " + min + "m", "hace " + min + "m");
    const hrs = Math.floor(min / 60);
    if (hrs < 24) return tr("há " + hrs + "h", "hace " + hrs + "h");
    const days = Math.floor(hrs / 24);
    if (days === 1) return tr("ontem", "ayer");
    if (days < 30) return tr("há " + days + "d", "hace " + days + "d");
    return new Date(n).toLocaleDateString(dl(), { day: "2-digit", month: "2-digit" });
  }

  async function openAppUserProfile(nick) {
    const target = String(nick || "").trim();
    if (!target) return;
    if (hubProfileInput) hubProfileInput.value = target;
    activeHubTab = "profile";
    document.querySelectorAll(".hub-tab-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-hub-tab") === "profile");
    });
    document.querySelectorAll(".hub-pane").forEach((p) => {
      p.classList.toggle("active", p.id === "hub-tab-profile");
    });
    if (!hubIsOpen) {
      await setHubVisible(true);
    } else {
      await loadProfile(target);
    }
  }

  function renderQuickAppUsersList() {
    if (!quickAppUsersList || !quickAppUsersCount) return;
    const d = appUsersData;
    if (!d) {
      quickAppUsersCount.textContent = "…";
      quickAppUsersCount.classList.add("is-zero");
      quickAppUsersList.innerHTML = '<div class="app-users-empty">' + escHtml(tr("A carregar…", "Cargando…")) + "</div>";
      return;
    }
    const onlineCount = Number(d.onlineCount) || 0;
    quickAppUsersCount.textContent = onlineCount + " online";
    quickAppUsersCount.classList.toggle("is-zero", onlineCount === 0);

    const rawUsers = Array.isArray(d.users) ? d.users : [];
    const filtered = appUsersFilter === "online" ? rawUsers.filter((u) => u && u.online) : rawUsers;
    if (!filtered.length) {
      const msg = appUsersFilter === "online"
        ? tr("Ninguém online na app.", "Nadie online en la app.")
        : tr("Sem registos na app.", "Sin registros en la app.");
      quickAppUsersList.innerHTML = '<div class="app-users-empty">' + escHtml(msg) + "</div>";
      return;
    }

    quickAppUsersList.innerHTML = filtered.map((u) => {
      const stateCls = u.state === "in_room" ? "is-room" : (u.state === "launcher" ? "is-launcher" : "is-offline");
      let statusTxt = "";
      let statusCls = stateCls;
      if (u.state === "in_room") {
        statusTxt = u.afk ? tr("Na sala (AFK)", "En sala (AFK)") : tr("Na sala", "En sala");
        if (u.afk) statusCls = "is-room-afk";
      } else if (u.state === "launcher") {
        statusTxt = tr("Na app", "En app");
      } else {
        statusTxt = formatAppLastSeen(u.lastSeenAt);
      }

      let ico = "";
      if (u.role === "master") ico = "👑";
      else if (u.role === "admin" || u.role === "helper") ico = "🛡️";
      else if (u.vip) ico = "💎";

      const tipParts = [String(u.nick || "")];
      if (u.state === "in_room") tipParts.push(tr("Na sala FutsalTuga", "En la sala FutsalTuga"));
      else if (u.state === "launcher") tipParts.push(tr("App aberta (Lobby / outra sala)", "App abierta (Lobby / otra sala)"));
      else if (u.lastSeenAt) tipParts.push(tr("Visto: ", "Visto: ") + new Date(u.lastSeenAt).toLocaleString(dl()));
      if (typeof u.elo === "number") tipParts.push("ELO " + u.elo);
      if (u.version) tipParts.push("v" + u.version);
      if (u.lang) tipParts.push(String(u.lang).toUpperCase());

      return '<button type="button" class="app-user-row ' + stateCls + '" data-app-nick="' + escHtml(u.nick) + '" title="' + escHtml(tipParts.join(" · ")) + '">' +
        '<span class="app-user-left">' +
          '<span class="app-user-dot ' + stateCls + '"></span>' +
          (ico ? '<span class="app-user-badge-ico">' + ico + '</span>' : '') +
          '<span class="app-user-nick">' + escHtml(u.nick) + '</span>' +
        '</span>' +
        '<span class="app-user-status ' + statusCls + '">' + escHtml(statusTxt) + '</span>' +
      '</button>';
    }).join("");

    quickAppUsersList.querySelectorAll(".app-user-row[data-app-nick]").forEach((row) => {
      row.addEventListener("click", () => {
        openAppUserProfile(row.getAttribute("data-app-nick"));
      });
    });
  }

  async function loadAppUsers(force) {
    if (!api.fetchAppUsers) return null;
    const p = myProfileData && myProfileData.player ? myProfileData.player : null;
    const inOther = !!(roomContext && roomContext.inRoom && !roomContext.isFutsalTuga);
    if (inOther || !isStaffPlayer(p)) return null;
    const now = Date.now();
    if (!force && (now - lastAppUsersFetchAt) < 12000) return appUsersData;
    if (appUsersFetchInFlight) return appUsersFetchInFlight;
    appUsersFetchInFlight = (async () => {
      try {
        const res = await api.fetchAppUsers(myProfileNick || (p && p.name) || "");
        lastAppUsersFetchAt = Date.now();
        if (res && res.ok && res.data && res.data.ok) {
          appUsersData = res.data;
          renderQuickAppUsersList();
        } else if (res && res.data && res.data.forbidden) {
          appUsersData = null;
          if (quickAppUsersSection) quickAppUsersSection.classList.add("hidden");
        }
        return appUsersData;
      } finally {
        appUsersFetchInFlight = null;
      }
    })();
    return appUsersFetchInFlight;
  }

  function updateQuickAppUsersSection(forceFetch) {
    if (!quickAppUsersSection) return;
    const p = myProfileData && myProfileData.player ? myProfileData.player : null;
    const inOther = !!(roomContext && roomContext.inRoom && !roomContext.isFutsalTuga);
    if (inOther || !isStaffPlayer(p)) {
      quickAppUsersSection.classList.add("hidden");
      appUsersData = null;
      return;
    }
    quickAppUsersSection.classList.remove("hidden");
    renderQuickAppUsersList();
    loadAppUsers(!!forceFetch);
  }

  if (quickAppUsersHdr) {
    const toggleCollapse = () => {
      appUsersCollapsed = !appUsersCollapsed;
      try { localStorage.setItem("ft_app_users_collapsed", appUsersCollapsed ? "1" : "0"); } catch (e) { /* ignore */ }
      applyAppUsersCollapsedUi();
    };
    quickAppUsersHdr.addEventListener("click", toggleCollapse);
    quickAppUsersHdr.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleCollapse();
      }
    });
  }
  if (btnAppUsersAll) {
    btnAppUsersAll.addEventListener("click", () => {
      appUsersFilter = "all";
      btnAppUsersAll.classList.add("active");
      if (btnAppUsersOnline) btnAppUsersOnline.classList.remove("active");
      renderQuickAppUsersList();
    });
  }
  if (btnAppUsersOnline) {
    btnAppUsersOnline.addEventListener("click", () => {
      appUsersFilter = "online";
      btnAppUsersOnline.classList.add("active");
      if (btnAppUsersAll) btnAppUsersAll.classList.remove("active");
      renderQuickAppUsersList();
    });
  }
  if (btnAppUsersRefresh) {
    btnAppUsersRefresh.addEventListener("click", () => {
      updateQuickAppUsersSection(true);
    });
  }

  async function loadHubDataForCurrentTab(force, silent) {
    if (activeHubTab === "profile") {
      if (silent && document.activeElement === hubProfileInput) return;
      const nick = hubProfileInput.value.trim() || (await api.getPlayerNick());
      if (nick) {
        if (!hubProfileInput.value.trim()) hubProfileInput.value = nick;
        await loadProfile(nick, silent);
      }
    } else if (activeHubTab === "rankings") {
      if (silent && document.activeElement === hubRkSearch) return;
      await loadRankings(silent);
    } else if (activeHubTab === "shop") {
      await ensureMyProfileLoaded(force);
      renderShopMissionsAndWallet();
    } else if (activeHubTab === "vip") {
      await ensureMyProfileLoaded(force);
      renderVipKits();
    } else if (activeHubTab === "goals") {
      await loadGoalsData(silent);
    } else if (activeHubTab === "mod") {
      await loadModData(silent);
    }
  }

  setInterval(() => {
    if (hubIsOpen) loadHubDataForCurrentTab(true, true);
  }, 15000);

  // TAB 1: PERFIL & H2H
  function buildEloSparklineHtml(currentElo, history) {
    const pts = Array.isArray(history) ? history : [];
    if (pts.length < 2) {
      return '<div class="hub-card elo-spark-card">' +
        '<div class="elo-spark-hdr"><div class="hub-card-hdr" style="margin-bottom:0;">' + tr("📈 Evolução ELO (últimos jogos)", "📈 Evolución ELO (últimos partidos)") + '</div></div>' +
        '<div class="sub">' + tr("Sem histórico suficiente de jogos 3v3 ainda.", "Aún no hay suficiente historial de partidos 3v3.") + '</div>' +
      '</div>';
    }
    const gamesCount = pts.length - 1;
    const firstElo = Number(pts[0].elo) || 0;
    const lastElo = Number(pts[pts.length - 1].elo != null ? pts[pts.length - 1].elo : currentElo) || 0;
    const netDelta = Math.round(lastElo - firstElo);
    const isPos = netDelta >= 0;
    const strokeCol = isPos ? "#4ade80" : "#f87171";
    const fillCol = isPos ? "rgba(74, 222, 128, 0.18)" : "rgba(248, 113, 113, 0.18)";
    const vals = pts.map((x) => Number(x.elo) || 0);
    const minV = Math.min.apply(null, vals);
    const maxV = Math.max.apply(null, vals);
    const span = Math.max(4, maxV - minV);
    const W = 280;
    const H = 56;
    const padX = 6;
    const padY = 6;
    const coords = pts.map((pt, i) => {
      const x = padX + (i / Math.max(1, pts.length - 1)) * (W - padX * 2);
      const y = (H - padY) - (((Number(pt.elo) || 0) - minV) / span) * (H - padY * 2);
      return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)), elo: Math.round(Number(pt.elo) || 0) };
    });
    const linePts = coords.map((c) => c.x + "," + c.y).join(" ");
    const areaPts = coords[0].x + "," + (H - padY) + " " + linePts + " " + coords[coords.length - 1].x + "," + (H - padY);
    const baseY = coords[0].y;
    const dotsHtml = coords.map((c, i) => {
      if (i === 0 || i === coords.length - 1) {
        return '<circle cx="' + c.x + '" cy="' + c.y + '" r="3" fill="' + strokeCol + '" />';
      }
      return '<circle cx="' + c.x + '" cy="' + c.y + '" r="1.7" fill="' + strokeCol + '" opacity="0.7" />';
    }).join("");
    const deltaTxt = (netDelta >= 0 ? "+" : "") + netDelta + " ELO";
    return '<div class="hub-card elo-spark-card">' +
      '<div class="elo-spark-hdr">' +
        '<div class="hub-card-hdr" style="margin-bottom:0;">' + tr("📈 Evolução ELO (últimos " + gamesCount + " jogos)", "📈 Evolución ELO (últimos " + gamesCount + " partidos)") + '</div>' +
        '<span class="elo-spark-delta ' + (isPos ? "pos" : "neg") + '">' + deltaTxt + '</span>' +
      '</div>' +
      '<svg class="elo-spark-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">' +
        '<line x1="' + padX + '" y1="' + baseY + '" x2="' + (W - padX) + '" y2="' + baseY + '" stroke="rgba(148,163,184,0.22)" stroke-dasharray="3 3" stroke-width="1" />' +
        '<polygon points="' + areaPts + '" fill="' + fillCol + '" />' +
        '<polyline points="' + linePts + '" fill="none" stroke="' + strokeCol + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />' +
        dotsHtml +
      '</svg>' +
      '<div class="elo-spark-foot"><span>' + tr("Início", "Inicio") + ': ' + Math.round(firstElo) + ' · Mín: ' + Math.round(minV) + '</span><span>Máx: ' + Math.round(maxV) + ' · ' + tr("Atual", "Actual") + ': ' + Math.round(lastElo) + '</span></div>' +
    '</div>';
  }

  function buildProfileMedalsHtml(p, d) {
    const medals = [];
    const saves = Number(p.saves) || 0;
    const cs = Number(p.cs) || 0;
    const goals = Number(p.goals) || 0;
    const assists = Number(p.assists) || 0;
    const games = Number(p.games) || 0;
    const mvp = Number(p.mvp) || 0;
    const passPct = p.passPct != null ? Number(p.passPct) : 0;
    const st = d && d.streak ? d.streak : {};
    const curStreak = Number(st.current) || 0;
    const bestStreak = Number(st.bestRecent) || 0;

    if (saves >= 80 || cs >= 25) {
      const tier = (saves >= 250 || cs >= 80) ? "gold" : ((saves >= 120 || cs >= 40) ? "silver" : "bronze");
      medals.push({ cls: tier, label: tr("🧱 Muralha", "🧱 Muralla"), tip: tr(saves + " defesas · " + cs + " clean sheets", saves + " paradas · " + cs + " porterías a cero") });
    }
    if (goals >= 50) {
      const tier = goals >= 200 ? "gold" : (goals >= 100 ? "silver" : "bronze");
      medals.push({ cls: tier, label: tr("⚽ Artilheiro", "⚽ Goleador"), tip: tr(goals + " golos marcados em 3v3", goals + " goles marcados en 3v3") });
    }
    if (games >= 50) {
      const tier = games >= 300 ? "gold" : (games >= 150 ? "silver" : "bronze");
      medals.push({ cls: tier, label: "🎖️ Veterano", tip: tr(games + " jogos 3v3 disputados", games + " partidos 3v3 jugados") });
    }
    if (curStreak >= 3) {
      medals.push({ cls: "fire", label: tr("🔥 Streak " + curStreak + "V", "🔥 Racha " + curStreak + "V"), tip: tr(curStreak + " vitórias seguidas neste momento", curStreak + " victorias seguidas en este momento") });
    } else if (bestStreak >= 4) {
      medals.push({ cls: "silver", label: tr("🔥 Série " + bestStreak + "V", "🔥 Serie " + bestStreak + "V"), tip: tr("Melhor série recente: " + bestStreak + " vitórias seguidas", "Mejor racha reciente: " + bestStreak + " victorias seguidas") });
    }
    if (mvp >= 10) {
      const tier = mvp >= 50 ? "gold" : (mvp >= 25 ? "silver" : "bronze");
      medals.push({ cls: tier, label: tr("🏅 Rei MVP", "🏅 Rey MVP"), tip: tr(mvp + " prémios de MVP", mvp + " premios MVP") });
    }
    if ((passPct >= 75 && games >= 15) || assists >= 40) {
      const tier = (assists >= 120 || passPct >= 85) ? "gold" : "silver";
      medals.push({ cls: tier, label: "🎯 Maestro", tip: tr(assists + " assistências · " + Math.round(passPct) + "% passe", assists + " asistencias · " + Math.round(passPct) + "% pase") });
    }
    const body = medals.length
      ? '<div class="medals-grid">' + medals.map((m) => '<span class="medal-pill ' + m.cls + '" title="' + escHtml(m.tip) + '">' + escHtml(m.label) + '</span>').join("") + '</div>'
      : '<div class="sub">' + tr("Joga 3v3 ranked para desbloquear medalhas (50 jogos, 50 golos, 80 defesas, 3V seguidas…).", "Juega 3v3 ranked para desbloquear medallas (50 partidos, 50 goles, 80 paradas, 3V seguidas…).") + '</div>';
    return '<div class="hub-card">' +
      '<div class="hub-card-hdr">' + tr("🏅 Medalhas &amp; Conquistas", "🏅 Medallas &amp; Logros") + '</div>' +
      body +
    '</div>';
  }

  function buildProfileLowEloHtml(d) {
    const lc = d && d.lowEloCheck ? d.lowEloCheck : null;
    if (!lc) return "";
    let cardCls = "hub-card lowelo-card";
    let pillCls = "lowelo-pill ok";
    let pillTxt = "";
    let tipTxt = "";

    if (lc.outcome === "already_banned") {
      cardCls += " is-risk";
      pillCls = "lowelo-pill risk";
      const untilTxt = lc.banUntil ? new Date(lc.banUntil).toLocaleString(dl(), { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : tr("permanente", "permanente");
      pillTxt = tr("⛔ Ban low-ELO ativo (até ", "⛔ Ban low-ELO activo (hasta ") + untilTxt + ")";
      tipTxt = tr("Cumpre o ban atual; ao expirar o ELO volta a 0.", "Cumple el ban actual; al expirar el ELO vuelve a 0.");
    } else if (lc.outcome === "ban") {
      cardCls += " is-risk";
      pillCls = "lowelo-pill risk";
      pillTxt = tr("🚫 Risco de ban: " + lc.banDays + " dia(s)", "🚫 Riesgo de ban: " + lc.banDays + " día(s)");
      tipTxt = tr("💡 Sobe o rating para ≥ 6.8/10 ou compra !protecaomoedas", "💡 Sube el rating a ≥ 6.8/10 o compra !protecaomoedas");
    } else if (lc.outcome === "first_reset") {
      cardCls += " is-warn";
      pillCls = "lowelo-pill warn";
      pillTxt = tr("🟡 1.ª vez = só reset para 0", "🟡 1.ª vez = solo reset a 0");
      tipTxt = tr("💡 Ainda não tiveste ofensa; aos -100 só reseta para 0 (sem ban).", "💡 Sin ofensas previas; al llegar a -100 solo resetea a 0 (sin ban).");
    } else if (lc.outcome === "vip_exempt") {
      pillTxt = tr("🟢 Protegido · Cargo isento (" + lc.role + ")", "🟢 Protegido · Rol exento (" + lc.role + ")");
      tipTxt = tr("Cargo VIP/Staff: ao chegar a -100 só reseta para 0.", "Rol VIP/Staff: al llegar a -100 solo resetea a 0.");
    } else if (lc.outcome === "coin_charge") {
      pillTxt = tr("🛡️ Protegido · " + lc.coinCharges + " carga(s) (!protecaomoedas)", "🛡️ Protegido · " + lc.coinCharges + " carga(s) (!protecaomoedas)");
      tipTxt = tr("Aos -100 consome 1 carga e reseta para 0 (sem proteção seria " + lc.banDays + "d).", "Al llegar a -100 consume 1 carga y resetea a 0 (sin escudo serían " + lc.banDays + "d).");
    } else {
      const reasons = [];
      const pr = lc.protections || {};
      if (pr.wrOk) reasons.push("WR " + lc.simWr + "% ≥ 45%");
      if (pr.ratingOk && lc.sim && lc.sim.recentAvgRating != null) reasons.push("Rating " + lc.sim.recentAvgRating.toFixed(1) + " ≥ 6.8");
      if (pr.maxEloOk) reasons.push("Máx 14d " + lc.maxElo + " ≥ 250");
      if (pr.unfairOk) reasons.push(tr("Azar ", "Mala suerte ") + lc.sim.unfairCount + "/6");
      if (pr.contribOk) reasons.push(tr("Contrib ", "Contrib ") + lc.sim.contributionGames + "/6");
      const summaryTag = reasons.length ? (" · " + reasons[0]) : "";
      pillTxt = tr("🟢 Não seria banido", "🟢 No sería baneado") + summaryTag;
      tipTxt = tr("Histórico atual protege contra ban aos -100 ELO.", "Tu historial actual protege contra ban en -100 ELO.");
    }

    const gapTxt = lc.eloGap > 0
      ? tr("Previsão aos " + lc.threshold + " ELO · Faltam " + lc.eloGap + " ELO", "Previsión en " + lc.threshold + " ELO · Faltan " + lc.eloGap + " ELO")
      : tr("Atingiu limite " + lc.threshold + " ELO", "Alcanzó límite " + lc.threshold + " ELO");

    const pr = lc.protections || {};
    const real = lc.real || {};
    const wrCls = pr.wrOk ? "ok" : "bad";
    const rtVal = real.recentAvgRating != null ? (real.recentAvgRating.toFixed(1) + " / 10") : "—";
    const rtCls = pr.ratingOk ? "ok" : (real.recentAvgRating != null && real.recentAvgRating >= 6.0 ? "warn" : "bad");
    const lossesVal = (real.losses || 0) + "/" + (real.recentGames || 0) + " " + tr("derrotas", "derrotas");
    const lossesCls = (real.losses || 0) >= 4 ? "bad" : "ok";

    return '<div class="' + cardCls + '">' +
      '<div class="lowelo-summary" data-lowelo-toggle="1" title="' + escHtml(tr("Clica para expandir ou recolher", "Haz clic para expandir o contraer")) + '">' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '<span class="hub-card-hdr" style="margin-bottom:0;">🛡️ Check Low-ELO (' + lc.threshold + ')</span>' +
          '<span class="sub" style="font-size:11px;">' + escHtml(gapTxt) + '</span>' +
        '</div>' +
        '<span class="palmares-right">' +
          '<span class="' + pillCls + '">' + escHtml(pillTxt) + '</span>' +
          '<span class="palmares-arrow">▾</span>' +
        '</span>' +
      '</div>' +
      '<div class="lowelo-body">' +
        '<div class="lowelo-grid">' +
          '<div class="lowelo-crit"><div class="lowelo-crit-lbl">' + escHtml(tr("Winrate (≥ 45% protege)", "Winrate (≥ 45% protege)")) + '</div><div class="lowelo-crit-val ' + wrCls + '">' + lc.wr + '% ' + (pr.wrOk ? tr("(protege)", "(protege)") : tr("(não protege)", "(no protege)")) + '</div></div>' +
          '<div class="lowelo-crit"><div class="lowelo-crit-lbl">' + escHtml(tr("Rating recente (≥ 6.8)", "Rating reciente (≥ 6.8)")) + '</div><div class="lowelo-crit-val ' + rtCls + '">' + escHtml(rtVal) + ' (' + (real.ratedGames || 0) + '/6)</div></div>' +
          '<div class="lowelo-crit"><div class="lowelo-crit-lbl">' + escHtml(tr("Últimos 6 jogos", "Últimos 6 partidos")) + '</div><div class="lowelo-crit-val ' + lossesCls + '">' + escHtml(lossesVal) + '</div></div>' +
          '<div class="lowelo-crit"><div class="lowelo-crit-lbl">' + escHtml(tr("Escudos (!protecaomoedas)", "Escudos (!protecaomoedas)")) + '</div><div class="lowelo-crit-val">' + (lc.coinCharges || 0) + ' · ' + lc.offenseCount + tr("ª ofensa", "ª ofensa") + '</div></div>' +
        '</div>' +
        '<div class="lowelo-reasons">' +
          '<span class="lowelo-tag">📅 ' + escHtml(tr("Máx. 14d: ", "Máx. 14d: ")) + lc.maxElo + ' ELO ' + (pr.maxEloOk ? "(≥ 250 ✓)" : "(< 250)") + '</span>' +
          '<span class="lowelo-tag">🎯 ' + escHtml(tr("Contribuições: ", "Contribuciones: ")) + (real.contributionGames || 0) + '/6 ' + (pr.contribOk ? "(≥ 3 ✓)" : "(< 3)") + '</span>' +
          '<span class="lowelo-tag">⚖️ ' + escHtml(tr("Jogos azar: ", "Mala suerte: ")) + (real.unfairCount || 0) + '/6 ' + (pr.unfairOk ? "(≥ 2 ✓)" : "(< 2)") + '</span>' +
          '<span class="lowelo-tag tip">' + escHtml(tipTxt) + '</span>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function buildProfilePalmaresHtml(d) {
    const pal = d && d.palmares ? d.palmares : null;
    const items = pal && Array.isArray(pal.items) ? pal.items : [];
    const countText = items.length
      ? (pal.championCount ? pal.championCount + "x " + tr("Campeão", "Campeón") + " · " : "") + items.length + (items.length === 1 ? tr(" troféu", " trofeo") : tr(" troféus", " trofeos"))
      : "";
    const body = items.length
      ? '<div class="medals-grid palmares-body">' + items.map((it) => {
          const cls = it.kind === "podium"
            ? (it.pos === 1 ? "gold" : (it.pos === 2 ? "silver" : (it.pos === 3 ? "bronze" : "silver")))
            : "award";
          const itemLabel = (i18n && i18n.translatePalmaresLabel) ? i18n.translatePalmaresLabel(config.language, it.label) : it.label;
          const tip = (it.seasonName ? it.seasonName + " — " : "") + itemLabel + (it.detail ? " (" + it.detail + ")" : "");
          return '<span class="medal-pill ' + cls + '" title="' + escHtml(tip) + '">' +
            escHtml(itemLabel) +
            (it.detail ? ' <span class="pal-det">(' + escHtml(it.detail) + ')</span>' : '') +
          '</span>';
        }).join("") + '</div>'
      : '<div class="sub palmares-body">' + tr("Sem troféus ou prémios de Seasons anteriores registados.", "Sin trofeos o premios de Seasons anteriores registrados.") + '</div>';
    return '<div class="hub-card palmares-card is-collapsed">' +
      '<div class="hub-card-hdr palmares-summary" data-palmares-toggle="1" title="' + tr("Clica para expandir ou recolher o palmarés", "Haz clic para expandir o contraer el palmarés") + '">' +
        '<span>' + tr("🏆 Palmarés de Seasons", "🏆 Palmarés de Seasons") + '</span>' +
        '<span class="palmares-right">' +
          '<span class="palmares-count">' + escHtml(countText || tr("0 troféus", "0 trofeos")) + '</span>' +
          '<span class="palmares-arrow">▾</span>' +
        '</span>' +
      '</div>' +
      body +
    '</div>';
  }

  function buildProfileLowEloHtml(d) {
    const lc = d && d.lowEloCheck ? d.lowEloCheck : null;
    if (!lc) return "";
    let cardCls = "hub-card lowelo-card";
    let pillCls = "lowelo-pill ok";
    let pillTxt = "";
    let tipTxt = "";

    if (lc.outcome === "already_banned") {
      cardCls += " is-risk";
      pillCls = "lowelo-pill risk";
      const untilTxt = lc.banUntil ? new Date(lc.banUntil).toLocaleString(dl(), { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : tr("permanente", "permanente");
      pillTxt = tr("⛔ Ban low-ELO ativo (até ", "⛔ Ban low-ELO activo (hasta ") + untilTxt + ")";
      tipTxt = tr("Cumpre o ban atual; ao expirar o ELO volta a 0.", "Cumple el ban actual; al expirar el ELO vuelve a 0.");
    } else if (lc.outcome === "ban") {
      cardCls += " is-risk";
      pillCls = "lowelo-pill risk";
      pillTxt = tr("🚫 Risco de ban: " + lc.banDays + " dia(s)", "🚫 Riesgo de ban: " + lc.banDays + " día(s)");
      tipTxt = tr("💡 Sobe o rating para ≥ 6.8/10 ou compra !protecaomoedas", "💡 Sube el rating a ≥ 6.8/10 o compra !protecaomoedas");
    } else if (lc.outcome === "first_reset") {
      cardCls += " is-warn";
      pillCls = "lowelo-pill warn";
      pillTxt = tr("🟡 1.ª vez = só reset para 0", "🟡 1.ª vez = solo reset a 0");
      tipTxt = tr("💡 Ainda não tiveste ofensa; aos -100 só reseta para 0 (sem ban).", "💡 Sin ofensas previas; al llegar a -100 solo resetea a 0 (sin ban).");
    } else if (lc.outcome === "vip_exempt") {
      pillTxt = tr("🟢 Protegido · Cargo isento (" + lc.role + ")", "🟢 Protegido · Rol exento (" + lc.role + ")");
      tipTxt = tr("Cargo VIP/Staff: ao chegar a -100 só reseta para 0.", "Rol VIP/Staff: al llegar a -100 solo resetea a 0.");
    } else if (lc.outcome === "coin_charge") {
      pillTxt = tr("🛡️ Protegido · " + lc.coinCharges + " carga(s) (!protecaomoedas)", "🛡️ Protegido · " + lc.coinCharges + " carga(s) (!protecaomoedas)");
      tipTxt = tr("Aos -100 consome 1 carga e reseta para 0 (sem proteção seria " + lc.banDays + "d).", "Al llegar a -100 consume 1 carga y resetea a 0 (sin escudo serían " + lc.banDays + "d).");
    } else {
      const reasons = [];
      const pr = lc.protections || {};
      if (pr.wrOk) reasons.push("WR " + lc.simWr + "% ≥ 45%");
      if (pr.ratingOk && lc.sim && lc.sim.recentAvgRating != null) reasons.push("Rating " + lc.sim.recentAvgRating.toFixed(1) + " ≥ 6.8");
      if (pr.maxEloOk) reasons.push("Máx 14d " + lc.maxElo + " ≥ 250");
      if (pr.unfairOk) reasons.push(tr("Azar ", "Mala suerte ") + lc.sim.unfairCount + "/6");
      if (pr.contribOk) reasons.push(tr("Contrib ", "Contrib ") + lc.sim.contributionGames + "/6");
      const summaryTag = reasons.length ? (" · " + reasons[0]) : "";
      pillTxt = tr("🟢 Não seria banido", "🟢 No sería baneado") + summaryTag;
      tipTxt = tr("Histórico atual protege contra ban aos -100 ELO.", "Tu historial actual protege contra ban en -100 ELO.");
    }

    const gapTxt = lc.eloGap > 0
      ? tr("Previsão aos " + lc.threshold + " ELO · Faltam " + lc.eloGap + " ELO", "Previsión en " + lc.threshold + " ELO · Faltan " + lc.eloGap + " ELO")
      : tr("Atingiu limite " + lc.threshold + " ELO", "Alcanzó límite " + lc.threshold + " ELO");

    const pr = lc.protections || {};
    const real = lc.real || {};
    const wrCls = pr.wrOk ? "ok" : "bad";
    const rtVal = real.recentAvgRating != null ? (real.recentAvgRating.toFixed(1) + " / 10") : "—";
    const rtCls = pr.ratingOk ? "ok" : (real.recentAvgRating != null && real.recentAvgRating >= 6.0 ? "warn" : "bad");
    const lossesVal = (real.losses || 0) + "/" + (real.recentGames || 0) + " " + tr("derrotas", "derrotas");
    const lossesCls = (real.losses || 0) >= 4 ? "bad" : "ok";

    return '<div class="' + cardCls + '">' +
      '<div class="lowelo-summary" data-lowelo-toggle="1" title="' + escHtml(tr("Clica para expandir ou recolher", "Haz clic para expandir o contraer")) + '">' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '<span class="hub-card-hdr" style="margin-bottom:0;">🛡️ Check Low-ELO (' + lc.threshold + ')</span>' +
          '<span class="sub" style="font-size:11px;">' + escHtml(gapTxt) + '</span>' +
        '</div>' +
        '<span class="palmares-right">' +
          '<span class="' + pillCls + '">' + escHtml(pillTxt) + '</span>' +
          '<span class="palmares-arrow">▾</span>' +
        '</span>' +
      '</div>' +
      '<div class="lowelo-body">' +
        '<div class="lowelo-grid">' +
          '<div class="lowelo-crit"><div class="lowelo-crit-lbl">' + escHtml(tr("Winrate (≥ 45% protege)", "Winrate (≥ 45% protege)")) + '</div><div class="lowelo-crit-val ' + wrCls + '">' + lc.wr + '% ' + (pr.wrOk ? tr("(protege)", "(protege)") : tr("(não protege)", "(no protege)")) + '</div></div>' +
          '<div class="lowelo-crit"><div class="lowelo-crit-lbl">' + escHtml(tr("Rating recente (≥ 6.8)", "Rating reciente (≥ 6.8)")) + '</div><div class="lowelo-crit-val ' + rtCls + '">' + escHtml(rtVal) + ' (' + (real.ratedGames || 0) + '/6)</div></div>' +
          '<div class="lowelo-crit"><div class="lowelo-crit-lbl">' + escHtml(tr("Últimos 6 jogos", "Últimos 6 partidos")) + '</div><div class="lowelo-crit-val ' + lossesCls + '">' + escHtml(lossesVal) + '</div></div>' +
          '<div class="lowelo-crit"><div class="lowelo-crit-lbl">' + escHtml(tr("Escudos (!protecaomoedas)", "Escudos (!protecaomoedas)")) + '</div><div class="lowelo-crit-val">' + (lc.coinCharges || 0) + ' · ' + lc.offenseCount + tr("ª ofensa", "ª ofensa") + '</div></div>' +
        '</div>' +
        '<div class="lowelo-reasons">' +
          '<span class="lowelo-tag">📅 ' + escHtml(tr("Máx. 14d: ", "Máx. 14d: ")) + lc.maxElo + ' ELO ' + (pr.maxEloOk ? "(≥ 250 ✓)" : "(< 250)") + '</span>' +
          '<span class="lowelo-tag">🎯 ' + escHtml(tr("Contribuições: ", "Contribuciones: ")) + (real.contributionGames || 0) + '/6 ' + (pr.contribOk ? "(≥ 3 ✓)" : "(< 3)") + '</span>' +
          '<span class="lowelo-tag">⚖️ ' + escHtml(tr("Jogos azar: ", "Mala suerte: ")) + (real.unfairCount || 0) + '/6 ' + (pr.unfairOk ? "(≥ 2 ✓)" : "(< 2)") + '</span>' +
          '<span class="lowelo-tag tip">' + escHtml(tipTxt) + '</span>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function getPlayerPreferredPosition(p) {
    const games = Math.max(0, Number(p && p.games) || 0);
    if (games < 3) return { label: "—", sub: tr("Poucos jogos", "Pocos partidos") };
    const gkGames = Math.max(0, Number(p && p.gkGames) || 0);
    const goals = Math.max(0, Number(p && p.goals) || 0);
    const assists = Math.max(0, Number(p && p.assists) || 0);
    const interceptions = Math.max(0, Number(p && p.interceptions) || 0);
    const gkRate = gkGames / games;
    const gpg = goals / games;
    const apg = assists / games;
    const ipg = interceptions / games;
    if (gkRate >= 0.50) return { label: tr("🧤 GR", "🧤 POR"), sub: gkGames + "/" + games + tr("j GR", "p POR") };
    if (gkRate >= 0.35 && (gpg >= 0.45 || apg >= 0.30)) {
      return { label: "🔄 Flex", sub: gkGames + tr("j GR · ", "p POR · ") + (gpg + apg).toFixed(1) + tr(" G+A/j", " G+A/p") };
    }
    if (gpg >= 0.70 && gpg > apg * 1.4) return { label: tr("🎯 Pivot", "🎯 Pívot"), sub: gpg.toFixed(2) + tr(" G/j", " G/p") };
    if (ipg >= gpg * 1.3 && ipg >= 0.8) return { label: tr("🛡️ Fixo", "🛡️ Cierre"), sub: ipg.toFixed(2) + tr(" IN/j", " IN/p") };
    if (apg >= gpg * 0.75 || (gpg >= 0.35 && ipg >= 0.6)) {
      return { label: "⚡ Ala", sub: gpg.toFixed(2) + "G · " + apg.toFixed(2) + tr("A/j", "A/p") };
    }
    return { label: "🔄 Flex", sub: (gpg + apg).toFixed(2) + tr(" G+A/j", " G+A/p") };
  }

  async function loadProfile(name, silent) {
    const q = String(name || "").trim();
    if (!q) return;
    if (!silent) {
      hubProfileContent.innerHTML = '<div class="hub-empty">' + tr('A procurar perfil de "' + escHtml(q) + '"…', 'Buscando perfil de "' + escHtml(q) + '"…') + '</div>';
    }
    const currentNick = String((await api.getPlayerNick()) || "").trim();
    const res = await api.fetchHubProfile(q, currentNick || myProfileNick || "");
    if (!res || !res.ok || !res.data || !res.data.found) {
      hubProfileContent.innerHTML = '<div class="hub-empty">' + tr('Jogador "' + escHtml(q) + '" não encontrado na base de dados.', 'Jugador "' + escHtml(q) + '" no encontrado en la base de datos.') + '</div>';
      return;
    }
    const d = res.data;
    const p = d.player;
    if (currentNick && String(p.name || "").trim().toLowerCase() === currentNick.toLowerCase()) {
      myProfileData = d;
      myProfileNick = currentNick;
      lastMyProfileFetchAt = Date.now();
      updateQuickVipSection();
    }

    const rankTier = getRankTierInfo(p.elo);
    const perks = [];
    if (p.vip && p.vip.active) {
      const expTxt = p.vip.expiresAt ? (tr("até ", "hasta ") + new Date(p.vip.expiresAt).toLocaleDateString(dl())) : "permanente";
      perks.push("💎 VIP (" + expTxt + ")");
    }
    if (p.perks && p.perks.eloBoostUntil > Date.now()) perks.push(tr("⚡ Boost ELO ativo", "⚡ Boost ELO activo"));
    if (p.perks && p.perks.cutCredits > 0) perks.push("✂️ " + p.perks.cutCredits + "× Cut");
    if (p.perks && p.perks.lowEloCharges > 0) perks.push(tr("🛡️ " + p.perks.lowEloCharges + "× Proteção Low ELO", "🛡️ " + p.perks.lowEloCharges + "× Protección Low ELO"));
    if (p.perks && p.perks.avatarUntil > Date.now()) perks.push(tr("🎭 Avatar ativo", "🎭 Avatar activo"));

    const avatarSym = (p.vip && p.vip.avatar) ? p.vip.avatar : rankTier.emoji;
    const isVipProfile = !!(p.vip && p.vip.active);
    let vipRgb = "56, 189, 248";
    if (isVipProfile && p.vip && p.vip.color) {
      let cStr = String(p.vip.color).trim().toLowerCase();
      if (cStr.startsWith("0x")) cStr = cStr.slice(2);
      else if (cStr.startsWith("#")) cStr = cStr.slice(1);
      if (/^[0-9a-f]{6}$/.test(cStr)) {
        const cn = parseInt(cStr, 16);
        vipRgb = ((cn >> 16) & 255) + ", " + ((cn >> 8) & 255) + ", " + (cn & 255);
      }
    }
    const totalGames = Math.max(0, Number(p.games) || 0);
    const winsN = Math.max(0, Number(p.wins) || 0);
    const lossesN = Math.max(0, Number(p.losses) || 0);
    const wdSum = winsN + lossesN;
    const winPctBar = wdSum > 0 ? ((winsN / wdSum) * 100).toFixed(1) : "0";
    const lossPctBar = wdSum > 0 ? Math.max(0, 100 - Number(winPctBar)).toFixed(1) : "0";

    const gaSum = Math.max(1, (p.goals || 0) + (p.assists || 0));
    const goalSharePct = Math.round(((p.goals || 0) / gaSum) * 100);
    const gaPerGame = totalGames > 0 ? (((p.goals || 0) + (p.assists || 0)) / totalGames).toFixed(2) : "0.00";

    const defSum = Math.max(1, (p.saves || 0) + (p.interceptions || 0));
    const defSharePct = Math.round(((p.saves || 0) / defSum) * 100);
    const passVal = p.passPct != null ? Math.min(100, Math.max(0, Number(p.passPct))) : 0;
    const otRate = p.ot > 0 ? Math.round((p.otw / p.ot) * 100) + "%" : "—";
    const pkRate = p.pk > 0 ? Math.round((p.pkw / p.pk) * 100) + "%" : "—";
    const mvpRate = totalGames > 0 ? ((p.mvp / totalGames) * 100).toFixed(1) + "%" : "0%";

    const duosHtml = (d.topDuos || []).length
      ? d.topDuos.map((x, idx) => {
          const rCls = idx < 3 ? (" top" + (idx + 1)) : "";
          return '<div class="mini-row interactive">' +
            '<span class="mini-row-left">' +
              '<span class="mini-rank-num' + rCls + '">#' + (idx + 1) + '</span>' +
              '<button type="button" class="mini-link-btn profile-jump-btn" data-nick="' + escHtml(x.partner) + '" title="' + tr("Ver perfil de ", "Ver perfil de ") + escHtml(x.partner) + '">' + escHtml(x.partner) + '</button>' +
              '<span class="sub">(' + x.games + tr("j)", "p)") + '</span>' +
            '</span>' +
            '<span class="mini-row-right"><span class="win">' + x.wr + '% WR</span></span>' +
          '</div>';
        }).join("")
      : '<div class="sub">' + tr("Sem duplas com mínimo de jogos ainda.", "Sin dúos con el mínimo de partidos aún.") + '</div>';

    const rivalsHtml = (d.topRivals || []).length
      ? d.topRivals.map((x, idx) => {
          const rCls = idx < 3 ? (" top" + (idx + 1)) : "";
          return '<div class="mini-row interactive">' +
            '<span class="mini-row-left">' +
              '<span class="mini-rank-num' + rCls + '">#' + (idx + 1) + '</span>' +
              '<button type="button" class="mini-link-btn profile-jump-btn" data-nick="' + escHtml(x.opponent) + '" title="' + tr("Ver perfil de ", "Ver perfil de ") + escHtml(x.opponent) + '">' + escHtml(x.opponent) + '</button>' +
              '<span class="sub">(' + x.games + tr("j)", "p)") + '</span>' +
            '</span>' +
            '<span class="mini-row-right">' +
              '<span><span class="win">' + x.myWins + 'V</span>-<span class="loss">' + x.oppWins + 'D</span></span>' +
              '<button type="button" class="mini-vs-btn h2h-vs-btn" data-a="' + escHtml(p.name) + '" data-b="' + escHtml(x.opponent) + '" title="Comparar H2H">VS</button>' +
            '</span>' +
          '</div>';
        }).join("")
      : '<div class="sub">' + tr("Sem rivais com mínimo de jogos ainda.", "Sin rivales con el mínimo de partidos aún.") + '</div>';

    const recentHtml = (d.recentMatches || []).length
      ? d.recentMatches.slice(0, 5).map((m) => {
          const dt = m.eloDelta >= 0 ? ("+" + m.eloDelta) : String(m.eloDelta);
          const teamDot = m.team === "red" ? "🔴" : "🔵";
          const mySc = m.team === "blue" ? m.scoreBlue : m.scoreRed;
          const oppSc = m.team === "blue" ? m.scoreRed : m.scoreBlue;
          const rtNum = (m.rating != null && Number.isFinite(Number(m.rating))) ? Number(m.rating) : null;
          const rtCls = rtNum === null ? "" : (rtNum >= 7.5 ? "high" : (rtNum < 5.5 ? "low" : "mid"));
          const rtHtml = rtNum !== null
            ? '<span class="match-rating-pill ' + rtCls + '" title="' + escHtml(tr("Rating na partida", "Rating del partido")) + '">★ ' + rtNum.toFixed(1) + '</span>'
            : "";
          return '<div class="mini-row">' +
            '<span class="mini-row-left">' +
              '<span class="match-badge ' + (m.won ? "w" : "l") + '">' + (m.won ? tr("VITÓRIA", "VICTORIA") : "DERROTA") + '</span>' +
              '<span>' + teamDot + ' <strong>' + mySc + ' - ' + oppSc + '</strong></span>' +
              (m.at ? '<span class="sub">' + escHtml(formatShortMatchTime(m.at)) + '</span>' : '') +
            '</span>' +
            '<span class="mini-row-right">' +
              rtHtml +
              '<span class="elo-delta-pill ' + (m.eloDelta >= 0 ? "pos" : "neg") + '">' + dt + ' ELO</span>' +
            '</span>' +
          '</div>';
        }).join("")
      : '<div class="sub">' + tr("Sem jogos 3v3 recentes registados.", "Sin partidos 3v3 recientes registrados.") + '</div>';

    const prefPos = getPlayerPreferredPosition(p);
    hubProfileContent.innerHTML =
      '<div class="profile-hero' + (isVipProfile ? ' is-vip" style="--vip-rgb:' + vipRgb + ';"' : '"') + '>' +
        '<div class="profile-identity">' +
          '<div class="profile-avatar-tile">' + escHtml(avatarSym) + '</div>' +
          '<div style="min-width:0;">' +
            '<div class="profile-name-row">' +
              '<h2>' + (isVipProfile ? '💎 ' : '') + escHtml(p.name) + '</h2>' +
              '<span class="role-pill tier-pill">' + escHtml(rankTier.emoji + " " + rankTier.name) + '</span>' +
              '<span class="role-pill rank-pos">Top #' + p.rank + '</span>' +
              '<span class="role-pill ' + escHtml(p.role) + '">' + escHtml(p.role) + '</span>' +
            '</div>' +
            '<div class="profile-meta-line">⚽ ' + totalGames + ' ' + tr("jogos", "partidos") + ' · 📅 ' + p.gamesToday + ' ' + tr("hoje", "hoy") + ' · 🎯 ' + (p.passPct != null ? p.passPct + '% ' + tr("passe", "pase") : tr("Passe —", "Pase —")) + '</div>' +
            (perks.length ? '<div class="profile-badges-row">' + perks.map((pk) => '<span class="perk-pill">' + escHtml(pk) + '</span>').join("") + '</div>' : '') +
          '</div>' +
        '</div>' +
        '<div class="profile-kpis">' +
          '<div class="kpi-box"><span class="lbl">ELO</span><span class="val">' + p.elo + '</span><span class="subval">' + escHtml(rankTier.name) + '</span></div>' +
          '<div class="kpi-box kpi-wr"><span class="lbl">Winrate</span><span class="val green">' + p.wr + '%</span><span class="subval">' + winsN + 'V · ' + lossesN + 'D</span></div>' +
          '<div class="kpi-box kpi-rt"><span class="lbl">' + tr("Rating Médio", "Rating Medio") + '</span><span class="val gold">' + (p.avgRating != null ? "★ " + p.avgRating.toFixed(1) : "—") + '</span><span class="subval">' + (p.ratedGames || 0) + ' ' + tr("avaliados", "valorados") + '</span></div>' +
          '<div class="kpi-box kpi-pos"><span class="lbl">POS</span><span class="val purple">' + escHtml(prefPos.label) + '</span><span class="subval">' + escHtml(prefPos.sub) + '</span></div>' +
          '<div class="kpi-box kpi-coins"><span class="lbl">Saldo</span><span class="val gold">' + Number(p.coins || 0).toLocaleString(dl()) + ' 🪙</span><span class="subval">' + tr("Moedas", "Monedas") + '</span></div>' +
        '</div>' +
      '</div>' +
      buildProfileLowEloHtml(d) +
      '<div class="profile-insights-row">' +
        buildEloSparklineHtml(p.elo, d.eloHistory) +
        buildProfileMedalsHtml(p, d) +
      '</div>' +
      buildProfilePalmaresHtml(d) +
      '<div class="stat-grid-4">' +
        '<div class="stat-feat-card">' +
          '<div class="stat-feat-top"><span class="lbl">' + tr("🏟️ Registo (V/D)", "🏟️ Registro (V/D)") + '</span><span class="sub">' + totalGames + ' ' + tr("jogos", "partidos") + '</span></div>' +
          '<div class="val">' + winsN + 'V · ' + lossesN + 'D</div>' +
          '<div class="stat-bar-track"><div class="bar-seg-win" style="width:' + winPctBar + '%;"></div><div class="bar-seg-loss" style="width:' + lossPctBar + '%;"></div></div>' +
        '</div>' +
        '<div class="stat-feat-card">' +
          '<div class="stat-feat-top"><span class="lbl">⚽ Ataque</span><span class="sub">' + gaPerGame + ' ' + tr("G+A/j", "G+A/p") + '</span></div>' +
          '<div class="val">' + p.goals + 'G · ' + p.assists + 'A</div>' +
          '<div class="stat-bar-track"><div class="bar-seg-goal" style="width:' + goalSharePct + '%;"></div><div class="bar-seg-assist" style="width:' + (100 - goalSharePct) + '%;"></div></div>' +
        '</div>' +
        '<div class="stat-feat-card">' +
          '<div class="stat-feat-top"><span class="lbl">' + tr("🧤 Defesa &amp; GR", "🧤 Defensa &amp; POR") + '</span><span class="sub">' + p.cs + ' CS · ' + (p.gkGames || 0) + tr("j GR", "p POR") + '</span></div>' +
          '<div class="val">' + p.saves + ' DEF · ' + p.interceptions + ' IN</div>' +
          '<div class="stat-bar-track"><div class="bar-seg-def" style="width:' + defSharePct + '%;"></div><div class="bar-seg-int" style="width:' + (100 - defSharePct) + '%;"></div></div>' +
        '</div>' +
        '<div class="stat-feat-card">' +
          '<div class="stat-feat-top"><span class="lbl">' + tr("🎯 Eficácia Passe", "🎯 Eficacia Pase") + '</span><span class="sub">' + tr("Precisão global", "Precisión global") + '</span></div>' +
          '<div class="val">' + (p.passPct != null ? passVal + '%' : '—') + '</div>' +
          '<div class="stat-bar-track"><div class="bar-seg-pass" style="width:' + passVal + '%;"></div></div>' +
        '</div>' +
      '</div>' +
      '<div class="stat-mini-strip">' +
        '<div class="stat-mini-card"><span class="lbl">🏅 MVPs</span><span class="val">' + p.mvp + ' <span style="color:#8b949e;font-size:11px;">(' + mvpRate + ')</span></span></div>' +
        '<div class="stat-mini-card"><span class="lbl">' + tr("⏱️ Prolongamentos", "⏱️ Prórrogas") + '</span><span class="val">' + p.otw + '/' + p.ot + ' <span style="color:#8b949e;font-size:11px;">(' + otRate + ')</span></span></div>' +
        '<div class="stat-mini-card"><span class="lbl">' + tr("🎯 Penáltis", "🎯 Penaltis") + '</span><span class="val">' + p.pkw + '/' + p.pk + ' <span style="color:#8b949e;font-size:11px;">(' + pkRate + ')</span></span></div>' +
        '<div class="stat-mini-card"><span class="lbl">' + tr("❌ Autogolos", "❌ Autogoles") + '</span><span class="val">' + p.ownGoals + ' AG</span></div>' +
      '</div>' +
      '<div class="profile-three-col">' +
        '<div class="hub-card"><div class="hub-card-hdr">' + tr("🤝 Melhores Duplas", "🤝 Mejores Dúos") + '</div><div class="mini-list">' + duosHtml + '</div></div>' +
        '<div class="hub-card"><div class="hub-card-hdr">' + tr("⚔️ Maiores Rivais", "⚔️ Mayores Rivales") + '</div><div class="mini-list">' + rivalsHtml + '</div></div>' +
        '<div class="hub-card"><div class="hub-card-hdr">🕒 Últimos 3v3 Ranked</div><div class="mini-list">' + recentHtml + '</div></div>' +
      '</div>';

    hubProfileContent.querySelectorAll(".profile-jump-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-nick");
        if (!target) return;
        hubProfileInput.value = target;
        loadProfile(target);
      });
    });
    hubProfileContent.querySelectorAll(".h2h-vs-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        h2hManuallyEdited = true;
        runH2hComparison(btn.getAttribute("data-a"), btn.getAttribute("data-b"), false);
      });
    });

    const palToggle = hubProfileContent.querySelector("[data-palmares-toggle]");
    if (palToggle) {
      palToggle.addEventListener("click", () => {
        const card = palToggle.closest(".palmares-card");
        if (card) card.classList.toggle("is-collapsed");
      });
    }
    const lowEloToggle = hubProfileContent.querySelector("[data-lowelo-toggle]");
    if (lowEloToggle) {
      lowEloToggle.addEventListener("click", () => {
        const card = lowEloToggle.closest(".lowelo-card");
        if (card) card.classList.toggle("is-collapsed");
      });
    }

    if (hubH2hQuick) {
      const chips = [];
      if (currentNick && p.name.toLowerCase() !== currentNick.toLowerCase()) {
        chips.push({ a: currentNick, b: p.name, label: "⚔️ " + currentNick + " vs " + p.name });
      }
      (d.topRivals || []).slice(0, 3).forEach((rv) => {
        if (!chips.some((c) => c.b.toLowerCase() === rv.opponent.toLowerCase())) {
          chips.push({ a: p.name, b: rv.opponent, label: "vs " + rv.opponent });
        }
      });
      hubH2hQuick.innerHTML = chips.map((c) =>
        '<button type="button" class="h2h-chip" data-a="' + escHtml(c.a) + '" data-b="' + escHtml(c.b) + '">' + escHtml(c.label) + '</button>'
      ).join("");
      hubH2hQuick.querySelectorAll(".h2h-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          h2hManuallyEdited = true;
          runH2hComparison(chip.getAttribute("data-a"), chip.getAttribute("data-b"), false);
        });
      });
    }

    if (!h2hManuallyEdited && document.activeElement !== hubH2hA && document.activeElement !== hubH2hB) {
      let autoA = "";
      let autoB = "";
      if (currentNick && p.name.toLowerCase() !== currentNick.toLowerCase()) {
        autoA = currentNick;
        autoB = p.name;
      } else if (d.topRivals && d.topRivals.length) {
        autoA = p.name;
        autoB = d.topRivals[0].opponent;
      }
      if (autoA && autoB) {
        const pairKey = autoA.toLowerCase() + "|" + autoB.toLowerCase();
        if (!silent || pairKey !== lastH2hPairKey) {
          runH2hComparison(autoA, autoB, true);
        }
      }
    }
  }

  function getRankTierInfo(elo) {
    const e = Number(elo) || 0;
    if (e > 1000) return { name: "GOAT", emoji: "🐐" };
    if (e > 800) return { name: tr("Super-Estrela", "Superestrella"), emoji: "🌟" };
    if (e > 600) return { name: tr("Estrela", "Estrella"), emoji: "⭐" };
    if (e > 500) return { name: tr("Campeão", "Campeón"), emoji: "🏆" };
    if (e > 400) return { name: tr("Craque", "Crack"), emoji: "👑" };
    if (e > 300) return { name: tr("Lenda", "Leyenda"), emoji: "💲" };
    if (e > 250) return { name: "Experto", emoji: "👌" };
    if (e > 200) return { name: tr("Revelação", "Revelación"), emoji: "💪" };
    if (e > 150) return { name: "Veterano", emoji: "👽" };
    if (e > 120) return { name: tr("Imparável", "Imparable"), emoji: "👿" };
    if (e > 90) return { name: tr("Profissional", "Profesional"), emoji: "⚽" };
    if (e > 70) return { name: "Aprendiz", emoji: "😎" };
    if (e > 50) return { name: "Principiante", emoji: "🏅" };
    return { name: tr("Iniciante", "Novato"), emoji: "🔰" };
  }

  function formatShortMatchTime(ts) {
    const d = new Date(Number(ts));
    if (!Number.isFinite(d.getTime())) return "";
    const now = new Date();
    if (d.toDateString() === now.toDateString()) {
      return d.toLocaleTimeString(dl(), { hour: "2-digit", minute: "2-digit" });
    }
    return String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0");
  }

  async function runH2hComparison(aRaw, bRaw, silent) {
    const a = String(aRaw || "").trim();
    const b = String(bRaw || "").trim();
    if (a) hubH2hA.value = a;
    if (b) hubH2hB.value = b;
    if (!a || !b) {
      hubH2hResult.innerHTML = '<div class="sub">' + tr("Escreve os dois nicks para comparar.", "Escribe ambos nicks para comparar.") + '</div>';
      return;
    }
    if (!silent) {
      hubH2hResult.innerHTML = '<div class="sub">' + tr("A comparar…", "Comparando…") + '</div>';
    }
    const res = await api.fetchHubH2H(a, b);
    if (!res || !res.ok || !res.data || !res.data.found) {
      if (!silent) {
        hubH2hResult.innerHTML = '<div class="sub">' + tr("Um ou ambos os jogadores não foram encontrados.", "No se encontró a uno o ambos jugadores.") + '</div>';
      }
      return;
    }
    lastH2hPairKey = a.toLowerCase() + "|" + b.toLowerCase();
    const { a: pA, b: pB, vs, duo } = res.data;
    const vsTxt = vs ? (pA.name + " " + vs.aWins + " — " + vs.bWins + " " + pB.name + " (" + vs.games + (vs.games === 1 ? tr(" jogo contra)", " partido en contra)") : tr(" jogos contra)", " partidos en contra)"))) : tr("Sem confrontos suficientes registados", "Sin suficientes enfrentamientos registrados");
    const duoTxt = duo ? (tr("Juntos em equipa: ", "Juntos en equipo: ") + duo.games + (duo.games === 1 ? tr(" jogo", " partido") : tr(" jogos", " partidos")) + " · " + duo.wr + "% WR") : tr("Sem jogos juntos registados", "Sin partidos juntos registrados");
    const vsTotal = vs ? Math.max(1, (vs.aWins || 0) + (vs.bWins || 0)) : 2;
    const vsPctA = vs && (vs.aWins + vs.bWins > 0) ? Math.round((vs.aWins / vsTotal) * 100) : 50;
    const cmpCls = (x, y) => (Number(x) > Number(y) ? ' class="h2h-win-cell"' : '');
    const gA = Math.max(1, Number(pA.games) || 0);
    const gB = Math.max(1, Number(pB.games) || 0);
    const rtA = pA.avgRating != null ? pA.avgRating : -1;
    const rtB = pB.avgRating != null ? pB.avgRating : -1;
    const gpgA = (Number(pA.goals) || 0) / gA;
    const gpgB = (Number(pB.goals) || 0) / gB;
    const apgA = (Number(pA.assists) || 0) / gA;
    const apgB = (Number(pB.assists) || 0) / gB;
    const dpgA = ((Number(pA.saves) || 0) + (Number(pA.interceptions) || 0)) / gA;
    const dpgB = ((Number(pB.saves) || 0) + (Number(pB.interceptions) || 0)) / gB;
    const gkA = Number(pA.gkGames) || 0;
    const gkB = Number(pB.gkGames) || 0;
    const csA = Number(pA.cs) || 0;
    const csB = Number(pB.cs) || 0;
    const csPctA = gkA > 0 ? (csA / gkA) * 100 : -1;
    const csPctB = gkB > 0 ? (csB / gkB) * 100 : -1;

    hubH2hResult.innerHTML =
      '<div class="h2h-banner"><span>⚔️ ' + escHtml(vsTxt) + '</span><span style="color:#4ade80;">🤝 ' + escHtml(duoTxt) + '</span></div>' +
      (vs && (vs.aWins + vs.bWins > 0)
        ? '<div class="h2h-tug-bar"><div class="h2h-tug-a" style="width:' + vsPctA + '%;"></div><div class="h2h-tug-b" style="width:' + (100 - vsPctA) + '%;"></div></div>'
        : '') +
      '<table class="hub-table"><thead><tr><th>Stat</th><th>' + escHtml(pA.name) + '</th><th>' + escHtml(pB.name) + '</th></tr></thead><tbody>' +
        '<tr><td>' + tr("ELO Atual", "ELO Actual") + '</td><td' + cmpCls(pA.elo, pB.elo) + '>' + pA.elo + ' (#' + pA.rank + ')</td><td' + cmpCls(pB.elo, pA.elo) + '>' + pB.elo + ' (#' + pB.rank + ')</td></tr>' +
        '<tr><td>Win Rate</td><td' + cmpCls(pA.wr, pB.wr) + '>' + pA.wr + '% (' + pA.games + tr("j)", "p)") + '</td><td' + cmpCls(pB.wr, pA.wr) + '>' + pB.wr + '% (' + pB.games + tr("j)", "p)") + '</td></tr>' +
        '<tr><td>' + tr("Rating Médio", "Rating Medio") + '</td><td' + cmpCls(rtA, rtB) + '>' + (pA.avgRating != null ? pA.avgRating.toFixed(1) + '/10' : '—') + '</td><td' + cmpCls(rtB, rtA) + '>' + (pB.avgRating != null ? pB.avgRating.toFixed(1) + '/10' : '—') + '</td></tr>' +
        '<tr><td>' + tr("Golos / Jogo", "Goles / Partido") + '</td><td' + cmpCls(gpgA, gpgB) + '>' + gpgA.toFixed(2) + '</td><td' + cmpCls(gpgB, gpgA) + '>' + gpgB.toFixed(2) + '</td></tr>' +
        '<tr><td>' + tr("Assists / Jogo", "Asist. / Partido") + '</td><td' + cmpCls(apgA, apgB) + '>' + apgA.toFixed(2) + '</td><td' + cmpCls(apgB, apgA) + '>' + apgB.toFixed(2) + '</td></tr>' +
        '<tr><td>' + tr("Def + In / Jogo", "Par + In / Partido") + '</td><td' + cmpCls(dpgA, dpgB) + '>' + dpgA.toFixed(2) + '</td><td' + cmpCls(dpgB, dpgA) + '>' + dpgB.toFixed(2) + '</td></tr>' +
        '<tr><td>' + tr("CS % (GR)", "CS % (POR)") + '</td><td' + cmpCls(csPctA, csPctB) + '>' + (gkA > 0 ? csPctA.toFixed(1) + '% (' + csA + '/' + gkA + ')' : '—') + '</td><td' + cmpCls(csPctB, csPctA) + '>' + (gkB > 0 ? csPctB.toFixed(1) + '% (' + csB + '/' + gkB + ')' : '—') + '</td></tr>' +
        '<tr><td>MVPs</td><td' + cmpCls(pA.mvp, pB.mvp) + '>' + pA.mvp + '</td><td' + cmpCls(pB.mvp, pA.mvp) + '>' + pB.mvp + '</td></tr>' +
      '</tbody></table>';
  }

  const suggestQueryCache = new Map();
  function attachNickAutocomplete(inputEl, opts) {
    if (!inputEl || !api.fetchHubSuggest) return;
    const cfg = opts || {};
    let wrapEl = inputEl.parentElement;
    if (!wrapEl || (!wrapEl.classList.contains("search-input-wrap") && !wrapEl.classList.contains("ft-suggest-wrap"))) {
      wrapEl = document.createElement("div");
      wrapEl.className = "ft-suggest-wrap";
      inputEl.parentNode.insertBefore(wrapEl, inputEl);
      wrapEl.appendChild(inputEl);
    }
    const menuEl = document.createElement("div");
    menuEl.className = "ft-suggest-menu hidden" + (cfg.dropUp ? " is-drop-up" : "");
    wrapEl.appendChild(menuEl);

    let items = [];
    let activeIdx = -1;
    let debounceTimer = null;
    let reqSeq = 0;

    function closeMenu() {
      items = [];
      activeIdx = -1;
      menuEl.classList.add("hidden");
      menuEl.innerHTML = "";
    }

    function updateHighlight() {
      menuEl.querySelectorAll(".ft-suggest-item").forEach((btn, i) => {
        btn.classList.toggle("is-active", i === activeIdx);
      });
    }

    function selectItem(idx) {
      const it = items[idx];
      if (!it) return;
      closeMenu();
      inputEl.value = it.name;
      if (typeof cfg.onSelect === "function") cfg.onSelect(it);
    }

    function renderMenu(q, results) {
      items = Array.isArray(results) ? results : [];
      activeIdx = -1;
      if (!items.length) {
        closeMenu();
        return;
      }
      const hdrHtml = '<div class="ft-suggest-hdr">🔍 ' + tr("Sugestões para", "Sugerencias para") + ' "' + escHtml(q) + '"</div>';
      const rowsHtml = items.map((p, idx) => {
        const vipBadge = p.vip ? '<span class="ft-suggest-vip">💎 VIP</span>' : "";
        const rLow = String(p.role || "").toLowerCase();
        const roleBadge = (rLow && rLow !== "player" && rLow !== "vip")
          ? '<span class="ft-suggest-role">' + escHtml(rLow.toUpperCase()) + '</span>'
          : "";
        return '<button type="button" class="ft-suggest-item" data-suggest-idx="' + idx + '">' +
          '<span class="ft-suggest-name"><span>' + escHtml(p.name) + '</span>' + vipBadge + roleBadge + '</span>' +
          '<span class="ft-suggest-meta">ELO ' + Number(p.elo || 0) + ' · ' + Number(p.games || 0) + (tr("j", "p")) + (p.rank ? (" · #" + p.rank) : "") + '</span>' +
        '</button>';
      }).join("");
      menuEl.innerHTML = hdrHtml + rowsHtml;
      menuEl.classList.remove("hidden");

      menuEl.querySelectorAll(".ft-suggest-item").forEach((btn) => {
        btn.addEventListener("mousedown", (e) => {
          e.preventDefault();
          selectItem(Number(btn.getAttribute("data-suggest-idx")));
        });
      });
    }

    async function runQuery(raw) {
      const q = String(raw || "").trim();
      if (q.length < 2 || (typeof cfg.skipWhen === "function" && cfg.skipWhen(q))) {
        closeMenu();
        return;
      }
      const mySeq = ++reqSeq;
      const cacheKey = q.toLowerCase();
      const cached = suggestQueryCache.get(cacheKey);
      if (cached && (Date.now() - cached.at) < 25000) {
        if (mySeq === reqSeq && document.activeElement === inputEl) {
          renderMenu(q, cached.results);
        }
        return;
      }
      const res = await api.fetchHubSuggest(q, 8);
      if (mySeq !== reqSeq || document.activeElement !== inputEl) return;
      if (res && res.ok && res.data && res.data.ok && Array.isArray(res.data.results)) {
        suggestQueryCache.set(cacheKey, { at: Date.now(), results: res.data.results });
        renderMenu(q, res.data.results);
      } else {
        closeMenu();
      }
    }

    inputEl.addEventListener("input", () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      const val = inputEl.value.trim();
      if (val.length < 2 || (typeof cfg.skipWhen === "function" && cfg.skipWhen(val))) {
        closeMenu();
        return;
      }
      debounceTimer = setTimeout(() => runQuery(val), 170);
    });

    inputEl.addEventListener("keydown", (e) => {
      if (menuEl.classList.contains("hidden") || !items.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % items.length;
        updateHighlight();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIdx = activeIdx <= 0 ? (items.length - 1) : (activeIdx - 1);
        updateHighlight();
      } else if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeMenu();
      } else if (e.key === "Enter") {
        if (activeIdx >= 0 && activeIdx < items.length) {
          e.preventDefault();
          e.stopPropagation();
          selectItem(activeIdx);
        } else {
          closeMenu();
        }
      }
    }, true);

    inputEl.addEventListener("blur", () => {
      setTimeout(() => {
        if (!wrapEl.contains(document.activeElement)) closeMenu();
      }, 130);
    });
  }

  attachNickAutocomplete(hubProfileInput, {
    onSelect: (it) => {
      hubProfileInput.value = it.name;
      loadProfile(it.name);
    }
  });
  attachNickAutocomplete(hubH2hA, {
    dropUp: true,
    onSelect: (it) => {
      h2hManuallyEdited = true;
      hubH2hA.value = it.name;
    }
  });
  attachNickAutocomplete(hubH2hB, {
    dropUp: true,
    onSelect: (it) => {
      h2hManuallyEdited = true;
      hubH2hB.value = it.name;
    }
  });

  btnHubProfileSearch.addEventListener("click", () => loadProfile(hubProfileInput.value));
  hubProfileInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") loadProfile(hubProfileInput.value);
  });
  btnHubProfileMe.addEventListener("click", async () => {
    const nick = await api.getPlayerNick();
    if (nick) {
      hubProfileInput.value = nick;
      loadProfile(nick);
    } else {
      showToast(tr("Define o teu nick no HaxBall primeiro!", "¡Define tu nick en HaxBall primero!"), true);
    }
  });

  [hubH2hA, hubH2hB].forEach((inp) => {
    if (!inp) return;
    inp.addEventListener("input", () => { h2hManuallyEdited = true; });
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        h2hManuallyEdited = true;
        runH2hComparison(hubH2hA.value, hubH2hB.value, false);
      }
    });
  });

  if (btnHubH2hSwap) {
    btnHubH2hSwap.addEventListener("click", () => {
      h2hManuallyEdited = true;
      runH2hComparison(hubH2hB.value, hubH2hA.value, false);
    });
  }

  btnHubH2hGo.addEventListener("click", () => {
    h2hManuallyEdited = true;
    runH2hComparison(hubH2hA.value, hubH2hB.value, false);
  });

  // TAB 2: RANKINGS
  async function loadRankings(silent) {
    const q = hubRkSearch.value.trim();
    if (!silent) {
      hubRkTableWrap.innerHTML = '<div class="hub-empty">' + tr("A carregar ranking…", "Cargando ranking…") + '</div>';
    }
    const res = await api.fetchHubRankings(activeRkCat, q, 100);
    if (!res || !res.ok || !res.data) {
      hubRkTableWrap.innerHTML = '<div class="hub-empty">' + tr("Sem ligação ao servidor da sala.", "Sin conexión con el servidor de la sala.") + '</div>';
      return;
    }

    const rs = lastStatus && lastStatus.roomStats;
    const seasonGames = rs ? rs.seasonGames : 0;
    const pct = Math.min(100, Math.round((seasonGames / 2000) * 100));
    const palHtml = (res.data.palmares || []).map((s) => {
      const top1 = s.podium && s.podium[0] ? (s.podium[0].name || s.podium[0].nick || "?") : "?";
      return '<span class="perk-pill">🏆 ' + escHtml(s.seasonName || ("Season " + s.seasonNumber)) + ': ' + escHtml(top1) + '</span>';
    }).join(" ");

    hubSeasonBanner.innerHTML =
      '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">' +
        '<div>' +
          '<strong>🏆 ' + escHtml((rs && rs.seasonName) || tr("Season Atual", "Season Actual")) + ' — ' + tr("Meta Prémio (2000 jogos)", "Meta Premio (2000 partidos)") + '</strong>' +
          '<div style="font-size:11.5px; color:#9aa5b4; margin-top:2px;">' +
            tr(
              '💰 Prémio 1.º ELO: <strong style="color:#fbbf24;">💎 20€ VIP</strong> · <strong style="color:#e6edf3;">10€ sem VIP</strong> (ao atingir 2000 jogos 3v3)',
              '💰 Premio 1.º ELO: <strong style="color:#fbbf24;">💎 20€ VIP</strong> · <strong style="color:#e6edf3;">10€ sin VIP</strong> (al alcanzar 2000 partidos 3v3)'
            ) +
          '</div>' +
        '</div>' +
        '<span style="color:#fbbf24; font-weight:800;">' + seasonGames + ' / 2000 (' + pct + '%)</span>' +
      '</div>' +
      '<div class="season-progress-bar"><div class="season-progress-fill" style="width:' + pct + '%;"></div></div>' +
      (palHtml ? '<div class="profile-badges-row">' + palHtml + '</div>' : '');

    const rows = res.data.rows || [];
    if (!rows.length) {
      hubRkTableWrap.innerHTML = '<div class="hub-empty">' + tr("Sem resultados para este filtro.", "Sin resultados para este filtro.") + '</div>';
      return;
    }

    const colJogos = tr("Jogos", "Partidos");
    const colMoedas = tr("Moedas", "Monedas");
    const colSaves = tr("Defesas", "Paradas");
    const colInt = tr("Interceções", "Intercep.");
    const colDefIn = tr("DEF / IN", "PAR / IN");
    const colGk = tr("Jogos GR", "Partidos POR");

    if (activeRkCat === "duos") {
      hubRkTableWrap.innerHTML =
        '<table class="hub-table"><thead><tr><th>#</th><th>' + tr("Dupla", "Dúo") + '</th><th>' + colJogos + '</th><th>' + tr("Vitórias", "Victorias") + '</th><th>Winrate</th></tr></thead><tbody>' +
        rows.map((d, i) => '<tr><td>#' + (i + 1) + '</td><td><strong>' + escHtml(d.aName) + '</strong> + <strong>' + escHtml(d.bName) + '</strong></td><td>' + d.games + '</td><td>' + d.wins + '</td><td style="color:#4ade80;font-weight:700;">' + d.wr + '%</td></tr>').join("") +
        '</tbody></table>';
      return;
    }
    if (activeRkCat === "rivals") {
      hubRkTableWrap.innerHTML =
        '<table class="hub-table"><thead><tr><th>#</th><th>' + tr("Confronto", "Enfrentamiento") + '</th><th>' + colJogos + '</th><th>' + tr("Placar", "Marcador") + '</th></tr></thead><tbody>' +
        rows.map((r, i) => '<tr><td>#' + (i + 1) + '</td><td><strong>' + escHtml(r.aName) + '</strong> vs <strong>' + escHtml(r.bName) + '</strong></td><td>' + r.games + '</td><td>' + r.aWins + ' - ' + r.bWins + '</td></tr>').join("") +
        '</tbody></table>';
      return;
    }

    const RK_COL_DEFS = {
      elo: { hdr: ["ELO", "WR", colJogos, "G / A", colDefIn, "Rating", colMoedas], row: (p) => [
        '<td style="color:#7dd3fc;font-weight:800;">' + p.elo + '</td>',
        '<td style="color:#4ade80;">' + p.wr + '%</td>',
        '<td>' + p.games + '</td>',
        '<td>' + p.goals + ' / ' + p.assists + '</td>',
        '<td>' + p.saves + ' / ' + p.interceptions + '</td>',
        '<td style="color:#fbbf24;">' + (p.avgRating != null ? "★ " + p.avgRating.toFixed(1) : "—") + '</td>',
        '<td>' + p.coins + ' 🪙</td>'
      ] },
      worst: { hdr: ["ELO", "WR", colJogos, "G / A", colDefIn, "Rating", colMoedas], row: (p) => [
        '<td style="color:#f87171;font-weight:800;">' + p.elo + '</td>',
        '<td style="color:#fbbf24;">' + p.wr + '%</td>',
        '<td>' + p.games + '</td>',
        '<td>' + p.goals + ' / ' + p.assists + '</td>',
        '<td>' + p.saves + ' / ' + p.interceptions + '</td>',
        '<td>' + (p.avgRating != null ? "★ " + p.avgRating.toFixed(1) : "—") + '</td>',
        '<td>' + p.coins + ' 🪙</td>'
      ] },
      rating: { hdr: ["Rating", tr("Avaliados", "Valorados"), "ELO", "WR", colJogos, "G / A", "MVPs"], row: (p) => [
        '<td style="color:#fbbf24;font-weight:800;">' + (p.avgRating != null ? "★ " + p.avgRating.toFixed(2) : "—") + '</td>',
        '<td>' + (p.ratedGames || 0) + '</td>',
        '<td style="color:#7dd3fc;">' + p.elo + '</td>',
        '<td style="color:#4ade80;">' + p.wr + '%</td>',
        '<td>' + p.games + '</td>',
        '<td>' + p.goals + ' / ' + p.assists + '</td>',
        '<td>' + p.mvp + '</td>'
      ] },
      goals: { hdr: [tr("Golos", "Goles"), tr("G / Jogo", "G / Partido"), tr("Assists", "Asist."), "ELO", colJogos, "WR", "Rating"], row: (p) => [
        '<td style="color:#4ade80;font-weight:800;">⚽ ' + p.goals + '</td>',
        '<td>' + (p.games > 0 ? (p.goals / p.games).toFixed(2) : "0.00") + '</td>',
        '<td>' + p.assists + '</td>',
        '<td style="color:#7dd3fc;">' + p.elo + '</td>',
        '<td>' + p.games + '</td>',
        '<td>' + p.wr + '%</td>',
        '<td style="color:#fbbf24;">' + (p.avgRating != null ? "★ " + p.avgRating.toFixed(1) : "—") + '</td>'
      ] },
      assists: { hdr: [tr("Assists", "Asist."), tr("A / Jogo", "A / Partido"), tr("Golos", "Goles"), "ELO", colJogos, "WR", "Rating"], row: (p) => [
        '<td style="color:#7dd3fc;font-weight:800;">👟 ' + p.assists + '</td>',
        '<td>' + (p.games > 0 ? (p.assists / p.games).toFixed(2) : "0.00") + '</td>',
        '<td>' + p.goals + '</td>',
        '<td>' + p.elo + '</td>',
        '<td>' + p.games + '</td>',
        '<td style="color:#4ade80;">' + p.wr + '%</td>',
        '<td style="color:#fbbf24;">' + (p.avgRating != null ? "★ " + p.avgRating.toFixed(1) : "—") + '</td>'
      ] },
      saves: { hdr: [colSaves, "Clean Sheets", colGk, colInt, "ELO", "WR", "Rating"], row: (p) => [
        '<td style="color:#7dd3fc;font-weight:800;">🧤 ' + p.saves + '</td>',
        '<td style="color:#4ade80;">' + p.cs + '</td>',
        '<td>' + (p.gkGames || 0) + '</td>',
        '<td>' + p.interceptions + '</td>',
        '<td>' + p.elo + '</td>',
        '<td>' + p.wr + '%</td>',
        '<td style="color:#fbbf24;">' + (p.avgRating != null ? "★ " + p.avgRating.toFixed(1) : "—") + '</td>'
      ] },
      gks: { hdr: [colGk, "Clean Sheets", "CS %", colSaves, "ELO", "WR", "Rating"], row: (p) => {
        const gkN = Number(p.gkGames) || 0;
        const csN = Number(p.cs) || 0;
        const csPct = gkN > 0 ? ((csN / gkN) * 100).toFixed(1) + "%" : "0.0%";
        return [
          '<td style="color:#7dd3fc;font-weight:800;">🥅 ' + gkN + '</td>',
          '<td style="color:#4ade80;font-weight:700;">' + csN + '</td>',
          '<td>' + csPct + '</td>',
          '<td>' + (p.saves || 0) + '</td>',
          '<td>' + p.elo + '</td>',
          '<td>' + p.wr + '%</td>',
          '<td style="color:#fbbf24;">' + (p.avgRating != null ? "★ " + p.avgRating.toFixed(1) : "—") + '</td>'
        ];
      } },
      interceptions: { hdr: [colInt, colSaves, tr("Passe %", "Pase %"), "ELO", colJogos, "WR", "Rating"], row: (p) => [
        '<td style="color:#7dd3fc;font-weight:800;">🧲 ' + p.interceptions + '</td>',
        '<td>' + p.saves + '</td>',
        '<td>' + (p.passPct != null ? p.passPct + "%" : "—") + '</td>',
        '<td>' + p.elo + '</td>',
        '<td>' + p.games + '</td>',
        '<td style="color:#4ade80;">' + p.wr + '%</td>',
        '<td style="color:#fbbf24;">' + (p.avgRating != null ? "★ " + p.avgRating.toFixed(1) : "—") + '</td>'
      ] },
      mvp: { hdr: ["MVPs", "Rating", "ELO", "WR", colJogos, "G / A", colMoedas], row: (p) => [
        '<td style="color:#fbbf24;font-weight:800;">🏅 ' + p.mvp + '</td>',
        '<td>' + (p.avgRating != null ? "★ " + p.avgRating.toFixed(1) : "—") + '</td>',
        '<td style="color:#7dd3fc;">' + p.elo + '</td>',
        '<td style="color:#4ade80;">' + p.wr + '%</td>',
        '<td>' + p.games + '</td>',
        '<td>' + p.goals + ' / ' + p.assists + '</td>',
        '<td>' + p.coins + ' 🪙</td>'
      ] },
      coins: { hdr: [colMoedas, "ELO", "WR", colJogos, "MVPs", "Rating"], row: (p) => [
        '<td style="color:#fbbf24;font-weight:800;">' + p.coins + ' 🪙</td>',
        '<td style="color:#7dd3fc;">' + p.elo + '</td>',
        '<td style="color:#4ade80;">' + p.wr + '%</td>',
        '<td>' + p.games + '</td>',
        '<td>' + p.mvp + '</td>',
        '<td>' + (p.avgRating != null ? "★ " + p.avgRating.toFixed(1) : "—") + '</td>'
      ] },
      today: { hdr: [tr("Jogos Hoje", "Partidos Hoy"), "ELO", "WR", tr("Total Jogos", "Total Partidos"), "G / A", "Rating"], row: (p) => [
        '<td style="color:#4ade80;font-weight:800;">📅 ' + (p.gamesToday || 0) + '</td>',
        '<td style="color:#7dd3fc;">' + p.elo + '</td>',
        '<td>' + p.wr + '%</td>',
        '<td>' + p.games + '</td>',
        '<td>' + p.goals + ' / ' + p.assists + '</td>',
        '<td style="color:#fbbf24;">' + (p.avgRating != null ? "★ " + p.avgRating.toFixed(1) : "—") + '</td>'
      ] },
      pk: { hdr: [tr("Penáltis (V / T)", "Penaltis (V / T)"), "ELO", "WR", colJogos, colSaves, "Rating"], row: (p) => [
        '<td style="color:#7dd3fc;font-weight:800;">🎯 ' + (p.pkw || 0) + ' / ' + (p.pk || 0) + '</td>',
        '<td>' + p.elo + '</td>',
        '<td style="color:#4ade80;">' + p.wr + '%</td>',
        '<td>' + p.games + '</td>',
        '<td>' + p.saves + '</td>',
        '<td style="color:#fbbf24;">' + (p.avgRating != null ? "★ " + p.avgRating.toFixed(1) : "—") + '</td>'
      ] },
      ot: { hdr: ["OT (V / T)", "ELO", "WR", colJogos, "G / A", "Rating"], row: (p) => [
        '<td style="color:#7dd3fc;font-weight:800;">⏱️ ' + (p.otw || 0) + ' / ' + (p.ot || 0) + '</td>',
        '<td>' + p.elo + '</td>',
        '<td style="color:#4ade80;">' + p.wr + '%</td>',
        '<td>' + p.games + '</td>',
        '<td>' + p.goals + ' / ' + p.assists + '</td>',
        '<td style="color:#fbbf24;">' + (p.avgRating != null ? "★ " + p.avgRating.toFixed(1) : "—") + '</td>'
      ] }
    };
    const colDef = RK_COL_DEFS[activeRkCat] || RK_COL_DEFS.elo;

    hubRkTableWrap.innerHTML =
      '<table class="hub-table"><thead><tr><th>#</th><th>' + tr("Jogador", "Jugador") + '</th>' +
      colDef.hdr.map((h) => '<th>' + h + '</th>').join("") +
      '</tr></thead><tbody>' +
      rows.map((p, i) =>
        '<tr class="clickable" data-nick="' + escHtml(p.name) + '">' +
          '<td>#' + (i + 1) + '</td>' +
          '<td><strong>' + escHtml(p.name) + '</strong>' + (p.vip && p.vip.active ? ' 💎' : '') + '</td>' +
          colDef.row(p).join("") +
        '</tr>'
      ).join("") +
      '</tbody></table>';

    hubRkTableWrap.querySelectorAll("tr.clickable").forEach((rowEl) => {
      rowEl.addEventListener("click", () => {
        const nick = rowEl.getAttribute("data-nick");
        if (!nick) return;
        hubProfileInput.value = nick;
        switchHubTab("profile");
        loadProfile(nick);
      });
    });
  }

  document.querySelectorAll("#hub-rk-cats .rk-cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeRkCat = btn.getAttribute("data-cat") || "elo";
      document.querySelectorAll("#hub-rk-cats .rk-cat-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      loadRankings();
    });
  });

  hubRkSearch.addEventListener("input", () => {
    if (rkTimer) clearTimeout(rkTimer);
    rkTimer = setTimeout(loadRankings, 200);
  });

  // TAB 3: LOJA, MISSÕES & APOSTAS
  function renderShopMissionsAndWallet() {
    const p = myProfileData && myProfileData.player;
    hubShopWallet.innerHTML = p
      ? '<div><strong>👤 ' + escHtml(p.name) + '</strong> <span style="color:#8b949e;">(Rank #' + p.rank + ')</span></div>' +
        '<div style="display:flex; gap:12px; align-items:center;"><span style="color:#fbbf24; font-size:16px; font-weight:800;">' + p.coins + ' 🪙</span>' +
        '<button class="btn btn-secondary" id="btn-shop-refresh-me">' + tr("↻ Atualizar Saldo", "↻ Actualizar Saldo") + '</button></div>'
      : '<div>' + tr("Define o teu nick no jogo para ver o teu saldo e perks aqui.", "Define tu nick en el juego para ver tu saldo y perks aquí.") + '</div>';

    const myCoins = p ? (Number(p.coins) || 0) : null;
    document.querySelectorAll("#hub-tab-shop .shop-item button[data-price]").forEach((btn) => {
      const price = Number(btn.getAttribute("data-price")) || 0;
      const canAfford = myCoins !== null && myCoins >= price;
      btn.classList.toggle("btn-primary", canAfford);
      btn.classList.toggle("btn-secondary", !canAfford);
      btn.disabled = !canAfford;
      btn.style.opacity = canAfford ? "" : "0.55";
      btn.style.cursor = canAfford ? "" : "not-allowed";
      btn.title = canAfford
        ? tr("Comprar (" + price + " moedas)", "Comprar (" + price + " monedas)")
        : (myCoins === null ? tr("Entra na sala para ver o teu saldo", "Entra en la sala para ver tu saldo") : tr("Precisas de mais " + (price - myCoins) + " moedas", "Necesitas " + (price - myCoins) + " monedas más"));
    });

    const btnRef = document.getElementById("btn-shop-refresh-me");
    if (btnRef) {
      btnRef.addEventListener("click", async () => {
        await ensureMyProfileLoaded(true);
        renderShopMissionsAndWallet();
      });
    }

    const missions = (lastStatus && Array.isArray(lastStatus.missions)) ? lastStatus.missions : [];
    const myMis = myProfileData && myProfileData.dailyMissions ? myProfileData.dailyMissions : null;
    hubMissionsList.innerHTML = missions.length
      ? missions.map((m) => {
          const prog = myMis && myMis.progress && m && m.id ? (Number(myMis.progress[m.id]) || 0) : 0;
          const tgt = Number(m && m.target) || 1;
          const done = !!(myMis && ((myMis.done && m && m.id && myMis.done[m.id]) || (tgt > 0 && prog >= tgt)));
          const progBadge = done ? "✅ " : (myMis ? "[" + Math.min(prog, tgt) + "/" + tgt + "] " : "");
          const rowStyle = done ? ' style="border-color:rgba(74,222,128,0.45);background:rgba(35,134,54,0.16);"' : "";
          const rwCol = done ? "#4ade80" : "#fbbf24";
          return '<div class="mini-row"' + rowStyle + '><span>' + progBadge + escHtml(m.title) + '</span><span style="color:' + rwCol + '; font-weight:700;">+' + (m.reward || 0) + ' 🪙</span></div>';
        }).join("")
      : '<div class="sub">' + tr("Sem missões carregadas da sala.", "Sin misiones cargadas de la sala.") + '</div>';
  }

  // TAB 4: KITS, VIP & CONTA
  function renderVipKits() {
    const p = myProfileData && myProfileData.player;
    const kits = p && Array.isArray(p.kits) ? p.kits : [];
    if (!kits.length) {
      hubKitsList.innerHTML = '<div class="sub">' + tr("Nenhum kit guardado (usa !savekit na sala).", "Ningún kit guardado (usa !savekit en la sala).") + '</div>';
      return;
    }
    hubKitsList.innerHTML = kits.map((k, idx) => {
      const colors = Array.isArray(k.kit) ? k.kit : [];
      const dots = colors.map((c) => '<span class="kit-dot" style="background:' + intToHexColor(c) + ';"></span>').join("");
      return '<div class="kit-row">' +
        '<div class="kit-swatches"><strong>Kit #' + (idx + 1) + '</strong> ' + dots + '</div>' +
        '<div style="display:flex; gap:5px;">' +
          '<button class="btn btn-primary kit-load-btn" data-idx="' + (idx + 1) + '" style="padding:3px 8px; font-size:11px;">Usar</button>' +
          '<button class="btn btn-secondary kit-del-btn" data-idx="' + (idx + 1) + '" style="padding:3px 8px; font-size:11px;">' + tr("Apagar", "Borrar") + '</button>' +
        '</div>' +
      '</div>';
    }).join("");

    hubKitsList.querySelectorAll(".kit-load-btn").forEach((b) => {
      b.addEventListener("click", () => sendCmd("!loadkit " + b.getAttribute("data-idx")));
    });
    hubKitsList.querySelectorAll(".kit-del-btn").forEach((b) => {
      b.addEventListener("click", () => sendCmd("!deletekit " + b.getAttribute("data-idx")));
    });
  }

  document.getElementById("btn-hub-avatar-set").addEventListener("click", () => {
    const av = document.getElementById("hub-avatar-input").value.trim();
    if (!av) return showToast(tr("Escreve um avatar (até 2 chars)", "Escribe un avatar (máx. 2 caracteres)"), true);
    sendCmd("!avatar " + av);
  });
  document.getElementById("btn-hub-setcode").addEventListener("click", () => {
    const c = document.getElementById("hub-code-input").value.trim();
    if (!c) return showToast(tr("Escreve o código", "Escribe el código"), true);
    sendCmd("!definircodigo " + c);
  });
  document.getElementById("btn-hub-recover").addEventListener("click", () => {
    const c = document.getElementById("hub-code-input").value.trim();
    if (!c) return showToast(tr("Escreve o código para recuperar", "Escribe el código para recuperar"), true);
    sendCmd("!recuperar " + c);
  });
  document.getElementById("btn-hub-activatevip").addEventListener("click", () => {
    const c = document.getElementById("hub-vipkey-input").value.trim();
    if (!c) return showToast(tr("Cola o código VIP", "Pega el código VIP"), true);
    sendCmd("!ativarvip " + c);
  });
  const hubIgnoreInput = document.getElementById("hub-ignore-input");
  attachNickAutocomplete(hubIgnoreInput, {
    dropUp: true,
    onSelect: (it) => {
      if (hubIgnoreInput) hubIgnoreInput.value = it.name;
    }
  });
  document.getElementById("btn-hub-ignore").addEventListener("click", () => {
    const n = document.getElementById("hub-ignore-input").value.trim();
    if (!n) return showToast(tr("Escreve o nick", "Escribe el nick"), true);
    sendCmd("!chatignore " + n);
  });
  document.getElementById("btn-hub-unignore").addEventListener("click", () => {
    const n = document.getElementById("hub-ignore-input").value.trim();
    if (!n) return showToast(tr("Escreve o nick", "Escribe el nick"), true);
    sendCmd("!chatunignore " + n);
  });

  // TAB 5: GOLOS DO DIA / SEMANA
  const hubGoalCanvas = document.getElementById("hub-goal-canvas");
  const hubGoalControls = document.getElementById("hub-goal-controls");
  const btnGoalPlay = document.getElementById("btn-goal-play");
  const btnGoalRestart = document.getElementById("btn-goal-restart");
  const goalSeekRange = document.getElementById("goal-seek-range");
  const goalTimeLabel = document.getElementById("goal-time-label");
  const goalSpeedSelect = document.getElementById("goal-speed-select");
  const hubGoalPlayer = document.getElementById("hub-goal-player");
  const hubGoalPlayerEmpty = document.getElementById("hub-goal-player-empty");
  const hubGoalNowTitle = document.getElementById("hub-goal-now-title");
  const hubGoalNowScore = document.getElementById("hub-goal-now-score");
  const hubGoalNowMeta = document.getElementById("hub-goal-now-meta");
  const hubGoalsList = document.getElementById("hub-goals-list");
  const hubGoalsCount = document.getElementById("hub-goals-count");
  let goalsCacheData = null;
  let activeGoalsPeriod = "today";
  let selectedGoalId = "";
  let goalsRenderBusyId = "";
  let cachedApiBase = "";
  let replayApiSingleton = null;
  let activeReplayReader = null;
  let activeReplayRenderer = null;
  let activeReplayTimer = null;
  let activeReplayResizeObs = null;
  let activeReplayPlaying = false;
  let activeReplaySpeed = 1;
  let isSeekingGoal = false;

  function syncGoalReplayZoom() {
    if (!activeReplayRenderer || !hubGoalCanvas) return;
    const rectW = hubGoalCanvas.getBoundingClientRect().width || hubGoalCanvas.clientWidth || 0;
    if (rectW > 80) {
      activeReplayRenderer.zoomCoeff = Math.min(1.5, Math.max(0.32, Number((rectW / 1280).toFixed(3))));
    }
  }

  function isGoalFullscreenActive() {
    if (!hubGoalStage) return false;
    return document.fullscreenElement === hubGoalStage || hubGoalStage.classList.contains("is-fs-fallback");
  }

  function updateGoalFullscreenBtn() {
    if (!btnGoalFullscreen) return;
    const active = isGoalFullscreenActive();
    btnGoalFullscreen.classList.toggle("is-fs-active", active);
    btnGoalFullscreen.setAttribute("aria-pressed", active ? "true" : "false");
    btnGoalFullscreen.title = active
      ? tr("Sair do ecrã inteiro (Esc)", "Salir de pantalla completa (Esc)")
      : tr("Ecrã inteiro (duplo clique)", "Pantalla completa (doble clic)");
  }

  function scheduleGoalFullscreenSync() {
    updateGoalFullscreenBtn();
    window.requestAnimationFrame(() => syncGoalReplayZoom());
    setTimeout(() => syncGoalReplayZoom(), 90);
  }

  async function enterGoalFullscreen() {
    if (!hubGoalStage) return;
    if (typeof hubGoalStage.requestFullscreen === "function") {
      try {
        await hubGoalStage.requestFullscreen();
        scheduleGoalFullscreenSync();
        return;
      } catch (eFs) { /* fallthrough to CSS fallback */ }
    }
    hubGoalStage.classList.add("is-fs-fallback");
    scheduleGoalFullscreenSync();
  }

  function exitGoalFullscreen() {
    if (hubGoalStage) hubGoalStage.classList.remove("is-fs-fallback");
    if (document.fullscreenElement) {
      try {
        const p = document.exitFullscreen();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch (eExitFs) { /* ignore */ }
    }
    scheduleGoalFullscreenSync();
  }

  function toggleGoalFullscreen() {
    if (isGoalFullscreenActive()) exitGoalFullscreen();
    else enterGoalFullscreen();
  }

  if (btnGoalFullscreen) {
    btnGoalFullscreen.addEventListener("click", () => toggleGoalFullscreen());
  }
  if (hubGoalPlayerWrap) {
    hubGoalPlayerWrap.addEventListener("dblclick", () => {
      const hasCanvas = hubGoalCanvas && !hubGoalCanvas.classList.contains("hidden");
      const hasVideo = hubGoalPlayer && !hubGoalPlayer.classList.contains("hidden");
      if (!hasCanvas && !hasVideo) return;
      toggleGoalFullscreen();
    });
  }
  document.addEventListener("fullscreenchange", scheduleGoalFullscreenSync);
  if (api.onExitHtmlFullscreen) {
    api.onExitHtmlFullscreen(() => exitGoalFullscreen());
  }
  updateGoalFullscreenBtn();

  function makeSolidTextureCanvas(color) {
    const c = document.createElement("canvas");
    c.width = 16;
    c.height = 16;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 16, 16);
    }
    return c;
  }

  function getClientReplayEngine() {
    if (replayApiSingleton) return replayApiSingleton;
    if (typeof window.abcHaxballAPI !== "function" || typeof window.FutsalDefaultRenderer !== "function") {
      return null;
    }
    replayApiSingleton = window.abcHaxballAPI(window, { noVariableValueChangeEvent: true });
    return replayApiSingleton;
  }

  function formatMmSs(ms) {
    const sec = Math.max(0, Math.floor((Number(ms) || 0) / 1000));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m + ":" + (s < 10 ? "0" + s : s);
  }

  function destroyCanvasReplay() {
    if (activeReplayTimer) {
      clearInterval(activeReplayTimer);
      activeReplayTimer = null;
    }
    if (activeReplayResizeObs) {
      try { activeReplayResizeObs.disconnect(); } catch (e) { /* ignore */ }
      activeReplayResizeObs = null;
    }
    if (activeReplayReader) {
      try { activeReplayReader.destroy(); } catch (e) { /* ignore */ }
      activeReplayReader = null;
    }
    activeReplayRenderer = null;
    activeReplayPlaying = false;
  }

  function pauseGoalVideoPlayer() {
    if (hubGoalPlayer && !hubGoalPlayer.paused) {
      try { hubGoalPlayer.pause(); } catch (e) { /* ignore */ }
    }
    if (activeReplayReader && activeReplayPlaying) {
      try { activeReplayReader.setSpeed(0); } catch (e) { /* ignore */ }
      activeReplayPlaying = false;
      if (btnGoalPlay) btnGoalPlay.textContent = "▶️";
    }
  }

  function startCanvasReplayBytes(bytes) {
    const API = getClientReplayEngine();
    if (!API || !hubGoalCanvas) {
      throw new Error(tr("Motor de replay indisponível no launcher", "Motor de replay no disponible en el launcher"));
    }
    destroyCanvasReplay();
    const renderer = new window.FutsalDefaultRenderer(API, {
      canvas: hubGoalCanvas,
      paintGame: true,
      images: {
        grass: makeSolidTextureCanvas("#6b9f45"),
        concrete: makeSolidTextureCanvas("#c7c7c7"),
        concrete2: makeSolidTextureCanvas("#a9a9a9"),
        typing: makeSolidTextureCanvas("rgba(0,0,0,0)")
      }
    });
    const reader = API.Replay.read(new Uint8Array(bytes), renderer, {
      requestAnimationFrame: window.requestAnimationFrame.bind(window),
      cancelAnimationFrame: window.cancelAnimationFrame.bind(window)
    });
    renderer.room = reader;
    renderer.followMode = true;
    renderer.currentPlayerDistinction = false;
    renderer.initialize();

    activeReplayRenderer = renderer;
    activeReplayReader = reader;
    syncGoalReplayZoom();
    if (typeof ResizeObserver === "function" && hubGoalCanvas) {
      activeReplayResizeObs = new ResizeObserver(() => {
        syncGoalReplayZoom();
      });
      activeReplayResizeObs.observe(hubGoalCanvas);
    }
    activeReplaySpeed = Number(goalSpeedSelect && goalSpeedSelect.value) || 1;
    reader.setSpeed(activeReplaySpeed);
    activeReplayPlaying = true;
    if (btnGoalPlay) btnGoalPlay.textContent = "⏸️";

    reader.onEnd = () => {
      activeReplayPlaying = false;
      if (btnGoalPlay) btnGoalPlay.textContent = "▶️";
    };

    const updateProgress = () => {
      if (!activeReplayReader) return;
      const total = Math.max(1, Number(activeReplayReader.length()) || 1);
      const cur = Math.max(0, Math.min(total, Number(activeReplayReader.getTime()) || 0));
      if (goalSeekRange && !isSeekingGoal) {
        goalSeekRange.value = String(Math.round((cur / total) * 1000));
      }
      if (goalTimeLabel) {
        goalTimeLabel.textContent = formatMmSs(cur) + " / " + formatMmSs(total);
      }
    };
    updateProgress();
    activeReplayTimer = setInterval(updateProgress, 100);
  }

  if (btnGoalPlay) {
    btnGoalPlay.addEventListener("click", () => {
      if (!activeReplayReader) return;
      if (activeReplayPlaying) {
        activeReplayReader.setSpeed(0);
        activeReplayPlaying = false;
        btnGoalPlay.textContent = "▶️";
      } else {
        const total = Number(activeReplayReader.length()) || 0;
        const cur = Number(activeReplayReader.getTime()) || 0;
        if (total > 0 && cur >= total - 30) {
          activeReplayReader.setTime(0);
        }
        activeReplayReader.setSpeed(activeReplaySpeed);
        activeReplayPlaying = true;
        btnGoalPlay.textContent = "⏸️";
      }
    });
  }

  if (btnGoalRestart) {
    btnGoalRestart.addEventListener("click", () => {
      if (!activeReplayReader) return;
      activeReplayReader.setTime(0);
      activeReplayReader.setSpeed(activeReplaySpeed);
      activeReplayPlaying = true;
      if (btnGoalPlay) btnGoalPlay.textContent = "⏸️";
    });
  }

  if (goalSeekRange) {
    goalSeekRange.addEventListener("input", () => { isSeekingGoal = true; });
    goalSeekRange.addEventListener("change", () => {
      isSeekingGoal = false;
      if (!activeReplayReader) return;
      const total = Math.max(0, Number(activeReplayReader.length()) || 0);
      const targetMs = (Number(goalSeekRange.value) / 1000) * total;
      activeReplayReader.setTime(targetMs);
      if (activeReplayPlaying) activeReplayReader.setSpeed(activeReplaySpeed);
    });
  }

  if (goalSpeedSelect) {
    goalSpeedSelect.addEventListener("change", () => {
      activeReplaySpeed = Number(goalSpeedSelect.value) || 1;
      if (activeReplayReader && activeReplayPlaying) {
        activeReplayReader.setSpeed(activeReplaySpeed);
      }
    });
  }

  async function ensureApiBase() {
    if (cachedApiBase) return cachedApiBase;
    try {
      cachedApiBase = String((await api.getApiBaseUrl()) || "").replace(/\/+$/, "");
    } catch (e) {
      cachedApiBase = "";
    }
    return cachedApiBase;
  }

  function formatGoalTime(g) {
    if (!g) return "";
    const parts = [];
    if (g.date) parts.push(g.date);
    if (g.recordedAt) {
      try {
        parts.push(new Date(g.recordedAt).toLocaleTimeString(dl(), { hour: "2-digit", minute: "2-digit" }));
      } catch (e) { /* ignore */ }
    }
    return parts.join(" · ");
  }

  function renderGoalNowMeta(g) {
    if (!hubGoalNowMeta) return;
    if (!g) {
      hubGoalNowMeta.innerHTML = "";
      return;
    }
    const assistTxt = g.assist ? (tr(" · Assist: ", " · Asist.: ") + "<strong>" + escHtml(g.assist) + "</strong>") : "";
    const speedTxt = g.speed ? (" · " + Number(g.speed).toFixed(1) + " km/h") : "";
    const scoreTxt = g.matchScore ? (tr(" · Placar: ", " · Marcador: ") + escHtml(g.matchScore)) : "";
    const labelsHtml = Array.isArray(g.labels) && g.labels.length
      ? '<div class="goal-labels">' + g.labels.map((l) => '<span class="goal-label-chip">' + escHtml(l) + '</span>').join("") + '</div>'
      : "";
    hubGoalNowMeta.innerHTML =
      '<div class="goals-now-sub">⚽ <strong>' + escHtml(g.scorer) + '</strong>' + assistTxt + speedTxt + scoreTxt + ' <span class="sub">(' + escHtml(formatGoalTime(g)) + ')</span></div>' +
      labelsHtml;
  }

  async function selectAndPlayGoal(g) {
    if (!g || !hubGoalPlayer || !hubGoalPlayerEmpty) return;
    selectedGoalId = g.id;
    renderGoalsList();
    if (hubGoalNowTitle) {
      hubGoalNowTitle.textContent = "🎬 " + g.scorer + (g.assist ? (tr(" (assist ", " (asist. ") + g.assist + ")") : "");
    }
    if (hubGoalNowScore) {
      hubGoalNowScore.textContent = Math.round(Number(g.score) || 0) + " pts";
      hubGoalNowScore.classList.remove("hidden");
    }
    renderGoalNowMeta(g);

    if (g.canRender && hubGoalCanvas && getClientReplayEngine()) {
      hubGoalPlayer.classList.add("hidden");
      if (hubGoalPlayer && !hubGoalPlayer.paused) {
        try { hubGoalPlayer.pause(); } catch (e) { /* ignore */ }
      }
      hubGoalCanvas.classList.add("hidden");
      if (hubGoalControls) hubGoalControls.classList.add("hidden");
      hubGoalPlayerEmpty.classList.remove("hidden");
      hubGoalPlayerEmpty.innerHTML = "<span>" + tr("⏳ A carregar replay (3 KB)…", "⏳ Cargando replay (3 KB)…") + "</span>";

      const rRes = await api.fetchHubGoalReplay(g.id);
      if (!rRes || !rRes.ok || !rRes.data) {
        const errMsg = (rRes && rRes.error) || tr("Erro ao carregar replay", "Error al cargar el replay");
        hubGoalPlayerEmpty.innerHTML = "<span>❌ " + escHtml(errMsg) + "</span>";
        showToast(errMsg, true);
        return;
      }
      try {
        hubGoalPlayerEmpty.classList.add("hidden");
        hubGoalCanvas.classList.remove("hidden");
        if (hubGoalControls) hubGoalControls.classList.remove("hidden");
        startCanvasReplayBytes(rRes.data);
      } catch (ePlay) {
        destroyCanvasReplay();
        hubGoalCanvas.classList.add("hidden");
        if (hubGoalControls) hubGoalControls.classList.add("hidden");
        hubGoalPlayerEmpty.classList.remove("hidden");
        hubGoalPlayerEmpty.innerHTML = "<span>" + tr("❌ Erro ao reproduzir replay: ", "❌ Error al reproducir el replay: ") + escHtml(ePlay && ePlay.message ? ePlay.message : String(ePlay)) + "</span>";
      }
      return;
    }

    destroyCanvasReplay();
    if (hubGoalCanvas) hubGoalCanvas.classList.add("hidden");
    if (hubGoalControls) hubGoalControls.classList.add("hidden");

    const base = await ensureApiBase();
    if (!g.hasVideo) {
      if (goalsCacheData && goalsCacheData.matchActive) {
        const msg = tr(
          "Há um jogo a decorrer na sala — aguarda o fim da partida para gerar o MP4 sem lag.",
          "Hay un partido en curso en la sala — espera a que termine para generar el MP4 sin lag."
        );
        hubGoalPlayer.classList.add("hidden");
        pauseGoalVideoPlayer();
        hubGoalPlayerEmpty.classList.remove("hidden");
        hubGoalPlayerEmpty.innerHTML = "<span>⏸️ " + escHtml(msg) + "</span>";
        showToast(msg, true);
        return;
      }
      if (goalsRenderBusyId) {
        showToast(tr("Já existe um clipe a ser gerado, aguarda uns segundos.", "Ya se está generando un clip, espera unos segundos."), true);
        return;
      }
      goalsRenderBusyId = g.id;
      hubGoalPlayer.classList.add("hidden");
      pauseGoalVideoPlayer();
      hubGoalPlayerEmpty.classList.remove("hidden");
      hubGoalPlayerEmpty.innerHTML = "<span>" + tr("⏳ A gerar vídeo MP4 (720p/60fps) no servidor…", "⏳ Generando vídeo MP4 (720p/60fps) en el servidor…") + "</span>";
      const rRes = await api.renderHubGoal(g.id);
      goalsRenderBusyId = "";
      if (!rRes || !rRes.ok || !rRes.data || !rRes.data.ok) {
        const errMsg = (rRes && rRes.data && rRes.data.error) || (rRes && rRes.error) || tr("Erro ao gerar vídeo", "Error al generar el vídeo");
        hubGoalPlayerEmpty.innerHTML = "<span>❌ " + escHtml(errMsg) + "</span>";
        showToast(errMsg, true);
        return;
      }
      g.hasVideo = true;
      renderGoalsList();
    }

    const srcUrl = base + (g.videoUrl || ("/launcher/goal-video?id=" + encodeURIComponent(g.id)));
    hubGoalPlayerEmpty.classList.add("hidden");
    hubGoalPlayer.classList.remove("hidden");
    if (hubGoalPlayer.getAttribute("src") !== srcUrl) {
      hubGoalPlayer.setAttribute("src", srcUrl);
      hubGoalPlayer.load();
    }
    hubGoalPlayer.play().catch(() => {});
  }

  function renderGoalsList() {
    if (!hubGoalsList || !goalsCacheData) return;
    const list = activeGoalsPeriod === "today" ? (goalsCacheData.today || []) : (goalsCacheData.week || []);
    if (hubGoalsCount) {
      hubGoalsCount.textContent = list.length + (list.length === 1 ? tr(" clipe", " clip") : tr(" clipes", " clips"));
    }
    if (!list.length) {
      hubGoalsList.innerHTML = '<div class="hub-empty">' + tr("Ainda sem golos gravados ", "Aún no hay goles grabados ") +
        (activeGoalsPeriod === "today" ? tr("hoje", "hoy") : tr("nos últimos 7 dias", "en los últimos 7 días")) + ".</div>";
      return;
    }
    const isMatchLive = !!(goalsCacheData && goalsCacheData.matchActive);
    hubGoalsList.innerHTML = list.map((g, idx) => {
      const activeCls = g.id === selectedGoalId ? " active" : "";
      const stateBadge = g.canRender
        ? '<span class="goal-state-badge ready">▶ Replay</span>'
        : (g.hasVideo
            ? '<span class="goal-state-badge ready">▶ MP4</span>'
            : (isMatchLive
                ? '<span class="goal-state-badge blocked" title="' + tr("Aguarda o fim do jogo atual para gerar sem lag", "Espera a que termine el partido actual para generar sin lag") + '">' + tr("⏸️ Em jogo", "⏸️ En juego") + '</span>'
                : '<span class="goal-state-badge render">' + tr("⚙️ Gerar MP4", "⚙️ Generar MP4") + '</span>'));
      const labelsHtml = Array.isArray(g.labels) && g.labels.length
        ? '<div class="goal-labels">' + g.labels.slice(0, 3).map((l) => '<span class="goal-label-chip">' + escHtml(l) + '</span>').join("") + '</div>'
        : "";
      const assistTxt = g.assist ? (tr(" · assist ", " · asist. ") + escHtml(g.assist)) : "";
      const speedTxt = g.speed ? (Number(g.speed).toFixed(1) + " km/h") : "";
      return '<button type="button" class="goal-card' + activeCls + '" data-goal-id="' + escHtml(g.id) + '">' +
        '<div class="goal-card-top">' +
          '<span class="goal-card-title">#' + (idx + 1) + ' ' + escHtml(g.scorer) + assistTxt + '</span>' +
          '<span class="goal-card-badges"><span class="goal-pts-badge">' + Math.round(Number(g.score) || 0) + ' pts</span>' + stateBadge + '</span>' +
        '</div>' +
        '<div class="goal-card-sub"><span>' + escHtml(formatGoalTime(g)) + '</span><span>' + escHtml(speedTxt) + '</span></div>' +
        labelsHtml +
      '</button>';
    }).join("");

    hubGoalsList.querySelectorAll(".goal-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const gid = btn.getAttribute("data-goal-id");
        const found = list.find((x) => x.id === gid);
        if (found) selectAndPlayGoal(found);
      });
    });
  }

  document.querySelectorAll(".goals-period-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeGoalsPeriod = btn.getAttribute("data-period") || "today";
      document.querySelectorAll(".goals-period-btn").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      renderGoalsList();
    });
  });

  async function loadGoalsData(silent) {
    if (!hubGoalsList) return;
    if (!silent && !goalsCacheData) {
      hubGoalsList.innerHTML = '<div class="sub">' + tr("A carregar golos…", "Cargando goles…") + '</div>';
    }
    const res = await api.fetchHubGoals();
    if (!res || !res.ok || !res.data || !res.data.ok) {
      if (!silent) hubGoalsList.innerHTML = '<div class="sub">' + tr("Erro ao carregar clipes de golos.", "Error al cargar los clips de goles.") + '</div>';
      return;
    }
    goalsCacheData = res.data;
    if ((!goalsCacheData.today || !goalsCacheData.today.length) && goalsCacheData.week && goalsCacheData.week.length && activeGoalsPeriod === "today" && !silent) {
      activeGoalsPeriod = "week";
      document.querySelectorAll(".goals-period-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-period") === "week");
      });
    }
    renderGoalsList();
  }

  // TAB 6: MODERAÇÃO (ROLE-AWARE)
  let modCacheData = null;
  let activeModSubtab = "reports";
  let lastRenderedModRoleKey = "";
  let modArmedActionId = "";
  let modArmedTimer = null;

  const MOD_ACTION_GROUPS = [
    {
      id: "chat-bans",
      minTier: 1,
      titlePt: "Chat, Mute & Ban",
      titleEs: "Chat, Mute & Ban",
      badgePt: "Helper+",
      badgeEs: "Helper+",
      actions: [
        { id: "mute", minTier: 1, icon: "🔇", cmd: "!mute", mode: "hash_id_mute", hintPt: "#ID [+min]", hintEs: "#ID [+min]" },
        { id: "unmute", minTier: 1, icon: "🔊", cmd: "!unmute", mode: "hash_id_or_all", hintPt: "#ID ou 'all'", hintEs: "#ID o 'all'" },
        { id: "ban", minTier: 1, icon: "⛔", cmd: "!ban", mode: "hash_id_reason", cls: "is-danger", hintPt: "#ID [motivo]", hintEs: "#ID [motivo]" },
        { id: "unban", minTier: 1, icon: "🔓", cmd: "!unban", mode: "target_text", cls: "is-primary", hintPt: "<nick>", hintEs: "<nick>" },
        { id: "slow", minTier: 1, icon: "🐢", cmd: "!slow", mode: "opt_int", hintPt: "[seg]", hintEs: "[seg]" },
        { id: "endslow", minTier: 1, icon: "⚡", cmd: "!endslow", mode: "none", hintPt: "Desligar", hintEs: "Desactivar" },
        { id: "clearbans", minTier: 1, icon: "🧹", cmd: "!clearbans", mode: "opt_target_int", danger: true, hintPt: "Todos / #ID", hintEs: "Todos / #ID" }
      ]
    },
    {
      id: "reports-info",
      minTier: 1,
      titlePt: "Reports & Consultas",
      titleEs: "Reportes & Consultas",
      badgePt: "Helper+",
      badgeEs: "Helper+",
      actions: [
        { id: "reports", minTier: 1, icon: "📢", cmd: "!reports", mode: "none", hintPt: "Ver fila", hintEs: "Ver cola" },
        { id: "unreport", minTier: 1, icon: "🗑️", cmd: "!unreport", mode: "index_arg", hintPt: "<n.º>", hintEs: "<n.º>" },
        { id: "reportcounts", minTier: 1, icon: "📊", cmd: "!reportcounts", mode: "none", hintPt: "Mais report.", hintEs: "Más report." },
        { id: "afks", minTier: 1, icon: "💤", cmd: "!afks", mode: "none", hintPt: "Listar AFKs", hintEs: "Listar AFKs" },
        { id: "inactivity", minTier: 1, icon: "⏱️", cmd: "!inactivity", mode: "none", hintPt: "Inatividade", hintEs: "Inactividad" },
        { id: "checklowelo", minTier: 1, icon: "🔎", cmd: "!checklowelo", mode: "target_text", hintPt: "<nick>", hintEs: "<nick>" },
        { id: "lowelobans", minTier: 1, icon: "📉", cmd: "!lowelobans", mode: "none", hintPt: "Bans Low ELO", hintEs: "Bans Low ELO" },
        { id: "auth", minTier: 1, icon: "🔑", cmd: "!auth", mode: "target_text", hintPt: "<nick|#id>", hintEs: "<nick|#id>" },
        { id: "whitelist", minTier: 1, icon: "🛡️", cmd: "!whitelist", mode: "opt_target", hintPt: "[auth]", hintEs: "[auth]" },
        { id: "ap", minTier: 1, icon: "👥", cmd: "!ap", mode: "none", hintPt: "Top 3 ativos", hintEs: "Top 3 activos" },
        { id: "vips", minTier: 1, icon: "💎", cmd: "!vips", mode: "none", hintPt: "VIPs ativos", hintEs: "VIPs activos" }
      ]
    },
    {
      id: "admin-team-eco",
      minTier: 2,
      titlePt: "Equipa, VIPs & Economia",
      titleEs: "Equipo, VIPs & Economía",
      badgePt: "Admin+",
      badgeEs: "Admin+",
      actions: [
        { id: "sethelper", minTier: 2, icon: "➕", cmd: "!sethelper", mode: "hash_id_only", cls: "is-primary", hintPt: "#ID → Helper", hintEs: "#ID → Helper" },
        { id: "removehelper", minTier: 2, icon: "➖", cmd: "!removehelper", mode: "hash_id_only", hintPt: "#ID remover", hintEs: "#ID quitar" },
        { id: "darvip", minTier: 2, icon: "🎁", cmd: "!darvip", mode: "target_pos_num", defaultVal: "30", cls: "is-primary", hintPt: "<nick> [dias]", hintEs: "<nick> [días]" },
        { id: "setvip", minTier: 2, icon: "💎", cmd: "!setvip", mode: "hash_id_only", hintPt: "#ID (30d)", hintEs: "#ID (30d)" },
        { id: "novip", minTier: 2, icon: "🚫", cmd: "!novip", mode: "target_text", hintPt: "<nick|#id>", hintEs: "<nick|#id>" },
        { id: "vipcode", minTier: 2, icon: "🎟️", cmd: "!vipcode", mode: "none", hintPt: "Gerar código", hintEs: "Generar cód." },
        { id: "vipcodes", minTier: 2, icon: "📋", cmd: "!vipcodes", mode: "none", hintPt: "Ver códigos", hintEs: "Ver códigos" },
        { id: "vercodigo", minTier: 2, icon: "🔐", cmd: "!vercodigo", mode: "target_text", hintPt: "<nick>", hintEs: "<nick>" },
        { id: "givemoedas", minTier: 2, icon: "🪙", cmd: "!givemoedas", mode: "target_signed_num", hintPt: "<nick|#id> <qtd>", hintEs: "<nick|#id> <cant>" },
        { id: "giveelo", minTier: 2, icon: "⚡", cmd: "!giveelo", mode: "target_signed_num", hintPt: "<nick|#id> <qtd>", hintEs: "<nick|#id> <cant>" },
        { id: "desbanirlowelo", minTier: 2, icon: "🩹", cmd: "!desbanirlowelo", mode: "target_text", cls: "is-primary", hintPt: "<nick>", hintEs: "<nick>" },
        { id: "desbanirreport", minTier: 2, icon: "🔓", cmd: "!desbanirreport", mode: "target_text", cls: "is-primary", hintPt: "<nick>", hintEs: "<nick>" },
        { id: "reporthistory", minTier: 2, icon: "📜", cmd: "!reporthistory", mode: "none", hintPt: "Histórico", hintEs: "Historial" },
        { id: "enviargolo", minTier: 2, icon: "⚽", cmd: "!enviargolo", mode: "opt_date", hintPt: "[AAAA-MM-DD]", hintEs: "[AAAA-MM-DD]" }
      ]
    },
    {
      id: "admin-danger",
      minTier: 2,
      zoneCls: "is-danger-zone",
      titlePt: "Ações Críticas (2 cliques para confirmar)",
      titleEs: "Acciones Críticas (2 clics para confirmar)",
      badgePt: "Admin+",
      badgeEs: "Admin+",
      actions: [
        { id: "clearreports", minTier: 2, icon: "🧹", cmd: "!clearreports", mode: "none", danger: true, hintPt: "Limpar reports", hintEs: "Limpiar rep." },
        { id: "desbanirtodoslowelo", minTier: 2, icon: "🆘", cmd: "!desbanirtodoslowelo", mode: "none", danger: true, hintPt: "Desbanir todos", hintEs: "Desban. todos" },
        { id: "clearstreak", minTier: 2, icon: "🔄", cmd: "!clearstreak", mode: "none", danger: true, hintPt: "Limpar streak", hintEs: "Limpiar racha" },
        { id: "limpareficacia", minTier: 2, icon: "📊", cmd: "!limpareficacia", mode: "none", danger: true, hintPt: "Limpar passes", hintEs: "Limpiar pases" },
        { id: "limparnomes", minTier: 2, icon: "🏷️", cmd: "!limparnomes", mode: "none", danger: true, hintPt: "Limpar dupes", hintEs: "Limpiar dupes" },
        { id: "apagarconta", minTier: 2, icon: "❌", cmd: "!apagarconta", mode: "target_opt_confirm", danger: true, hintPt: "<alvo> [+confirm]", hintEs: "<nick> [+confirm]" },
        { id: "eloreset", minTier: 2, icon: "🔥", cmd: "!eloreset", mode: "fixed_confirm", danger: true, hintPt: "Reset ELO = 0", hintEs: "Reset ELO = 0" },
        { id: "fimseason", minTier: 2, icon: "🏁", cmd: "!fimseason", mode: "opt_confirm_word", danger: true, hintPt: "[confirm=reset]", hintEs: "[confirm=reset]" },
        { id: "seasonreset", minTier: 2, icon: "⚠️", cmd: "!seasonreset", mode: "fixed_confirm", danger: true, hintPt: "Reset Season", hintEs: "Reset Temp." }
      ]
    },
    {
      id: "master-only",
      minTier: 3,
      zoneCls: "is-master-zone",
      titlePt: "Controlo Dono (Master)",
      titleEs: "Control Dueño (Master)",
      badgePt: "Dono",
      badgeEs: "Dueño",
      actions: [
        { id: "setadmin", minTier: 3, icon: "👑", cmd: "!setadmin", mode: "hash_id_only", danger: true, hintPt: "#ID → Admin", hintEs: "#ID → Admin" },
        { id: "setplayer", minTier: 3, icon: "👤", cmd: "!setplayer", mode: "hash_id_only", danger: true, hintPt: "#ID → Player", hintEs: "#ID → Player" },
        { id: "wall", minTier: 3, icon: "📣", cmd: "!wall", mode: "opt_int", hintPt: "[1-10 seg]", hintEs: "[1-10 seg]" }
      ]
    }
  ];

  function getModRoleStr() {
    const srv = modCacheData && modCacheData.role ? String(modCacheData.role).trim().toLowerCase() : "";
    const prof = myProfileData && myProfileData.player && myProfileData.player.role ? String(myProfileData.player.role).trim().toLowerCase() : "";
    return srv || prof || "";
  }

  function disarmModAction() {
    modArmedActionId = "";
    if (modArmedTimer) {
      clearTimeout(modArmedTimer);
      modArmedTimer = null;
    }
    if (hubModActions) {
      hubModActions.querySelectorAll(".mod-btn.is-armed").forEach((b) => {
        b.classList.remove("is-armed");
        const h = b.querySelector(".mod-btn-hint");
        if (h && b.dataset.origHint !== undefined) h.textContent = b.dataset.origHint;
      });
    }
  }

  function setModTarget(val) {
    if (!hubModTargetInput) return;
    hubModTargetInput.value = String(val || "").trim();
    renderModRoster();
  }

  function resolveHashIdFromTarget(rawTarget) {
    const clean = String(rawTarget || "").trim();
    if (!clean) return "";
    if (/^#\d+$/.test(clean)) return clean;
    const roster = lastStatus && lastStatus.roster && typeof lastStatus.roster === "object" ? lastStatus.roster : null;
    if (roster) {
      const low = clean.toLowerCase();
      const matchedKey = Object.keys(roster).find((k) => String(k).trim().toLowerCase() === low);
      const info = matchedKey ? roster[matchedKey] : null;
      if (info && info.id != null && Number.isFinite(Number(info.id))) {
        return "#" + Number(info.id);
      }
    }
    return "";
  }

  function buildModCommandString(act) {
    const target = hubModTargetInput ? hubModTargetInput.value.trim() : "";
    const val = hubModValInput ? hubModValInput.value.trim() : "";

    if (act.mode === "none") {
      return { ok: true, cmd: act.cmd };
    }
    if (act.mode === "fixed_confirm") {
      return { ok: true, cmd: act.cmd + " confirm" };
    }
    if (act.mode === "opt_confirm_word") {
      const lowerVal = val.toLowerCase();
      return { ok: true, cmd: (lowerVal === "confirm" || lowerVal === "reset") ? (act.cmd + " confirm") : act.cmd };
    }
    if (act.mode === "opt_int") {
      if (!val) return { ok: true, cmd: act.cmd };
      if (!/^\d+$/.test(val)) {
        return { ok: false, err: tr("Valor inválido — escreve apenas números (segundos).", "Valor inválido — escribe solo números (segundos).") };
      }
      return { ok: true, cmd: act.cmd + " " + val };
    }
    if (act.mode === "opt_date") {
      if (!val) return { ok: true, cmd: act.cmd };
      if (!/^\d{4}-\d{2}-\d{2}$/.test(val)) {
        return { ok: false, err: tr("Data inválida — usa AAAA-MM-DD (ex: 2026-12-28).", "Fecha inválida — usa AAAA-MM-DD (ej: 2026-12-28).") };
      }
      return { ok: true, cmd: act.cmd + " " + val };
    }
    if (act.mode === "opt_target") {
      return { ok: true, cmd: target ? (act.cmd + " " + target) : act.cmd };
    }
    if (act.mode === "opt_target_int") {
      const candidate = /^\d+$/.test(target) ? target : (/^\d+$/.test(val) ? val : "");
      return { ok: true, cmd: candidate ? (act.cmd + " " + candidate) : act.cmd };
    }
    if (act.mode === "index_arg") {
      const idxStr = /^\d+$/.test(target) ? target : (/^\d+$/.test(val) ? val : "");
      if (!idxStr) {
        return { ok: false, err: tr("Indica o n.º do report no alvo/valor (ex: 1).", "Indica el n.º del reporte (ej: 1).") };
      }
      return { ok: true, cmd: act.cmd + " " + idxStr };
    }
    if (act.mode === "target_text") {
      if (!target) return { ok: false, err: tr("Seleciona ou escreve o alvo primeiro.", "Selecciona o escribe el objetivo primero.") };
      return { ok: true, cmd: act.cmd + " " + target };
    }
    if (act.mode === "target_opt_confirm") {
      if (!target) return { ok: false, err: tr("Escreve o nick, #ID ou auth do jogador.", "Escribe el nick, #ID o auth del jugador.") };
      const withConfirm = val.toLowerCase() === "confirm";
      return { ok: true, cmd: act.cmd + " " + target + (withConfirm ? " confirm" : "") };
    }
    if (act.mode === "target_pos_num") {
      if (!target) return { ok: false, err: tr("Seleciona ou escreve o nick/#ID primeiro.", "Selecciona o escribe el nick/#ID primero.") };
      const numStr = val || act.defaultVal || "30";
      if (!/^\d+$/.test(numStr) || Number(numStr) <= 0) {
        return { ok: false, err: tr("Indica um número de dias válido (ex: 30).", "Indica un número de días válido (ej: 30).") };
      }
      return { ok: true, cmd: act.cmd + " " + target + " " + numStr };
    }
    if (act.mode === "target_signed_num") {
      if (!target) return { ok: false, err: tr("Seleciona ou escreve o nick/#ID primeiro.", "Selecciona o escribe el nick/#ID primero.") };
      if (!/^-?\d+$/.test(val) || Number(val) === 0) {
        return { ok: false, err: tr("Preenche o campo de valor com uma quantidade (ex: 500 ou -50).", "Rellena el valor con una cantidad (ej: 500 o -50).") };
      }
      return { ok: true, cmd: act.cmd + " " + target + " " + val };
    }
    if (act.mode === "hash_id_or_all") {
      if (!target) return { ok: false, err: tr("Escreve #ID (ex: #12) ou 'all'.", "Escribe #ID (ej: #12) o 'all'.") };
      if (target.toLowerCase() === "all") return { ok: true, cmd: act.cmd + " all" };
      const idTok = resolveHashIdFromTarget(target);
      if (!idTok) {
        return { ok: false, err: tr("Este comando requer #ID (ex: #12) ou 'all'. Usa 🔑 !auth para ver.", "Este comando requiere #ID (ej: #12) o 'all'. Usa 🔑 !auth para verlo.") };
      }
      return { ok: true, cmd: act.cmd + " " + idTok };
    }
    if (act.mode === "hash_id_only" || act.mode === "hash_id_mute" || act.mode === "hash_id_reason") {
      if (!target) return { ok: false, err: tr("Este comando requer #ID (ex: #12). Usa 🔑 !auth para descobrir.", "Este comando requiere #ID (ej: #12). Usa 🔑 !auth para verlo.") };
      const idTok = resolveHashIdFromTarget(target);
      if (!idTok) {
        return { ok: false, err: tr("Este comando requer #ID (ex: #12). Clica em 🔑 !auth para ver o ID na sala.", "Este comando requiere #ID (ej: #12). Pulsa 🔑 !auth para ver el ID en la sala.") };
      }
      if (act.mode === "hash_id_mute" && /^\d+$/.test(val) && Number(val) > 0) {
        return { ok: true, cmd: act.cmd + " " + val + " " + idTok };
      }
      if (act.mode === "hash_id_reason" && val) {
        return { ok: true, cmd: act.cmd + " " + idTok + " " + val };
      }
      return { ok: true, cmd: act.cmd + " " + idTok };
    }
    return { ok: true, cmd: act.cmd };
  }

  async function executeModAction(act, btnEl) {
    const built = buildModCommandString(act);
    if (!built.ok) {
      disarmModAction();
      showToast(built.err, true);
      return;
    }
    if (act.danger && modArmedActionId !== act.id) {
      disarmModAction();
      modArmedActionId = act.id;
      if (btnEl) {
        btnEl.classList.add("is-armed");
        const h = btnEl.querySelector(".mod-btn-hint");
        if (h) {
          btnEl.dataset.origHint = h.textContent;
          h.textContent = tr("Clica outra vez!", "¡Pulsa otra vez!");
        }
      }
      modArmedTimer = setTimeout(disarmModAction, 4000);
      showToast(tr("Confirmação: clica outra vez em " + act.cmd + " para executar.", "Confirmación: pulsa otra vez en " + act.cmd + " para ejecutar."));
      return;
    }
    disarmModAction();
    const ok = await sendCmd(built.cmd);
    if (ok && /!(unban|unmute|ban|unreport|clearreports|desbanir|clearbans|vipcode|sethelper|removehelper|darvip|setvip|novip|setadmin|setplayer)/i.test(act.cmd)) {
      setTimeout(() => {
        if (hubIsOpen && activeHubTab === "mod") loadModData(true);
      }, 900);
    }
  }

  function renderModRoleBadge(roleStr) {
    if (!hubModRoleBadge) return;
    const r = String(roleStr || "").trim().toLowerCase();
    hubModRoleBadge.className = "mod-role-badge";
    if (r === "master") {
      hubModRoleBadge.classList.add("is-master");
      hubModRoleBadge.textContent = tr("👑 DONO (MASTER)", "👑 DUEÑO (MASTER)");
    } else if (r === "admin") {
      hubModRoleBadge.classList.add("is-admin");
      hubModRoleBadge.textContent = "⚡ ADMIN";
    } else if (r === "moderator" || r === "mod") {
      hubModRoleBadge.textContent = "🛡️ MODERADOR";
    } else {
      hubModRoleBadge.textContent = "🛡️ HELPER";
    }
  }

  function renderModRoster() {
    if (!hubModRoster || !hubModRosterHdr) return;
    const roster = lastStatus && lastStatus.roster && typeof lastStatus.roster === "object" ? lastStatus.roster : null;
    const entries = roster ? Object.keys(roster).map((name) => Object.assign({ name }, roster[name])) : [];
    const currentTargetLow = hubModTargetInput ? hubModTargetInput.value.trim().toLowerCase() : "";

    if (!entries.length) {
      hubModRosterHdr.textContent = tr("🟢 Na sala — entra na FutsalTuga para listar jogadores", "🟢 En sala — entra en FutsalTuga para listar jugadores");
      hubModRoster.innerHTML = '<span class="sub">' + tr("Sem jogadores online registados no estado da sala.", "Sin jugadores en línea registrados.") + '</span>';
      return;
    }

    entries.sort((a, b) => {
      const ta = a.team === 1 ? 0 : (a.team === 2 ? 1 : (a.afk ? 3 : 2));
      const tb = b.team === 1 ? 0 : (b.team === 2 ? 1 : (b.afk ? 3 : 2));
      if (ta !== tb) return ta - tb;
      return String(a.name).localeCompare(String(b.name));
    });

    hubModRosterHdr.textContent = tr("🟢 Na sala (" + entries.length + ") — clica para selecionar alvo", "🟢 En sala (" + entries.length + ") — pulsa para elegir objetivo");
    hubModRoster.innerHTML = entries.map((p) => {
      const teamCls = p.team === 1 ? "is-red" : (p.team === 2 ? "is-blue" : "");
      const afkCls = p.afk ? "is-afk" : "";
      const idStr = p.id != null ? ("#" + p.id) : "";
      const isSelected = currentTargetLow && (currentTargetLow === p.name.toLowerCase() || (idStr && currentTargetLow === idStr.toLowerCase()));
      const tip = (p.id != null ? ("ID #" + p.id + " · ") : "") + (p.afk ? "AFK" : (p.team === 1 ? "Red" : (p.team === 2 ? "Blue" : "Spec")));
      return '<button type="button" class="mod-roster-pill ' + teamCls + ' ' + afkCls + (isSelected ? ' active' : '') + '" data-roster-nick="' + escHtml(p.name) + '" title="' + escHtml(tip) + '">' +
        (idStr ? '<span class="mod-cnt-chip">' + escHtml(idStr) + '</span>' : '') +
        '<span>' + escHtml(p.name) + '</span>' +
        (p.afk ? '<span>💤</span>' : '') +
      '</button>';
    }).join("");

    hubModRoster.querySelectorAll(".mod-roster-pill[data-roster-nick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nick = btn.getAttribute("data-roster-nick") || "";
        if (hubModTargetInput && hubModTargetInput.value.trim().toLowerCase() === nick.toLowerCase()) {
          setModTarget("");
        } else {
          setModTarget(nick);
        }
      });
    });
  }

  function renderModPanelForRole() {
    if (!hubModActions) return;
    const roleStr = getModRoleStr();
    const tier = getModTierRank(roleStr);
    const langKey = config && config.language ? config.language : "pt";
    renderModRoleBadge(roleStr);
    const renderKey = roleStr + "|" + tier + "|" + langKey;
    if (lastRenderedModRoleKey === renderKey && hubModActions.children.length > 0) return;
    lastRenderedModRoleKey = renderKey;
    disarmModAction();

    if (tier <= 0) {
      hubModActions.innerHTML = '<div class="sub">' + tr("Sem permissões de moderação associadas a esta conta.", "Sin permisos de moderación asociados a esta cuenta.") + '</div>';
      return;
    }

    const visibleGroups = MOD_ACTION_GROUPS.filter((g) => tier >= g.minTier);
    hubModActions.innerHTML = visibleGroups.map((g) => {
      const groupActions = g.actions.filter((a) => tier >= a.minTier);
      const btnsHtml = groupActions.map((a) => {
        const hint = tr(a.hintPt || "", a.hintEs || a.hintPt || "");
        const cls = "mod-btn" + (a.cls ? " " + a.cls : "") + (a.danger ? " is-danger" : "");
        return '<button type="button" class="' + cls + '" data-mod-action="' + escHtml(a.id) + '">' +
          '<span class="mod-btn-top">' + a.icon + ' ' + escHtml(a.cmd) + '</span>' +
          (hint ? '<span class="mod-btn-hint">' + escHtml(hint) + '</span>' : '') +
        '</button>';
      }).join("");
      return '<div class="mod-section-group' + (g.zoneCls ? ' ' + g.zoneCls : '') + '">' +
        '<div class="mod-section-hdr">' +
          '<span>' + escHtml(tr(g.titlePt, g.titleEs)) + '</span>' +
          '<span class="mod-section-badge">' + escHtml(tr(g.badgePt, g.badgeEs)) + '</span>' +
        '</div>' +
        '<div class="mod-btn-grid">' + btnsHtml + '</div>' +
      '</div>';
    }).join("");

    const actionMap = new Map();
    MOD_ACTION_GROUPS.forEach((g) => g.actions.forEach((a) => actionMap.set(a.id, a)));
    hubModActions.querySelectorAll(".mod-btn[data-mod-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = actionMap.get(btn.getAttribute("data-mod-action"));
        if (act) executeModAction(act, btn);
      });
    });
  }

  function formatModTs(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    if (isNaN(d.getTime())) return String(ts);
    return d.toLocaleString(dl(), { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
  }

  function renderModRightPanel() {
    if (!hubModContent || !hubModSubtabs) return;
    const data = modCacheData || {};
    const tier = getModTierRank(getModRoleStr());
    if (activeModSubtab === "codes" && tier < 2) activeModSubtab = "reports";

    const bans = Array.isArray(data.bans) ? data.bans : [];
    const activeLogBans = Array.isArray(data.activeLogBans) ? data.activeLogBans : [];
    const mutes = Array.isArray(data.mutes) ? data.mutes : [];
    const reports = Array.isArray(data.reports) ? data.reports : [];
    const topReported = Array.isArray(data.topReported) ? data.topReported : [];
    const staffList = Array.isArray(data.staffList) ? data.staffList : [];
    const vipCodes = Array.isArray(data.vipCodes) ? data.vipCodes : [];
    const unusedVipCount = vipCodes.filter((c) => !c.used).length;

    const tabs = [
      { id: "reports", label: tr("📢 Reports", "📢 Reportes") + " (" + reports.length + ")" },
      { id: "bans", label: tr("⛔ Bans", "⛔ Bans") + " (" + (activeLogBans.length + bans.length) + ")" },
      { id: "staff", label: tr("👥 Equipa", "👥 Equipo") + " (" + staffList.length + ")" }
    ];
    if (tier >= 2) {
      tabs.push({ id: "codes", label: "🎟️ VIP (" + unusedVipCount + "/" + vipCodes.length + ")" });
    }

    hubModSubtabs.innerHTML = tabs.map((t) =>
      '<button type="button" class="mod-subtab' + (activeModSubtab === t.id ? ' active' : '') + '" data-mod-subtab="' + t.id + '">' + escHtml(t.label) + '</button>'
    ).join("");

    hubModSubtabs.querySelectorAll(".mod-subtab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeModSubtab = btn.getAttribute("data-mod-subtab") || "reports";
        renderModRightPanel();
      });
    });

    if (activeModSubtab === "reports") {
      const repsHtml = reports.length
        ? reports.map((r) =>
            '<div class="mod-item-row">' +
              '<div class="mod-item-main">' +
                '<div class="mod-item-title">' +
                  '<span class="mod-cnt-chip">#' + Number(r.index) + '</span>' +
                  '<span class="mod-pill-click" data-fill-target="' + escHtml(r.reported || "") + '">' + escHtml(r.reported || "?") + '</span>' +
                  '<span class="sub">' + tr("por ", "por ") + escHtml(r.reporter || "?") + '</span>' +
                '</div>' +
                '<div class="mod-item-sub">' + escHtml(r.motivo || tr("Sem motivo", "Sin motivo")) + (r.time ? (" · " + escHtml(formatModTs(r.time))) : "") + '</div>' +
              '</div>' +
              '<div class="mod-item-actions">' +
                '<button type="button" class="mod-inline-btn is-danger" data-quick-cmd="!unreport ' + Number(r.index) + '" title="!unreport ' + Number(r.index) + '">✕ !unreport</button>' +
              '</div>' +
            '</div>'
          ).join("")
        : '<div class="sub" style="margin-bottom:10px;">' + tr("Sem reports ativos na fila.", "Sin reportes activos en cola.") + '</div>';

      const topHtml = topReported.length
        ? '<div class="mod-roster-bar">' + topReported.map((t) => {
            const hasNick = t.name && t.name !== "(sem nick)";
            const disp = hasNick
              ? t.name
              : (tr("(sem nick)", "(sin nick)") + " (" + String(t.key || "").replace(/^a:/, "").slice(0, 6) + ")");
            return '<button type="button" class="mod-roster-pill"' +
              (hasNick ? (' data-fill-target="' + escHtml(t.name) + '"') : ' style="opacity:0.7;cursor:default;"') + '>' +
              '<span>' + escHtml(disp) + '</span>' +
              '<span class="mod-cnt-chip">' + Number(t.count) + '×</span>' +
            '</button>';
          }).join("") + '</div>'
        : '<div class="sub">' + tr("Sem histórico agregado de reports.", "Sin historial agregado.") + '</div>';

      hubModContent.innerHTML =
        '<div class="hub-card-subhdr">' + tr("📢 Reports Ativos (", "📢 Reportes Activos (") + reports.length + (data.reportsTotal > reports.length ? ("/" + data.reportsTotal) : "") + ')</div>' +
        repsHtml +
        '<div class="hub-card-subhdr" style="margin-top:10px;">' + tr("📊 Mais Reportados", "📊 Más Reportados") + '</div>' +
        topHtml;
    } else if (activeModSubtab === "bans") {
      const logBansHtml = activeLogBans.length
        ? activeLogBans.map((b) => {
            const unbanCmd = b.isLowElo ? ("!desbanirlowelo " + b.playerName) : ("!desbanirreport " + b.playerName);
            return '<div class="mod-item-row">' +
              '<div class="mod-item-main">' +
                '<div class="mod-item-title">' +
                  '<span class="mod-pill-click" data-fill-target="' + escHtml(b.playerName) + '">' + escHtml(b.playerName) + '</span>' +
                  '<span class="mod-cnt-chip">' + (b.isLowElo ? "Low-ELO" : "Report") + '</span>' +
                  (b.elo != null ? '<span class="sub">ELO ' + escHtml(String(b.elo)) + '</span>' : '') +
                '</div>' +
                '<div class="mod-item-sub">' + escHtml(b.reason || "") + (b.unbanDate ? (" · " + tr("Até ", "Hasta ") + escHtml(formatModTs(b.unbanDate))) : "") + '</div>' +
              '</div>' +
              (tier >= 2
                ? '<div class="mod-item-actions"><button type="button" class="mod-inline-btn" data-quick-cmd="' + escHtml(unbanCmd) + '" title="' + escHtml(unbanCmd) + '">🔓</button></div>'
                : '') +
            '</div>';
          }).join("")
        : '<div class="sub" style="margin-bottom:8px;">' + tr("Sem bans ativos no registo Low-ELO/Reports.", "Sin bans activos de Low-ELO/Reportes.") + '</div>';

      const roomBansHtml = bans.length
        ? bans.map((b) => {
            const bName = b && typeof b === "object" ? String(b.name || "?") : String(b);
            const bCount = b && typeof b === "object" && b.count > 1 ? Number(b.count) : 1;
            const looksUrl = /(haxball\.app|http)/i.test(bName);
            return '<div class="mod-item-row">' +
              '<div class="mod-item-main">' +
                '<div class="mod-item-title">' +
                  '<span>⛔</span>' +
                  '<span class="mod-pill-click" data-fill-target="' + escHtml(bName) + '">' + escHtml(bName) + '</span>' +
                  (bCount > 1 ? '<span class="mod-cnt-chip">×' + bCount + '</span>' : '') +
                '</div>' +
              '</div>' +
              (!looksUrl
                ? '<div class="mod-item-actions"><button type="button" class="mod-inline-btn" data-quick-cmd="!unban ' + escHtml(bName) + '" title="!unban ' + escHtml(bName) + '">🔓 !unban</button></div>'
                : '') +
            '</div>';
          }).join("")
        : '<div class="sub" style="margin-bottom:8px;">' + tr("Nenhum ban na lista da sala.", "Ningún ban en la lista de la sala.") + '</div>';

      const mutesHtml = mutes.length
        ? mutes.map((m) => {
            const mName = typeof m === "object" ? (m.name || m.auth || "?") : String(m);
            const mAuth = typeof m === "object" && m.auth ? String(m.auth) : "";
            return '<div class="mod-item-row">' +
              '<div class="mod-item-main">' +
                '<div class="mod-item-title"><span>🔇</span><span class="mod-pill-click" data-fill-target="' + escHtml(mName) + '">' + escHtml(mName) + '</span></div>' +
                (mAuth && mAuth !== mName ? '<div class="mod-item-sub">' + escHtml(mAuth.slice(0, 18) + (mAuth.length > 18 ? "…" : "")) + '</div>' : '') +
              '</div>' +
            '</div>';
          }).join("")
        : '<div class="sub">' + tr("Sem jogadores mutados neste momento.", "Sin jugadores silenciados ahora.") + '</div>';

      hubModContent.innerHTML =
        '<div class="hub-card-subhdr">' + tr("📉 Bans Automáticos (Low-ELO / Reports) (", "📉 Bans Automáticos (Low-ELO / Reportes) (") + activeLogBans.length + ')</div>' +
        logBansHtml +
        '<div class="hub-card-subhdr" style="margin-top:10px;">⛔ Bans da Sala (' + bans.length + (data.bansTotal > bans.length ? (" / " + data.bansTotal + " total") : "") + ')</div>' +
        roomBansHtml +
        '<div class="hub-card-subhdr" style="margin-top:10px;">🔇 Mutes Ativos (' + mutes.length + ')</div>' +
        mutesHtml;
    } else if (activeModSubtab === "staff") {
      const rosterLow = new Set();
      if (lastStatus && lastStatus.roster && typeof lastStatus.roster === "object") {
        Object.keys(lastStatus.roster).forEach((k) => rosterLow.add(String(k).trim().toLowerCase()));
      }
      hubModContent.innerHTML = staffList.length
        ? staffList.map((s) => {
            const sr = String(s.role || "").toLowerCase();
            const rIcon = sr === "master" ? "👑" : (sr === "admin" ? "⚡" : "🛡️");
            const isOnline = rosterLow.has(String(s.name || "").trim().toLowerCase());
            return '<div class="mod-item-row">' +
              '<div class="mod-item-main">' +
                '<div class="mod-item-title">' +
                  '<span>' + rIcon + '</span>' +
                  '<span class="mod-pill-click" data-fill-target="' + escHtml(s.name) + '">' + escHtml(s.name) + '</span>' +
                  '<span class="mod-cnt-chip">' + escHtml(sr.toUpperCase()) + '</span>' +
                  (isOnline ? '<span class="mod-cnt-chip" style="color:#56d364;">🟢 Online</span>' : '') +
                '</div>' +
                '<div class="mod-item-sub">ELO ' + Number(s.elo || 0) + (s.rank ? (" · #" + s.rank) : "") + '</div>' +
              '</div>' +
            '</div>';
          }).join("")
        : '<div class="sub">' + tr("Sem membros de equipa registados.", "Sin miembros del equipo registrados.") + '</div>';
    } else if (activeModSubtab === "codes" && tier >= 2) {
      const sortedCodes = vipCodes.slice().sort((a, b) => Number(!!a.used) - Number(!!b.used) || (b.generatedAt || 0) - (a.generatedAt || 0));
      hubModContent.innerHTML = sortedCodes.length
        ? sortedCodes.slice(0, 40).map((c) => {
            const expTxt = c.expiresAt ? formatModTs(c.expiresAt) : "";
            return '<div class="mod-item-row" style="' + (c.used ? 'opacity:0.58;' : '') + '">' +
              '<div class="mod-item-main">' +
                '<div class="mod-item-title">' +
                  '<span class="mod-code-mono">' + escHtml(c.code) + '</span>' +
                  '<span class="mod-cnt-chip">' + (c.used ? tr("Usado", "Usado") : tr("Livre", "Libre")) + '</span>' +
                '</div>' +
                '<div class="mod-item-sub">' +
                  (c.used
                    ? (tr("Por ", "Por ") + escHtml(c.usedBy || "?") + (c.usedAt ? (" · " + escHtml(formatModTs(c.usedAt))) : ""))
                    : (expTxt ? (tr("Expira: ", "Expira: ") + escHtml(expTxt)) : tr("Disponível para ativar", "Disponible para activar"))) +
                '</div>' +
              '</div>' +
              (!c.used
                ? '<div class="mod-item-actions"><button type="button" class="mod-inline-btn" data-copy-code="' + escHtml(c.code) + '">📋 ' + tr("Copiar", "Copiar") + '</button></div>'
                : '') +
            '</div>';
          }).join("")
        : '<div class="sub">' + tr("Nenhum código VIP encontrado.", "No hay códigos VIP.") + '</div>';
    }

    hubModContent.querySelectorAll("[data-fill-target]").forEach((el) => {
      el.addEventListener("click", () => {
        const nick = el.getAttribute("data-fill-target") || "";
        if (nick) {
          setModTarget(nick);
          showToast(tr("Alvo selecionado: " + nick, "Objetivo seleccionado: " + nick));
        }
      });
    });

    hubModContent.querySelectorAll("[data-quick-cmd]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const cmd = btn.getAttribute("data-quick-cmd");
        if (!cmd) return;
        const sent = await sendCmd(cmd);
        if (sent) {
          setTimeout(() => {
            if (hubIsOpen && activeHubTab === "mod") loadModData(true);
          }, 900);
        }
      });
    });

    hubModContent.querySelectorAll("[data-copy-code]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const code = btn.getAttribute("data-copy-code") || "";
        if (!code) return;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(code);
          }
          showToast(tr("Código copiado: " + code, "Código copiado: " + code));
        } catch (e) {
          if (hubModValInput) hubModValInput.value = code;
          showToast(code);
        }
      });
    });
  }

  async function loadModData(silent) {
    renderModRoster();
    renderModPanelForRole();
    if (!silent && !modCacheData && hubModContent) {
      hubModContent.innerHTML = '<div class="sub">' + tr("A carregar registos…", "Cargando registros…") + '</div>';
    }
    const requester = myProfileNick || (await api.getPlayerNick()) || "";
    const res = await api.fetchHubMod(requester);
    if (!res || !res.ok || !res.data) {
      if (res && res.data && res.data.forbidden) {
        const modTabBtn = document.querySelector('.hub-tab-btn[data-hub-tab="mod"]');
        if (modTabBtn) modTabBtn.classList.add("hidden");
        if (activeHubTab === "mod") switchHubTab("profile");
        showToast(tr("Acesso reservado a Helpers, Moderadores, Admins e Dono.", "Acceso reservado a Helpers, Moderadores, Admins y Dueño."), true);
        return;
      }
      if (!silent && hubModContent) {
        hubModContent.innerHTML = '<div class="sub">' + tr("Erro ao carregar moderação.", "Error al cargar la moderación.") + '</div>';
      }
      return;
    }
    modCacheData = res.data;
    renderModPanelForRole();
    renderModRoster();
    renderModRightPanel();
  }

  if (btnHubModClearTarget) {
    btnHubModClearTarget.addEventListener("click", () => setModTarget(""));
  }
  if (hubModTargetInput) {
    hubModTargetInput.addEventListener("input", () => renderModRoster());
    attachNickAutocomplete(hubModTargetInput, {
      skipWhen: (q) => q.startsWith("#") || q.toLowerCase() === "all",
      onSelect: (it) => setModTarget(it.name)
    });
  }
  document.querySelectorAll(".mod-val-chip[data-mod-val]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (hubModValInput) hubModValInput.value = btn.getAttribute("data-mod-val") || "";
    });
  });
})();
