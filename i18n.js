(function (root) {
  "use strict";

  function normalizeLang(val) {
    const s = String(val || "").trim().toLowerCase();
    if (!s) return "";
    if (s === "es" || s.startsWith("es-") || s.startsWith("es_") || s === "spanish" || s === "espanhol" || s === "español") return "es";
    if (s === "pt" || s.startsWith("pt-") || s.startsWith("pt_") || s === "portuguese" || s === "portugues" || s === "português") return "pt";
    return "";
  }

  function resolveLang(val) {
    return normalizeLang(val) === "es" ? "es" : "pt";
  }

  function tx(lang, ptText, esText) {
    return resolveLang(lang) === "es" ? esText : ptText;
  }

  function dateLocale(lang) {
    return resolveLang(lang) === "es" ? "es-ES" : "pt-PT";
  }

  const STATIC_TEXT_ES = {
    "🔄 Atualizar": "🔄 Actualizar",
    "✕ Voltar ao Jogo (F10)": "✕ Volver al Juego (F10)",
    "👤 Perfil & H2H": "👤 Perfil & H2H",
    "🏆 Rankings & Season": "🏆 Rankings & Temporada",
    "🪙 Loja & Missões": "🪙 Tienda & Misiones",
    "🎨 Kits, VIP & Conta": "🎨 Kits, VIP & Cuenta",
    "🎬 Golos": "🎬 Goles",
    "🛡️ Moderação": "🛡️ Moderación",
    "Ver Perfil": "Ver Perfil",
    "👤 Meu Perfil": "👤 Mi Perfil",
    "⚔️ Comparador Direto (H2H & Dupla)": "⚔️ Comparador Directo (H2H & Dúo)",
    "Comparar": "Comparar",
    "Procura um nick para ver stats completas, duplas, rivais e histórico.": "Busca un nick para ver stats completas, dúos, rivales e historial.",
    "ELO (Top 100)": "ELO (Top 100)",
    "⚽ Golos": "⚽ Goles",
    "👟 Assists": "👟 Asist.",
    "🧤 Defesas": "🧤 Paradas",
    "🥅 GKs": "🥅 POR",
    "🧲 Interceções": "🧲 Intercep.",
    "🪙 Moedas": "🪙 Monedas",
    "📅 Jogos Hoje": "📅 Partidos Hoy",
    "🎯 Penáltis": "🎯 Penaltis",
    "🤝 Duplas": "🤝 Dúos",
    "⚔️ Rivais": "⚔️ Rivales",
    "📉 Worst ELO": "📉 Peor ELO",
    "🛒 Loja da Sala (compra direta no chat)": "🛒 Tienda de la Sala (compra directa en el chat)",
    "🎁 Caixa Mistério": "🎁 Caja Misteriosa",
    "VIP 3d/7d, Jackpot até 7000🪙, Boost ELO, Avatar ou !cut.": "VIP 3d/7d, Jackpot hasta 7000🪙, Boost ELO, Avatar o !cut.",
    "Abrir Caixa": "Abrir Caja",
    "⚡ Boost ELO (1h)": "⚡ Boost ELO (1h)",
    "+50% ELO nas vitórias e bónus MVP durante 1 hora.": "+50% ELO en victorias y bonus MVP durante 1 hora.",
    "Comprar Boost": "Comprar Boost",
    "🛡️ Proteção Low ELO": "🛡️ Protección Low ELO",
    "Impede até 3 expulsões por low ELO.": "Evita hasta 3 expulsiones por low ELO.",
    "Comprar 3× Proteção": "Comprar 3× Protección",
    "🧹 Limpar CLS": "🧹 Limpiar CLS",
    "Zera o teu contador de derrotas seguidas (CLS → 0).": "Reinicia tu contador de derrotas seguidas (CLS → 0).",
    "Limpar CLS": "Limpiar CLS",
    "✂️ Créditos !cut (5×)": "✂️ Créditos !cut (5×)",
    "5 usos do comando !cut para cortar fila em segurança.": "5 usos del comando !cut para colarse en la fila sin riesgo.",
    "Comprar 5× Cut": "Comprar 5× Cut",
    "🎭 Avatar Custom (30d)": "🎭 Avatar Custom (30d)",
    "Permite usar !avatar personalizado durante 30 dias.": "Permite usar !avatar personalizado durante 30 días.",
    "Comprar Avatar": "Comprar Avatar",
    "💎 VIP Mensal (30d)": "💎 VIP Mensal (30d)",
    "Cor no chat, kits, avatar, prioridade e bónus de prémio.": "Color en chat, kits, avatar, prioridad y bonus de premio.",
    "Comprar VIP 30d": "Comprar VIP 30d",
    "🎯 Missões Diárias (3v3 Ranked)": "🎯 Misiones Diarias (3v3 Ranked)",
    "🎨 Cor do Nome VIP (!vipcolor)": "🎨 Color del Nombre VIP (!vipcolor)",
    "Azul VIP": "Azul VIP",
    "Roxo": "Morado",
    "Dourado": "Dorado",
    "Ciano": "Cian",
    "Lima": "Lima",
    "🎭 Avatar & Kits VIP": "🎭 Avatar & Kits VIP",
    "Aplicar !avatar": "Aplicar !avatar",
    "Limpar": "Limpiar",
    "🎄 Kit Natal": "🎄 Kit Navidad",
    "Kits Guardados (!meuskits)": "Kits Guardados (!meuskits)",
    "💾 Guardar Kit Atual": "💾 Guardar Kit Actual",
    "🎨 Ver Kits Sala": "🎨 Ver Kits Sala",
    "🔑 Conta, Recuperação & VIP": "🔑 Cuenta, Recuperación & VIP",
    "Definir (!definircodigo)": "Definir (!definircodigo)",
    "Recuperar (!recuperar)": "Recuperar (!recuperar)",
    "💎 Ativar VIP": "💎 Activar VIP",
    "👁️ Ver Código": "👁️ Ver Código",
    "💎 VIP Info": "💎 VIP Info",
    "⏳ Validade VIP": "⏳ Validez VIP",
    "✨ Vantagens": "✨ Ventajas",
    "🔇 Chat & Privacidade": "🔇 Chat & Privacidad",
    "Ignorar": "Silenciar",
    "Desbloquear": "Desbloquear",
    "📋 Lista Ignorados": "📋 Lista Silenciados",
    "🧹 Limpar !cls (1000🪙)": "🧹 Limpiar !cls (1000🪙)",
    "🎬 Seleciona um golo para ver": "🎬 Selecciona un gol para verlo",
    "⚽ Escolhe um golo à direita para ver o replay instantâneo a 60fps.": "⚽ Elige un gol a la derecha para ver el replay instantáneo a 60fps.",
    "📅 Golos de Hoje": "📅 Goles de Hoy",
    "🗓️ Últimos 7 Dias": "🗓️ Últimos 7 Días",
    "🛡️ Centro de Moderação": "🛡️ Centro de Moderación",
    "📋 Registo Atual da Sala": "📋 Registro Actual de la Sala",
    "A verificar sala…": "Comprobando sala…",
    "A carregar dados da sala…": "Cargando datos de la sala…",
    "⬆️ Nova versão disponível": "⬆️ Nueva versión disponible",
    "Atualizar": "Actualizar",
    "▶ Entrar na Sala": "▶ Entrar en la Sala",
    "📊 Abrir Hub FutsalTuga (F10)": "📊 Abrir Hub FutsalTuga (F10)",
    "⚡ Em Jogo": "⚡ En Juego",
    "⚙️ Config": "⚙️ Ajustes",
    "⚽ Partida": "⚽ Partido",
    "🎲 Apostas Rápidas": "🎲 Apuestas Rápidas",
    "!bet odds": "!bet odds",
    "!bet help": "!bet help",
    "🔴 Red": "🔴 Red",
    "🔵 Blue": "🔵 Blue",
    "🏅 MVP": "🏅 MVP",
    "🎯 Exato": "🎯 Exacto",
    "ℹ️ Sala": "ℹ️ Sala",
    "🔄 Substituir (!s)": "🔄 Sustituir (!s)",
    "Quem sai?": "¿Quién sale?",
    "🔄 Trocar": "🔄 Cambiar",
    "🛒 Loja": "🛒 Tienda",
    "🎁 Caixa": "🎁 Caja",
    "✂️ 5× Cut": "✂️ 5× Cut",
    "🛡️ Proteção": "🛡️ Protección",
    "🧹 CLS": "🧹 CLS",
    "💎 VIP 30d": "💎 VIP 30d",
    "⚙️ Desempenho": "⚙️ Rendimiento",
    "Limite de FPS": "Límite de FPS",
    "Esconder Chat": "Ocultar Chat",
    "Ocultar mensagens de sistema": "Ocultar mensajes de sistema",
    "Mostrar relógio em jogo": "Mostrar reloj en juego",
    "📊 Mini-HUD em campo (Rating)": "📊 Mini-HUD en campo (Rating)",
    "Mostrar estado no Discord": "Mostrar estado en Discord",
    "🔔 Alertas (campo / 3v3)": "🔔 Alertas (campo / 3v3)",
    "⬆️ Atualizar automaticamente": "⬆️ Actualizar automáticamente",
    "Largura do Chat": "Ancho del Chat",
    "Altura do Chat": "Alto del Chat",
    "Repor tamanho padrão (800×150)": "Restablecer tamaño (800×150)",
    "🔑 Atalhos": "🔑 Atajos",
    "🔄 Procurar updates": "🔄 Buscar updates",
    "💬 Abrir Discord": "💬 Abrir Discord",
    "🌐 Idioma": "🌐 Idioma",
    "👤 Perfis da App": "👤 Perfiles de la App",
    "👤 Gerir Perfis": "👤 Gestionar Perfiles",
    "📱 Na App": "📱 En la App",
    "Todos": "Todos",
    "Online": "Online"
  };

  const PLACEHOLDER_ES = {
    "Pesquisar nick do jogador (ex: kitopt3)...": "Buscar nick del jugador (ej: kitopt3)...",
    "Jogador A": "Jugador A",
    "Jogador B": "Jugador B",
    "Filtrar jogador...": "Filtrar jugador...",
    "Ex: ⚽ ou 99": "Ej: ⚽ o 99",
    "Código secreto pessoal": "Código secreto personal",
    "Código VIP (ex: FT-...)": "Código VIP (ej: FT-...)",
    "Nick para ignorar/desbloquear": "Nick para silenciar/desbloquear",
    "Nick, #ID (ex: #12) ou 'all'": "Nick, #ID (ej: #12) o 'all'",
    "Valor / Dias / Minutos / Motivo": "Valor / Días / Minutos / Motivo",
    "Valor 🪙": "Cantidad 🪙",
    "Resultado ex: 3-1": "Resultado ej: 3-1"
  };

  const TITLE_ES = {
    "Trocar Jogador A e B": "Intercambiar Jugador A y B",
    "Play / Pause": "Reproducir / Pausar",
    "Reiniciar replay": "Reiniciar replay",
    "Velocidade": "Velocidad",
    "Valor da aposta": "Cantidad de la apuesta",
    "Ver odds atuais": "Ver cuotas actuales",
    "Ver regras das apostas": "Ver reglas de apuestas",
    "Escolher jogador em campo para MVP": "Elegir jugador en campo para MVP",
    "Apostar no MVP da partida": "Apostar al MVP del partido",
    "Apostar no resultado exato": "Apostar al resultado exacto",
    "Passar à frente na fila": "Colarse primero en la fila",
    "Ativar ou desativar modo Natal": "Activar o desactivar modo Navidad",
    "Guardar kit atual da equipa": "Guardar kit actual del equipo",
    "Ver kits guardados": "Ver kits guardados",
    "Ver/escolher cor do chat VIP": "Ver/elegir color del chat VIP",
    "Ver validade do teu VIP": "Ver validez de tu VIP",
    "Jogador disponível do banco a entrar": "Jugador disponible del banquillo para entrar",
    "Executar substituição (!s)": "Ejecutar sustitución (!s)",
    "Ver probabilidades da Caixa Mistério": "Ver probabilidades de la Caja Misteriosa",
    "Ecrã inteiro (duplo clique)": "Pantalla completa (doble clic)",
    "Caixa Mistério (2000 🪙)": "Caja Misteriosa (2000 🪙)",
    "Avatar Custom 30d (1000 🪙)": "Avatar Custom 30d (1000 🪙)",
    "5× Créditos !cut (2500 🪙)": "5× Créditos !cut (2500 🪙)",
    "Boost ELO 1h (3000 🪙)": "Boost ELO 1h (3000 🪙)",
    "3× Proteção Low ELO (3000 🪙)": "3× Protección Low ELO (3000 🪙)",
    "Limpar contador CLS (1000 🪙)": "Reiniciar contador CLS (1000 🪙)",
    "VIP Mensal 30d (20000 🪙)": "VIP Mensal 30d (20000 🪙)",
    "VSync nativo do monitor (mais leve para portáteis e PCs fracos)": "VSync nativo del monitor (más ligero para portátiles y PCs lentos)",
    "Diminuir zoom": "Reducir zoom",
    "Aumentar zoom": "Aumentar zoom",
    "Expandir / recolher lista": "Expandir / contraer lista",
    "Atualizar lista": "Actualizar lista",
    "Limpar alvo": "Limpiar objetivo"
  };

  function applyDomLanguage(doc, lang) {
    if (!doc || !doc.documentElement) return;
    const activeLang = resolveLang(lang);
    doc.documentElement.lang = activeLang;

    const staticEls = doc.querySelectorAll(
      "h1, h3, button, option, p, label > span, .fps-header-row > span:first-child, " +
      ".zoom-row > span:first-child, .hub-card-hdr, .hub-card-subhdr, .hub-profiles-lbl, .shop-item-top > span:first-child, .shop-item-title-group > span:first-child, " +
      ".vip-sub-hdr > span, .quick-shop-btn > span:first-child, .goals-video-empty > span, .hub-sub"
    );
    staticEls.forEach((el) => {
      if (!el || el.closest("#hub-profile-content, #hub-rk-table-wrap, #hub-h2h-result, #hub-goals-list, #hub-mod-content, #hub-mod-actions, #hub-mod-roster, #hub-mod-role-badge, #hub-mod-subtabs, #hub-missions-list, #hub-kits-list, #hub-shop-wallet, #vip-sub-mates, #vip-quick-kits-row, #active-perks-cmd-grid, #lang-onboarding-overlay, #profiles-modal-overlay, #box-odds-modal-overlay, #quick-app-users-list, #quick-app-users-count, .ft-suggest-menu, #hub-profile-chip")) {
        return;
      }
      const hasChildEls = el.children && el.children.length > 0;
      if (hasChildEls) return;
      if (el.dataset.ftPtText === undefined) {
        const raw = String(el.textContent || "").trim();
        if (STATIC_TEXT_ES[raw]) el.dataset.ftPtText = raw;
      }
      if (el.dataset.ftPtText !== undefined) {
        const pt = el.dataset.ftPtText;
        el.textContent = activeLang === "es" ? (STATIC_TEXT_ES[pt] || pt) : pt;
      }
    });

    doc.querySelectorAll("input[placeholder]").forEach((inp) => {
      if (inp.dataset.ftPtPh === undefined) {
        const ph = String(inp.getAttribute("placeholder") || "");
        if (PLACEHOLDER_ES[ph]) inp.dataset.ftPtPh = ph;
      }
      if (inp.dataset.ftPtPh !== undefined) {
        const pt = inp.dataset.ftPtPh;
        inp.setAttribute("placeholder", activeLang === "es" ? (PLACEHOLDER_ES[pt] || pt) : pt);
      }
    });

    doc.querySelectorAll("[title]").forEach((el) => {
      if (el.closest("#hub-profile-content, #hub-mod-content, #hub-mod-actions, #hub-mod-roster, #hub-mod-subtabs, #vip-quick-kits-row, #active-perks-cmd-grid, #lang-onboarding-overlay, #quick-app-users-list, .ft-suggest-menu")) return;
      if (el.dataset.ftPtTitle === undefined) {
        const tt = String(el.getAttribute("title") || "");
        if (TITLE_ES[tt]) el.dataset.ftPtTitle = tt;
      }
      if (el.dataset.ftPtTitle !== undefined) {
        const pt = el.dataset.ftPtTitle;
        el.setAttribute("title", activeLang === "es" ? (TITLE_ES[pt] || pt) : pt);
      }
    });

    const otherNotice = doc.getElementById("other-room-notice");
    if (otherNotice) {
      if (otherNotice.dataset.ftPtHtml === undefined) {
        otherNotice.dataset.ftPtHtml = otherNotice.innerHTML;
      }
      otherNotice.innerHTML = activeLang === "es"
        ? '<div style="background: rgba(56, 189, 248, 0.08); border: 1px solid rgba(56, 189, 248, 0.28); border-radius: 8px; padding: 9px 10px; font-size: 11.5px; color: #cbd5e1; line-height: 1.45;">' +
            '<strong style="color: #7dd3fc; display: block; margin-bottom: 3px;">🌐 Estás en otra sala</strong>' +
            'Las opciones de FutsalTuga (Apuestas, VIP, Tienda y ELO) se ocultan fuera de la sala.<br />' +
            '<span style="color: #9aa5b4;">Usa <b>▶ Entrar en la Sala</b> arriba para volver a FutsalTuga.</span>' +
          '</div>'
        : otherNotice.dataset.ftPtHtml;
    }

    const hintEl = doc.querySelector("#tab-cfg .hint");
    if (hintEl) {
      if (hintEl.dataset.ftPtHtml === undefined) {
        hintEl.dataset.ftPtHtml = hintEl.innerHTML;
      }
      hintEl.innerHTML = activeLang === "es"
        ? '• <code>F9</code> muestra/oculta la barra lateral.<br />' +
          '• <code>F10</code> abre/cierra el <strong>Hub FutsalTuga</strong>.<br />' +
          '• <code>ESC</code> muestra ELO, stats 3v3 y misiones.'
        : hintEl.dataset.ftPtHtml;
    }
  }

  function translatePalmaresLabel(lang, label) {
    if (resolveLang(lang) !== "es") return String(label || "");
    return String(label || "")
      .replace("Campeão", "Campeón")
      .replace("2.º Lugar", "2.º Puesto")
      .replace("3.º Lugar", "3.º Puesto")
      .replace("Artilheiro", "Goleador")
      .replace("Rei Assists", "Rey Asist.")
      .replace("Melhor GR", "Mejor POR")
      .replace("Mais Jogos", "Más Partidos")
      .replace("Mais Defesas", "Más Paradas")
      .replace("Interceções", "Intercepciones")
      .replace("Melhor WR", "Mejor WR")
      .replace("Melhor GPG", "Mejor GPG")
      .replace("Melhor Rating", "Mejor Rating")
      .replace("Dupla", "Dúo");
  }

  const api = {
    normalizeLang,
    resolveLang,
    tx,
    dateLocale,
    applyDomLanguage,
    translatePalmaresLabel
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.FutsalI18n = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
