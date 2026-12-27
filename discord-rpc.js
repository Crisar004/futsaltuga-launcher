"use strict";

const net = require("net");
const crypto = require("crypto");
const path = require("path");

const OP_HANDSHAKE = 0;
const OP_FRAME = 1;
const OP_CLOSE = 2;
const OP_PING = 3;
const OP_PONG = 4;

function encodeFrame(op, payload) {
  const data = Buffer.from(JSON.stringify(payload), "utf8");
  const header = Buffer.alloc(8);
  header.writeInt32LE(op, 0);
  header.writeInt32LE(data.length, 4);
  return Buffer.concat([header, data]);
}

function getIpcPath(index) {
  if (process.platform === "win32") {
    return "\\\\?\\pipe\\discord-ipc-" + index;
  }
  const base = process.env.XDG_RUNTIME_DIR || process.env.TMPDIR || process.env.TMP || process.env.TEMP || "/tmp";
  return path.join(base, "discord-ipc-" + index);
}

function createDiscordRpcClient(options = {}) {
  let clientId = String(options.clientId || "").trim();
  let enabled = options.enabled !== false;
  let pipePathOverride = typeof options.pipePathOverride === "function" ? options.pipePathOverride : null;
  let socket = null;
  let ready = false;
  let connecting = false;
  let destroyed = false;
  let retryTimer = null;
  let readBuf = Buffer.alloc(0);
  let pendingActivity = null;
  let lastSentSig = "";

  function clearRetry() {
    if (retryTimer) {
      clearTimeout(retryTimer);
      retryTimer = null;
    }
  }

  function closeSocket() {
    ready = false;
    connecting = false;
    readBuf = Buffer.alloc(0);
    if (socket) {
      try { socket.removeAllListeners(); } catch (e) { /* ignore */ }
      try { socket.destroy(); } catch (e) { /* ignore */ }
      socket = null;
    }
  }

  function scheduleRetry() {
    if (destroyed || !enabled || !clientId || retryTimer) return;
    retryTimer = setTimeout(() => {
      retryTimer = null;
      connect();
    }, 20000);
  }

  function sendFrame(op, payload) {
    if (!socket || socket.destroyed) return false;
    try {
      socket.write(encodeFrame(op, payload));
      return true;
    } catch (e) {
      return false;
    }
  }

  function flushActivity() {
    if (!ready || !enabled) return;
    const act = pendingActivity;
    const sig = JSON.stringify(act || null);
    if (sig === lastSentSig) return;
    const ok = sendFrame(OP_FRAME, {
      cmd: "SET_ACTIVITY",
      args: {
        pid: process.pid,
        activity: act || undefined
      },
      nonce: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())
    });
    if (ok) lastSentSig = sig;
  }

  function handleIncoming(chunk) {
    readBuf = Buffer.concat([readBuf, chunk]);
    while (readBuf.length >= 8) {
      const op = readBuf.readInt32LE(0);
      const len = readBuf.readInt32LE(4);
      if (len < 0 || len > 1024 * 1024) {
        closeSocket();
        scheduleRetry();
        return;
      }
      if (readBuf.length < 8 + len) break;
      const bodyStr = readBuf.subarray(8, 8 + len).toString("utf8");
      readBuf = readBuf.subarray(8 + len);
      let msg = null;
      try { msg = JSON.parse(bodyStr); } catch (e) { msg = null; }
      if (op === OP_PING) {
        sendFrame(OP_PONG, msg || {});
      } else if (op === OP_CLOSE) {
        closeSocket();
        scheduleRetry();
        return;
      } else if (op === OP_FRAME && msg && msg.cmd === "DISPATCH" && msg.evt === "READY") {
        ready = true;
        lastSentSig = "";
        flushActivity();
      }
    }
  }

  function tryPipeIndex(idx) {
    if (destroyed || !enabled || !clientId || idx > 9) {
      connecting = false;
      scheduleRetry();
      return;
    }
    const ipcPath = pipePathOverride ? pipePathOverride(idx) : getIpcPath(idx);
    if (!ipcPath) {
      connecting = false;
      scheduleRetry();
      return;
    }
    const s = net.createConnection(ipcPath);
    let settled = false;
    s.once("connect", () => {
      settled = true;
      socket = s;
      connecting = false;
      s.on("data", handleIncoming);
      s.on("close", () => {
        if (socket === s) {
          closeSocket();
          scheduleRetry();
        }
      });
      s.on("error", () => {
        if (socket === s) {
          closeSocket();
          scheduleRetry();
        }
      });
      sendFrame(OP_HANDSHAKE, { v: 1, client_id: clientId });
    });
    s.once("error", () => {
      if (settled) return;
      settled = true;
      try { s.destroy(); } catch (e) { /* ignore */ }
      tryPipeIndex(idx + 1);
    });
  }

  function connect() {
    if (destroyed || !enabled || !clientId || socket || connecting) return;
    clearRetry();
    connecting = true;
    tryPipeIndex(0);
  }

  return {
    setClientId(nextId) {
      const clean = String(nextId || "").trim();
      if (clean === clientId) return;
      clientId = clean;
      lastSentSig = "";
      closeSocket();
      clearRetry();
      if (enabled && clientId) connect();
    },
    setEnabled(nextEnabled) {
      const flag = !!nextEnabled;
      if (flag === enabled) return;
      enabled = flag;
      if (!enabled) {
        if (ready) {
          pendingActivity = null;
          lastSentSig = "";
          sendFrame(OP_FRAME, {
            cmd: "SET_ACTIVITY",
            args: { pid: process.pid, activity: undefined },
            nonce: String(Date.now())
          });
        }
        clearRetry();
        closeSocket();
      } else if (clientId) {
        lastSentSig = "";
        connect();
      }
    },
    setActivity(activity) {
      pendingActivity = activity || null;
      if (!enabled || !clientId || destroyed) return;
      if (!socket && !connecting) {
        connect();
        return;
      }
      if (ready) flushActivity();
    },
    clearActivity() {
      pendingActivity = null;
      if (ready) flushActivity();
    },
    destroy() {
      destroyed = true;
      clearRetry();
      closeSocket();
    },
    _isReady() {
      return ready;
    }
  };
}

module.exports = {
  createDiscordRpcClient,
  encodeFrame
};
