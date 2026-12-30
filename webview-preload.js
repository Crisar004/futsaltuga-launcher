// Executado dentro do https://www.haxball.com/play
(function () {
  const FUTSAL_INSTANT_BOOT_CSS = `
    body > .header,
    .site-header,
    header {
      display: none !important;
    }
    iframe.gameframe,
    body > iframe {
      position: fixed !important;
      inset: 0 !important;
      width: 100vw !important;
      height: 100vh !important;
      border: none !important;
      z-index: 9999 !important;
    }
    html, body {
      background-color: #081512 !important;
      background-image:
        radial-gradient(circle at 20% 20%, rgba(220, 38, 38, 0.14), transparent 45%),
        radial-gradient(circle at 80% 80%, rgba(234, 179, 8, 0.12), transparent 45%),
        url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140' viewBox='0 0 140 140'%3E%3Cg opacity='0.18'%3E%3Cpath d='M28 45 V24 C28 16 40 16 40 24' fill='none' stroke='%23ef4444' stroke-width='4.5' stroke-linecap='round'/%3E%3Cpath d='M28 45 V24 C28 16 40 16 40 24' fill='none' stroke='%23ffffff' stroke-width='4.5' stroke-dasharray='4 5' stroke-linecap='round'/%3E%3Crect x='84' y='26' width='22' height='18' rx='3' fill='%23dc2626'/%3E%3Crect x='93' y='26' width='4' height='18' fill='%23fbbf24'/%3E%3Crect x='84' y='33' width='22' height='4' fill='%23fbbf24'/%3E%3Cpath d='M95 26 C90 19 85 23 95 26 C105 23 100 19 95 26' fill='none' stroke='%23fbbf24' stroke-width='2'/%3E%3Ctext x='24' y='108' font-size='18' fill='%2393c5fd'%3E%E2%9D%84%3C/text%3E%3Ctext x='92' y='110' font-size='16' fill='%23fde047'%3E%E2%9C%A6%3C/text%3E%3C/g%3E%3C/svg%3E") !important;
      background-repeat: repeat !important;
      background-attachment: fixed !important;
    }
    .loader-view .dialog,
    .connecting-view .dialog,
    .disconnected-view .dialog,
    .choose-nickname-view .dialog {
      background: #11161e !important;
      border: 1px solid #2b3648 !important;
      border-radius: 14px !important;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.55) !important;
      backdrop-filter: none !important;
      height: auto !important;
      min-height: 0 !important;
      width: 360px !important;
      padding: 18px 22px !important;
      gap: 10px !important;
    }
    .loader-view .dialog h1,
    .connecting-view .dialog h1,
    .disconnected-view .dialog h1,
    .choose-nickname-view .dialog h1 {
      margin-top: 0 !important;
      margin-bottom: 10px !important;
      padding-bottom: 8px !important;
      font-size: 16px !important;
      color: #f0f6fc !important;
      border-bottom: 2px solid #238636 !important;
    }
    .loader-view .spinner {
      margin: 14px auto 8px !important;
    }
    .loader-view .spinner > div {
      background-color: #56d364 !important;
      border-radius: 3px !important;
    }
    .loader-view .dialog::after {
      content: "FUTSALTUGA LAUNCHER" !important;
      display: block !important;
      text-align: center !important;
      font-size: 10.5px !important;
      font-weight: 700 !important;
      letter-spacing: 0.9px !important;
      color: #56d364 !important;
      opacity: 0.85 !important;
    }
    .connecting-view .dialog .log,
    .disconnected-view .dialog p {
      color: #9aa5b4 !important;
      line-height: 1.55 !important;
      font-size: 13px !important;
      margin-bottom: 12px !important;
    }
    .connecting-view button,
    .disconnected-view button,
    .choose-nickname-view button,
    .connecting-view .dialog button,
    .disconnected-view .dialog button,
    .choose-nickname-view .dialog button,
    .simple-dialog-view .dialog button,
    .room-password-view .dialog button,
    .create-room-view .dialog button {
      -webkit-appearance: none !important;
      appearance: none !important;
      background-color: #151e2b !important;
      background-image: linear-gradient(180deg, #172130 0%, #111926 100%) !important;
      border: 1px solid #28364a !important;
      border-radius: 8px !important;
      color: #e6edf3 !important;
      font-family: "Segoe UI", system-ui, -apple-system, sans-serif !important;
      font-size: 12.5px !important;
      font-weight: 600 !important;
      padding: 8px 14px !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04), 0 2px 6px rgba(0, 0, 0, 0.28) !important;
      cursor: pointer !important;
      transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease, transform 0.08s ease !important;
    }
    .connecting-view .dialog button,
    .disconnected-view .dialog button {
      width: 100% !important;
    }
    .choose-nickname-view button[data-hook="ok"] {
      background-color: #1e7e34 !important;
      background-image: linear-gradient(135deg, #238636, #16a34a) !important;
      border: 1px solid rgba(74, 222, 128, 0.45) !important;
      color: #ffffff !important;
      font-weight: 700 !important;
    }
    .dialog .label-input {
      background-color: #141c27 !important;
      border: 1px solid #28364a !important;
      border-radius: 8px !important;
      padding: 4px 5px 4px 10px !important;
      align-items: center !important;
    }
    .dialog .label-input label {
      color: #9aa5b4 !important;
      font-size: 12.5px !important;
      font-weight: 600 !important;
    }
    .choose-nickname-view .dialog input:not([type="range"]),
    .simple-dialog-view .dialog input:not([type="range"]),
    .room-password-view .dialog input:not([type="range"]),
    .create-room-view .dialog input:not([type="range"]) {
      background: #0b1018 !important;
      border: 1px solid #2b3a4f !important;
      border-radius: 8px !important;
      color: #e6edf3 !important;
      padding: 7px 10px !important;
      font-family: "Segoe UI", system-ui, -apple-system, sans-serif !important;
      font-size: 13px !important;
    }
    .choose-nickname-view .dialog input:focus:not([type="range"]),
    .simple-dialog-view .dialog input:focus:not([type="range"]),
    .room-password-view .dialog input:focus:not([type="range"]),
    .create-room-view .dialog input:focus:not([type="range"]) {
      border-color: #38bdf8 !important;
      outline: none !important;
    }
  `;

  try {
    const h = String(location.hostname || "");
    if (!h || /haxball\.com$/i.test(h)) {
      const { webFrame } = require("electron");
      if (webFrame && typeof webFrame.insertCSS === "function") {
        webFrame.insertCSS(FUTSAL_INSTANT_BOOT_CSS, { cssOrigin: "user" });
      }
    }
  } catch (e) { /* ignore */ }

  function getFpsCapFromArgv() {
    try {
      if (window !== window.top && window.top && typeof window.top.__futsalGetLiveCap === "function") {
        return Number(window.top.__futsalGetLiveCap()) || 0;
      }
    } catch (e) { /* ignore */ }
    try {
      const arg = (process && Array.isArray(process.argv) ? process.argv : []).find((a) =>
        String(a).startsWith("--futsal-fps-cap=")
      );
      if (arg) {
        const v = Number(arg.split("=")[1]);
        if (!isNaN(v)) return v;
      }
    } catch (e) { /* ignore */ }
    return 0;
  }
  let fpsCap = getFpsCapFromArgv();

  let perfLogsEnabled = (function () {
    try {
      const arg = (process && Array.isArray(process.argv) ? process.argv : []).find((a) =>
        String(a).startsWith("--futsal-perf-logs=")
      );
      return arg ? arg.split("=")[1] !== "0" : true;
    } catch (e) { return true; }
  })();

  const PERF_DELTA_CAP = 256;
  const PERF_IN_CAP = 128;
  const perfState = {
    deltaBuf: new Float64Array(PERF_DELTA_CAP),
    deltaIdx: 0,
    deltaLen: 0,
    waitBuf: new Float64Array(PERF_DELTA_CAP),
    waitIdx: 0,
    waitLen: 0,
    inBuf: new Float64Array(PERF_IN_CAP),
    inIdx: 0,
    inLen: 0,
    frames: 0,
    lastExecAt: 0,
    winStartAt: 0,
    maxDelta: 0,
    gt8: 0,
    gt16: 0,
    gt33: 0,
    workMax: 0,
    toActualMax: 0,
    rafWaitMax: 0,
    rafTotal: 0,
    timeoutHits: 0,
    timeoutDelaySum: 0,
    cancelHits: 0,
    pendingInputAt: 0,
    inCount: 0,
    inMax: 0,
    muts: 0,
    hooks: 0,
    hookTotalMs: 0,
    hookMaxMs: 0,
    hookMaxName: "",
    longTasks: 0,
    longTaskMaxMs: 0,
    lastSpikeSentAt: -3000
  };

  function resetPerfCounters(now) {
    perfState.deltaIdx = 0;
    perfState.deltaLen = 0;
    perfState.waitIdx = 0;
    perfState.waitLen = 0;
    perfState.inIdx = 0;
    perfState.inLen = 0;
    perfState.frames = 0;
    perfState.winStartAt = now || performance.now();
    perfState.maxDelta = 0;
    perfState.gt8 = 0;
    perfState.gt16 = 0;
    perfState.gt33 = 0;
    perfState.workMax = 0;
    perfState.toActualMax = 0;
    perfState.rafWaitMax = 0;
    perfState.rafTotal = 0;
    perfState.timeoutHits = 0;
    perfState.timeoutDelaySum = 0;
    perfState.cancelHits = 0;
    perfState.inCount = 0;
    perfState.inMax = 0;
    perfState.muts = 0;
    perfState.hooks = 0;
    perfState.hookTotalMs = 0;
    perfState.hookMaxMs = 0;
    perfState.hookMaxName = "";
    perfState.longTasks = 0;
    perfState.longTaskMaxMs = 0;
  }

  function sendPerfIpc(payload) {
    try {
      const { ipcRenderer } = require("electron");
      ipcRenderer.send("perf-log-sample", payload);
    } catch (e) { /* ignore */ }
  }

  function perfPercentile(buf, len, q) {
    if (!len) return 0;
    const copy = new Float64Array(len);
    for (let i = 0; i < len; i++) copy[i] = buf[i];
    copy.sort();
    const idx = Math.min(len - 1, Math.max(0, Math.floor((len - 1) * q)));
    return copy[idx];
  }

  function getPerfFrameMeta(win) {
    let tag = "top";
    try { tag = win === window.top ? "top" : "sub"; } catch (e) { tag = "sub"; }
    let hasCanvas = false;
    try {
      const doc = win && win.document;
      hasCanvas = !!(doc && doc.getElementsByTagName("canvas").length > 0);
    } catch (e) { hasCanvas = false; }
    return { tag, hasCanvas };
  }

  function recordPerfHook(name, ms) {
    if (!perfLogsEnabled) return;
    perfState.hooks++;
    perfState.hookTotalMs += ms;
    if (ms > perfState.hookMaxMs) {
      perfState.hookMaxMs = ms;
      perfState.hookMaxName = name;
    }
    const now = performance.now();
    if (ms >= 12 && (now - perfState.lastSpikeSentAt) > 2000) {
      perfState.lastSpikeSentAt = now;
      const meta = getPerfFrameMeta(window);
      sendPerfIpc({
        kind: "spike",
        reason: "hook_stall",
        frame: meta.tag,
        cap: fpsCap,
        hasCanvas: meta.hasCanvas,
        deltaMs: Number(ms.toFixed(1)),
        waitMs: 0,
        workMs: Number(ms.toFixed(1)),
        inDelayMs: 0,
        usedTimeout: false,
        hookMaxMs: Number(ms.toFixed(1)),
        hookMaxName: name
      });
    }
  }

  function recordPerfFrame(win, frameStartAt, delta, toWaitMs, rafWaitMs, workMs, usedTimeout, cap) {
    perfState.frames++;
    const waitMs = toWaitMs + rafWaitMs;
    if (delta > 0) {
      perfState.deltaBuf[perfState.deltaIdx] = delta;
      perfState.deltaIdx = (perfState.deltaIdx + 1) % PERF_DELTA_CAP;
      if (perfState.deltaLen < PERF_DELTA_CAP) perfState.deltaLen++;
      if (delta > perfState.maxDelta) perfState.maxDelta = delta;
      if (delta > 8) perfState.gt8++;
      if (delta > 16.7) perfState.gt16++;
      if (delta > 33.4) perfState.gt33++;
    }
    perfState.waitBuf[perfState.waitIdx] = waitMs;
    perfState.waitIdx = (perfState.waitIdx + 1) % PERF_DELTA_CAP;
    if (perfState.waitLen < PERF_DELTA_CAP) perfState.waitLen++;
    if (workMs > perfState.workMax) perfState.workMax = workMs;
    if (toWaitMs > perfState.toActualMax) perfState.toActualMax = toWaitMs;
    if (rafWaitMs > perfState.rafWaitMax) perfState.rafWaitMax = rafWaitMs;

    let inDelay = 0;
    if (perfState.pendingInputAt > 0) {
      inDelay = frameStartAt - perfState.pendingInputAt;
      perfState.pendingInputAt = 0;
      if (inDelay >= 0 && inDelay < 350) {
        perfState.inBuf[perfState.inIdx] = inDelay;
        perfState.inIdx = (perfState.inIdx + 1) % PERF_IN_CAP;
        if (perfState.inLen < PERF_IN_CAP) perfState.inLen++;
        perfState.inCount++;
        if (inDelay > perfState.inMax) perfState.inMax = inDelay;
      } else {
        inDelay = 0;
      }
    }

    const isFrameSpike = delta >= 15 && delta < 350;
    const isWorkSpike = workMs >= 8;
    const isInputSpike = inDelay >= 15;
    if ((isFrameSpike || isWorkSpike || isInputSpike) && perfState.frames > 12 &&
        (frameStartAt - perfState.lastSpikeSentAt) > 1500) {
      const meta = getPerfFrameMeta(win);
      if (meta.hasCanvas) {
        perfState.lastSpikeSentAt = frameStartAt;
        const reason = isWorkSpike ? "js_work" : (isInputSpike ? "input_delay" : "frame_spike");
        let focused = true;
        try { focused = !!(win.document && win.document.hasFocus()); } catch (e) { focused = true; }
        sendPerfIpc({
          kind: "spike",
          reason,
          frame: meta.tag,
          cap,
          hasCanvas: true,
          deltaMs: Number(delta.toFixed(1)),
          waitMs: Number(waitMs.toFixed(1)),
          toWaitMs: Number(toWaitMs.toFixed(1)),
          rafWaitMs: Number(rafWaitMs.toFixed(1)),
          workMs: Number(workMs.toFixed(1)),
          inDelayMs: Number(inDelay.toFixed(1)),
          usedTimeout,
          focused,
          hookMaxMs: Number(perfState.hookMaxMs.toFixed(1)),
          hookMaxName: perfState.hookMaxName
        });
      }
    }
  }

  function flushPerfSample(win, getCap) {
    if (!perfLogsEnabled) return;
    const capVal = typeof getCap === "function" ? getCap() : getCap;
    const now = win.performance.now();
    if (!perfState.winStartAt) perfState.winStartAt = now;
    const spanSec = Math.max(0.1, (now - perfState.winStartAt) / 1000);
    if (perfState.frames === 0 && perfState.muts === 0 && perfState.hooks === 0) {
      resetPerfCounters(now);
      return;
    }
    const meta = getPerfFrameMeta(win);
    if (perfState.frames === 0 && !meta.hasCanvas && meta.tag === "top" && perfState.hookMaxMs < 1.5) {
      resetPerfCounters(now);
      return;
    }
    const fps = Number((perfState.frames / spanSec).toFixed(1));
    const p50 = Number(perfPercentile(perfState.deltaBuf, perfState.deltaLen, 0.5).toFixed(2));
    const p95 = Number(perfPercentile(perfState.deltaBuf, perfState.deltaLen, 0.95).toFixed(2));
    const wait95 = Number(perfPercentile(perfState.waitBuf, perfState.waitLen, 0.95).toFixed(2));
    const in95 = Number(perfPercentile(perfState.inBuf, perfState.inLen, 0.95).toFixed(1));
    const toAvg = perfState.timeoutHits > 0
      ? Number((perfState.timeoutDelaySum / perfState.timeoutHits).toFixed(2))
      : 0;

    sendPerfIpc({
      kind: "summary",
      frame: meta.tag,
      cap: capVal,
      hasCanvas: meta.hasCanvas,
      fps,
      frames: perfState.frames,
      p50Ms: p50,
      p95Ms: p95,
      maxMs: Number(perfState.maxDelta.toFixed(1)),
      gt8: perfState.gt8,
      gt16: perfState.gt16,
      gt33: perfState.gt33,
      wait95Ms: wait95,
      toActualMaxMs: Number(perfState.toActualMax.toFixed(1)),
      rafWaitMaxMs: Number(perfState.rafWaitMax.toFixed(1)),
      workMaxMs: Number(perfState.workMax.toFixed(1)),
      rafTotal: perfState.rafTotal,
      timeoutHits: perfState.timeoutHits,
      toAvgMs: toAvg,
      cancelHits: perfState.cancelHits,
      inCount: perfState.inCount,
      in95Ms: in95,
      inMaxMs: Number(perfState.inMax.toFixed(1)),
      muts: perfState.muts,
      hookTotalMs: Number(perfState.hookTotalMs.toFixed(1)),
      hookMaxMs: Number(perfState.hookMaxMs.toFixed(1)),
      hookMaxName: perfState.hookMaxName,
      longTasks: perfState.longTasks,
      longTaskMaxMs: Number(perfState.longTaskMaxMs.toFixed(1))
    });
    resetPerfCounters(now);
  }

  function installPerfObservers(win, getCap) {
    if (!win || win.__futsalPerfObsInstalled) return;
    win.__futsalPerfObsInstalled = true;
    perfState.winStartAt = win.performance.now();

    const markInput = (e) => {
      if (!perfLogsEnabled || (e && e.repeat)) return;
      if (!perfState.pendingInputAt) {
        perfState.pendingInputAt = win.performance.now();
      }
    };
    win.addEventListener("keydown", markInput, { capture: true, passive: true });
    win.addEventListener("pointerdown", markInput, { capture: true, passive: true });

    try {
      if (typeof win.PerformanceObserver === "function") {
        const ltObs = new win.PerformanceObserver((list) => {
          if (!perfLogsEnabled) return;
          const entries = list.getEntries();
          for (let i = 0; i < entries.length; i++) {
            const dur = entries[i].duration || 0;
            perfState.longTasks++;
            if (dur > perfState.longTaskMaxMs) perfState.longTaskMaxMs = dur;
          }
        });
        ltObs.observe({ type: "longtask", buffered: false });
      }
    } catch (e) { /* ignore */ }

    win.setInterval(() => flushPerfSample(win, getCap), 5000);
  }

  function installRafCap(win, cap) {
    if (!win || win.__futsalRafCapped) return;
    win.__futsalRafCapped = true;
    const origRaf = win.requestAnimationFrame.bind(win);
    const origCancel = win.cancelAnimationFrame ? win.cancelAnimationFrame.bind(win) : null;
    let activeCap = (Number(cap) || 0) > 0 ? Number(cap) : 0;
    let minInterval = activeCap > 0 ? (1000 / activeCap) : 0;

    installPerfObservers(win, () => activeCap);

    let nextId = 1;
    const activeById = new Map();
    let pending = [];
    let nextDueAt = 0;
    let schedulerArmed = false;
    let inDeliverBatch = false;
    let sleepTimer = 0;
    let nativeRafId = 0;
    let mcScheduled = false;
    let mcTickFn = null;
    let envCheckedAt = 0;
    let cachedHidden = false;
    let cachedFocused = true;
    let cachedHasCanvas = false;
    let mcPort = null;
    let paceWorker = null;
    let workerInitTried = false;
    let wkSeq = 0;
    let activeWkSeq = 0;

    try {
      win.addEventListener("focus", () => { envCheckedAt = 0; cachedFocused = true; }, true);
      win.addEventListener("blur", () => { envCheckedAt = 0; }, true);
    } catch (e) { /* ignore */ }

    win.__futsalApplyFpsCap = function (nextCap) {
      const n = Number(nextCap);
      activeCap = (!isNaN(n) && n > 0) ? n : 0;
      minInterval = activeCap > 0 ? (1000 / activeCap) : 0;
      nextDueAt = 0;
      if (activeCap <= 0 && pending.length) {
        cancelWorkerWait();
        if (sleepTimer) {
          win.clearTimeout(sleepTimer);
          sleepTimer = 0;
        }
        if (!nativeRafId) {
          schedulerArmed = true;
          step();
        }
      }
      resetPerfCounters(win.performance.now());
    };

    if (typeof win.MessageChannel === "function") {
      try {
        const ch = new win.MessageChannel();
        ch.port1.onmessage = () => {
          mcScheduled = false;
          if (mcTickFn) mcTickFn();
        };
        mcPort = ch.port2;
      } catch (e) { mcPort = null; }
    }

    function ensurePaceWorker() {
      if (paceWorker || workerInitTried) return paceWorker;
      workerInitTried = true;
      try {
        if (typeof win.Worker === "function" && typeof win.Blob === "function" && win.URL && typeof win.URL.createObjectURL === "function") {
          const wkSrc =
            "self.onmessage=function(e){var p=e.data;if(!(p>0))return;" +
            "var seq=Math.floor(p),w=(p-seq)*1000;" +
            "if(w>0&&w<25){var tgt=performance.now()+w;while(performance.now()<tgt){}}" +
            "self.postMessage(seq);};";
          const blob = new win.Blob([wkSrc], { type: "application/javascript" });
          const url = win.URL.createObjectURL(blob);
          const wk = new win.Worker(url);
          try { win.URL.revokeObjectURL(url); } catch (e) { /* ignore */ }
          wk.onmessage = (e) => {
            if (!e || e.data !== activeWkSeq) return;
            activeWkSeq = 0;
            step();
          };
          wk.onerror = () => {
            activeWkSeq = 0;
            try { wk.terminate(); } catch (e) { /* ignore */ }
            paceWorker = null;
          };
          paceWorker = wk;
        }
      } catch (e) {
        paceWorker = null;
      }
      return paceWorker;
    }

    function cancelWorkerWait() {
      if (activeWkSeq) {
        activeWkSeq = 0;
      }
    }

    function refreshEnv(now) {
      if (now - envCheckedAt < 250) return;
      envCheckedAt = now;
      try {
        const d = win.document;
        cachedHidden = !!(d && d.hidden);
        cachedFocused = (d && typeof d.hasFocus === "function") ? !!d.hasFocus() : true;
        cachedHasCanvas = !!(d && d.getElementsByTagName("canvas").length > 0);
      } catch (e) {
        cachedHidden = false;
        cachedFocused = true;
        cachedHasCanvas = true;
      }
    }

    function fastYield(fn) {
      mcTickFn = fn;
      if (mcPort) {
        if (!mcScheduled) {
          mcScheduled = true;
          mcPort.postMessage(null);
        }
      } else if (!sleepTimer) {
        sleepTimer = win.setTimeout(() => {
          sleepTimer = 0;
          if (mcTickFn) mcTickFn();
        }, 0);
      }
    }

    function step() {
      if (!pending.length) {
        schedulerArmed = false;
        return;
      }
      const now = win.performance.now();
      refreshEnv(now);
      const rem = nextDueAt - now;
      if (rem > 0.15) {
        if (cachedHidden || !cachedHasCanvas || !cachedFocused) {
          const delay = Math.max(1, Math.floor(rem));
          if (perfLogsEnabled) {
            perfState.timeoutHits++;
            perfState.timeoutDelaySum += delay;
          }
          sleepTimer = win.setTimeout(() => {
            sleepTimer = 0;
            step();
          }, delay);
          return;
        }
        if (rem > 3.6) {
          const delay = Math.max(1, Math.floor(rem - 2.2));
          if (perfLogsEnabled) {
            perfState.timeoutHits++;
            perfState.timeoutDelaySum += delay;
          }
          sleepTimer = win.setTimeout(() => {
            sleepTimer = 0;
            step();
          }, delay);
          return;
        }
        const wk = rem > 0.25 ? ensurePaceWorker() : null;
        if (wk) {
          wkSeq = wkSeq >= 1000000 ? 1 : (wkSeq + 1);
          activeWkSeq = wkSeq;
          wk.postMessage(activeWkSeq + Math.min(0.999, Math.max(0, (rem - 0.12) / 1000)));
          return;
        }
        fastYield(step);
        return;
      }

      if (nextDueAt === 0 || (now - nextDueAt) > minInterval * 2) {
        nextDueAt = now + minInterval;
      } else {
        nextDueAt += minInterval;
      }
      const rafQueuedAt = now;
      nativeRafId = origRaf((rafTs) => {
        nativeRafId = 0;
        schedulerArmed = false;
        const batch = pending;
        pending = [];
        const execStart = win.performance.now();
        const batchDelta = (perfLogsEnabled && perfState.lastExecAt > 0)
          ? (execStart - perfState.lastExecAt)
          : 0;
        if (perfLogsEnabled) perfState.lastExecAt = execStart;

        let ranAny = false;
        let firstScheduledAt = rafQueuedAt;
        inDeliverBatch = true;
        try {
          for (let i = 0; i < batch.length; i++) {
            const entry = batch[i];
            if (entry.cancelled) continue;
            activeById.delete(entry.id);
            if (!ranAny) firstScheduledAt = entry.scheduledAt;
            ranAny = true;
            entry.cb(rafTs);
          }
        } finally {
          inDeliverBatch = false;
          if (perfLogsEnabled && ranAny) {
            const totalWork = win.performance.now() - execStart;
            const toWaitMs = Math.max(0, rafQueuedAt - firstScheduledAt);
            const rafWaitMs = Math.max(0, execStart - rafQueuedAt);
            recordPerfFrame(win, execStart, batchDelta, toWaitMs, rafWaitMs, totalWork, false, activeCap);
          }
          if (pending.length && !schedulerArmed && !sleepTimer && !nativeRafId && !activeWkSeq) {
            schedulerArmed = true;
            step();
          }
        }
      });
    }

    if (origCancel) {
      win.cancelAnimationFrame = function (id) {
        if (perfLogsEnabled) perfState.cancelHits++;
        const entry = activeById.get(id);
        if (entry) {
          entry.cancelled = true;
          activeById.delete(id);
          if (activeById.size === 0) {
            pending = [];
            schedulerArmed = false;
            mcTickFn = null;
            cancelWorkerWait();
            if (sleepTimer) {
              win.clearTimeout(sleepTimer);
              sleepTimer = 0;
            }
            if (nativeRafId) {
              origCancel(nativeRafId);
              nativeRafId = 0;
            }
          }
          return;
        }
        return origCancel(id);
      };
    }

    win.requestAnimationFrame = function (cb) {
      const scheduledAt = win.performance.now();
      if (perfLogsEnabled) perfState.rafTotal++;
      if (activeCap <= 0) {
        if (!perfLogsEnabled) return origRaf(cb);
        return origRaf((rafTs) => {
          if (!perfLogsEnabled) return cb(rafTs);
          const start = win.performance.now();
          const delta = perfState.lastExecAt > 0 ? (start - perfState.lastExecAt) : 0;
          perfState.lastExecAt = start;
          const rafWaitMs = Math.max(0, start - scheduledAt);
          try {
            return cb(rafTs);
          } finally {
            const workMs = win.performance.now() - start;
            recordPerfFrame(win, start, delta, 0, rafWaitMs, workMs, false, activeCap);
          }
        });
      }
      const id = ++nextId;
      const entry = { id, cb, scheduledAt, cancelled: false };
      activeById.set(id, entry);
      pending.push(entry);
      if (!inDeliverBatch && !schedulerArmed && !sleepTimer && !nativeRafId && !activeWkSeq) {
        schedulerArmed = true;
        step();
      }
      return id;
    };
  }

  let escListHeightPx = (function () {
    try {
      const arg = (process && Array.isArray(process.argv) ? process.argv : []).find((a) =>
        String(a).startsWith("--futsal-esc-height=")
      );
      return arg ? Math.max(110, Math.min(380, Number(arg.split("=")[1]) || 185)) : 185;
    } catch (e) { return 185; }
  })();

  function applyEscListHeightToDoc(doc) {
    if (!doc || !doc.head) return;
    let st = doc.getElementById("futsal-esc-height-css");
    if (!st) {
      st = doc.createElement("style");
      st.id = "futsal-esc-height-css";
      doc.head.appendChild(st);
    }
    const cssText = `
      .room-view > .container > .teams .player-list-view .list {
        min-height: ${escListHeightPx}px !important;
        max-height: ${escListHeightPx}px !important;
      }
    `;
    if (st.textContent !== cssText) st.textContent = cssText;
  }

  let hideChatEnabled = (function () {
    try {
      const arg = (process && Array.isArray(process.argv) ? process.argv : []).find((a) =>
        String(a).startsWith("--futsal-hide-chat=")
      );
      return arg ? arg.split("=")[1] === "1" : false;
    } catch (e) {
      return false;
    }
  })();

  let hideSystemMsgsEnabled = (function () {
    try {
      const arg = (process && Array.isArray(process.argv) ? process.argv : []).find((a) =>
        String(a).startsWith("--futsal-hide-sys=")
      );
      return arg ? arg.split("=")[1] !== "0" : true;
    } catch (e) {
      return true;
    }
  })();

  const mutedNoticeAudioBuffers = typeof WeakSet === "function" ? new WeakSet() : null;
  const HAXBALL_NOTICE_WAV_SIZES = new Set([70652, 70636]); // sounds/join.wav, sounds/leave.wav

  function isSystemNoticeWavBuffer(audioData) {
    try {
      let bytes = null;
      if (audioData instanceof ArrayBuffer) {
        bytes = new Uint8Array(audioData);
      } else if (ArrayBuffer.isView(audioData)) {
        bytes = new Uint8Array(audioData.buffer, audioData.byteOffset, audioData.byteLength);
      }
      if (!bytes || !HAXBALL_NOTICE_WAV_SIZES.has(bytes.byteLength) || bytes.byteLength < 12) return false;
      return bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
        bytes[8] === 0x57 && bytes[9] === 0x41 && bytes[10] === 0x56 && bytes[11] === 0x45;
    } catch (e) {
      return false;
    }
  }

  (function installSystemNoticeAudioFilter() {
    if (!mutedNoticeAudioBuffers || window.__futsalSysAudioPatched) return;
    window.__futsalSysAudioPatched = true;
    const AudioCtxProto = (typeof BaseAudioContext === "function" && BaseAudioContext.prototype) ||
      (typeof AudioContext === "function" && AudioContext.prototype) || null;
    if (AudioCtxProto && typeof AudioCtxProto.decodeAudioData === "function") {
      const origDecode = AudioCtxProto.decodeAudioData;
      AudioCtxProto.decodeAudioData = function (audioData, onSuccess, onError) {
        const isNoticeWav = isSystemNoticeWavBuffer(audioData);
        if (!isNoticeWav) {
          return origDecode.apply(this, arguments);
        }
        const wrappedSuccess = typeof onSuccess === "function"
          ? function (decodedBuf) {
              if (decodedBuf) mutedNoticeAudioBuffers.add(decodedBuf);
              return onSuccess.call(this, decodedBuf);
            }
          : undefined;
        const ret = wrappedSuccess
          ? origDecode.call(this, audioData, wrappedSuccess, onError)
          : origDecode.call(this, audioData);
        if (ret && typeof ret.then === "function") {
          return ret.then((decodedBuf) => {
            if (decodedBuf) mutedNoticeAudioBuffers.add(decodedBuf);
            return decodedBuf;
          });
        }
        return ret;
      };
    }
    if (typeof AudioBufferSourceNode === "function" && AudioBufferSourceNode.prototype && typeof AudioBufferSourceNode.prototype.start === "function") {
      const origStart = AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start = function () {
        if (hideSystemMsgsEnabled && this && this.buffer && mutedNoticeAudioBuffers.has(this.buffer)) {
          return;
        }
        return origStart.apply(this, arguments);
      };
    }
  })();

  let showClockEnabled = (function () {
    try {
      const arg = (process && Array.isArray(process.argv) ? process.argv : []).find((a) =>
        String(a).startsWith("--futsal-show-clock=")
      );
      return arg ? arg.split("=")[1] !== "0" : true;
    } catch (e) {
      return true;
    }
  })();

  let showMiniHudEnabled = (function () {
    try {
      const arg = (process && Array.isArray(process.argv) ? process.argv : []).find((a) =>
        String(a).startsWith("--futsal-show-minihud=")
      );
      return arg ? arg.split("=")[1] !== "0" : true;
    } catch (e) {
      return true;
    }
  })();

  let chatWidthPx = (function () {
    try {
      const arg = (process && Array.isArray(process.argv) ? process.argv : []).find((a) =>
        String(a).startsWith("--futsal-chat-width=")
      );
      return arg ? Math.max(300, Number(arg.split("=")[1]) || 800) : 800;
    } catch (e) { return 800; }
  })();

  let chatHeightPx = (function () {
    try {
      const arg = (process && Array.isArray(process.argv) ? process.argv : []).find((a) =>
        String(a).startsWith("--futsal-chat-height=")
      );
      return arg ? Math.max(60, Number(arg.split("=")[1]) || 150) : 150;
    } catch (e) { return 150; }
  })();

  let uiLang = (function () {
    try {
      const arg = (process && Array.isArray(process.argv) ? process.argv : []).find((a) =>
        String(a).startsWith("--futsal-lang=")
      );
      const v = arg ? String(arg.split("=")[1] || "").trim().toLowerCase() : "";
      return v === "es" ? "es" : "pt";
    } catch (e) { return "pt"; }
  })();

  let activeProfileId = (function () {
    try {
      const arg = (process && Array.isArray(process.argv) ? process.argv : []).find((a) =>
        String(a).startsWith("--futsal-active-profile=")
      );
      return arg && String(arg.split("=")[1] || "").trim() === "2" ? 2 : 1;
    } catch (e) { return 1; }
  })();

  window.__futsalSetActiveProfile = function (id) {
    activeProfileId = Number(id) === 2 ? 2 : 1;
    try {
      if (typeof filterRoomListFutsalOnly === "function") filterRoomListFutsalOnly(document);
      document.querySelectorAll("iframe").forEach((fr) => {
        try {
          if (fr.contentDocument && typeof filterRoomListFutsalOnly === "function") {
            filterRoomListFutsalOnly(fr.contentDocument);
          }
        } catch (e) { /* ignore */ }
      });
    } catch (e) { /* ignore */ }
  };

  function t(pt, es) {
    return uiLang === "es" ? es : pt;
  }

  window.__futsalSetLanguage = function (nextLang) {
    uiLang = String(nextLang || "").trim().toLowerCase() === "es" ? "es" : "pt";
    try {
      if (typeof filterRoomListFutsalOnly === "function") filterRoomListFutsalOnly(document);
      if (typeof decorateAllEscPlayerRows === "function") decorateAllEscPlayerRows();
      document.querySelectorAll("iframe").forEach((fr) => {
        try {
          if (fr.contentDocument && typeof filterRoomListFutsalOnly === "function") {
            filterRoomListFutsalOnly(fr.contentDocument);
          }
        } catch (e) { /* ignore */ }
      });
    } catch (e) { /* ignore */ }
  };

  function applyChatSizeToDoc(doc) {
    if (!doc || !doc.head) return;
    let st = doc.getElementById("futsal-chat-size-css");
    if (!st) {
      st = doc.createElement("style");
      st.id = "futsal-chat-size-css";
      doc.head.appendChild(st);
    }
    const cssText = `
      .chatbox-view {
        width: ${chatWidthPx}px !important;
        max-width: calc(100vw - 140px) !important;
      }
    `;
    if (st.textContent !== cssText) st.textContent = cssText;
    const chatBox = doc.querySelector(".chatbox-view");
    if (chatBox && !chatBox.__futsalChatHeightApplied) {
      chatBox.__futsalChatHeightApplied = true;
      chatBox.style.height = chatHeightPx + "px";
      if (!chatBox.__futsalResizeObserved && typeof ResizeObserver === "function") {
        chatBox.__futsalResizeObserved = true;
        let dragTimer = null;
        const ro = new ResizeObserver(() => {
          const h = Math.round(chatBox.getBoundingClientRect().height);
          if (!h || Math.abs(h - chatHeightPx) < 2) return;
          if (dragTimer) clearTimeout(dragTimer);
          dragTimer = setTimeout(() => {
            const clamped = Math.max(80, Math.min(420, Math.round(chatBox.getBoundingClientRect().height)));
            chatHeightPx = clamped;
            try {
              const { ipcRenderer } = require("electron");
              ipcRenderer.send("chat-height-dragged", clamped);
            } catch (e) { /* ignore */ }
          }, 120);
        });
        ro.observe(chatBox);
      }
    }
  }

  window.__futsalSetChatSize = function (w, h) {
    const prevH = chatHeightPx;
    chatWidthPx = Math.max(300, Number(w) || 800);
    chatHeightPx = Math.max(60, Number(h) || 150);
    applyChatSizeToDoc(document);
    if (chatHeightPx !== prevH) {
      const c1 = document.querySelector(".chatbox-view");
      if (c1) c1.style.height = chatHeightPx + "px";
    }
    document.querySelectorAll("iframe").forEach((fr) => {
      try {
        if (fr.contentDocument) {
          applyChatSizeToDoc(fr.contentDocument);
          if (chatHeightPx !== prevH) {
            const c2 = fr.contentDocument.querySelector(".chatbox-view");
            if (c2) c2.style.height = chatHeightPx + "px";
          }
        }
      } catch (e) { /* ignore */ }
    });
  };

  function applyHideChatToDoc(doc) {
    if (!doc || !doc.head) return;
    const existing = doc.getElementById("futsal-hide-chat-css");
    if (hideChatEnabled) {
      if (!existing) {
        const st = doc.createElement("style");
        st.id = "futsal-hide-chat-css";
        st.textContent = ".chatbox-view { visibility: hidden !important; pointer-events: none !important; }";
        doc.head.appendChild(st);
      }
    } else if (existing) {
      existing.remove();
    }
  }

  const SYS_SPAM_RE = /has joined|has left|was moved to|Game started by|Game stopped by|Game paused by|Game unpaused by|Stadium .* loaded by|Teams were (?:locked|unlocked)|Admin rights|was kicked|was banned/i;

  function isSpamNoticeText(txt) {
    return SYS_SPAM_RE.test(String(txt || ""));
  }

  function classifySystemNotice(p) {
    if (!p || !p.classList || !p.classList.contains("notice")) return false;
    if (!p.getAttribute("data-futsal-sys-chk")) {
      p.setAttribute("data-futsal-sys-chk", "1");
      if (!isSpamNoticeText(p.textContent)) p.classList.add("futsal-notice-keep");
    }
    return !p.classList.contains("futsal-notice-keep");
  }

  function applyHideSystemMsgsToDoc(doc) {
    if (!doc || !doc.head) return;
    const existing = doc.getElementById("futsal-hide-sys-css");
    if (hideSystemMsgsEnabled) {
      if (!existing) {
        const st = doc.createElement("style");
        st.id = "futsal-hide-sys-css";
        st.textContent = ".chatbox-view .log p.notice:not(.futsal-notice-keep) { display: none !important; }";
        doc.head.appendChild(st);
      }
      const notices = doc.querySelectorAll(".chatbox-view .log p.notice:not([data-futsal-sys-chk])");
      notices.forEach(classifySystemNotice);
    } else if (existing) {
      existing.remove();
    }
  }

  const MAX_CHAT_ARCHIVE_LINES = 500;

  function installChatHistoryExtender(doc) {
    if (!doc) return;
    doc.querySelectorAll(".chatbox-view").forEach((chatBox) => {
      if (!chatBox || chatBox.__futsalHistoryInstalled) return;
      const logBox = chatBox.querySelector(".log");
      const logContents = logBox ? logBox.querySelector(".log-contents") : null;
      if (!logBox || !logContents) return;
      chatBox.__futsalHistoryInstalled = true;

      let archiveEl = logBox.querySelector(".futsal-chat-archive");
      if (!archiveEl) {
        archiveEl = doc.createElement("div");
        archiveEl.className = "futsal-chat-archive";
        // Em .log (flex-direction: column-reverse), o ultimo filho no DOM aparece em cima de .log-contents.
        logBox.appendChild(archiveEl);
      }

      const obs = new MutationObserver((mutations) => {
        for (let i = 0; i < mutations.length; i++) {
          const mut = mutations[i];
          if (!mut.removedNodes || !mut.removedNodes.length) continue;
          // Ignora limpezas em massa da sala inteira
          if (mut.removedNodes.length >= 25) continue;
          for (let j = 0; j < mut.removedNodes.length; j++) {
            const node = mut.removedNodes[j];
            if (!node || node.nodeType !== 1 || node.tagName !== "P") continue;
            if (node.classList && node.classList.contains("futsal-chat-archive")) continue;
            if (hideSystemMsgsEnabled && node.classList && node.classList.contains("notice")) {
              if (isSpamNoticeText(node.textContent)) continue;
            }
            const clone = node.cloneNode(true);
            classifySystemNotice(clone);
            archiveEl.appendChild(clone);
            while (archiveEl.childElementCount > MAX_CHAT_ARCHIVE_LINES) {
              archiveEl.firstElementChild.remove();
            }
          }
        }
      });
      obs.observe(logContents, { childList: true });
    });
  }

  function formatCurrentClockTime() {
    const d = new Date();
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return "🕒 " + hh + ":" + mm;
  }

  function getLocalNickInDoc(doc) {
    try {
      const direct = doc && doc.defaultView && doc.defaultView.localStorage
        ? doc.defaultView.localStorage.getItem("player_name")
        : "";
      if (direct) return String(direct).trim();
    } catch (e) { /* ignore */ }
    try {
      const top = localStorage.getItem("player_name");
      if (top) return String(top).trim();
    } catch (e) { /* ignore */ }
    return "";
  }

  let showAllRoomsInLobby = false;
  let lastSentRoomContextKey = "";
  let lastJoinedWasFutsal = null;

  function getRoomContextInDoc(doc) {
    if (!doc) return { inRoom: false, isFutsalTuga: false };
    const roomView = doc.querySelector(".room-view");
    const gameView = doc.querySelector(".game-view");
    if (!roomView && !gameView) {
      return { inRoom: false, isFutsalTuga: false };
    }
    const h1 = roomView ? roomView.querySelector("h1") : null;
    const title = h1 ? String(h1.textContent || "").trim() : "";
    if (title) {
      const isFt = /futsaltuga/i.test(title);
      lastJoinedWasFutsal = isFt;
      return { inRoom: true, isFutsalTuga: isFt };
    }
    try {
      const topHref = window.top ? String(window.top.location.href || "") : String(location.href || "");
      const code = new URL(topHref).searchParams.get("c") || "";
      const ftCode = (currentRoomData && currentRoomData.roomUrl)
        ? (new URL(currentRoomData.roomUrl).searchParams.get("c") || "")
        : "";
      if (code && ftCode) {
        const isFt = code === ftCode;
        lastJoinedWasFutsal = isFt;
        return { inRoom: true, isFutsalTuga: isFt };
      }
    } catch (eUrl) { /* ignore */ }
    if (lastJoinedWasFutsal !== null) {
      return { inRoom: true, isFutsalTuga: lastJoinedWasFutsal };
    }
    const myNickLow = getLocalNickInDoc(doc).toLowerCase();
    if (myNickLow && currentRoomData && currentRoomData.roster && typeof currentRoomData.roster === "object") {
      const inFtRoster = Object.keys(currentRoomData.roster).some((k) => String(k).trim().toLowerCase() === myNickLow);
      if (inFtRoster) return { inRoom: true, isFutsalTuga: true };
    }
    return { inRoom: true, isFutsalTuga: true };
  }

  function reportRoomContextIfChanged(doc) {
    const ctx = getRoomContextInDoc(doc);
    const key = (ctx.inRoom ? "1" : "0") + ":" + (ctx.isFutsalTuga ? "1" : "0");
    if (key !== lastSentRoomContextKey) {
      lastSentRoomContextKey = key;
      try {
        const { ipcRenderer } = require("electron");
        ipcRenderer.send("room-context-changed", ctx);
      } catch (eIpc) { /* ignore */ }
    }
    return ctx;
  }

  function applyShowMiniHudToDoc(doc) {
    if (!doc) return;
    const ctx = reportRoomContextIfChanged(doc);
    const gameViewEl = doc.querySelector(".game-view");
    const existing = doc.querySelector(".futsal-game-minihud");
    const lm = currentRoomData && currentRoomData.liveMatch && currentRoomData.liveMatch.active
      ? currentRoomData.liveMatch
      : null;
    const is3v3Mode = lm && (
      (currentRoomData && currentRoomData.mode === "3v3") ||
      (Array.isArray(lm.red) && Array.isArray(lm.blue) && lm.red.length === 3 && lm.blue.length === 3)
    );
    if (!showMiniHudEnabled || !gameViewEl || !lm || !is3v3Mode || !ctx.isFutsalTuga) {
      if (existing) existing.remove();
      return;
    }
    const myNickLow = getLocalNickInDoc(doc).toLowerCase();
    if (!myNickLow) {
      if (existing) existing.remove();
      return;
    }
    const allLive = (Array.isArray(lm.red) ? lm.red : []).concat(Array.isArray(lm.blue) ? lm.blue : []);
    const me = allLive.find((p) => p && p.name && String(p.name).trim().toLowerCase() === myNickLow) || null;
    if (!me) {
      if (existing) existing.remove();
      return;
    }
    let hudEl = existing;
    if (!hudEl) {
      hudEl = doc.createElement("div");
      hudEl.className = "futsal-game-minihud";
      gameViewEl.appendChild(hudEl);
    }
    let targetLeft = "10px";
    if (showClockEnabled) {
      const clk = doc.querySelector(".futsal-game-clock");
      const clkRect = clk ? clk.getBoundingClientRect() : null;
      targetLeft = (clkRect && clkRect.width > 20) ? (Math.ceil(clkRect.right + 8) + "px") : "108px";
    }
    if (hudEl.style.left !== targetLeft) hudEl.style.left = targetLeft;
    const rtVal = typeof me.rating === "number" ? me.rating : 6.0;
    const rtCls = rtVal >= 8.5 ? "purple" : (rtVal >= 7.0 ? "high" : "mid");
    const g = Number(me.goals) || 0;
    const a = Number(me.assists) || 0;
    const s = Number(me.saves) || 0;
    const passPart = me.passPct != null ? ('<span class="mh-sep">·</span><span class="mh-stat">' + Math.round(me.passPct) + '% PAS</span>') : "";
    const nextHtml =
      '<span class="mh-rt ' + rtCls + '">★ ' + rtVal.toFixed(1) + '</span>' +
      '<span class="mh-sep">·</span>' +
      '<span class="mh-stat">' + g + 'G ' + a + 'A ' + s + 'DEF</span>' +
      passPart;
    if (hudEl.innerHTML !== nextHtml) hudEl.innerHTML = nextHtml;
  }

  let lastPickPanelKey = "";
  let pickSendCooldownUntil = 0;
  function sendCaptainPickChoice(choiceStr) {
    if (!choiceStr || Date.now() < pickSendCooldownUntil) return;
    pickSendCooldownUntil = Date.now() + 350;
    const sent = window.__futsalSendChat ? window.__futsalSendChat(String(choiceStr)) : false;
    if (sent) {
      try {
        const { ipcRenderer } = require("electron");
        ipcRenderer.send("captain-pick-sent");
      } catch (eIpc) { /* ignore */ }
    }
  }

  function updateCaptainPickOverlay(doc) {
    if (!doc) return;
    const gameViewEl = doc.querySelector(".game-view");
    const roomViewEl = doc.querySelector(".room-view");
    const roomViewOpen = !!(roomViewEl && (!doc.defaultView || doc.defaultView.getComputedStyle(roomViewEl).display !== "none"));
    const existing = doc.querySelector(".futsal-pick-panel");
    const cm = currentRoomData && currentRoomData.chooseMode && currentRoomData.chooseMode.active
      ? currentRoomData.chooseMode
      : null;
    const myNickLow = getLocalNickInDoc(doc).toLowerCase();
    const isMyTurn = !!(cm && myNickLow && String(cm.captainName || "").trim().toLowerCase() === myNickLow &&
      Array.isArray(cm.candidates) && cm.candidates.length > 0 && gameViewEl && !roomViewOpen);
    if (!isMyTurn) {
      lastPickPanelKey = "";
      if (existing) existing.remove();
      return;
    }
    const nextKey = cm.team + "|" + cm.needsCount + "|" + cm.candidates.map((c) => c.idx + ":" + c.name + ":" + c.elo + ":" + (c.cut ? 1 : 0)).join(",");
    let panel = existing;
    if (!panel) {
      panel = doc.createElement("div");
      panel.className = "futsal-pick-panel";
      gameViewEl.appendChild(panel);
      lastPickPanelKey = "";
    }
    if (nextKey === lastPickPanelKey) return;
    lastPickPanelKey = nextKey;

    const isBlue = cm.team === 2;
    const teamCls = isBlue ? "blue" : "red";
    const teamLabel = isBlue ? "🔵 Blue" : "🔴 Red";
    const needTxt = cm.needsCount > 1 ? ("Faltam " + cm.needsCount) : "Último pick";
    const candHtml = cm.candidates.map((c) => {
      const cutBadge = c.cut ? '<span class="fpp-cut">⚡</span>' : "";
      return '<button type="button" class="fpp-cand" data-choice="' + c.idx + '" title="Escolher ' + escapeHtml(c.name) + ' (' + c.idx + ')">' +
        '<span class="fpp-idx">' + c.idx + '</span>' +
        '<span class="fpp-name">' + escapeHtml(c.name) + '</span>' +
        cutBadge +
        '<span class="fpp-elo">' + Math.round(Number(c.elo) || 0) + '</span>' +
      '</button>';
    }).join("");

    panel.innerHTML =
      '<div class="fpp-hdr ' + teamCls + '">' +
        '<span>👑 Tua vez · ' + teamLabel + '</span>' +
        '<span class="fpp-need">' + needTxt + '</span>' +
      '</div>' +
      '<div class="fpp-shortcuts">' +
        '<button type="button" class="fpp-sbtn" data-choice="top" title="Topo da fila">⬆ Top</button>' +
        '<button type="button" class="fpp-sbtn" data-choice="auto" title="Escolher topo automático">⚡ Auto</button>' +
        '<button type="button" class="fpp-sbtn" data-choice="random" title="Aleatório">🎲 Rand</button>' +
        '<button type="button" class="fpp-sbtn" data-choice="elo" title="Maior ELO">🏆 ELO</button>' +
      '</div>' +
      '<div class="fpp-list">' + candHtml + '</div>';

    panel.querySelectorAll("[data-choice]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const ch = btn.getAttribute("data-choice");
        if (ch) sendCaptainPickChoice(ch);
      });
    });
  }

  function applyShowClockToDoc(doc) {
    if (!doc) return;
    const gameViewEl = doc.querySelector(".game-view");
    const existing = doc.querySelector(".futsal-game-clock");
    if (!showClockEnabled || !gameViewEl) {
      if (existing) existing.remove();
      return;
    }
    let clockEl = existing;
    if (!clockEl) {
      clockEl = doc.createElement("div");
      clockEl.className = "futsal-game-clock";
      gameViewEl.appendChild(clockEl);
    }
    const label = formatCurrentClockTime();
    if (clockEl.textContent !== label) clockEl.textContent = label;
    if (!doc.__futsalClockTimer) {
      doc.__futsalClockTimer = setInterval(() => {
        const el = doc.querySelector(".futsal-game-clock");
        if (!el || !showClockEnabled) return;
        const txt = formatCurrentClockTime();
        if (el.textContent !== txt) el.textContent = txt;
      }, 5000);
    }
  }

  function injectCleanChatCss(doc, styleOnly) {
    const styleHost = doc && (doc.head || doc.documentElement);
    if (!styleHost) return;
    let style = doc.getElementById("futsal-clean-chat-css");
    if (!style) {
      style = doc.createElement("style");
      style.id = "futsal-clean-chat-css";
      style.textContent = `
        ${FUTSAL_INSTANT_BOOT_CSS}
        .chatbox-view .log p.announcement,
        .chatbox-view .log .announcement,
        p.announcement {
          border-left: none !important;
          padding-left: 0 !important;
        }
        .chatbox-view-contents > .log .futsal-chat-archive {
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
        }
        .chatbox-view-contents > .log .futsal-chat-archive:not(:empty) {
          margin-bottom: 3px;
        }
        .chatbox-view-contents > .log .futsal-chat-archive > p:not(:last-child) {
          margin-bottom: 3px;
        }
        .chatbox-view-contents > .log .futsal-chat-archive p {
          overflow: hidden;
          flex-shrink: 0;
        }
        .chatbox-view-contents > .log .futsal-chat-archive p.notice {
          color: rgb(142, 210, 171);
        }
        .chatbox-view-contents > .log .futsal-chat-archive p.highlight {
          font-weight: bold;
        }
        .chatbox-view-contents > .log .futsal-chat-archive p.announcement {
          min-height: 12px;
          white-space: pre-wrap;
        }

        /* Tema moderno FutsalTuga para o menu ESC (.room-view) e dialogos */
        .room-view .container,
        .room-view > .dialog,
        .settings-view .dialog,
        .simple-dialog-view .dialog,
        .room-password-view .dialog,
        .create-room-view .dialog,
        .change-location-view .dialog {
          background: #11161e !important;
          border: 1px solid #2b3648 !important;
          border-radius: 14px !important;
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.55) !important;
          backdrop-filter: none !important;
        }
        .dialog > h1 {
          font-family: "Segoe UI", system-ui, -apple-system, sans-serif !important;
          color: #f0f6fc !important;
          border-bottom: 2px solid #dc2626 !important;
        }
        .dialog input:not([type="range"]),
        .dialog select,
        .room-view > .container input:not([type="range"]),
        .room-view > .container select {
          background: #0b1018 !important;
          border: 1px solid #2b3a4f !important;
          border-radius: 7px !important;
          color: #e6edf3 !important;
          font-family: "Segoe UI", system-ui, -apple-system, sans-serif !important;
        }
        .dialog input:focus:not([type="range"]),
        .room-view > .container input:focus:not([type="range"]) {
          border-color: #38bdf8 !important;
          outline: none !important;
        }
        .room-view {
          padding: 6px 0 10px 0 !important;
          align-items: center !important;
          justify-content: center !important;
          margin-top: 0 !important;
          height: 100% !important;
        }
        .game-view > [data-hook="popups"] {
          z-index: 200 !important;
        }
        .room-view > .container,
        .room-view > .dialog {
          width: 1060px !important;
          max-width: 95vw !important;
          height: auto !important;
          max-height: calc(100% - 16px) !important;
          overflow-y: auto !important;
          padding: 12px 20px !important;
          margin-top: 0 !important;
          margin-bottom: 0 !important;
        }
        .room-view > .container > :not(:last-child) {
          margin-bottom: 8px !important;
        }
        .room-view h1 {
          padding-bottom: 6px !important;
          margin-bottom: 8px !important;
          font-size: 16px !important;
        }
        .room-view > .container > .teams {
          width: 100% !important;
          flex: 0 0 auto !important;
          gap: 10px !important;
          margin-left: 0 !important;
          margin-right: 0 !important;
        }
        .room-view > .container > .teams > .spacer {
          display: none !important;
        }
        .room-view > .container > .teams .player-list-view {
          flex: 1 1 0% !important;
          width: auto !important;
          min-width: 240px !important;
        }
        .room-view > .container > .teams .player-list-view .list {
          background: #0c1017 !important;
          border: 1px solid #222b3a !important;
          border-radius: 10px !important;
          padding: 4px !important;
          min-width: 0 !important;
          min-height: 165px !important;
          height: auto !important;
          max-height: 215px !important;
        }
        .room-view .player-list-view .list {
          display: flex !important;
          flex-direction: column !important;
        }
        .room-view .player-list-item {
          border-radius: 7px !important;
          padding: 3px 7px !important;
          margin-bottom: 3px !important;
          background: rgba(255, 255, 255, 0.025) !important;
          transition: background 0.12s ease !important;
          display: flex !important;
          flex-wrap: nowrap !important;
          align-items: center !important;
          column-gap: 6px !important;
          row-gap: 2px !important;
        }
        .room-view .player-list-item.futsal-has-sub {
          flex-wrap: wrap !important;
        }
        .room-view .player-list-item.futsal-has-sub.futsal-row-afk .futsal-esc-name-fix,
        .room-view .player-list-item.futsal-has-sub.futsal-row-app .futsal-esc-name-fix {
          flex: 0 1 auto !important;
          min-width: 0 !important;
          max-width: calc(100% - 170px) !important;
        }
        .room-view .player-list-item.futsal-has-sub.futsal-row-app.futsal-row-afk .futsal-esc-name-fix {
          max-width: calc(100% - 205px) !important;
        }
        .room-view .player-list-item.futsal-row-tagged {
          column-gap: 4px !important;
        }
        .room-view .player-list-item:hover {
          background: rgba(255, 255, 255, 0.06) !important;
        }
        .futsal-esc-stats-sub {
          flex-basis: 100% !important;
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          padding-top: 2px !important;
          margin-top: 1px !important;
          border-top: 1px solid rgba(255, 255, 255, 0.05) !important;
          font-size: 10.5px !important;
          line-height: 1.3 !important;
          color: #8b949e !important;
        }
        .futsal-esc-stats-nums {
          display: flex !important;
          gap: 10px !important;
        }
        .futsal-esc-stats-nums b {
          color: #e6edf3 !important;
          font-weight: 700 !important;
        }
        .futsal-esc-rt-pill {
          padding: 0 5px !important;
          border-radius: 4px !important;
          font-size: 10px !important;
          line-height: 1.35 !important;
          font-weight: 700 !important;
          background: rgba(251, 191, 36, 0.15) !important;
          color: #fbbf24 !important;
          border: 1px solid rgba(251, 191, 36, 0.32) !important;
        }
        .futsal-esc-rt-pill.high {
          background: rgba(74, 222, 128, 0.16) !important;
          color: #4ade80 !important;
          border-color: rgba(74, 222, 128, 0.35) !important;
        }
        .futsal-esc-rt-pill.purple {
          background: rgba(192, 132, 252, 0.18) !important;
          color: #c084fc !important;
          border-color: rgba(192, 132, 252, 0.42) !important;
        }
        .room-view > .container > .settings {
          width: auto !important;
          max-width: 100% !important;
          display: flex !important;
          flex-direction: row !important;
          flex-wrap: wrap !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 6px 18px !important;
          margin-top: 2px !important;
        }
        .room-view > .container > .settings > div {
          width: auto !important;
          margin-bottom: 0 !important;
          gap: 6px !important;
        }
        .room-view > .container > .settings > div > .lbl {
          flex: 0 0 auto !important;
        }
        .room-view > .container > .controls {
          margin-top: 0 !important;
        }
        .futsal-esc-missions {
          box-sizing: border-box !important;
          margin-top: 10px !important;
          padding: 7px 10px !important;
          background: #0c1017 !important;
          border: 1px solid #222b3a !important;
          border-radius: 10px !important;
          width: 100% !important;
        }
        .futsal-esc-mis-top {
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          margin-bottom: 5px !important;
          font-size: 11px !important;
          font-weight: 700 !important;
          color: #9aa5b4 !important;
          text-transform: uppercase !important;
          letter-spacing: 0.5px !important;
        }
        .futsal-esc-afk-btn {
          background: #1c2432 !important;
          color: #e6edf3 !important;
          border: 1px solid #2f3b52 !important;
          border-radius: 6px !important;
          padding: 3px 10px !important;
          font-size: 11px !important;
          font-weight: 700 !important;
          cursor: pointer !important;
        }
        .futsal-esc-mis-grid {
          display: grid !important;
          grid-template-columns: repeat(3, 1fr) !important;
          gap: 8px !important;
        }
        .futsal-esc-mis-card {
          box-sizing: border-box !important;
          background: #121824 !important;
          border: 1px solid #212c3f !important;
          border-radius: 8px !important;
          padding: 6px 9px !important;
          font-size: 11px !important;
          color: #d0d7de !important;
          display: flex !important;
          justify-content: space-between !important;
          align-items: center !important;
          gap: 6px !important;
        }
        .futsal-esc-mis-card.done {
          background: rgba(35, 134, 54, 0.22) !important;
          border-color: rgba(74, 222, 128, 0.48) !important;
          color: #dcfce7 !important;
        }
        .futsal-esc-mis-card .rw {
          color: #fbbf24 !important;
          font-weight: 700 !important;
          white-space: nowrap !important;
        }
        .futsal-esc-mis-card.done .rw {
          color: #4ade80 !important;
        }
        .futsal-esc-mis-prog {
          color: #7dd3fc !important;
          font-weight: 700 !important;
          margin-left: 4px !important;
        }
        .futsal-esc-resize-handle {
          width: 100% !important;
          height: 10px !important;
          margin-top: 4px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          cursor: ns-resize !important;
          user-select: none !important;
        }
        .futsal-esc-resize-handle::before {
          content: "" !important;
          width: 38px !important;
          height: 4px !important;
          border-radius: 999px !important;
          background: rgba(255, 255, 255, 0.22) !important;
          transition: background 0.15s ease !important;
        }
        .futsal-esc-resize-handle:hover::before {
          background: rgba(255, 255, 255, 0.55) !important;
        }
        .futsal-game-clock {
          position: absolute !important;
          top: 6px !important;
          left: 10px !important;
          z-index: 5 !important;
          pointer-events: none !important;
          user-select: none !important;
          font-size: 14px !important;
          font-weight: 800 !important;
          line-height: 1.25 !important;
          color: #e2e8f0 !important;
          background: rgba(17, 22, 30, 0.88) !important;
          border: 1px solid #2b394d !important;
          border-radius: 999px !important;
          padding: 4px 12px !important;
          letter-spacing: 0.4px !important;
          font-variant-numeric: tabular-nums !important;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35) !important;
        }
        .futsal-game-minihud {
          position: fixed !important;
          top: 6px !important;
          left: 108px !important;
          z-index: 5 !important;
          pointer-events: none !important;
          user-select: none !important;
          display: inline-flex !important;
          align-items: center !important;
          gap: 6px !important;
          font-size: 12px !important;
          font-weight: 700 !important;
          line-height: 1.25 !important;
          color: #cbd5e1 !important;
          background: rgba(17, 22, 30, 0.88) !important;
          border: 1px solid #263244 !important;
          border-radius: 999px !important;
          padding: 4px 11px !important;
          font-variant-numeric: tabular-nums !important;
        }
        .futsal-game-minihud .mh-rt {
          font-weight: 800 !important;
        }
        .futsal-game-minihud .mh-rt.purple { color: #c084fc !important; }
        .futsal-game-minihud .mh-rt.high { color: #4ade80 !important; }
        .futsal-game-minihud .mh-rt.mid { color: #fbbf24 !important; }
        .futsal-game-minihud .mh-sep { opacity: 0.45 !important; }
        .futsal-pick-panel {
          position: fixed !important;
          top: 42px !important;
          left: 10px !important;
          z-index: 15 !important;
          width: 238px !important;
          background: rgba(13, 17, 23, 0.94) !important;
          border: 1px solid #2e3b4e !important;
          border-radius: 10px !important;
          padding: 8px !important;
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.55) !important;
          backdrop-filter: blur(6px) !important;
          color: #e6edf3 !important;
          font-family: system-ui, -apple-system, sans-serif !important;
          user-select: none !important;
        }
        .fpp-hdr {
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          font-size: 11px !important;
          font-weight: 800 !important;
          padding-bottom: 6px !important;
          margin-bottom: 6px !important;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
        }
        .fpp-hdr.red { color: #fca5a5 !important; }
        .fpp-hdr.blue { color: #93c5fd !important; }
        .fpp-need {
          font-size: 10px !important;
          color: #fbbf24 !important;
          background: rgba(251, 191, 36, 0.14) !important;
          border: 1px solid rgba(251, 191, 36, 0.35) !important;
          border-radius: 999px !important;
          padding: 1px 7px !important;
        }
        .fpp-shortcuts {
          display: grid !important;
          grid-template-columns: repeat(4, 1fr) !important;
          gap: 4px !important;
          margin-bottom: 6px !important;
        }
        .fpp-sbtn {
          background: #1a2332 !important;
          border: 1px solid #2d3b52 !important;
          border-radius: 6px !important;
          color: #cbd5e1 !important;
          font-size: 10px !important;
          font-weight: 700 !important;
          padding: 4px 2px !important;
          cursor: pointer !important;
          text-align: center !important;
        }
        .fpp-sbtn:hover {
          background: #243247 !important;
          color: #fff !important;
          border-color: #38bdf8 !important;
        }
        .fpp-list {
          display: flex !important;
          flex-direction: column !important;
          gap: 4px !important;
          max-height: 220px !important;
          overflow-y: auto !important;
        }
        .fpp-cand {
          display: flex !important;
          align-items: center !important;
          gap: 6px !important;
          width: 100% !important;
          background: rgba(255, 255, 255, 0.04) !important;
          border: 1px solid rgba(255, 255, 255, 0.09) !important;
          border-radius: 7px !important;
          padding: 5px 8px !important;
          color: #e6edf3 !important;
          font-size: 11.5px !important;
          cursor: pointer !important;
          text-align: left !important;
        }
        .fpp-cand:hover {
          background: rgba(56, 189, 248, 0.16) !important;
          border-color: rgba(56, 189, 248, 0.55) !important;
        }
        .fpp-idx {
          width: 18px !important;
          height: 18px !important;
          border-radius: 5px !important;
          background: rgba(56, 189, 248, 0.18) !important;
          color: #7dd3fc !important;
          font-size: 10.5px !important;
          font-weight: 800 !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          flex-shrink: 0 !important;
        }
        .fpp-name {
          flex: 1 1 0% !important;
          min-width: 0 !important;
          overflow: hidden !important;
          text-overflow: ellipsis !important;
          white-space: nowrap !important;
          font-weight: 600 !important;
        }
        .fpp-cut {
          font-size: 10px !important;
          flex-shrink: 0 !important;
        }
        .fpp-elo {
          font-size: 10px !important;
          font-weight: 700 !important;
          color: #7dd3fc !important;
          flex-shrink: 0 !important;
        }
        /* ESC Menu (Spectators) Captain Click-to-Pick */
        .futsal-esc-pick-bar {
          display: flex !important;
          flex-direction: column !important;
          gap: 4px !important;
          margin: 4px 6px 2px 6px !important;
          padding: 5px 7px !important;
          border-radius: 7px !important;
          background: linear-gradient(180deg, rgba(15, 23, 42, 0.94), rgba(11, 18, 32, 0.94)) !important;
          border: 1px solid rgba(251, 191, 36, 0.44) !important;
          box-sizing: border-box !important;
          flex-shrink: 0 !important;
        }
        .futsal-esc-pick-bar.is-red {
          border-color: rgba(239, 68, 68, 0.55) !important;
        }
        .futsal-esc-pick-bar.is-blue {
          border-color: rgba(59, 130, 246, 0.55) !important;
        }
        .futsal-esc-pick-head {
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          gap: 6px !important;
          font-size: 10.5px !important;
          font-weight: 800 !important;
          color: #fef08a !important;
          letter-spacing: 0.2px !important;
          line-height: 1.2 !important;
          white-space: nowrap !important;
        }
        .futsal-esc-pick-sub {
          font-size: 9.5px !important;
          font-weight: 600 !important;
          color: #94a3b8 !important;
        }
        .futsal-esc-pick-btns {
          display: flex !important;
          align-items: center !important;
          gap: 4px !important;
        }
        .futsal-esc-pick-sbtn {
          flex: 1 1 0 !important;
          min-width: 0 !important;
          padding: 3px 4px !important;
          border-radius: 5px !important;
          border: 1px solid rgba(148, 163, 184, 0.28) !important;
          background: rgba(30, 41, 59, 0.9) !important;
          color: #e2e8f0 !important;
          font-size: 10px !important;
          font-weight: 700 !important;
          line-height: 1.2 !important;
          cursor: pointer !important;
          white-space: nowrap !important;
          transition: background 0.12s ease, border-color 0.12s ease !important;
        }
        .futsal-esc-pick-sbtn:hover {
          background: rgba(51, 65, 85, 0.98) !important;
          border-color: rgba(251, 191, 36, 0.55) !important;
          color: #ffffff !important;
        }
        .room-view .player-list-item.futsal-row-pickable {
          cursor: pointer !important;
          border-left: 2px solid rgba(251, 191, 36, 0.72) !important;
          background: rgba(251, 191, 36, 0.06) !important;
        }
        .room-view .player-list-item.futsal-row-pickable:hover {
          background: rgba(251, 191, 36, 0.18) !important;
        }
        .room-view .player-list-item.futsal-esc-pick-hidden {
          display: none !important;
        }
        .futsal-esc-pick-bar.is-wait {
          border-color: rgba(148, 163, 184, 0.35) !important;
        }
        .futsal-esc-pick-bar.is-wait .futsal-esc-pick-head {
          color: #cbd5e1 !important;
        }
        .futsal-esc-pick-bar.is-wait .futsal-esc-pick-btns {
          display: none !important;
        }
        .futsal-esc-name-fix {
          flex: 1 1 0% !important;
          min-width: 0 !important;
          overflow: hidden !important;
          text-overflow: ellipsis !important;
          white-space: nowrap !important;
        }
        .room-view .player-list-item.futsal-row-tagged .futsal-esc-name-fix,
        .room-view .player-list-item.futsal-row-afk .futsal-esc-name-fix {
          flex: 0 1 auto !important;
        }
        .room-view .player-list-item.futsal-row-tagged .futsal-esc-meta,
        .room-view .player-list-item.futsal-row-afk .futsal-esc-meta {
          margin-left: auto !important;
        }
        .room-view .player-list-item.futsal-row-vip {
          background: linear-gradient(90deg, rgba(56, 189, 248, 0.10), rgba(255, 255, 255, 0.025) 65%) !important;
          border-left: 2px solid rgba(56, 189, 248, 0.72) !important;
        }
        .room-view .player-list-item.futsal-row-vip .futsal-esc-name-fix {
          color: #e0f2fe !important;
        }
        .futsal-esc-vip-tag {
          font-size: 9.5px !important;
          line-height: 1 !important;
          margin-right: 1px !important;
          flex-shrink: 0 !important;
          cursor: help !important;
        }
        .futsal-esc-app-tag {
          font-size: 9.5px !important;
          line-height: 1 !important;
          color: #a78bfa !important;
          margin-left: 1px !important;
          flex-shrink: 0 !important;
          cursor: help !important;
        }
        .futsal-esc-afk-tag {
          font-size: 8.5px !important;
          line-height: 1.25 !important;
          font-weight: 800 !important;
          color: #fbbf24 !important;
          background: rgba(251, 191, 36, 0.14) !important;
          border: 1px solid rgba(251, 191, 36, 0.35) !important;
          border-radius: 999px !important;
          padding: 1px 6px !important;
          letter-spacing: 0.3px !important;
          margin-left: 2px !important;
          flex-shrink: 0 !important;
        }
        .futsal-esc-cut-tag {
          font-size: 8.5px !important;
          line-height: 1.25 !important;
          font-weight: 800 !important;
          color: #fde047 !important;
          background: rgba(234, 179, 8, 0.18) !important;
          border: 1px solid rgba(250, 204, 21, 0.48) !important;
          border-radius: 999px !important;
          padding: 1px 5px !important;
          letter-spacing: 0.25px !important;
          margin-left: 2px !important;
          flex-shrink: 0 !important;
          white-space: nowrap !important;
        }
        .room-view .player-list-item.futsal-row-afk [data-hook="name"] {
          opacity: 0.58 !important;
        }
        .futsal-esc-rank {
          font-size: 10px !important;
          font-weight: 800 !important;
          color: #8b949e !important;
          margin-right: 4px !important;
          flex-shrink: 0 !important;
          white-space: nowrap !important;
        }
        .futsal-esc-rank.p1 { color: #fbbf24 !important; }
        .futsal-esc-rank.p2 { color: #cbd5e1 !important; }
        .futsal-esc-rank.p3 { color: #fb923c !important; }
        .futsal-esc-meta {
          font-size: 11px !important;
          font-weight: 700 !important;
          color: #7dd3fc !important;
          background: rgba(125, 211, 252, 0.09) !important;
          border: 1px solid rgba(125, 211, 252, 0.22) !important;
          border-radius: 999px !important;
          padding: 1px 8px !important;
          line-height: 1.35 !important;
          text-align: center !important;
          white-space: nowrap !important;
          flex-shrink: 0 !important;
          margin-right: 4px !important;
        }
        .futsal-esc-meta::after {
          content: " ELO" !important;
          font-size: 8.5px !important;
          opacity: 0.78 !important;
          letter-spacing: 0.3px !important;
        }
        .futsal-esc-ping-fix {
          font-size: 11px !important;
          min-width: 30px !important;
          text-align: right !important;
          flex-shrink: 0 !important;
          white-space: nowrap !important;
        }
        .futsal-esc-ping-fix::after {
          content: "ms" !important;
          font-size: 8.5px !important;
          opacity: 0.72 !important;
          margin-left: 1px !important;
        }
        .futsal-esc-meta .rt {
          color: #fbbf24 !important;
        }
        .room-view .player-list-item:hover {
          background: rgba(255, 255, 255, 0.06) !important;
        }
        .room-view button,
        .settings-view button,
        .dialog button,
        .dialog .file-btn label,
        .connecting-view button,
        .disconnected-view button,
        .choose-nickname-view button,
        .game-view > .buttons button,
        .chatbox-view-contents > .input button,
        .replay-controls-view button {
          -webkit-appearance: none !important;
          appearance: none !important;
          border-radius: 8px !important;
          font-family: "Segoe UI", system-ui, -apple-system, sans-serif !important;
          font-weight: 600 !important;
          transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease, filter 0.14s ease, transform 0.06s ease, box-shadow 0.14s ease !important;
        }
        .dialog:not(.futsal-no) button:not(:where(.futsal-hero-join-btn, .futsal-roster-btn, .futsal-lobby-toggle-rooms-btn, .futsal-lobby-profiles-btn, .futsal-esc-afk-btn, .futsal-esc-pick-sbtn, [data-hook="ok"], [data-hook="start-btn"], [data-hook="stop-btn"])),
        .connecting-view button,
        .disconnected-view button,
        .dialog .file-btn label,
        .settings-view .tabs button:not(.selected),
        .game-view > .buttons button,
        .chatbox-view-contents > .input button,
        .replay-controls-view button,
        .room-view > .container button:not(:where([data-hook="start-btn"], [data-hook="stop-btn"], [data-hook="join-btn"], .futsal-esc-afk-btn, .futsal-esc-pick-sbtn)),
        .room-view .teams .player-list-view:not(.futsal-team-red):not(.futsal-team-blue) button {
          background-color: #151e2b !important;
          background-image: linear-gradient(180deg, #172130 0%, #111926 100%) !important;
          border: 1px solid #28364a !important;
          color: #e6edf3 !important;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04), 0 2px 6px rgba(0, 0, 0, 0.25) !important;
        }
        .dialog:not(.futsal-no) button:not(:where(.futsal-hero-join-btn, .futsal-roster-btn, .futsal-lobby-toggle-rooms-btn, .futsal-lobby-profiles-btn, .futsal-esc-afk-btn, .futsal-esc-pick-sbtn, [data-hook="ok"], [data-hook="start-btn"], [data-hook="stop-btn"])):hover:not(:disabled),
        .connecting-view button:hover:not(:disabled),
        .disconnected-view button:hover:not(:disabled),
        .dialog .file-btn label:hover,
        .settings-view .tabs button:not(.selected):hover,
        .game-view > .buttons button:hover:not(:disabled),
        .chatbox-view-contents > .input button:hover:not(:disabled),
        .replay-controls-view button:hover:not(:disabled),
        .room-view > .container button:not(:where([data-hook="start-btn"], [data-hook="stop-btn"], [data-hook="join-btn"], .futsal-esc-afk-btn, .futsal-esc-pick-sbtn)):hover:not(:disabled),
        .room-view .teams .player-list-view:not(.futsal-team-red):not(.futsal-team-blue) button:hover:not(:disabled) {
          background-color: #1b283b !important;
          background-image: linear-gradient(180deg, #1f2d42 0%, #172335 100%) !important;
          border-color: #38bdf8 !important;
          color: #ffffff !important;
        }
        .dialog button:disabled,
        .room-view > .container button:disabled,
        .game-view > .buttons button:disabled,
        .replay-controls-view button:disabled {
          opacity: 0.45 !important;
          cursor: not-allowed !important;
          box-shadow: none !important;
        }
        .choose-nickname-view button[data-hook="ok"],
        .room-view button[data-hook="start-btn"] {
          background-color: #1e7e34 !important;
          background-image: linear-gradient(135deg, #238636, #16a34a) !important;
          border: 1px solid rgba(74, 222, 128, 0.45) !important;
          color: #ffffff !important;
          font-weight: 700 !important;
        }
        .choose-nickname-view button[data-hook="ok"]:hover:not(:disabled),
        .room-view button[data-hook="start-btn"]:hover:not(:disabled) {
          filter: brightness(1.1) !important;
        }
        .room-view button[data-hook="stop-btn"] {
          background-color: #c13535 !important;
          background-image: linear-gradient(135deg, #dc2626, #b91c1c) !important;
          border: 1px solid rgba(248, 113, 113, 0.45) !important;
          color: #ffffff !important;
        }
        .room-view button[data-hook="stop-btn"]:hover:not(:disabled) {
          filter: brightness(1.1) !important;
        }
        .settings-view .tabs button {
          border-radius: 0 !important;
          font-size: 12px !important;
          padding: 7px 11px !important;
        }
        .settings-view .tabs button:first-child {
          border-radius: 8px 0 0 8px !important;
        }
        .settings-view .tabs button:last-child {
          border-radius: 0 8px 8px 0 !important;
        }
        .settings-view .tabs button.selected {
          background: linear-gradient(135deg, #1d4ed8, #2563eb) !important;
          border: 1px solid rgba(96, 165, 250, 0.55) !important;
          color: #ffffff !important;
        }
        .settings-view .section select {
          background: #141c27 !important;
          border: 1px solid #28364a !important;
          border-radius: 7px !important;
          color: #e6edf3 !important;
        }
        .game-view > .buttons {
          background: rgba(17, 22, 30, 0.9) !important;
          border-left: 1px solid #2b394d !important;
          border-bottom: 1px solid #2b394d !important;
          border-bottom-left-radius: 10px !important;
          padding: 4px 6px !important;
          height: 34px !important;
          gap: 4px !important;
        }
        .game-view > .buttons > :not(:last-child) {
          margin-right: 0 !important;
        }
        .game-view > .buttons button {
          font-size: 12px !important;
          padding: 4px 9px !important;
        }
        .room-view button:hover,
        .settings-view button:hover {
          filter: brightness(1.06) !important;
        }
        .room-view button:active,
        .settings-view button:active,
        .roomlist-view button:active {
          transform: translateY(1px) !important;
        }
        .room-view .futsal-team-red .list {
          border-top: 2px solid #e5484d !important;
        }
        .room-view .futsal-team-blue .list {
          border-top: 2px solid #3b82f6 !important;
        }
        .room-view .futsal-team-red button,
        .room-view .futsal-team-red .header {
          background: linear-gradient(90deg, rgba(229, 72, 77, 0.35), rgba(229, 72, 77, 0.12)) !important;
          border-color: rgba(229, 72, 77, 0.45) !important;
        }
        .room-view .futsal-team-blue button,
        .room-view .futsal-team-blue .header {
          background: linear-gradient(90deg, rgba(59, 130, 246, 0.12), rgba(59, 130, 246, 0.35)) !important;
          border-color: rgba(59, 130, 246, 0.45) !important;
        }
        .futsal-ping-good { color: #4ade80 !important; font-weight: 600 !important; }
        .futsal-ping-mid { color: #fbbf24 !important; font-weight: 600 !important; }
        .futsal-ping-bad { color: #f87171 !important; font-weight: 600 !important; }
        .room-view .tools {
          display: none !important;
        }
        /* Card compacto FutsalTuga na Room list */
        .roomlist-view .dialog {
          background: rgba(13, 20, 30, 0.95) !important;
          border: 1px solid #2b3a4f !important;
          border-radius: 14px !important;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.72) !important;
          height: auto !important;
          min-height: 0 !important;
          width: 736px !important;
          max-width: 94vw !important;
          padding: 14px 16px !important;
        }
        .roomlist-view .dialog > h1 {
          font-size: 16.5px !important;
          font-weight: 800 !important;
          padding-top: 2px !important;
          padding-bottom: 9px !important;
          margin-bottom: 14px !important;
          border-bottom: 2px solid #dc2626 !important;
        }
        .roomlist-view .list {
          display: none !important;
        }
        .roomlist-view table.header,
        .roomlist-view .content table {
          background-color: transparent !important;
          width: 100% !important;
          margin-right: 0 !important;
        }
        .roomlist-view .splitter {
          display: flex !important;
          align-items: stretch !important;
          gap: 12px !important;
        }
        .roomlist-view .buttons {
          gap: 7px !important;
          justify-content: center !important;
          flex-shrink: 0 !important;
          min-width: 154px !important;
        }
        .roomlist-view .buttons > :not(:last-child) {
          margin-bottom: 0 !important;
        }
        .roomlist-view .buttons > .file-btn {
          box-sizing: border-box !important;
          width: 100% !important;
          margin: 0 !important;
        }
        .roomlist-view .buttons > button:not(.futsal-lobby-profiles-btn),
        .roomlist-view .buttons > .file-btn > label {
          box-sizing: border-box !important;
          display: flex;
          align-items: center !important;
          justify-content: flex-start !important;
          gap: 8px !important;
          width: 100% !important;
          min-height: 35px !important;
          padding: 7px 12px !important;
          font-size: 12.5px !important;
          font-weight: 600 !important;
          line-height: 1.2 !important;
          cursor: pointer !important;
        }
        .roomlist-view .buttons > .futsal-lobby-btn-hidden {
          display: none !important;
        }
        .roomlist-view .buttons > button:not(.futsal-lobby-profiles-btn):hover:not(:disabled),
        .roomlist-view .buttons > .file-btn > label:hover {
          transform: translateY(-1px) !important;
          box-shadow: 0 5px 14px rgba(0, 0, 0, 0.36) !important;
        }
        .roomlist-view .buttons > button > div,
        .roomlist-view .buttons > .file-btn > label > div {
          flex: 1 1 auto !important;
          text-align: left !important;
          white-space: nowrap !important;
        }
        .roomlist-view .buttons > button i,
        .roomlist-view .buttons > .file-btn > label i {
          color: #7dd3fc !important;
          font-size: 13px !important;
          width: 16px !important;
          text-align: center !important;
          margin: 0 !important;
          flex-shrink: 0 !important;
          transition: color 0.14s ease !important;
        }
        .roomlist-view .buttons > button:hover:not(:disabled) i,
        .roomlist-view .buttons > .file-btn > label:hover i {
          color: #bae6fd !important;
        }
        .roomlist-view .buttons > .futsal-lobby-profiles-btn {
          box-sizing: border-box !important;
          display: flex !important;
          align-items: center !important;
          justify-content: flex-start !important;
          gap: 8px !important;
          width: 100% !important;
          min-height: 35px !important;
          padding: 7px 10px 7px 12px !important;
          background: linear-gradient(135deg, rgba(29, 78, 216, 0.28) 0%, rgba(17, 25, 38, 0.96) 100%) !important;
          border: 1px solid rgba(96, 165, 250, 0.42) !important;
          border-radius: 8px !important;
          color: #e0f2fe !important;
          font-family: "Segoe UI", system-ui, -apple-system, sans-serif !important;
          font-size: 12.5px !important;
          font-weight: 700 !important;
          line-height: 1.2 !important;
          box-shadow: inset 0 1px 0 rgba(147, 197, 253, 0.1), 0 2px 6px rgba(0, 0, 0, 0.28) !important;
          cursor: pointer !important;
          transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease, transform 0.08s ease, box-shadow 0.14s ease !important;
        }
        .roomlist-view .buttons > .futsal-lobby-profiles-btn:hover {
          background: linear-gradient(135deg, rgba(37, 99, 235, 0.44) 0%, rgba(23, 35, 53, 0.98) 100%) !important;
          border-color: #60a5fa !important;
          color: #ffffff !important;
          transform: translateY(-1px) !important;
          box-shadow: 0 5px 14px rgba(37, 99, 235, 0.26) !important;
        }
        .futsal-btn-ico {
          width: 16px !important;
          height: 16px !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          color: #93c5fd !important;
          flex-shrink: 0 !important;
        }
        .futsal-btn-lbl {
          flex: 1 1 auto !important;
          text-align: left !important;
          white-space: nowrap !important;
        }
        .futsal-prof-pill {
          font-size: 10px !important;
          font-weight: 800 !important;
          color: #93c5fd !important;
          background: rgba(59, 130, 246, 0.18) !important;
          border: 1px solid rgba(96, 165, 250, 0.35) !important;
          border-radius: 999px !important;
          padding: 1px 6px !important;
          line-height: 1.3 !important;
          flex-shrink: 0 !important;
        }
        .roomlist-view .filters .bool {
          background: #141c27 !important;
          border: 1px solid #28364a !important;
          border-radius: 7px !important;
          padding: 3px 9px !important;
          font-size: 12px !important;
          color: #cbd5e1 !important;
        }
        .roomlist-view .filters .bool:hover {
          background: #1f2d42 !important;
          border-color: #38bdf8 !important;
          color: #ffffff !important;
        }
        .roomlist-view .buttons .spacer {
          display: none !important;
        }
        .futsal-lobby-hero {
          position: relative !important;
          flex: 1 1 0% !important;
          min-width: 0 !important;
          background: radial-gradient(circle at top left, rgba(35, 134, 54, 0.16), transparent 60%), #0b1018 !important;
          border: 1px solid #223044 !important;
          border-radius: 10px !important;
          padding: 13px 16px !important;
          display: flex !important;
          flex-direction: column !important;
          justify-content: center !important;
          gap: 10px !important;
        }
        .futsal-hero-top {
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 7px !important;
          margin-top: 0 !important;
          margin-bottom: 5px !important;
          text-align: center !important;
        }
        .futsal-hero-title {
          font-size: 14px !important;
          font-weight: 800 !important;
          color: #f0f6fc !important;
          max-width: 100% !important;
          min-width: 0 !important;
          overflow: hidden !important;
          text-overflow: ellipsis !important;
          white-space: nowrap !important;
          text-align: center !important;
        }
        .futsal-hero-badge {
          font-size: 11px !important;
          font-weight: 800 !important;
          padding: 3px 9px !important;
          border-radius: 999px !important;
          letter-spacing: 0.3px !important;
          white-space: nowrap !important;
        }
        .futsal-hero-badge.online {
          color: #4ade80 !important;
          background: rgba(34, 197, 94, 0.14) !important;
          border: 1px solid rgba(74, 222, 128, 0.35) !important;
        }
        .futsal-hero-badge.waiting {
          color: #fbbf24 !important;
          background: rgba(251, 191, 36, 0.12) !important;
          border: 1px solid rgba(251, 191, 36, 0.32) !important;
        }
        .futsal-hero-badges {
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          flex-wrap: wrap !important;
          gap: 8px !important;
          flex-shrink: 0 !important;
        }
        .futsal-roster-wrap {
          position: relative !important;
          display: inline-flex !important;
          align-items: center !important;
        }
        .futsal-roster-btn {
          font-size: 11px !important;
          font-weight: 700 !important;
          padding: 3px 9px !important;
          border-radius: 999px !important;
          color: #93c5fd !important;
          background: rgba(59, 130, 246, 0.14) !important;
          border: 1px solid rgba(96, 165, 250, 0.35) !important;
          cursor: pointer !important;
          white-space: nowrap !important;
          transition: background 0.15s, border-color 0.15s !important;
        }
        .futsal-roster-btn:hover,
        .futsal-roster-wrap.open .futsal-roster-btn {
          background: rgba(59, 130, 246, 0.25) !important;
          border-color: rgba(96, 165, 250, 0.6) !important;
        }
        .futsal-roster-btn.hidden,
        .futsal-roster-popover.hidden {
          display: none !important;
        }
        .futsal-roster-popover {
          position: absolute !important;
          top: 54px !important;
          left: 14px !important;
          width: 310px !important;
          max-width: calc(100% - 28px) !important;
          max-height: 320px !important;
          overflow-y: auto !important;
          background: #0d131d !important;
          border: 1px solid #2b3a4f !important;
          border-radius: 10px !important;
          box-shadow: 0 14px 32px rgba(0, 0, 0, 0.68) !important;
          padding: 8px 10px !important;
          z-index: 500 !important;
          display: flex !important;
          flex-direction: column !important;
          gap: 8px !important;
        }
        .futsal-rp-group {
          display: flex !important;
          flex-direction: column !important;
          gap: 3px !important;
        }
        .futsal-rp-hdr {
          font-size: 10.5px !important;
          font-weight: 800 !important;
          text-transform: uppercase !important;
          letter-spacing: 0.5px !important;
          padding-bottom: 2px !important;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06) !important;
        }
        .futsal-rp-hdr.red { color: #f87171 !important; }
        .futsal-rp-hdr.blue { color: #60a5fa !important; }
        .futsal-rp-hdr.spec { color: #94a3b8 !important; }
        .futsal-rp-row {
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          gap: 6px !important;
          font-size: 11.5px !important;
          padding: 3px 6px !important;
          border-radius: 5px !important;
          background: rgba(255, 255, 255, 0.03) !important;
        }
        .futsal-rp-left {
          display: flex !important;
          align-items: center !important;
          gap: 5px !important;
          min-width: 0 !important;
          overflow: hidden !important;
        }
        .futsal-rp-rank {
          font-size: 10px !important;
          font-weight: 800 !important;
          color: #8b949e !important;
          flex-shrink: 0 !important;
        }
        .futsal-rp-rank.r1 { color: #fbbf24 !important; }
        .futsal-rp-rank.r2 { color: #cbd5e1 !important; }
        .futsal-rp-rank.r3 { color: #d97706 !important; }
        .futsal-rp-name {
          color: #e6edf3 !important;
          font-weight: 600 !important;
          overflow: hidden !important;
          text-overflow: ellipsis !important;
          white-space: nowrap !important;
        }
        .futsal-rp-vip {
          font-size: 9px !important;
          font-weight: 800 !important;
          color: #38bdf8 !important;
          background: rgba(56, 189, 248, 0.16) !important;
          border: 1px solid rgba(56, 189, 248, 0.42) !important;
          border-radius: 4px !important;
          padding: 0 4px !important;
          letter-spacing: 0.25px !important;
          flex-shrink: 0 !important;
          cursor: help !important;
        }
        .futsal-rp-app {
          font-size: 9px !important;
          font-weight: 800 !important;
          color: #c4b5fd !important;
          background: rgba(139, 92, 246, 0.18) !important;
          border: 1px solid rgba(167, 139, 250, 0.42) !important;
          border-radius: 4px !important;
          padding: 0 4px !important;
          letter-spacing: 0.25px !important;
          flex-shrink: 0 !important;
          cursor: help !important;
        }
        .futsal-rp-app-bar {
          font-size: 10px !important;
          font-weight: 700 !important;
          color: #c4b5fd !important;
          background: rgba(139, 92, 246, 0.12) !important;
          border: 1px solid rgba(167, 139, 250, 0.28) !important;
          border-radius: 6px !important;
          padding: 3px 8px !important;
          margin-bottom: 6px !important;
          text-align: center !important;
        }
        .futsal-rp-afk {
          font-size: 9.5px !important;
          font-weight: 800 !important;
          color: #fbbf24 !important;
          background: rgba(251, 191, 36, 0.14) !important;
          border: 1px solid rgba(251, 191, 36, 0.3) !important;
          border-radius: 4px !important;
          padding: 0 4px !important;
          flex-shrink: 0 !important;
        }
        .futsal-rp-elo {
          font-size: 10.5px !important;
          font-weight: 700 !important;
          color: #79c0ff !important;
          flex-shrink: 0 !important;
        }
        .futsal-hero-join-btn {
          width: 100% !important;
          min-height: 54px !important;
          background: linear-gradient(135deg, #238636, #16a34a) !important;
          border: 1px solid rgba(74, 222, 128, 0.45) !important;
          border-radius: 10px !important;
          color: #ffffff !important;
          font-size: 16px !important;
          font-weight: 800 !important;
          letter-spacing: 0.4px !important;
          cursor: pointer !important;
          box-shadow: 0 8px 24px rgba(22, 163, 74, 0.28) !important;
          transition: transform 0.12s, filter 0.15s, box-shadow 0.15s !important;
        }
        .futsal-hero-join-btn:hover {
          filter: brightness(1.1) !important;
          box-shadow: 0 10px 28px rgba(34, 197, 94, 0.38) !important;
          transform: translateY(-1px) !important;
        }
        .futsal-hero-join-btn:active {
          transform: translateY(0) !important;
        }
        .futsal-hero-sub {
          font-size: 11.5px !important;
          color: #8b949e !important;
          text-align: center !important;
        }
        .futsal-roomlist-rankings {
          margin-top: 12px !important;
          background: #0b1018 !important;
          border: 1px solid #223044 !important;
          border-radius: 10px !important;
          padding: 10px 12px !important;
        }
        .futsal-rl-rk-hdr {
          font-size: 11px !important;
          font-weight: 800 !important;
          text-transform: uppercase !important;
          letter-spacing: 0.6px !important;
          color: #fbbf24 !important;
          margin-bottom: 8px !important;
        }
        .futsal-rl-rk-grid {
          display: grid !important;
          grid-template-columns: 1fr 1fr !important;
          grid-template-rows: repeat(5, auto) !important;
          grid-auto-flow: column !important;
          gap: 6px 14px !important;
        }
        .futsal-rl-rk-row {
          display: flex !important;
          align-items: center !important;
          gap: 8px !important;
          font-size: 12px !important;
          padding: 4px 8px !important;
          border-radius: 6px !important;
          background: rgba(255, 255, 255, 0.025) !important;
        }
        .futsal-rl-rk-pos {
          font-weight: 800 !important;
          min-width: 24px !important;
          color: #8b949e !important;
        }
        .futsal-rl-rk-pos.p1 { color: #fbbf24 !important; }
        .futsal-rl-rk-pos.p2 { color: #cbd5e1 !important; }
        .futsal-rl-rk-pos.p3 { color: #fb923c !important; }
        .futsal-rl-rk-name {
          flex: 1 !important;
          min-width: 0 !important;
          overflow: hidden !important;
          text-overflow: ellipsis !important;
          white-space: nowrap !important;
          color: #e6edf3 !important;
          font-weight: 600 !important;
        }
        .futsal-rl-rk-elo {
          font-weight: 700 !important;
          color: #7dd3fc !important;
        }
        .futsal-rl-rk-wr {
          font-size: 11px !important;
          color: #4ade80 !important;
          min-width: 38px !important;
          text-align: right !important;
        }
        .futsal-rl-stats-grid {
          display: grid !important;
          grid-template-columns: repeat(4, 1fr) !important;
          gap: 8px !important;
          margin-bottom: 10px !important;
        }
        .futsal-rl-stat-card {
          background: #111824 !important;
          border: 1px solid #223044 !important;
          border-radius: 8px !important;
          padding: 8px 10px !important;
          display: flex !important;
          flex-direction: column !important;
          gap: 6px !important;
          line-height: 1.25 !important;
          min-width: 0 !important;
        }
        .futsal-rl-stat-lbl {
          font-size: 9.5px !important;
          font-weight: 700 !important;
          text-transform: uppercase !important;
          letter-spacing: 0.5px !important;
          color: #8b949e !important;
        }
        .futsal-rl-stat-val {
          font-size: 12.5px !important;
          font-weight: 800 !important;
          color: #f0f6fc !important;
          white-space: nowrap !important;
          overflow: hidden !important;
          text-overflow: ellipsis !important;
        }
        .futsal-rl-stat-val.gold { color: #fbbf24 !important; }
        .futsal-rl-stat-val.cyan { color: #7dd3fc !important; }
        .futsal-rl-stat-val.green { color: #4ade80 !important; }
        .roomlist-view .notice,
        .roomlist-view .filters,
        .roomlist-view .room-count {
          display: none !important;
        }
        .roomlist-view.futsal-show-all-rooms .dialog {
          width: 880px !important;
          max-width: 95vw !important;
        }
        .roomlist-view.futsal-show-all-rooms .list {
          display: flex !important;
          flex: 1 1 0% !important;
          min-height: 290px !important;
          max-height: 430px !important;
          overflow: auto !important;
        }
        .roomlist-view.futsal-show-all-rooms .filters,
        .roomlist-view.futsal-show-all-rooms .room-count {
          display: flex !important;
        }
        .roomlist-view.futsal-show-all-rooms .futsal-lobby-hero,
        .roomlist-view.futsal-show-all-rooms .futsal-roomlist-rankings {
          display: none !important;
        }
        .futsal-lobby-toggle-rooms-wrap {
          display: flex !important;
          justify-content: center !important;
          margin-top: 8px !important;
        }
        .roomlist-view.futsal-show-all-rooms .futsal-lobby-toggle-rooms-wrap {
          justify-content: flex-start !important;
          margin-top: 0 !important;
          margin-bottom: 8px !important;
        }
        .futsal-lobby-toggle-rooms-btn {
          background: rgba(255, 255, 255, 0.04) !important;
          border: 1px solid #2b3a4f !important;
          color: #9aa5b4 !important;
          border-radius: 7px !important;
          padding: 5px 12px !important;
          font-size: 11.5px !important;
          font-weight: 600 !important;
          cursor: pointer !important;
          transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease !important;
        }
        .futsal-lobby-toggle-rooms-btn:hover {
          background: rgba(56, 189, 248, 0.12) !important;
          border-color: #38bdf8 !important;
          color: #e6edf3 !important;
        }
        .futsal-lobby-toggle-rooms-btn.is-back {
          background: rgba(35, 134, 54, 0.16) !important;
          border-color: #2ea043 !important;
          color: #86efac !important;
        }
        .futsal-lobby-toggle-rooms-btn.is-back:hover {
          background: rgba(35, 134, 54, 0.28) !important;
          color: #ffffff !important;
        }
        .room-view input,
        .room-view select {
          background: #0c1017 !important;
          border: 1px solid #2b3648 !important;
          border-radius: 6px !important;
          padding: 3px 7px !important;
        }

        /* FutsalTuga Live TAB Scoreboard (estilo cartão Discord) */
        #futsal-tab-overlay {
          position: fixed;
          inset: 0;
          z-index: 999999;
          display: none;
          align-items: center;
          justify-content: center;
          background: rgba(6, 10, 16, 0.55);
          backdrop-filter: blur(4px);
          pointer-events: none;
          font-family: "Segoe UI", system-ui, sans-serif;
        }
        #futsal-tab-overlay.visible {
          display: flex;
        }
        .ft-tab-card {
          width: 780px;
          max-width: 94vw;
          background: linear-gradient(160deg, #0d1420 0%, #0a0f18 100%);
          border: 1px solid #243247;
          border-radius: 14px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.72);
          overflow: hidden;
          color: #e6edf3;
        }
        .ft-tab-hdr {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 18px;
          background: #131c2b;
          border-bottom: 1px solid #223044;
        }
        .ft-tab-brand {
          font-weight: 800;
          font-size: 14px;
          letter-spacing: 0.7px;
          color: #ffffff;
        }
        .ft-tab-score {
          font-weight: 800;
          font-size: 16px;
          background: #0b1018;
          border: 1px solid #27364d;
          padding: 4px 14px;
          border-radius: 999px;
        }
        .ft-tab-score .r { color: #ff6b6b; }
        .ft-tab-score .b { color: #60a5fa; }
        .ft-tab-time {
          font-size: 13px;
          font-weight: 700;
          color: #93c5fd;
        }
        .ft-tab-teams {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          padding: 14px 16px;
        }
        .ft-team-box {
          background: #0f1623;
          border: 1px solid #1f2b3d;
          border-radius: 10px;
          overflow: hidden;
        }
        .ft-team-box.red { border-top: 3px solid #e5484d; }
        .ft-team-box.blue { border-top: 3px solid #3b82f6; }
        .ft-team-title {
          display: grid;
          grid-template-columns: 1fr 30px 30px 34px 42px 46px;
          padding: 7px 10px;
          font-size: 10.5px;
          font-weight: 700;
          text-transform: uppercase;
          color: #7c8b9e;
          background: rgba(255, 255, 255, 0.02);
          border-bottom: 1px solid #1c2636;
          text-align: center;
        }
        .ft-team-title span:first-child { text-align: left; }
        .ft-player-row {
          display: grid;
          grid-template-columns: 1fr 30px 30px 34px 42px 46px;
          align-items: center;
          padding: 8px 10px;
          font-size: 12.5px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
          text-align: center;
        }
        .ft-player-row:last-child { border-bottom: none; }
        .ft-p-name {
          text-align: left;
          display: flex;
          align-items: center;
          gap: 6px;
          min-width: 0;
        }
        .ft-p-nick {
          font-weight: 600;
          color: #f0f6fc;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .ft-p-elo {
          font-size: 10.5px;
          font-weight: 700;
          color: #7dd3fc;
          flex-shrink: 0;
        }
        .ft-rt-pill {
          display: inline-block;
          padding: 2px 6px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 700;
          background: rgba(251, 191, 36, 0.14);
          color: #fbbf24;
          border: 1px solid rgba(251, 191, 36, 0.3);
        }
        .ft-rt-pill.high {
          background: rgba(74, 222, 128, 0.16);
          color: #4ade80;
          border-color: rgba(74, 222, 128, 0.35);
        }
        .ft-tab-missions {
          padding: 10px 16px 14px;
          border-top: 1px solid #1e293b;
          background: #0b1019;
        }
        .ft-mis-hdr {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          color: #8b949e;
          margin-bottom: 8px;
        }
        .ft-mis-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
        }
        .ft-mis-item {
          background: #121a27;
          border: 1px solid #223044;
          border-radius: 8px;
          padding: 7px 10px;
          font-size: 11.5px;
          color: #d0d7de;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .ft-mis-reward {
          font-size: 11px;
          font-weight: 700;
          color: #fbbf24;
        }
        .ft-empty {
          padding: 16px;
          text-align: center;
          color: #7c8b9e;
          font-size: 12px;
        }
      `;
      styleHost.appendChild(style);
    } else if (doc.head && style.parentNode !== doc.head) {
      doc.head.appendChild(style);
    }
    if (styleOnly) return;
    applyHideChatToDoc(doc);
    installChatHistoryExtender(doc);
    applyHideSystemMsgsToDoc(doc);
    applyShowClockToDoc(doc);
    applyShowMiniHudToDoc(doc);
    applyChatSizeToDoc(doc);
    applyEscListHeightToDoc(doc);
  }

  window.__futsalSetHideChat = function (enabled) {
    hideChatEnabled = !!enabled;
    applyHideChatToDoc(document);
    document.querySelectorAll("iframe").forEach((fr) => {
      try {
        if (fr.contentDocument) applyHideChatToDoc(fr.contentDocument);
      } catch (e) { /* ignore */ }
    });
  };

  window.__futsalSetHideSystemMsgs = function (enabled) {
    hideSystemMsgsEnabled = !!enabled;
    applyHideSystemMsgsToDoc(document);
    document.querySelectorAll("iframe").forEach((fr) => {
      try {
        if (fr.contentDocument) applyHideSystemMsgsToDoc(fr.contentDocument);
        if (fr.contentWindow && fr.contentWindow !== window && typeof fr.contentWindow.__futsalSetHideSystemMsgs === "function") {
          fr.contentWindow.__futsalSetHideSystemMsgs(hideSystemMsgsEnabled);
        }
      } catch (e) { /* ignore */ }
    });
  };

  window.__futsalSetShowClock = function (enabled) {
    showClockEnabled = !!enabled;
    applyShowClockToDoc(document);
    applyShowMiniHudToDoc(document);
    document.querySelectorAll("iframe").forEach((fr) => {
      try {
        if (fr.contentDocument) {
          applyShowClockToDoc(fr.contentDocument);
          applyShowMiniHudToDoc(fr.contentDocument);
        }
      } catch (e) { /* ignore */ }
    });
  };

  window.__futsalSetShowMiniHud = function (enabled) {
    showMiniHudEnabled = !!enabled;
    applyShowMiniHudToDoc(document);
    document.querySelectorAll("iframe").forEach((fr) => {
      try {
        if (fr.contentDocument) applyShowMiniHudToDoc(fr.contentDocument);
      } catch (e) { /* ignore */ }
    });
  };

  window.__futsalGetLiveCap = function () { return fpsCap; };

  window.__futsalSetFpsCap = function (nextCap) {
    const n = Number(nextCap);
    fpsCap = !isNaN(n) ? n : 0;
    try { if (window.__futsalApplyFpsCap) window.__futsalApplyFpsCap(fpsCap); } catch (e) { /* ignore */ }
    document.querySelectorAll("iframe").forEach((fr) => {
      try {
        if (fr.contentWindow && fr.contentWindow.__futsalSetFpsCap) {
          fr.contentWindow.__futsalSetFpsCap(fpsCap);
        } else if (fr.contentWindow && fr.contentWindow.__futsalApplyFpsCap) {
          fr.contentWindow.__futsalApplyFpsCap(fpsCap);
        }
      } catch (e) { /* ignore */ }
    });
  };

  window.__futsalSetPerfLogs = function (enabled) {
    perfLogsEnabled = !!enabled;
    resetPerfCounters(performance.now());
    document.querySelectorAll("iframe").forEach((fr) => {
      try {
        if (fr.contentWindow && fr.contentWindow.__futsalSetPerfLogs) {
          fr.contentWindow.__futsalSetPerfLogs(perfLogsEnabled);
        }
      } catch (e) { /* ignore */ }
    });
  };

  let currentRoster = Object.create(null);
  let currentRoomData = null;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function decorateEscPlayerRowsInDoc(doc) {
    if (!doc) return;
    const ctx = reportRoomContextIfChanged(doc);
    const roomView = doc.querySelector(".room-view");
    if (!roomView) return;
    if (!ctx.isFutsalTuga) {
      roomView.querySelectorAll(".futsal-esc-pick-bar, .futsal-esc-missions, .futsal-esc-rank, .futsal-esc-vip-tag, .futsal-esc-app-tag, .futsal-esc-cut-tag, .futsal-esc-afk-tag, .futsal-esc-meta, .futsal-esc-stats-sub").forEach((el) => el.remove());
      roomView.querySelectorAll(".player-list-item").forEach((row) => {
        row.classList.remove("futsal-row-pickable", "futsal-esc-pick-hidden", "futsal-row-vip", "futsal-row-afk", "futsal-has-sub");
        row.style.order = "";
      });
      return;
    }

    roomView.querySelectorAll("button").forEach((btn) => {
      if (btn.classList.contains("futsal-esc-pick-sbtn")) return;
      if (btn.__futsalBtnHidden) return;
      const txt = String(btn.textContent || "").trim();
      if (txt === "Auto" || txt === "Rand" || txt === "Unlock" || txt === "Lock" || txt === "Reset") {
        btn.__futsalBtnHidden = true;
        if (btn.style.display !== "none") btn.style.display = "none";
        if (btn.parentElement && btn.parentElement.children.length <= 5 && btn.parentElement.style.display !== "none") {
          btn.parentElement.style.display = "none";
        }
      }
    });
    const teamCols = roomView.querySelectorAll(".player-list-view");
    if (teamCols.length >= 3) {
      if (!teamCols[0].classList.contains("futsal-team-red")) teamCols[0].classList.add("futsal-team-red");
      if (!teamCols[1].classList.contains("futsal-team-spec")) teamCols[1].classList.add("futsal-team-spec");
      if (!teamCols[2].classList.contains("futsal-team-blue")) teamCols[2].classList.add("futsal-team-blue");
    }
    const specCol = teamCols.length >= 3 ? teamCols[1] : null;
    const cm = currentRoomData && currentRoomData.chooseMode && currentRoomData.chooseMode.active
      ? currentRoomData.chooseMode
      : null;
    const localNickPick = cm ? getLocalNickInDoc(doc) : "";
    const localNickLowPick = localNickPick ? String(localNickPick).trim().toLowerCase() : "";
    const isMyPickTurn = !!(
      cm &&
      cm.captainName &&
      localNickLowPick &&
      String(cm.captainName).trim().toLowerCase() === localNickLowPick &&
      Array.isArray(cm.candidates) &&
      cm.candidates.length > 0
    );
    const pickIdxByName = new Map();
    const candNickSet = new Set();
    if (cm && Array.isArray(cm.candidates) && cm.candidates.length > 0) {
      cm.candidates.forEach((cand, candArrIdx) => {
        if (!cand || !cand.name) return;
        const lowName = String(cand.name).trim().toLowerCase();
        candNickSet.add(lowName);
        pickIdxByName.set(lowName, Number(cand.idx) || (candArrIdx + 1));
      });
    }
    let isLocalInRedOrBlue = false;
    if (cm && localNickLowPick && teamCols.length >= 3) {
      [teamCols[0], teamCols[2]].forEach((colEl) => {
        if (!colEl || isLocalInRedOrBlue) return;
        colEl.querySelectorAll(".player-list-item").forEach((r) => {
          const nEl = r.querySelector('[data-hook="name"], .futsal-esc-name-fix, .name');
          const txtN = nEl ? String(nEl.textContent || "") : "";
          if (txtN && txtN.trim().toLowerCase() === localNickLowPick) {
            isLocalInRedOrBlue = true;
          }
        });
      });
    }
    if (!isLocalInRedOrBlue && cm && localNickLowPick && currentRoster) {
      const myInfoKey = Object.keys(currentRoster).find((rk) => String(rk).trim().toLowerCase() === localNickLowPick);
      if (myInfoKey && currentRoster[myInfoKey] && (currentRoster[myInfoKey].team === 1 || currentRoster[myInfoKey].team === 2)) {
        isLocalInRedOrBlue = true;
      }
    }
    const shouldFilterSpecForPick = !!(cm && candNickSet.size > 0 && (isMyPickTurn || isLocalInRedOrBlue));
    if (specCol) {
      let escPickBar = specCol.querySelector(".futsal-esc-pick-bar");
      if (!shouldFilterSpecForPick) {
        if (escPickBar) escPickBar.remove();
      } else {
        if (!escPickBar) {
          escPickBar = doc.createElement("div");
          escPickBar.className = "futsal-esc-pick-bar";
          const head = doc.createElement("div");
          head.className = "futsal-esc-pick-head";
          const titleSpan = doc.createElement("span");
          titleSpan.className = "futsal-esc-pick-title";
          const subSpan = doc.createElement("span");
          subSpan.className = "futsal-esc-pick-sub";
          head.appendChild(titleSpan);
          head.appendChild(subSpan);
          const btnsWrap = doc.createElement("div");
          btnsWrap.className = "futsal-esc-pick-btns";
          [
            { key: "top", label: "⬆ Top", choice: "top", pt: "Escolher o 1.º da lista (top)", es: "Elegir al 1.º de la lista (top)" },
            { key: "auto", label: "⚡ Auto", choice: "auto", pt: "Escolha automática (auto)", es: "Elección automática (auto)" },
            { key: "random", label: "🎲 Rand", choice: "random", pt: "Escolha aleatória (random)", es: "Elección aleatoria (random)" },
            { key: "elo", label: "🏆 ELO", choice: "elo", pt: "Maior ELO disponível (elo)", es: "Mayor ELO disponible (elo)" },
          ].forEach((act) => {
            const sb = doc.createElement("button");
            sb.type = "button";
            sb.className = "futsal-esc-pick-sbtn";
            sb.textContent = act.label;
            sb.title = t(act.pt, act.es);
            sb.__ftPickAct = act;
            sb.addEventListener("mousedown", (ev) => {
              ev.preventDefault();
              ev.stopPropagation();
            });
            sb.addEventListener("click", (ev) => {
              ev.preventDefault();
              ev.stopPropagation();
              sendCaptainPickChoice(act.choice);
            });
            btnsWrap.appendChild(sb);
          });
          escPickBar.appendChild(head);
          escPickBar.appendChild(btnsWrap);
          const specList = specCol.querySelector(".list") || specCol.children[1] || null;
          if (specList && specList.parentNode === specCol) {
            specCol.insertBefore(escPickBar, specList);
          } else {
            specCol.appendChild(escPickBar);
          }
        }
        escPickBar.querySelectorAll(".futsal-esc-pick-sbtn").forEach((sb) => {
          if (sb.__ftPickAct) sb.title = t(sb.__ftPickAct.pt, sb.__ftPickAct.es);
        });
        const isBlueTurn = cm.team === 2 || cm.team === "Blue";
        escPickBar.classList.toggle("is-blue", isMyPickTurn && isBlueTurn);
        escPickBar.classList.toggle("is-red", isMyPickTurn && !isBlueTurn);
        escPickBar.classList.toggle("is-wait", !isMyPickTurn);
        const btnsWrapEl = escPickBar.querySelector(".futsal-esc-pick-btns");
        if (btnsWrapEl) btnsWrapEl.style.display = isMyPickTurn ? "" : "none";
        const titleSpan = escPickBar.querySelector(".futsal-esc-pick-title");
        const subSpan = escPickBar.querySelector(".futsal-esc-pick-sub");
        let nextTitle = "";
        let nextSub = "";
        if (isMyPickTurn) {
          nextTitle = isBlueTurn ? t("👑 Tua vez · 🔵 Blue", "👑 Tu turno · 🔵 Blue") : t("👑 Tua vez · 🔴 Red", "👑 Tu turno · 🔴 Red");
          const needsCount = Number(cm.needsCount || 1);
          nextSub = needsCount > 1 ? t("Faltam " + needsCount, "Faltan " + needsCount) : t("Clica para escolher", "Haz clic para elegir");
        } else {
          const capLabel = cm.captainName ? String(cm.captainName).trim() : t("Capitão", "Capitán");
          nextTitle = (isBlueTurn ? "⏳ 🔵 " : "⏳ 🔴 ") + capLabel;
          nextSub = candNickSet.size + (candNickSet.size === 1 ? t(" disponível", " disponible") : t(" disponíveis", " disponibles"));
        }
        if (titleSpan && titleSpan.textContent !== nextTitle) titleSpan.textContent = nextTitle;
        if (subSpan && subSpan.textContent !== nextSub) subSpan.textContent = nextSub;
      }
    } else if (!shouldFilterSpecForPick) {
      roomView.querySelectorAll(".futsal-esc-pick-bar").forEach((el) => el.remove());
    }
    const liveByName = Object.create(null);
    const lm = currentRoomData && currentRoomData.liveMatch;
    if (lm) {
      (lm.red || []).concat(lm.blue || []).forEach((lp) => {
        if (lp && lp.name) {
          liveByName[lp.name] = lp;
          liveByName[String(lp.name).trim()] = lp;
        }
      });
    }
    const rosterByTrim = Object.create(null);
    Object.keys(currentRoster || {}).forEach((k) => {
      rosterByTrim[k] = currentRoster[k];
      rosterByTrim[String(k).trim()] = currentRoster[k];
    });

    const rows = doc.querySelectorAll(".room-view .player-list-item");
    if (!rows || rows.length === 0) return;
    rows.forEach((row) => {
      const nameEl = row.querySelector('[data-hook="name"], .futsal-esc-name-fix, .name') ||
        Array.from(row.children).find((ch) =>
          !ch.classList.contains("flagico") &&
          !ch.classList.contains("futsal-esc-rank") &&
          !ch.classList.contains("futsal-esc-vip-tag") &&
          !ch.classList.contains("futsal-esc-app-tag") &&
          !ch.classList.contains("futsal-esc-cut-tag") &&
          !ch.classList.contains("futsal-esc-afk-tag") &&
          !ch.classList.contains("futsal-esc-meta") &&
          !ch.classList.contains("futsal-esc-ping-fix") &&
          !ch.classList.contains("futsal-esc-stats-sub")
        ) || row.children[1];
      if (!nameEl) return;
      nameEl.classList.add("futsal-esc-name-fix");
      const pingEl = Array.from(row.children).find((ch) =>
        ch !== nameEl &&
        !ch.classList.contains("futsal-esc-rank") &&
        !ch.classList.contains("futsal-esc-vip-tag") &&
        !ch.classList.contains("futsal-esc-app-tag") &&
        !ch.classList.contains("futsal-esc-cut-tag") &&
        !ch.classList.contains("futsal-esc-afk-tag") &&
        !ch.classList.contains("futsal-esc-meta") &&
        !ch.classList.contains("futsal-esc-stats-sub") &&
        /^\d+$/.test(String(ch.textContent || "").trim())
      ) || row.querySelector(".ping");
      if (pingEl && pingEl !== nameEl) {
        if (!pingEl.classList.contains("futsal-esc-ping-fix")) pingEl.classList.add("futsal-esc-ping-fix");
        const pingNum = parseInt(String(pingEl.textContent || "").trim(), 10);
        if (!isNaN(pingNum)) {
          const targetPingCls = pingNum < 45 ? "futsal-ping-good" : (pingNum < 85 ? "futsal-ping-mid" : "futsal-ping-bad");
          if (!pingEl.classList.contains(targetPingCls)) {
            pingEl.classList.remove("futsal-ping-good", "futsal-ping-mid", "futsal-ping-bad");
            pingEl.classList.add(targetPingCls);
          }
        }
      }
      const pName = String(nameEl.textContent || "").trim();
      const info = pName ? (currentRoster[pName] || rosterByTrim[pName]) : null;
      let rankEl = row.querySelector(".futsal-esc-rank");
      if (info && typeof info.rank === "number" && info.rank > 0) {
        if (!rankEl) {
          rankEl = doc.createElement("span");
          rankEl.className = "futsal-esc-rank";
          if (nameEl.parentNode === row) row.insertBefore(rankEl, nameEl);
        }
        const targetP = (info.rank === 1 || info.rank === 2 || info.rank === 3) ? ("p" + info.rank) : "";
        if (targetP) {
          if (!rankEl.classList.contains(targetP)) {
            rankEl.classList.remove("p1", "p2", "p3");
            rankEl.classList.add(targetP);
          }
        } else if (rankEl.classList.contains("p1") || rankEl.classList.contains("p2") || rankEl.classList.contains("p3")) {
          rankEl.classList.remove("p1", "p2", "p3");
        }
        const rTxt = "#" + info.rank;
        if (rankEl.textContent !== rTxt) rankEl.textContent = rTxt;
      } else if (rankEl) {
        rankEl.remove();
      }
      const wantAfk = !!(info && info.afk);
      const wantApp = !!(info && info.onApp);
      const wantVip = !!(info && info.vip);
      if (row.classList.contains("futsal-row-afk") !== wantAfk) {
        row.classList.toggle("futsal-row-afk", wantAfk);
      }
      if (row.classList.contains("futsal-row-app") !== wantApp) {
        row.classList.toggle("futsal-row-app", wantApp);
      }
      if (row.classList.contains("futsal-row-vip") !== wantVip) {
        row.classList.toggle("futsal-row-vip", wantVip);
      }
      const isSpecRow = !row.closest(".futsal-team-red, .futsal-team-blue");
      const isBotRow = pName.toLowerCase().includes("bot futsaltuga");
      const wantCut = !!(isSpecRow && info && info.cut);
      const wantTagged = wantApp || wantCut;
      if (row.classList.contains("futsal-row-tagged") !== wantTagged) {
        row.classList.toggle("futsal-row-tagged", wantTagged);
      }
      if (isSpecRow) {
        if (isBotRow) {
          if (row.style.order !== "-1000000") row.style.order = "-1000000";
        } else if (wantCut) {
          const ordStr = String(-500000 + (Number(info.cutOrder) || 0));
          if (row.style.order !== ordStr) row.style.order = ordStr;
        } else if (row.style.order !== "") {
          row.style.order = "";
        }
      } else if (row.style.order !== "") {
        row.style.order = "";
      }
      const oldVipTag = row.querySelector(".futsal-esc-vip-tag");
      if (oldVipTag) oldVipTag.remove();
      let appTag = row.querySelector(".futsal-esc-app-tag");
      if (wantApp) {
        if (!appTag) {
          appTag = doc.createElement("span");
          appTag.className = "futsal-esc-app-tag";
          appTag.textContent = "⚡";
          if (nameEl.parentNode === row) {
            row.insertBefore(appTag, nameEl.nextSibling);
          } else {
            row.appendChild(appTag);
          }
        }
        const appTitle = t("A jogar no FutsalTuga Launcher", "Jugando en FutsalTuga Launcher");
        if (appTag.title !== appTitle) appTag.title = appTitle;
      } else if (appTag) {
        appTag.remove();
        appTag = null;
      }
      let cutTag = row.querySelector(".futsal-esc-cut-tag");
      if (wantCut) {
        if (!cutTag) {
          cutTag = doc.createElement("span");
          cutTag.className = "futsal-esc-cut-tag";
          cutTag.textContent = "⚡ CUT";
          const afterApp = appTag && appTag.parentNode === row ? appTag.nextSibling : nameEl.nextSibling;
          if (nameEl.parentNode === row) {
            row.insertBefore(cutTag, afterApp);
          } else {
            row.appendChild(cutTag);
          }
        }
      } else if (cutTag) {
        cutTag.remove();
        cutTag = null;
      }
      const oldAfkTag = row.querySelector(".futsal-esc-afk-tag");
      if (oldAfkTag) oldAfkTag.remove();
      const inSpecCol = !!(specCol && specCol.contains(row));
      const escPickNick = String(nameEl.textContent || "").trim().toLowerCase();
      const isAvailCandidate = !!(inSpecCol && escPickNick && candNickSet.has(escPickNick));
      const hideDuringPick = !!(shouldFilterSpecForPick && inSpecCol && !isAvailCandidate);
      if (hideDuringPick) {
        if (!row.classList.contains("futsal-esc-pick-hidden")) row.classList.add("futsal-esc-pick-hidden");
      } else if (row.classList.contains("futsal-esc-pick-hidden")) {
        row.classList.remove("futsal-esc-pick-hidden");
      }
      const candQueueIdx = isAvailCandidate ? (pickIdxByName.get(escPickNick) || 0) : 0;
      if (shouldFilterSpecForPick && inSpecCol && candQueueIdx > 0) {
        const targetOrder = String(candQueueIdx);
        if (row.style.order !== targetOrder) row.style.order = targetOrder;
      }
      const escPickIdx = isMyPickTurn ? candQueueIdx : 0;
      if (escPickIdx > 0) {
        row.__futsalPickChoice = String(escPickIdx);
        if (!row.classList.contains("futsal-row-pickable")) row.classList.add("futsal-row-pickable");
        const pickHint = t("Clica para escolher ", "Haz clic para elegir a ") + pName;
        if (row.title !== pickHint) row.title = pickHint;
        if (!row.__futsalPickBound) {
          row.__futsalPickBound = true;
          row.addEventListener("mousedown", (ev) => {
            if (!row.__futsalPickChoice) return;
            ev.stopPropagation();
          });
          row.addEventListener("click", (ev) => {
            const choice = row.__futsalPickChoice;
            if (!choice) return;
            ev.preventDefault();
            ev.stopPropagation();
            sendCaptainPickChoice(choice);
          });
        }
      } else {
        row.__futsalPickChoice = "";
        if (row.classList.contains("futsal-row-pickable")) row.classList.remove("futsal-row-pickable");
        if (row.title && (row.title.startsWith("Clica para escolher ") || row.title.startsWith("Haz clic para elegir a "))) row.removeAttribute("title");
      }
      let badge = row.querySelector(".futsal-esc-meta");
      if (!info) {
        if (badge) badge.remove();
      } else {
        if (!badge) {
          badge = doc.createElement("span");
          badge.className = "futsal-esc-meta";
          if (pingEl && pingEl !== nameEl && pingEl.parentNode === row) {
            row.insertBefore(badge, pingEl);
          } else {
            row.appendChild(badge);
          }
        }
        const eloStr = typeof info.elo === "number" ? String(info.elo) : "?";
        if (badge.textContent !== eloStr) badge.textContent = eloStr;
      }

      const is3v3Mode = (currentRoomData && currentRoomData.mode === "3v3") ||
        (lm && Array.isArray(lm.red) && Array.isArray(lm.blue) && lm.red.length === 3 && lm.blue.length === 3);
      const isTeamRow = !!row.closest(".futsal-team-red, .futsal-team-blue");
      const liveInfo = (is3v3Mode && isTeamRow && pName) ? liveByName[pName] : null;
      let subEl = row.querySelector(".futsal-esc-stats-sub");
      const wantSub = !!liveInfo;
      if (row.classList.contains("futsal-has-sub") !== wantSub) {
        row.classList.toggle("futsal-has-sub", wantSub);
      }
      if (!liveInfo) {
        if (subEl) subEl.remove();
      } else {
        if (!subEl) {
          subEl = doc.createElement("div");
          subEl.className = "futsal-esc-stats-sub";
          row.appendChild(subEl);
        }
        const rt = Number(liveInfo.rating) || 6.0;
        const rtCls = rt >= 8.5
          ? "futsal-esc-rt-pill purple"
          : (rt >= 7.0 ? "futsal-esc-rt-pill high" : "futsal-esc-rt-pill");
        const passStr = liveInfo.passPct != null ? (liveInfo.passPct + "%") : "—";
        const subHtml =
          '<span class="futsal-esc-stats-nums">' +
            '<span><b>' + (liveInfo.goals || 0) + '</b> G</span>' +
            '<span><b>' + (liveInfo.assists || 0) + '</b> A</span>' +
            '<span><b>' + (liveInfo.saves || 0) + '</b> DEF</span>' +
            '<span><b>' + passStr + '</b> PAS</span>' +
          '</span>' +
          '<span class="' + rtCls + '">★ ' + rt.toFixed(1) + '</span>';
        if (subEl.innerHTML !== subHtml) subEl.innerHTML = subHtml;
      }
    });

    if (roomView) {
      const container = roomView.querySelector(".container") || roomView.querySelector(".dialog") || roomView;
      const missions = (currentRoomData && Array.isArray(currentRoomData.missions)) ? currentRoomData.missions : [];
      let localNick = "";
      try {
        localNick = String((doc.defaultView && doc.defaultView.localStorage ? doc.defaultView.localStorage.getItem("player_name") : "") || localStorage.getItem("player_name") || "").trim();
      } catch (eNick) { localNick = ""; }
      let myInfo = localNick ? (currentRoster[localNick] || rosterByTrim[localNick]) : null;
      if (!myInfo && localNick) {
        const low = localNick.toLowerCase();
        const k = Object.keys(currentRoster || {}).find((x) => String(x).trim().toLowerCase() === low);
        if (k) myInfo = currentRoster[k];
      }
      const myMis = myInfo && myInfo.missions ? myInfo.missions : null;
      const enrichedMissions = missions.map((m) => {
        const prog = myMis && myMis.progress && m && m.id ? (Number(myMis.progress[m.id]) || 0) : 0;
        const tgt = Number(m && m.target) || 1;
        const done = !!(myMis && ((myMis.done && m && m.id && myMis.done[m.id]) || (tgt > 0 && prog >= tgt)));
        return { title: m.title, target: tgt, reward: m.reward || 0, prog: Math.min(prog, tgt), done: done };
      });
      const allMissionsDone = enrichedMissions.length > 0 && !!myMis && enrichedMissions.every((x) => x.done);
      let misBox = container.querySelector(".futsal-esc-missions");
      if (enrichedMissions.length === 0 || doc.__futsalMissionsHidden || allMissionsDone) {
        if (misBox) misBox.remove();
      } else {
        if (!misBox) {
          misBox = doc.createElement("div");
          misBox.className = "futsal-esc-missions";
          container.appendChild(misBox);
        }
        const doneCount = enrichedMissions.filter((x) => x.done).length;
        const hdrSuffix = myMis ? (" · " + doneCount + "/" + enrichedMissions.length) : "";
        const misHtml =
          '<div class="futsal-esc-mis-top">' +
            '<span>' + t("🎯 Missões Diárias (3v3 Ranked", "🎯 Misiones Diarias (3v3 Ranked") + hdrSuffix + ')</span>' +
            '<button type="button" class="futsal-esc-afk-btn" title="' + t("Esconder nesta sessão", "Ocultar en esta sesión") + '">✕</button>' +
          '</div>' +
          '<div class="futsal-esc-mis-grid">' +
            enrichedMissions.map((m) => {
              const cls = m.done ? "futsal-esc-mis-card done" : "futsal-esc-mis-card";
              const titleHtml = (m.done ? "✅ " : "") + escapeHtml(m.title) +
                (!m.done && myMis ? ' <span class="futsal-esc-mis-prog">[' + m.prog + '/' + m.target + ']</span>' : "");
              const rwHtml = m.done ? ("✅ +" + m.reward + "🪙") : ("+" + m.reward + "🪙");
              return '<div class="' + cls + '"><span>' + titleHtml + '</span><span class="rw">' + rwHtml + '</span></div>';
            }).join("") +
          '</div>';
        if (misBox.innerHTML !== misHtml) {
          misBox.innerHTML = misHtml;
          const closeBtn = misBox.querySelector(".futsal-esc-afk-btn");
          if (closeBtn) {
            closeBtn.addEventListener("click", () => {
              doc.__futsalMissionsHidden = true;
              misBox.remove();
            });
          }
        }
      }
      if (!container.querySelector(".futsal-esc-resize-handle")) {
        const handle = doc.createElement("div");
        handle.className = "futsal-esc-resize-handle";
        handle.title = "Arrastar para redimensionar altura";
        container.appendChild(handle);
        handle.addEventListener("mousedown", (e) => {
          e.preventDefault();
          const startY = e.clientY;
          const startH = escListHeightPx;
          const onMove = (mv) => {
            escListHeightPx = Math.max(110, Math.min(380, Math.round(startH + (mv.clientY - startY))));
            applyEscListHeightToDoc(doc);
          };
          const onUp = () => {
            doc.removeEventListener("mousemove", onMove, true);
            doc.removeEventListener("mouseup", onUp, true);
            try {
              const { ipcRenderer } = require("electron");
              ipcRenderer.send("esc-height-dragged", escListHeightPx);
            } catch (err) { /* ignore */ }
          };
          doc.addEventListener("mousemove", onMove, true);
          doc.addEventListener("mouseup", onUp, true);
        });
      }
    }
  }

  function decorateAllEscPlayerRows() {
    decorateEscPlayerRowsInDoc(document);
    document.querySelectorAll("iframe").forEach((fr) => {
      try {
        if (fr.contentDocument) decorateEscPlayerRowsInDoc(fr.contentDocument);
      } catch (e) { /* ignore */ }
    });
  }

  window.__futsalSetRoomData = function (data) {
    const t0 = perfLogsEnabled ? performance.now() : 0;
    currentRoomData = data && typeof data === "object" ? data : null;
    currentRoster = (currentRoomData && currentRoomData.roster && typeof currentRoomData.roster === "object")
      ? currentRoomData.roster
      : Object.create(null);
    decorateAllEscPlayerRows();
    applyShowMiniHudToDoc(document);
    updateCaptainPickOverlay(document);
    filterRoomListFutsalOnly(document);
    document.querySelectorAll("iframe").forEach((fr) => {
      try {
        if (fr.contentDocument) {
          applyShowMiniHudToDoc(fr.contentDocument);
          updateCaptainPickOverlay(fr.contentDocument);
          filterRoomListFutsalOnly(fr.contentDocument);
        }
      } catch (e) { /* ignore */ }
    });
    if (perfLogsEnabled) recordPerfHook("setRoomData", performance.now() - t0);
  };

  function buildLobbyRosterHtml(roster) {
    if (!roster || typeof roster !== "object") return "";
    const entries = Object.keys(roster).map((name) => {
      const info = roster[name] || {};
      return {
        name,
        elo: Number(info.elo) || 0,
        rank: typeof info.rank === "number" ? info.rank : null,
        afk: !!info.afk,
        onApp: !!info.onApp,
        vip: !!info.vip,
        team: typeof info.team === "number" ? info.team : null
      };
    });
    if (!entries.length) return "";
    const appCount = entries.filter((p) => p.onApp).length;
    const appSummaryHtml = appCount > 0
      ? '<div class="futsal-rp-app-bar">⚡ ' + appCount + (appCount === 1 ? t(" jogador na App FutsalTuga", " jugador en la App FutsalTuga") : t(" jogadores na App FutsalTuga", " jugadores en la App FutsalTuga")) + '</div>'
      : "";
    const byElo = (a, b) => (a.afk === b.afk ? 0 : (a.afk ? 1 : -1)) || (b.elo - a.elo) || a.name.localeCompare(b.name);
    const renderRows = (list) => list.slice().sort(byElo).map((p) => {
      const rCls = p.rank === 1 ? "r1" : (p.rank === 2 ? "r2" : (p.rank === 3 ? "r3" : ""));
      const rankHtml = p.rank ? '<span class="futsal-rp-rank ' + rCls + '">#' + p.rank + '</span>' : "";
      const vipHtml = p.vip ? '<span class="futsal-rp-vip" title="' + t("Jogador VIP FutsalTuga", "Jugador VIP FutsalTuga") + '">💎 VIP</span>' : "";
      const appHtml = p.onApp ? '<span class="futsal-rp-app" title="' + t("A jogar no FutsalTuga Launcher", "Jugando en FutsalTuga Launcher") + '">APP</span>' : "";
      const afkHtml = p.afk ? '<span class="futsal-rp-afk">AFK</span>' : "";
      return '<div class="futsal-rp-row">' +
        '<span class="futsal-rp-left">' + rankHtml + '<span class="futsal-rp-name">' + escapeHtml(p.name) + '</span>' + vipHtml + appHtml + afkHtml + '</span>' +
        '<span class="futsal-rp-elo">' + p.elo + ' ELO</span>' +
      '</div>';
    }).join("");

    const hasTeams = entries.some((p) => p.team === 1 || p.team === 2 || p.team === 0);
    if (!hasTeams) {
      return appSummaryHtml + '<div class="futsal-rp-group"><div class="futsal-rp-hdr spec">' + t("👥 Na Sala (", "👥 En la Sala (") + entries.length + ')</div>' + renderRows(entries) + '</div>';
    }
    const red = entries.filter((p) => p.team === 1);
    const blue = entries.filter((p) => p.team === 2);
    const specs = entries.filter((p) => p.team !== 1 && p.team !== 2);
    const parts = [];
    if (appSummaryHtml) parts.push(appSummaryHtml);
    if (red.length) parts.push('<div class="futsal-rp-group"><div class="futsal-rp-hdr red">🔴 Red (' + red.length + ')</div>' + renderRows(red) + '</div>');
    if (blue.length) parts.push('<div class="futsal-rp-group"><div class="futsal-rp-hdr blue">🔵 Blue (' + blue.length + ')</div>' + renderRows(blue) + '</div>');
    if (specs.length) parts.push('<div class="futsal-rp-group"><div class="futsal-rp-hdr spec">👀 Specs (' + specs.length + ')</div>' + renderRows(specs) + '</div>');
    return parts.join("");
  }

  const PROFILE_USER_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';

  function ensureLobbyProfilesButton(doc, roomList) {
    if (!doc || !roomList) return;
    const btnsCol = roomList.querySelector(".splitter .buttons");
    if (!btnsCol) return;
    let profBtn = btnsCol.querySelector(".futsal-lobby-profiles-btn");
    if (!profBtn) {
      profBtn = doc.createElement("button");
      profBtn.type = "button";
      profBtn.className = "futsal-lobby-profiles-btn";
      profBtn.innerHTML =
        '<span class="futsal-btn-ico">' + PROFILE_USER_SVG + '</span>' +
        '<div class="futsal-btn-lbl"></div>' +
        '<span class="futsal-prof-pill"></span>';
      profBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        try {
          const { ipcRenderer } = require("electron");
          ipcRenderer.send("open-profiles-modal");
        } catch (err) { /* ignore */ }
      });
      const changeNickEl = Array.from(btnsCol.children).find((el) =>
        /change nick/i.test(String(el.textContent || ""))
      );
      if (changeNickEl && changeNickEl.parentNode === btnsCol) {
        btnsCol.insertBefore(profBtn, changeNickEl.nextSibling);
      } else {
        btnsCol.appendChild(profBtn);
      }
    }
    const lblEl = profBtn.querySelector(".futsal-btn-lbl");
    const pillEl = profBtn.querySelector(".futsal-prof-pill");
    const wantLbl = t("Perfis", "Perfiles");
    const wantPill = "P" + activeProfileId;
    const wantTitle = t("Gerir perfis da App (máx. 2 contas)", "Gestionar perfiles de la App (máx. 2 cuentas)");
    if (lblEl && lblEl.textContent !== wantLbl) lblEl.textContent = wantLbl;
    if (pillEl && pillEl.textContent !== wantPill) pillEl.textContent = wantPill;
    if (profBtn.title !== wantTitle) profBtn.title = wantTitle;
  }

  function updateLobbyHeroCard(doc, roomList, futsalRow, rs, lm) {
    const splitter = roomList.querySelector(".splitter");
    if (!splitter) return;
    let heroBox = splitter.querySelector(".futsal-lobby-hero");
    if (!heroBox) {
      heroBox = doc.createElement("div");
      heroBox.className = "futsal-lobby-hero";
      heroBox.innerHTML =
        '<div class="futsal-hero-top">' +
          '<span class="futsal-hero-title">' + t("⚽ FutsalTuga — Oficial", "⚽ FutsalTuga — Oficial") + '</span>' +
          '<div class="futsal-hero-badges">' +
            '<div class="futsal-roster-wrap">' +
              '<button type="button" class="futsal-roster-btn hidden" title="' + t("Ver jogadores na sala", "Ver jugadores en la sala") + '">' + t("👥 Ver quem está (0)", "👥 Ver quién está (0)") + '</button>' +
            '</div>' +
            '<span class="futsal-hero-badge waiting">' + t("A verificar…", "Comprobando…") + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="futsal-roster-popover hidden"></div>' +
        '<button type="button" class="futsal-hero-join-btn">' + t("▶ Entrar na Sala", "▶ Entrar en la Sala") + '</button>' +
        '<div class="futsal-hero-sub">' + t("Clica para entrar diretamente na sala", "Haz clic para entrar directamente en la sala") + '</div>';
      const btnsCol = splitter.querySelector(".buttons");
      if (btnsCol) splitter.insertBefore(heroBox, btnsCol);
      else splitter.appendChild(heroBox);
      const rosterWrap = heroBox.querySelector(".futsal-roster-wrap");
      const rosterBtn = heroBox.querySelector(".futsal-roster-btn");
      const rosterPop = heroBox.querySelector(".futsal-roster-popover");
      if (rosterWrap && rosterBtn && rosterPop) {
        const syncPopoverVis = () => {
          const shouldShow = !!(rosterWrap.__futsalPinned || rosterWrap.__futsalBtnHover || rosterWrap.__futsalPopHover);
          if (shouldShow) {
            try {
              const hRect = heroBox.getBoundingClientRect();
              const bRect = rosterBtn.getBoundingClientRect();
              const popW = Math.min(310, Math.max(200, hRect.width - 24));
              const relTop = Math.max(36, Math.round(bRect.bottom - hRect.top + 6));
              const relLeft = Math.max(10, Math.min(Math.round(bRect.left - hRect.left), Math.max(10, Math.round(hRect.width - popW - 10))));
              rosterPop.style.setProperty("top", relTop + "px", "important");
              rosterPop.style.setProperty("left", relLeft + "px", "important");
            } catch (ePos) { /* ignore */ }
          }
          rosterWrap.classList.toggle("open", shouldShow);
          rosterPop.classList.toggle("hidden", !shouldShow);
        };
        rosterBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          rosterWrap.__futsalPinned = !rosterWrap.__futsalPinned;
          syncPopoverVis();
        });
        rosterBtn.addEventListener("mouseenter", () => {
          rosterWrap.__futsalBtnHover = true;
          syncPopoverVis();
        });
        rosterBtn.addEventListener("mouseleave", () => {
          rosterWrap.__futsalBtnHover = false;
          setTimeout(syncPopoverVis, 80);
        });
        rosterPop.addEventListener("mouseenter", () => {
          rosterWrap.__futsalPopHover = true;
          syncPopoverVis();
        });
        rosterPop.addEventListener("mouseleave", () => {
          rosterWrap.__futsalPopHover = false;
          setTimeout(syncPopoverVis, 80);
        });
        if (!doc.__futsalRosterDocClick) {
          doc.__futsalRosterDocClick = true;
          doc.addEventListener("click", (e) => {
            const hb = doc.querySelector(".futsal-lobby-hero");
            const w = hb && hb.querySelector(".futsal-roster-wrap");
            const p = hb && hb.querySelector(".futsal-roster-popover");
            if (w && w.__futsalPinned && !w.contains(e.target) && (!p || !p.contains(e.target))) {
              w.__futsalPinned = false;
              w.__futsalBtnHover = false;
              w.__futsalPopHover = false;
              w.classList.remove("open");
              if (p) p.classList.add("hidden");
            }
          });
        }
      }
      const joinActionBtn = heroBox.querySelector(".futsal-hero-join-btn");
      if (joinActionBtn) {
        joinActionBtn.addEventListener("click", () => {
          if (doc.__futsalHeroJoining) return;
          const immediate = tryJoinFutsalInDoc(doc);
          if (immediate.ok) {
            doc.__futsalHeroJoining = true;
            joinActionBtn.textContent = t("⏳ A entrar na sala…", "⏳ Entrando en la sala…");
            setTimeout(() => {
              doc.__futsalHeroJoining = false;
              if (joinActionBtn.isConnected) joinActionBtn.textContent = t("▶ Entrar na Sala", "▶ Entrar en la Sala");
            }, 2500);
            return;
          }
          if (immediate.reason === "not_found") {
            doc.__futsalHeroJoining = true;
            joinActionBtn.textContent = t("⏳ A procurar sala…", "⏳ Buscando sala…");
            let tries = 0;
            const retryTimer = setInterval(() => {
              tries++;
              const retry = tryJoinFutsalInDoc(doc);
              if (retry.ok || tries >= 8 || !joinActionBtn.isConnected) {
                clearInterval(retryTimer);
                joinActionBtn.textContent = retry.ok ? t("⏳ A entrar na sala…", "⏳ Entrando en la sala…") : t("▶ Entrar na Sala", "▶ Entrar en la Sala");
                setTimeout(() => {
                  doc.__futsalHeroJoining = false;
                  if (joinActionBtn.isConnected) joinActionBtn.textContent = t("▶ Entrar na Sala", "▶ Entrar en la Sala");
                }, retry.ok ? 2200 : 400);
              }
            }, 300);
          }
        });
      }
    }
    const titleEl = heroBox.querySelector(".futsal-hero-title");
    const badgeEl = heroBox.querySelector(".futsal-hero-badge");
    const subEl = heroBox.querySelector(".futsal-hero-sub");
    const rowCells = futsalRow ? Array.from(futsalRow.querySelectorAll("td")) : [];
    const rowName = rowCells[0] ? String(rowCells[0].textContent || "").trim() : "";
    const rowPlayers = rowCells[1] ? String(rowCells[1].textContent || "").trim() : "";
    const titleTxt = rowName || ("⚽ FutsalTuga" + (rs && rs.seasonName ? " · " + rs.seasonName : ""));
    const isRoomOnline = !!(futsalRow || (currentRoomData && currentRoomData.online));
    const livePlayersLabel = (currentRoomData && typeof currentRoomData.players === "number")
      ? (currentRoomData.players + "/" + (currentRoomData.maxPlayers || 23))
      : "";
    const playersLabel = livePlayersLabel || rowPlayers;
    const modeLabel = (currentRoomData && currentRoomData.mode) ? (" · " + currentRoomData.mode) : "";
    const joinBtnEl = heroBox.querySelector(".futsal-hero-join-btn");
    if (joinBtnEl && !doc.__futsalHeroJoining) {
      const wantJoin = t("▶ Entrar na Sala", "▶ Entrar en la Sala");
      if (joinBtnEl.textContent !== wantJoin) joinBtnEl.textContent = wantJoin;
    }
    const badgeTxt = isRoomOnline
      ? ("🟢 ONLINE" + (playersLabel ? " · " + playersLabel : "") + modeLabel)
      : t("🟡 A procurar sala…", "🟡 Buscando sala…");
    const subTxt = lm && lm.active
      ? (t("Partida a decorrer: Red ", "Partido en curso: Red ") + lm.scoreRed + " - " + lm.scoreBlue + t(" Blue · Clica acima para entrar", " Blue · Haz clic arriba para entrar"))
      : (isRoomOnline
          ? t("Sala oficial FutsalTuga pronta · Clica acima para entrar", "Sala oficial FutsalTuga lista · Haz clic arriba para entrar")
          : t("A carregar sala oficial na lista do HaxBall…", "Cargando sala oficial en la lista de HaxBall…"));
    if (titleEl && titleEl.textContent !== titleTxt) titleEl.textContent = titleTxt;
    if (badgeEl) {
      if (badgeEl.textContent !== badgeTxt) badgeEl.textContent = badgeTxt;
      const nextBadgeCls = "futsal-hero-badge " + (isRoomOnline ? "online" : "waiting");
      if (badgeEl.className !== nextBadgeCls) badgeEl.className = nextBadgeCls;
    }
    const rosterBtn = heroBox.querySelector(".futsal-roster-btn");
    const rosterPop = heroBox.querySelector(".futsal-roster-popover");
    const rosterWrap = heroBox.querySelector(".futsal-roster-wrap");
    if (rosterBtn && rosterPop) {
      const rosterObj = (currentRoomData && currentRoomData.roster && typeof currentRoomData.roster === "object") ? currentRoomData.roster : null;
      const rosterCount = rosterObj ? Object.keys(rosterObj).length : 0;
      if (isRoomOnline && rosterCount > 0) {
        const nextBtnTxt = t("👥 Ver quem está (", "👥 Ver quién está (") + rosterCount + ")";
        const nextBtnTitle = t("Ver jogadores na sala", "Ver jugadores en la sala");
        if (rosterBtn.textContent !== nextBtnTxt) rosterBtn.textContent = nextBtnTxt;
        if (rosterBtn.title !== nextBtnTitle) rosterBtn.title = nextBtnTitle;
        if (rosterBtn.textContent !== nextBtnTxt) rosterBtn.textContent = nextBtnTxt;
        rosterBtn.classList.remove("hidden");
        const nextPopHtml = buildLobbyRosterHtml(rosterObj);
        if (rosterPop.innerHTML !== nextPopHtml) rosterPop.innerHTML = nextPopHtml;
      } else {
        rosterBtn.classList.add("hidden");
        rosterPop.classList.add("hidden");
        if (rosterWrap) {
          rosterWrap.__futsalPinned = false;
          rosterWrap.__futsalBtnHover = false;
          rosterWrap.__futsalPopHover = false;
          rosterWrap.classList.remove("open");
        }
      }
    }
    if (subEl && subEl.textContent !== subTxt) subEl.textContent = subTxt;
  }

  function filterRoomListFutsalOnly(doc) {
    if (!doc) return;
    const roomList = doc.querySelector(".roomlist-view");
    if (!roomList || roomList.style.display === "none") return;
    if (!roomList.__futsalClickTrack) {
      roomList.__futsalClickTrack = true;
      const trackEvt = (e) => {
        const t = e && e.target;
        if (!t || typeof t.closest !== "function") return;
        if (t.closest(".futsal-hero-join-btn")) {
          lastJoinedWasFutsal = true;
          return;
        }
        const tr = t.closest("tbody tr");
        if (tr) {
          lastJoinedWasFutsal = /futsaltuga/i.test(String(tr.textContent || ""));
          return;
        }
        const btn = t.closest("button");
        if (btn && /^create room$/i.test(String(btn.textContent || "").trim())) {
          lastJoinedWasFutsal = false;
        }
      };
      roomList.addEventListener("click", trackEvt, true);
      roomList.addEventListener("dblclick", trackEvt, true);
    }
    reportRoomContextIfChanged(doc);
    doc.__futsalMissionsHidden = false;
    roomList.classList.toggle("futsal-show-all-rooms", showAllRoomsInLobby);
    const h1 = roomList.querySelector("h1");
    const wantTitle = showAllRoomsInLobby ? "⚽ " + t("Salas HaxBall", "Salas HaxBall") : "⚽ FutsalTuga — Lobby";
    if (h1 && h1.textContent !== wantTitle) {
      h1.textContent = wantTitle;
    }
    const dialog = roomList.querySelector(".dialog") || roomList;
    let toggleWrap = dialog.querySelector(".futsal-lobby-toggle-rooms-wrap");
    if (!toggleWrap) {
      toggleWrap = doc.createElement("div");
      toggleWrap.className = "futsal-lobby-toggle-rooms-wrap";
      const tBtn = doc.createElement("button");
      tBtn.type = "button";
      tBtn.className = "futsal-lobby-toggle-rooms-btn";
      tBtn.addEventListener("click", () => {
        showAllRoomsInLobby = !showAllRoomsInLobby;
        filterRoomListFutsalOnly(doc);
      });
      toggleWrap.appendChild(tBtn);
      dialog.appendChild(toggleWrap);
    }
    const toggleBtn = toggleWrap.querySelector(".futsal-lobby-toggle-rooms-btn");
    if (toggleBtn) {
      const wantBtnTxt = showAllRoomsInLobby ? t("⬅️ Voltar ao Lobby FutsalTuga", "⬅️ Volver al Lobby FutsalTuga") : t("🌐 Ver outras salas", "🌐 Ver otras salas");
      if (toggleBtn.textContent !== wantBtnTxt) toggleBtn.textContent = wantBtnTxt;
      toggleBtn.classList.toggle("is-back", showAllRoomsInLobby);
    }
    if (showAllRoomsInLobby && h1 && h1.parentNode === dialog && toggleWrap.previousElementSibling !== h1) {
      dialog.insertBefore(toggleWrap, h1.nextSibling);
    } else if (!showAllRoomsInLobby && dialog.lastElementChild !== toggleWrap) {
      dialog.appendChild(toggleWrap);
    }

    roomList.querySelectorAll("p, span, div").forEach((el) => {
      if (el.children.length > 0) return;
      const t = String(el.textContent || "");
      if (/players in \d+ rooms/i.test(t) || /tip:\s*join rooms near you/i.test(t)) {
        const wantDisp = showAllRoomsInLobby ? "" : "none";
        if (el.style.display !== wantDisp) el.style.display = wantDisp;
      }
    });
    roomList.querySelectorAll("button").forEach((b) => {
      if (b.classList.contains("futsal-hero-join-btn") || b.classList.contains("futsal-lobby-toggle-rooms-btn") || b.classList.contains("futsal-lobby-profiles-btn") || b.classList.contains("futsal-roster-btn")) return;
      const btnTxt = String(b.textContent || "").trim();
      if (/^(create room|join room|join)$/i.test(btnTxt)) {
        const wantHide = !showAllRoomsInLobby;
        b.classList.toggle("futsal-lobby-btn-hidden", wantHide);
        const wantDisp = wantHide ? "none" : "";
        if (b.style.display !== wantDisp) b.style.display = wantDisp;
      }
    });
    roomList.querySelectorAll("label").forEach((lbl) => {
      if (/show (locked|full|empty)/i.test(String(lbl.textContent || ""))) {
        const wantDisp = showAllRoomsInLobby ? "" : "none";
        if (lbl.style.display !== wantDisp) lbl.style.display = wantDisp;
      }
    });
    ensureLobbyProfilesButton(doc, roomList);
    const rows = roomList.querySelectorAll("tbody tr");
    let futsalRow = null;
    rows.forEach((tr) => {
      const txt = String(tr.textContent || "");
      if (/futsaltuga/i.test(txt)) {
        if (!futsalRow) futsalRow = tr;
        if (tr.style.display !== "") tr.style.display = "";
        if (tr.style.background !== "rgba(35, 134, 54, 0.18)") tr.style.background = "rgba(35, 134, 54, 0.18)";
      } else {
        const wantDisp = showAllRoomsInLobby ? "" : "none";
        if (tr.style.display !== wantDisp) tr.style.display = wantDisp;
      }
    });
    if (showAllRoomsInLobby) return;
    const top10 = (currentRoomData && Array.isArray(currentRoomData.top10)) ? currentRoomData.top10 : [];
    const rs = currentRoomData && currentRoomData.roomStats;
    const lm = currentRoomData && currentRoomData.liveMatch;
    updateLobbyHeroCard(doc, roomList, futsalRow, rs, lm);
    let rkBox = dialog.querySelector(".futsal-roomlist-rankings");
    if (top10.length > 0 || rs) {
      if (!rkBox) {
        rkBox = doc.createElement("div");
        rkBox.className = "futsal-roomlist-rankings";
        dialog.insertBefore(rkBox, toggleWrap);
      }
      const liveTxt = lm && lm.active
        ? ("🔴 " + lm.scoreRed + " - " + lm.scoreBlue + " 🔵 (" + (currentRoomData.mode || "?") + ")")
        : ((currentRoomData && currentRoomData.players ? currentRoomData.players + "/23" : "Online"));
      const todayTxt = rs ? (rs.todayGames + t(" jogos", " partidos")) : "—";
      const seasonGoalTxt = rs ? (rs.seasonGames + " / 2000") : "—";
      const scorerTxt = (rs && rs.topScorer) ? (rs.topScorer.name + " (" + rs.topScorer.goals + "G)") : "—";
      const statsCardsHtml =
        '<div class="futsal-rl-stats-grid">' +
          '<div class="futsal-rl-stat-card"><span class="futsal-rl-stat-lbl">' + t("⚽ Em Campo", "⚽ En Campo") + '</span><span class="futsal-rl-stat-val cyan">' + escapeHtml(liveTxt) + '</span></div>' +
          '<div class="futsal-rl-stat-card"><span class="futsal-rl-stat-lbl">' + t("📅 Jogos Hoje", "📅 Partidos Hoy") + '</span><span class="futsal-rl-stat-val green">' + escapeHtml(todayTxt) + '</span></div>' +
          '<div class="futsal-rl-stat-card" title="' + t("Prémio 1.º ELO aos 2000 jogos: 20€ VIP / 10€ sem VIP", "Premio 1.º ELO a los 2000 partidos: 20€ VIP / 10€ sin VIP") + '"><span class="futsal-rl-stat-lbl">' + t("🏆 Prémio (20€/10€)", "🏆 Premio (20€/10€)") + '</span><span class="futsal-rl-stat-val gold">' + escapeHtml(seasonGoalTxt) + '</span></div>' +
          '<div class="futsal-rl-stat-card"><span class="futsal-rl-stat-lbl">' + t("👟 Artilheiro", "👟 Goleador") + '</span><span class="futsal-rl-stat-val">' + escapeHtml(scorerTxt) + '</span></div>' +
        '</div>';
      const rkHtml =
        statsCardsHtml +
        (top10.length > 0
          ? '<div class="futsal-rl-rk-hdr">🏆 Top 10 ELO — FutsalTuga</div>' +
            '<div class="futsal-rl-rk-grid">' +
            top10.map((r) => {
              const pCls = r.rank === 1 ? "p1" : r.rank === 2 ? "p2" : r.rank === 3 ? "p3" : "";
              return '<div class="futsal-rl-rk-row">' +
                '<span class="futsal-rl-rk-pos ' + pCls + '">#' + r.rank + '</span>' +
                '<span class="futsal-rl-rk-name">' + escapeHtml(r.name) + '</span>' +
                '<span class="futsal-rl-rk-elo">' + r.elo + '</span>' +
                '<span class="futsal-rl-rk-wr">' + escapeHtml(r.wr) + '%</span>' +
              '</div>';
            }).join("") +
            '</div>'
          : "");
      if (rkBox.innerHTML !== rkHtml) rkBox.innerHTML = rkHtml;
    } else if (rkBox) {
      rkBox.remove();
    }
  }

  function observeDoc(d) {
    if (!d || d.__futsalDocObserved || !d.documentElement) return;
    d.__futsalDocObserved = true;
    d.addEventListener("input", (e) => {
      const inp = e && e.target;
      if (!inp || inp.tagName !== "INPUT") return;
      if (!inp.matches('.chatbox-view input[type="text"], input[data-hook="input"]')) return;
      if (e.inputType && e.inputType.startsWith("delete")) return;
      if (inp.__futsalExpanding) return;
      if (/^\/ex$/i.test(String(inp.value || ""))) {
        inp.__futsalExpanding = true;
        inp.value = "/extrapolation ";
        try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (err) { /* ignore */ }
        inp.dispatchEvent(new Event("input", { bubbles: true }));
        inp.__futsalExpanding = false;
      }
    }, true);
    const innerObs = new MutationObserver(() => {
      const t0 = perfLogsEnabled ? performance.now() : 0;
      if (perfLogsEnabled) perfState.muts++;
      injectCleanChatCss(d);
      filterRoomListFutsalOnly(d);
      decorateEscPlayerRowsInDoc(d);
      if (perfLogsEnabled) recordPerfHook("innerObs", performance.now() - t0);
    });
    innerObs.observe(d.documentElement, { childList: true, subtree: true });
  }

  function hookChatCss() {
    const t0 = perfLogsEnabled ? performance.now() : 0;
    if (perfLogsEnabled) perfState.muts++;
    injectCleanChatCss(document);
    filterRoomListFutsalOnly(document);
    decorateEscPlayerRowsInDoc(document);
    observeDoc(document);
    document.querySelectorAll("iframe").forEach((fr) => {
      try {
        const frDoc = fr.contentDocument;
        if (frDoc && frDoc.URL && !/^about:blank/i.test(frDoc.URL)) {
          const alreadyHooked = !!(frDoc.__futsalDocObserved && frDoc.getElementById("futsal-clean-chat-css"));
          if (!alreadyHooked) {
            injectCleanChatCss(frDoc);
            filterRoomListFutsalOnly(frDoc);
            decorateEscPlayerRowsInDoc(frDoc);
            observeDoc(frDoc);
          }
        }
      } catch (e) { /* ignore */ }
      if (!fr.__futsalCssHooked) {
        fr.__futsalCssHooked = true;
        fr.addEventListener("load", () => {
          try {
            const frDoc = fr.contentDocument;
            if (frDoc && frDoc.URL && !/^about:blank/i.test(frDoc.URL)) {
              injectCleanChatCss(frDoc);
              filterRoomListFutsalOnly(frDoc);
              decorateEscPlayerRowsInDoc(frDoc);
              observeDoc(frDoc);
            }
          } catch (e) { /* ignore */ }
        });
      }
    });
    if (perfLogsEnabled) recordPerfHook("hookChatCss", performance.now() - t0);
  }

  const isSubframe = (function () {
    try {
      if (typeof process !== "undefined" && process.isMainFrame === false) return true;
      return window !== window.top;
    } catch (e) {
      return true;
    }
  })();

  if (isSubframe) {
    try {
      if (location.hostname && !/haxball\.com$/i.test(location.hostname)) return;
    } catch (e) { return; }
    installRafCap(window, fpsCap);
    const ensureSubframeTheme = () => {
      if (!document) return;
      const st = document.getElementById("futsal-clean-chat-css");
      if (!st || (document.head && st.parentNode !== document.head)) {
        injectCleanChatCss(document, true);
      }
    };
    ensureSubframeTheme();
    try {
      const subObs = new MutationObserver(ensureSubframeTheme);
      subObs.observe(document, { childList: true, subtree: true });
      window.addEventListener("DOMContentLoaded", () => {
        ensureSubframeTheme();
        try { subObs.disconnect(); } catch (e) { /* ignore */ }
      }, { once: true });
    } catch (e) { /* ignore */ }
    return;
  }

  window.addEventListener("DOMContentLoaded", () => {
    const capFrameWindow = (fr) => {
      try {
        const frDoc = fr.contentDocument;
        if (frDoc && frDoc.URL && !/^about:blank/i.test(frDoc.URL) && fr.contentWindow) {
          installRafCap(fr.contentWindow, fpsCap);
        }
      } catch (e) { /* ignore */ }
    };
    const hookIframes = () => {
      document.querySelectorAll("iframe").forEach((fr) => {
        capFrameWindow(fr);
        if (!fr.__futsalLoadHooked) {
          fr.__futsalLoadHooked = true;
          fr.addEventListener("load", () => {
            capFrameWindow(fr);
            hookChatCss();
          });
        }
      });
    };
    hookIframes();
    hookChatCss();
    const topObs = new MutationObserver(() => {
      hookIframes();
      hookChatCss();
    });
    topObs.observe(document.documentElement, { childList: true, subtree: true });
    let earlyTries = 0;
    const earlyTimer = setInterval(() => {
      earlyTries++;
      hookIframes();
      hookChatCss();
      if (earlyTries >= 40) clearInterval(earlyTimer);
    }, 60);
  });

  installRafCap(window, fpsCap);

  function findChatInput() {
    const sel = '.chatbox-view input[type="text"], .chatbox-view input[data-hook="input"]';
    const isRealChat = (el, doc) => !!(el && el.closest(".chatbox-view") && !el.closest(".choose-nickname-view") && doc && doc.querySelector(".game-view, .room-view"));
    const direct = document.querySelector(sel);
    if (isRealChat(direct, document)) return direct;
    const frames = document.querySelectorAll("iframe");
    for (let i = 0; i < frames.length; i++) {
      try {
        const doc = frames[i].contentDocument;
        if (!doc) continue;
        const inp = doc.querySelector(sel);
        if (isRealChat(inp, doc)) return inp;
      } catch (e) {
        // cross-origin ignore
      }
    }
    return null;
  }

  function tryJoinFutsalInDoc(d) {
    if (!d) return { ok: false, reason: "loading" };
    if (d.querySelector(".choose-nickname-view")) {
      return { ok: false, reason: "nickname" };
    }
    const roomList = d.querySelector(".roomlist-view");
    if (!roomList) return { ok: false, reason: "loading" };
    const rows = roomList.querySelectorAll("tbody tr");
    for (let r = 0; r < rows.length; r++) {
      const txt = String(rows[r].textContent || "");
      if (/futsaltuga/i.test(txt)) {
        rows[r].dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true }));
        rows[r].click();
        const joinBtn = Array.from(roomList.querySelectorAll("button")).find((b) =>
          !b.classList.contains("futsal-hero-join-btn") && /\bjoin\b/i.test(String(b.textContent || ""))
        );
        if (joinBtn && !joinBtn.disabled) {
          joinBtn.click();
        } else {
          rows[r].dispatchEvent(new MouseEvent("dblclick", { bubbles: true, cancelable: true }));
          if (joinBtn) joinBtn.click();
        }
        return { ok: true };
      }
    }
    const refreshBtn = Array.from(roomList.querySelectorAll("button")).find((b) =>
      /refresh/i.test(String(b.textContent || ""))
    );
    if (refreshBtn) refreshBtn.click();
    return { ok: false, reason: "not_found" };
  }

  window.__futsalJoinFromRoomList = function () {
    function getDocs() {
      const list = [document];
      document.querySelectorAll("iframe").forEach((fr) => {
        try { if (fr.contentDocument) list.push(fr.contentDocument); } catch (e) { /* ignore */ }
      });
      return list;
    }
    const docs = getDocs();
    for (let i = 0; i < docs.length; i++) {
      const res = tryJoinFutsalInDoc(docs[i]);
      if (res.ok || res.reason !== "loading") return res;
    }
    return { ok: false, reason: "loading" };
  };

  window.__futsalSendChat = function (text) {
    const inp = findChatInput();
    if (!inp) return false;
    inp.focus();
    inp.value = String(text || "");
    inp.dispatchEvent(new Event("input", { bubbles: true }));
    const evOpts = { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true, cancelable: true };
    inp.dispatchEvent(new KeyboardEvent("keydown", evOpts));
    inp.dispatchEvent(new KeyboardEvent("keypress", evOpts));
    inp.dispatchEvent(new KeyboardEvent("keyup", evOpts));
    if (window.innerWidth === 0 || window.innerHeight === 0) {
      try { inp.blur(); } catch (eBlur) { /* ignore */ }
    }
    return true;
  };

  window.__futsalGetNick = function () {
    try {
      const direct = localStorage.getItem("player_name");
      if (direct) return String(direct).trim();
    } catch (e) { /* ignore */ }
    try {
      const frs = document.querySelectorAll("iframe");
      for (let i = 0; i < frs.length; i++) {
        const d = frs[i].contentDocument;
        if (!d) continue;
        const n = d.defaultView && d.defaultView.localStorage ? d.defaultView.localStorage.getItem("player_name") : "";
        if (n) return String(n).trim();
      }
    } catch (e) { /* ignore */ }
    return "";
  };

  window.__futsalGetProfileMeta = function () {
    const readFrom = (st) => {
      if (!st) return null;
      const nick = String(st.getItem("player_name") || "").trim().slice(0, 40);
      const extrapolation = String(st.getItem("extrapolation") || "").trim().slice(0, 12);
      const rawAuth = String(st.getItem("player_auth_key") || "").trim();
      if (!nick && !extrapolation && !rawAuth) return null;
      let authPreview = "";
      if (rawAuth) {
        const parts = rawAuth.split(".");
        const pub = parts.length >= 2 && parts[0] === "idkey" ? parts[1] : rawAuth;
        authPreview = pub.length > 16 ? (pub.slice(0, 8) + "..." + pub.slice(-6)) : pub;
      }
      return { nick, extrapolation, authPreview, hasAuth: !!rawAuth };
    };
    try {
      const direct = readFrom(localStorage);
      if (direct && (direct.hasAuth || direct.nick)) return direct;
    } catch (e) { /* ignore */ }
    try {
      const frs = document.querySelectorAll("iframe");
      for (let i = 0; i < frs.length; i++) {
        const d = frs[i].contentDocument;
        if (!d || !d.defaultView) continue;
        const sub = readFrom(d.defaultView.localStorage);
        if (sub && (sub.hasAuth || sub.nick)) return sub;
      }
    } catch (e) { /* ignore */ }
    const fallbackNick = window.__futsalGetNick ? window.__futsalGetNick() : "";
    return { nick: fallbackNick, extrapolation: "", authPreview: "", hasAuth: false };
  };
})();
