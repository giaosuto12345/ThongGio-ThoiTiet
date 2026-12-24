(function (global) {
  "use strict";

  const BANG_DO_AM = [[3.11,3.17,3.22,3.27,3.32,3.37,3.43,3.48,3.53,3.58,3.63,3.68,3.74,3.79,3.84,3.94,4,4,4.05,4.1,4.15,4.2,4.25,4.31,4.36,4.41,4.46,4.52,4.57,4.62,4.67,4.72,4.77,4.83,4.88,4.93,4.65,5.04,5.09,5.14],[3.33,3.39,3.45,3.5,3.56,3.61,3.67,3.72,3.78,3.83,3.89,3.94,4,4.06,4.11,4.22,4.28,4.28,4.33,4.39,4.45,4.5,4.56,4.61,4.67,4.72,4.78,4.83,4.89,4.95,5,5.06,5.11,5.17,5.22,5.28,4.98,5.39,5.45,5.5],[3.57,3.63,3.69,3.75,3.81,3.86,3.92,3.98,4.04,4.1,4.16,4.22,4.28,4.34,4.4,4.52,4.58,4.58,4.64,4.7,4.76,4.82,4.87,4.93,4.99,5.05,5.11,5.17,5.23,5.29,5.35,5.41,5.47,5.53,5.59,5.65,5.34,5.77,5.83,5.89],[3.82,3.88,3.94,4.01,4.07,4.13,4.2,4.26,4.32,4.39,4.45,4.52,4.59,4.64,4.7,4.83,4.83,4.9,4.96,5.02,5.1,5.16,5.22,5.29,5.35,5.42,5.48,5.54,5.61,5.67,5.72,5.79,5.85,5.91,5.98,6.04,6.1,6.17,6.23,6.29],[4.08,4.14,4.21,4.21,4.35,4.42,4.49,4.55,4.62,4.69,4.76,4.82,4.89,4.96,5.03,5.1,5.16,5.23,5.3,5.37,5.44,5.5,5.57,5.64,5.71,5.78,5.84,5.91,5.98,6.05,6.12,6.18,6.25,6.32,6.39,6.46,6.52,6.59,6.66,6.73],[4.36,4.43,4.5,4.57,4.65,4.72,4.79,4.86,4.94,5.01,5.08,5.15,5.23,5.3,5.37,5.44,5.52,5.59,5.66,5.74,5.81,5.88,5.95,6.03,6.1,6.17,6.24,6.32,6.39,6.46,6.53,6.61,6.68,6.75,6.82,6.9,6.97,7.04,7.11,7.19],[4.65,4.73,4.8,4.88,4.96,5.04,5.11,5.19,5.27,5.35,5.42,5.5,5.58,5.66,5.73,5.81,5.89,5.97,6.04,6.12,6.2,6.28,6.35,6.43,6.51,6.59,6.67,6.74,6.82,6.9,6.97,7.05,7.13,7.21,7.28,7.36,7.44,7.52,7.59,7.67],[4.96,5.04,5.13,5.21,5.29,5.38,5.46,5.54,5.62,5.71,5.79,5.87,5.95,6.04,6.12,6.2,6.28,6.37,6.45,6.53,6.62,6.7,6.78,6.86,6.95,7.03,7.11,7.19,7.29,7.36,7.44,7.53,7.61,7.69,7.77,7.86,7.94,8.02,8.1,8.19],[5.29,5.38,5.47,5.56,5.64,5.73,5.82,5.91,6,6.09,6.17,6.26,6.35,6.45,6.53,6.61,6.7,6.79,6.88,6.97,7.06,7.14,7.29,7.32,7.41,7.5,7.59,7.67,7.76,7.85,7.94,8.05,8.13,8.2,8.29,8.38,8.47,8.56,8.64,8.73],[5.64,5.73,5.83,5.92,6.02,6.11,6.2,6.3,6.39,6.49,6.58,6.67,6.77,6.86,6.96,7.05,7.17,7.24,7.33,7.43,7.52,7.61,7.71,7.8,7.9,7.99,8.08,8.18,8.27,8.37,8.46,8.55,8.65,8.74,8.84,8.93,9.02,9.12,9.21,9.31],[6.01,6.11,6.21,6.31,6.41,6.51,6.61,6.71,6.81,6.91,7.01,7.11,7.21,7.31,7.41,7.51,7.61,7.71,7.81,7.91,8.01,8.11,8.21,8.31,8.41,8.51,8.61,8.71,8.81,8.91,9.01,9.11,9.21,9.31,9.41,9.51,9.61,9.71,9.81,9.91],[6.4,6.5,6.61,6.72,6.82,6.93,7.04,7.14,7.25,7.36,7.46,7.57,7.68,7.78,7.89,8,8.1,8.21,8.32,8.42,8.59,8.64,8.74,8.85,8.96,9.06,9.17,9.28,9.38,9.49,9.6,9.7,9.81,9.92,10.02,10.13,10.24,10.34,10.45,10.56],[6.81,6.92,7.03,7.15,7.26,7.38,7.49,7.6,7.72,7.83,7.94,8.06,8.17,8.28,8.4,8.51,8.62,8.74,8.85,8.96,9.08,9.19,9.3,9.42,9.53,9.64,9.76,9.87,9.98,10.1,10.21,10.33,10.44,10.55,10.67,10.78,10.89,11.01,11.12,11.23],[7.24,7.36,7.48,7.6,7.72,7.84,7.97,8.09,8.21,8.33,8.45,8.57,8.69,8.81,8.93,9.05,9.17,9.29,9.41,9.53,9.66,9.78,9.9,10.02,10.14,10.26,10.38,10.5,10.62,10.74,10.86,10.89,11.09,11.22,11.34,11.47,11.59,11.71,11.83,11.95],[7.7,7.83,7.95,8.08,8.21,8.34,8.47,8.6,8.72,8.85,8.98,9.11,9.24,9.37,9.49,9.62,9.75,9.88,10.01,10.14,10.26,10.39,10.52,10.65,10.78,10.91,11.06,11.16,11.29,11.42,11.55,11.68,11.8,11.93,12.06,12.19,12.32,12.45,12.57,12.7],[8.18,8.32,8.45,8.59,8.73,8.86,9,9.13,9.27,9.41,9.54,9.68,9.82,9.95,10.09,10.23,10.36,10.5,10.63,10.77,10.91,11.04,11.18,11.32,11.45,11.59,11.78,11.86,12,12.19,12.33,12.54,12.68,12.82,12.95,13.09,13.15,13.22,13.36,13.5],[8.69,8.83,8.98,9.12,9.27,9.41,9.56,9.7,9.85,9.99,10.14,10.28,10.43,10.57,10.72,10.86,11.01,11.15,11.29,11.44,11.58,11.73,11.87,12.02,12.16,12.31,12.45,12.6,12.74,12.95,13.03,13.18,13.32,13.47,13.61,13.76,13.9,14.05,14.19,14.34],[9.22,9.38,9.53,9.68,9.84,9.99,10.15,10.3,10.45,10.61,10.76,10.91,11.07,11.22,11.38,11.53,11.68,11.84,11.99,12.14,12.3,12.45,12.6,12.76,12.91,13.07,13.22,13.37,13.53,13.68,13.83,13.99,14.14,14.3,14.45,14.6,14.76,14.91,15.06,15.22],[9.79,9.95,10.11,10.27,10.44,10.6,10.76,10.93,11.09,11.25,11.42,11.58,11.74,11.91,12.07,12.23,12.4,12.56,12.73,12.88,13.05,13.21,13.37,13.54,13.7,13.86,14.03,14.19,14.35,14.52,14.68,14.84,15.01,15.17,15.33,15.49,15.66,15.82,15.98,16.15],[10.38,10.55,10.73,10.9,11.07,11.24,11.42,11.59,11.76,11.94,12.11,12.28,12.46,12.63,12.8,12.97,13.15,13.32,13.49,13.67,13.84,14.01,14.19,14.36,14.53,14.7,14.88,15.05,15.22,15.4,15.57,15.74,15.92,16.09,16.26,16.43,16.61,16.78,16.95,17.13],[11,11.19,11.37,11.55,11.74,11.92,12.1,12.29,12.47,12.67,12.84,13.12,13.2,13.39,13.57,13.75,13.94,14.12,14.3,14.49,14.67,14.85,15.09,15.22,15.4,15.59,15.77,15.95,16.14,16.32,16.5,16.71,16.87,17.05,17.24,17.42,17.6,17.79,17.97,18.15],[11.66,11.85,12.05,12.24,12.43,12.63,12.82,13.02,13.21,13.41,13.6,13.79,14.02,14.18,14.38,14.57,14.77,14.96,15.15,15.35,15.54,15.74,15.93,16.13,16.32,16.51,16.71,16.9,17.1,17.29,17.49,17.68,17.87,18.07,18.26,18.46,18.65,18.85,19.04,19.23],[12.35,12.55,12.76,12.96,13.17,13.37,13.58,13.79,13.99,14.2,14.4,14.61,14.89,15.02,15.23,15.43,15.64,15.84,16.06,16.26,16.46,16.67,16.85,17.68,17.28,17.4,17.7,17.9,18.11,18.31,18.52,18.72,18.93,19.14,19.34,19.55,19.75,19.96,20.17,20.37],[13.07,13.29,13.5,13.72,13.94,14.16,14.38,14.59,14.81,15.13,15.25,15.46,15.68,15.9,16.12,16.34,16.55,16.77,16.99,17.21,17.43,17.64,17.86,18.03,18.3,18.51,18.73,18.95,19.17,19.39,19.6,19.83,20.04,20.26,20.48,20.64,20.91,21.13,21.35,21.56],[13.83,14.06,14.29,14.52,14.75,14.98,15.21,15.44,15.67,15.9,16.13,16.36,16.59,16.82,17.06,17.29,17.52,17.75,17.98,18.21,18.44,18.67,18.9,19.13,19.36,19.59,19.82,20.05,20.28,20.51,20.74,20.97,21.2,21.45,21.67,21.89,22.13,22.36,22.59,22.82],[14.63,14.87,15.11,15.36,15.6,15.84,16.09,16.33,16.58,16.82,17.06,17.31,17.55,17.79,18.04,18.28,18.53,18.77,19.01,19.26,19.5,19.75,19.99,20.23,20.48,20.72,20.96,21.21,21.45,21.7,21.94,22.18,22.43,22.67,22.91,23.16,23.4,23.65,23.89,24.13],[15.46,15.72,15.98,16.23,16.49,16.75,17.01,17.27,17.52,17.78,18.04,18.3,18.55,18.81,19.07,19.33,19.58,19.84,20.1,20.36,20.62,20.87,21.13,21.39,21.65,21.9,22.16,22.42,22.68,22.94,23.19,23.45,23.71,23.97,24.2,24.49,24.74,25,25.25,25.51],[16.34,16.61,16.88,17.16,17.43,17.7,17.97,18.25,18.52,18.79,19.06,19.34,19.61,19.88,20.15,20.42,20.7,20.97,21.24,21.51,21.79,22.06,22.33,22.6,22.87,23.15,23.42,23.69,23.96,24.24,24.51,24.78,25.05,25.33,25.4,25.87,26.14,26.42,26.69,26.96],[17.26,17.55,17.83,18.12,18.41,18.7,18.98,19.27,19.56,19.85,20.13,20.42,20.71,21,21.29,21.57,22.08,22.15,22.44,22.72,23.01,23.3,23.59,23.87,24.16,24.45,24.74,25.02,25.31,25.61,25.89,26.18,26.46,26.75,27.01,27.33,27.59,27.9,28.19,28.48],[18.22,18.53,18.83,19.13,19.44,19.74,20.04,20.35,20.65,20.91,21.26,21.56,21.87,22.17,22.47,23.08,23.22,23.38,23.69,23.99,24.3,24.56,24.96,25.21,25.51,25.81,26.12,26.42,26.73,27.03,27.33,27.64,27.94,28.24,28.55,28.85,29.16,29.46,29.79,30.07],[19.23,19.55,19.87,20.19,20.51,20.83,21.15,21.47,21.79,22.03,22.44,22.76,23.08,23.4,23.72,24.36,24.48,24.68,25.1,25.32,25.64,25.96,26.28,26.61,26.92,27.24,27.56,27.88,28.2,28.53,28.85,29.17,29.49,29.81,30.13,30.45,30.77,31.09,31.41,31.73],[20.29,20.62,20.96,21.3,21.64,21.98,22.31,22.65,22.99,23.32,23.67,24.01,24.34,24.68,25.02,25.37,25.73,26.03,26.37,26.71,27.05,27.39,27.72,28.06,28.4,28.74,29.08,29.42,29.75,30.09,30.43,30.77,31.31,31.44,31.78,32.12,32.46,32.8,33.13,33.47],[21.39,21.75,22.1,22.46,22.82,23.18,23.53,23.83,24.25,24.61,24.96,25.31,25.67,26.03,26.38,26.75,27.1,27.45,27.81,28.17,28.51,28.88,29.26,29.59,29.95,30.31,30.66,31.02,31.38,31.73,32.09,32.45,32.8,33.16,33.52,33.87,34.23,34.59,34.94,35.3],[22.55,22.92,23.3,23.68,24.05,24.43,24.81,25.18,25.56,25.93,26.31,26.68,27.06,27.43,27.81,28.16,28.56,28.94,29.31,29.69,30.07,30.44,30.85,31.19,31.57,31.94,32.32,32.76,33.07,33.45,33.82,34.2,34.57,34.65,35.33,35.7,36.08,36.45,36.83,37.21]];
  const DEW_TABLE_B = [5.18,5.55,5.94,6.33,6.8,7.27,7.74,8.28,8.82,9.41,10.01,10.66,11.45,12.11,12.83,13.64,14.49,15.4,16.32,17.31,18.33,19.43,20.57,21.75,23.02,24.35,25.76,27.2,28.78,30.37];

  const DEFAULT_WEATHERAPI_KEY = "b8bb28c7f1fe4d6e97142012262203";
  const DEFAULT_VC_KEY = "KJ558S6G2GG56PV24J72F35B9";
  const DEFAULT_LOCATION = { name: "Vân Nham", lat: 21.52, lon: 106.31 };

  const STORAGE_KEY = "TG_CLIENT_V5_STATE";
  const CACHE_KEY = "TG_CLIENT_V5_WCACHE";

  const pendingLocReqs = new Map();
  global.__onNativeLocationResult = function (requestId, payload) {
    const r = pendingLocReqs.get(requestId);
    if (r) { pendingLocReqs.delete(requestId); r(payload); }
  };

  const NativeBridge = {
    isNative() {
      try { return !!(global.AndroidBridge && typeof global.AndroidBridge.isNativeApp === "function" && global.AndroidBridge.isNativeApp()); }
      catch (_) { return false; }
    },
    getAppBuildInfo() {
      if (NativeBridge.isNative() && typeof global.AndroidBridge.getAppBuildInfoJson === "function") {
        try { return JSON.parse(global.AndroidBridge.getAppBuildInfoJson()); } catch (_) {}
      }
      return { versionName: "5.7.0", versionCode: 14, packageName: "com.thonggio.client", isMaster: false };
    },
    pickApkForUpdate() {
      if (NativeBridge.isNative() && typeof global.AndroidBridge.pickApkForUpdate === "function") {
        global.AndroidBridge.pickApkForUpdate();
        return true;
      }
      return false;
    },
    copyText(text) {
      if (NativeBridge.isNative() && typeof global.AndroidBridge.copyToClipboard === "function") {
        try { return !!global.AndroidBridge.copyToClipboard(String(text || "")); } catch (_) {}
      }
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(String(text || "")).catch(() => {}); return true; }
      return false;
    },
    getActivationStatus() {
      if (NativeBridge.isNative()) {
        try { return JSON.parse(global.AndroidBridge.getActivationStatusJson()); } catch (_) {}
      }
      const needCode = window.location.search.includes("coded=1");
      return { isMaster: false, requireActivation: needCode, activated: !needCode, remoteLocked: false, remoteReason: "" };
    },
    getDeviceInfo() {
      if (NativeBridge.isNative()) {
        try { return JSON.parse(global.AndroidBridge.getDeviceInfoJson()); } catch (_) {}
      }
      return { deviceId: "PREVIEW01", hwKey: "HWPREVIEW0000001", deviceModel: "Web Preview", androidVersion: "Web", appVersion: "5.7.0", source: "preview", deviceApiUrl: "" };
    },
    setRemoteLockState(locked, reason) {
      if (NativeBridge.isNative()) {
        try { global.AndroidBridge.setRemoteLockState(!!locked, String(reason || "")); } catch (_) {}
      }
    },
    checkMultiCodeOnly(code) {
      if (NativeBridge.isNative()) {
        try { return JSON.parse(global.AndroidBridge.checkMultiCodeOnly(code)); }
        catch (_) { return { ok: false, lockedOut: false }; }
      }
      return { ok: code.trim() === "886897", lockedOut: false, source: "qr_nhieulan" };
    },
    markActivatedRemote(source) {
      if (NativeBridge.isNative()) {
        try { return !!global.AndroidBridge.markActivatedRemote(source || "qr_1lan"); } catch (_) { return false; }
      }
      return true;
    },
    verifyActivationCode(code) {
      if (NativeBridge.isNative()) {
        try { return JSON.parse(global.AndroidBridge.verifyActivationCode(code)); }
        catch (_) { return { ok: false, error: "Lỗi xác thực." }; }
      }
      const ok = code.trim() === "886897" || code.trim().length === 6;
      return { ok, source: "qr_1lan", error: "Xem thử: nhập 886897." };
    },
    getSafeInsets() {
      if (NativeBridge.isNative() && typeof global.AndroidBridge.getSafeInsetsJson === "function") {
        try { return JSON.parse(global.AndroidBridge.getSafeInsetsJson()); } catch (_) {}
      }
      return null;
    },
    haptic(kind = "light") {
      try {
        if (NativeBridge.isNative()) global.AndroidBridge.haptic(kind);
        else if (navigator.vibrate) navigator.vibrate(kind === "error" ? 40 : (kind === "success" ? 16 : 8));
      } catch (_) {}
    },
    applyTheme(theme) {
      const isDark = theme === "dark";
      document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", isDark ? "#000000" : "#EEF2F8");
      if (NativeBridge.isNative()) { try { global.AndroidBridge.setStatusBarTheme(isDark); } catch (_) {} }
    },
    requestLocation() {
      if (NativeBridge.isNative()) {
        const reqId = "loc_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
        return new Promise(resolve => {
          pendingLocReqs.set(reqId, resolve);
          global.AndroidBridge.requestLocation(reqId);
        });
      }
      return new Promise(resolve => {
        if (!navigator.geolocation) { resolve({ ok: false, lat: 0, lon: 0, error: "Trình duyệt không hỗ trợ GPS." }); return; }
        navigator.geolocation.getCurrentPosition(
          pos => resolve({ ok: true, lat: pos.coords.latitude, lon: pos.coords.longitude, error: "" }),
          () => resolve({ ok: false, lat: 0, lon: 0, error: "Vui lòng bật Định vị (GPS)." }),
          { enableHighAccuracy: false, timeout: 9000, maximumAge: 300000 }
        );
      });
    }
  };

  function createDefaultState() {
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    return {
      schemaVersion: 2,
      theme: prefersDark ? "dark" : "light",
      weatherSource: "weatherapi",
      weatherApiKey: "",
      vcApiKey: "",
      location: { ...DEFAULT_LOCATION },
      savedLocations: [{ ...DEFAULT_LOCATION }],
      lastInputs: { nt: "22", dt: "73", nn: "28", dn: "75" },
      ventHistory: []
    };
  }

  let state = createDefaultState();
  let weatherCache = {};
  let activeTab = "tab-thong-gio";
  let lastFetchedWeather = null;
  let todayHours24 = null;
  let bestHoursExpanded = false;
  let historyOpen = false;
  let searchTimer = null;
  let snackbarTimer = null;
  let hasCalculatedOnce = false;
  let lastVentSummaryText = "";
  const numAnimFrames = new Map();

  function $(id) { return document.getElementById(id); }
  async function fetchWithTimeout(url, options = {}, timeoutMs = 10000) {
    if (typeof AbortController === "undefined") return fetch(url, options);
    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), timeoutMs);
    try { return await fetch(url, { ...options, signal: ctrl.signal }); }
    finally { clearTimeout(tid); }
  }
  function escapeHtml(str) {
    return String(str == null ? "" : str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function getLocalDateStr(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function fmtDateVN(dateStr) {
    if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr || "";
    const [y, m, d] = dateStr.split("-");
    return `${d}/${m}/${y}`;
  }
  function showSnackbar(msg, type = "") {
    const wrap = $("snackbar-wrap");
    if (snackbarTimer) { clearTimeout(snackbarTimer); snackbarTimer = null; }
    wrap.innerHTML = `<div class="snackbar${type ? " " + type : ""}">${escapeHtml(msg)}</div>`;
    snackbarTimer = setTimeout(() => { wrap.innerHTML = ""; snackbarTimer = null; }, 2600);
  }

  function animateMetric(el, targetVal, decimals = 2, suffix = "", trimZero = false) {
    if (!el) return;
    if (numAnimFrames.has(el)) cancelAnimationFrame(numAnimFrames.get(el));
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const formatVal = v => { let s = v.toFixed(decimals); if (trimZero) s = s.replace(/\.0+$/, ""); return s + suffix; };
    const prev = parseFloat(el.dataset.numVal);
    el.dataset.numVal = String(targetVal);
    if (reducedMotion || !Number.isFinite(prev) || Math.abs(prev - targetVal) < 0.001) { el.textContent = formatVal(targetVal); return; }
    const startTime = performance.now(), duration = 260;
    const step = now => {
      const p = Math.min(1, (now - startTime) / duration), eased = 1 - Math.pow(1 - p, 4);
      el.textContent = formatVal(prev + (targetVal - prev) * eased);
      if (p < 1) numAnimFrames.set(el, requestAnimationFrame(step));
      else { el.textContent = formatVal(targetVal); numAnimFrames.delete(el); }
    };
    numAnimFrames.set(el, requestAnimationFrame(step));
  }

  function triggerCascade(el, delayClass = "") {
    if (!el) return;
    el.classList.remove("cascade-pop", "cascade-d1", "cascade-d2", "cascade-d3");
    void el.offsetWidth;
    el.classList.add("cascade-pop");
    if (delayClass) el.classList.add(delayClass);
  }

  function loadStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        state = Object.assign(createDefaultState(), JSON.parse(raw));
        if (!state.location || typeof state.location.lat !== "number") state.location = { ...DEFAULT_LOCATION };
        if (!Array.isArray(state.savedLocations) || state.savedLocations.length === 0) state.savedLocations = [{ ...DEFAULT_LOCATION }];
        if (!Array.isArray(state.ventHistory)) state.ventHistory = [];
      }
    } catch (_) {}
    try { const rawC = localStorage.getItem(CACHE_KEY); if (rawC) weatherCache = JSON.parse(rawC) || {}; } catch (_) { weatherCache = {}; }
  }
  function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {} }
  function saveWeatherCache() {
    const keys = Object.keys(weatherCache);
    if (keys.length > 16) {
      keys.sort((a, b) => (weatherCache[a].fetchedAt || 0) - (weatherCache[b].fetchedAt || 0));
      for (let i = 0; i < keys.length - 16; i++) delete weatherCache[keys[i]];
    }
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(weatherCache)); } catch (_) {}
  }

  /* ==================== SILENT DEVICE CHECK-IN & INSTANT REMOTE LOCK ==================== */
  function showRemoteLockScreen(reason, devId) {
    $("remote-lock-reason").textContent = reason || "Thiết bị này đã bị quản trị viên tạm khóa quyền sử dụng ứng dụng Thông gió.";
    $("remote-lock-devid").textContent = devId || "---";
    $("weather-result").classList.add("hidden");
    $("ketqua").classList.add("hidden");
    $("app-shell").classList.add("hidden");
    $("guest-lock-screen").classList.add("hidden");
    $("remote-lock-screen").classList.remove("hidden");
  }

  async function silentDeviceCheckIn(manualRetry = false) {
    const info = NativeBridge.getDeviceInfo();
    const apiUrl = (info.deviceApiUrl || "").trim();
    if (!apiUrl) {
      if (manualRetry) showSnackbar("Chưa gắn máy chủ quản lý thiết bị.", "warn");
      return false;
    }
    try {
      const resp = await fetchWithTimeout(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "checkin",
          deviceId: info.deviceId,
          hwKey: info.hwKey || "",
          deviceModel: info.deviceModel,
          androidVersion: info.androidVersion,
          appVersion: info.appVersion,
          source: info.source
        })
      });
      if (!resp.ok) return false;
      const data = await resp.json();
      if (data && data.status === "ok") {
        if (data.deviceStatus === "locked") {
          NativeBridge.setRemoteLockState(true, data.lockReason || "");
          showRemoteLockScreen(data.lockReason || "", info.deviceId);
          NativeBridge.haptic("error");
          return true;
        } else {
          NativeBridge.setRemoteLockState(false, "");
          if (!$("remote-lock-screen").classList.contains("hidden")) {
            $("remote-lock-screen").classList.add("hidden");
            enforceAccess();
            showSnackbar("Đã khôi phục quyền truy cập!", "ok");
          }
          return false;
        }
      }
      return false;
    } catch (_) {
      if (manualRetry) showSnackbar("Không kết nối được mạng để kiểm tra lại.", "warn");
      return false;
    }
  }

  /* ==================== VENTILATION ENGINE ==================== */
  function lookupAbsoluteHumidity(t, rh) {
    let iN = Math.round(t) - 1; if (iN < 0) iN = 0; if (iN >= 34) iN = 33;
    let iD = Math.round(rh) - 60; if (iD < 0) iD = 0; if (iD >= 40) iD = 39;
    return BANG_DO_AM[iN][iD];
  }
  function computeDewPoint(da) {
    let b8 = 0;
    for (let i = 0; i < DEW_TABLE_B.length; i++) { if (da >= DEW_TABLE_B[i]) b8 = i; else break; }
    const b9 = DEW_TABLE_B[b8], b10 = (b8 + 1 < DEW_TABLE_B.length) ? DEW_TABLE_B[b8 + 1] : b9;
    const b11 = Math.abs(b9 - da), b7 = Math.min(Math.abs(da - b9), Math.abs(da - b10));
    const b12 = (b11 === b7) ? b9 : b10, b13 = (b11 === b7) ? (b8 + 1) : (b8 + 2);
    return Math.round(da * b13 / b12 * 10) / 10;
  }
  function evaluateVentilation(nt, dt, nn, dn) {
    const rNt = Math.round(nt), rDt = Math.round(dt), rNn = Math.round(nn), rDn = Math.round(dn);
    const clamps = [];
    if (rNt < 1 || rNt > 34) clamps.push(`T trong (${nt}°C) ngoài 1–34°C`);
    if (rDt < 60 || rDt > 99) clamps.push(`RH trong (${dt}%) ngoài 60–99%`);
    if (rNn < 1 || rNn > 34) clamps.push(`T ngoài (${nn}°C) ngoài 1–34°C`);
    if (rDn < 60 || rDn > 99) clamps.push(`RH ngoài (${dn}%) ngoài 60–99%`);
    const daT = lookupAbsoluteHumidity(nt, dt), daN = lookupAbsoluteHumidity(nn, dn);
    const ndT = computeDewPoint(daT), ndN = computeDewPoint(daN);
    const tempOk = nn >= 10 && nn <= 32, absHumOk = daT > daN, dewOk = (nn > nt) ? (ndN < nt) : (ndT < nn);
    let kq = "";
    if (nn > 32) kq = "Không thông gió (Ngoài > 32°C)";
    else if (nn < 10) kq = "Không thông gió (Ngoài < 10°C)";
    else if (daT <= daN) kq = "Không thông gió (Độ ẩm tuyệt đối ngoài cao hơn)";
    else if (nn > nt && ndN >= nt) kq = "Không thông gió (Điểm sương ngoài cao hơn nhiệt độ trong)";
    else if (nn <= nt && ndT >= nn) kq = "Không thông gió (Điểm sương trong cao hơn nhiệt độ ngoài)";
    else kq = "Thông gió";
    return { daT, daN, ndT, ndN, kq, canVent: !kq.includes("Không"), tempOk, absHumOk, dewOk, clamps };
  }
  function formatHourRanges(hoursList) {
    if (hoursList.length === 0) return "";
    const ranges = []; let s = hoursList[0], prev = hoursList[0];
    for (let i = 1; i < hoursList.length; i++) {
      if (hoursList[i] === prev + 1) prev = hoursList[i];
      else { ranges.push(s === prev ? `${s}h` : `${s}h–${prev}h`); s = prev = hoursList[i]; }
    }
    ranges.push(s === prev ? `${s}h` : `${s}h–${prev}h`);
    return ranges.join(", ");
  }
  function renderBestHoursInsight(nt, dt) {
    const bar = $("vent-best-hours-bar"), wrap = $("vent-24h-inline");
    if (!Array.isArray(todayHours24) || todayHours24.length === 0) { bar.classList.add("hidden"); wrap.classList.add("hidden"); return; }
    const okHours = [];
    const itemsHtml = todayHours24.map((slot, h) => {
      const ev = evaluateVentilation(nt, dt, slot.temp, slot.hum);
      if (ev.canVent) okHours.push(h);
      return `<button type="button" class="hour-card ${ev.canVent ? "vent-ok" : ""}" data-apply-vent-h="${h}"><div class="hh">${String(h).padStart(2, "0")}h${ev.canVent ? '<span class="vdot"></span>' : ""}</div><div class="ht">${Number(slot.temp).toFixed(0)}°</div><div class="hrh">${Math.round(slot.hum)}%</div></button>`;
    }).join("");
    bar.classList.remove("hidden");
    $("vent-best-hours-text").textContent = okHours.length > 0 ? `💡 Hôm nay đạt ĐK (${okHours.length}h): ${formatHourRanges(okHours)}` : "💡 Hôm nay không có khung giờ nào đạt ĐK";
    $("vent-best-hours-arrow").textContent = bestHoursExpanded ? "▴" : "▾";
    $("vent-24h-strip").innerHTML = itemsHtml;
    wrap.classList.toggle("hidden", !bestHoursExpanded);
  }
  function markVentResultStale() {
    if (!hasCalculatedOnce) return;
    $("ketqua").classList.add("result-stale");
    $("vent-stale-pill").classList.remove("hidden");
    $("btnTinh").classList.add("needs-recalc");
  }
  function runVentilation(saveHist = true) {
    const ntRaw = $("nt").value.trim().replace(",", "."), dtRaw = $("dt").value.trim().replace(",", ".");
    const nnRaw = $("nn").value.trim().replace(",", "."), dnRaw = $("dn").value.trim().replace(",", ".");
    const nt = parseFloat(ntRaw), dt = parseFloat(dtRaw), nn = parseFloat(nnRaw), dn = parseFloat(dnRaw);
    if ([nt, dt, nn, dn].some(v => !Number.isFinite(v))) { NativeBridge.haptic("error"); showSnackbar("Vui lòng nhập đủ 4 số hợp lệ.", "err"); return; }
    hasCalculatedOnce = true;
    state.lastInputs = { nt: ntRaw, dt: dtRaw, nn: nnRaw, dn: dnRaw };
    const res = evaluateVentilation(nt, dt, nn, dn);
    const kqCard = $("ketqua"), wasHidden = kqCard.classList.contains("hidden");
    kqCard.classList.remove("hidden", "verdict-ok", "verdict-no", "result-stale");
    kqCard.classList.add(res.canVent ? "verdict-ok" : "verdict-no");
    $("vent-stale-pill").classList.add("hidden");
    $("btnTinh").classList.remove("needs-recalc");
    animateMetric($("daTrong"), res.daT, 2); animateMetric($("daNgoai"), res.daN, 2);
    animateMetric($("ndTrong"), res.ndT, 1); animateMetric($("ndNgoai"), res.ndN, 1);
    const finalEl = $("final");
    finalEl.textContent = res.canVent ? "✓ " + res.kq : "✕ " + res.kq;
    finalEl.className = "final " + (res.canVent ? "ok" : "no");
    $("vent-rule-chips").innerHTML = `<span class="rule-chip ${res.tempOk ? "pass" : "fail"}">${res.tempOk ? "✓" : "✕"} Ngoài 10–32°C</span><span class="rule-chip ${res.absHumOk ? "pass" : "fail"}">${res.absHumOk ? "✓" : "✕"} ĐATĐ Ngoài &lt; Trong</span><span class="rule-chip ${res.dewOk ? "pass" : "fail"}">${res.dewOk ? "✓" : "✕"} Điểm sương an toàn</span>`;
    const dDA = (res.daT - res.daN).toFixed(2), dT = (nn - nt).toFixed(1);
    $("vent-delta-line").innerHTML = `<span>Chênh ĐATĐ: <strong>${Number(dDA) > 0 ? "+" : ""}${dDA}</strong></span><span>Chênh T (Ngoài−Trong): <strong>${Number(dT) > 0 ? "+" : ""}${dT}°C</strong></span>`;
    const cw = $("vent-clamp-warn");
    if (res.clamps.length > 0) { cw.classList.remove("hidden"); cw.textContent = "Lưu ý bảng tra chuẩn: " + res.clamps.join("; ") + " (áp biên theo Phụ lục 2)."; }
    else cw.classList.add("hidden");
    if (wasHidden) { triggerCascade($("res-box-in"), "cascade-d1"); triggerCascade($("res-box-out"), "cascade-d2"); }
    triggerCascade(finalEl, "cascade-d2"); triggerCascade($("vent-rule-chips"), "cascade-d3");
    renderBestHoursInsight(nt, dt);
    if (lastFetchedWeather) renderWeatherBox(false);
    lastVentSummaryText = `Thông gió: Trong ${nt}°C/${dt}% (ĐATĐ ${res.daT.toFixed(2)}, ĐS ${res.ndT.toFixed(1)}°C) · Ngoài ${nn}°C/${dn}% (ĐATĐ ${res.daN.toFixed(2)}, ĐS ${res.ndN.toFixed(1)}°C) → ${res.kq}`;
    NativeBridge.haptic(res.canVent ? "success" : "warning");
    if (saveHist) {
      const now = new Date();
      const tStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")} · ${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")}`;
      const top = state.ventHistory[0];
      if (!top || top.nt !== nt || top.dt !== dt || top.nn !== nn || top.dn !== dn) {
        state.ventHistory.unshift({ id: "h_" + Date.now().toString(36), time: tStr, nt, dt, nn, dn, canVent: res.canVent, kq: res.kq });
        if (state.ventHistory.length > 30) state.ventHistory.length = 30;
      }
    }
    saveState(); renderHistory();
  }
  function renderHistory() {
    $("hist-count").textContent = state.ventHistory.length;
    $("btn-clear-history").classList.toggle("hidden", !historyOpen || state.ventHistory.length === 0);
    const card = $("history-card"); card.classList.toggle("hidden", !historyOpen);
    if (!historyOpen) return;
    if (state.ventHistory.length === 0) { card.innerHTML = `<div style="text-align:center; padding:12px; color:var(--text-sub); font-size:13px;">Chưa có lịch sử tính toán.</div>`; return; }
    card.innerHTML = state.ventHistory.map(h => `<div class="history-list-item" data-restore-hist="${h.id}"><div style="min-width:0; flex:1;"><div style="font-size:13px; font-weight:800;" class="mono">Trong ${h.nt}°/${h.dt}% · Ngoài ${h.nn}°/${h.dn}%</div><div style="font-size:12px; color:var(--text-sub); margin-top:1px;">${escapeHtml(h.time)} · ${escapeHtml(h.kq)}</div></div><span class="hist-badge ${h.canVent ? "ok" : "no"}">${h.canVent ? "Thông gió" : "Không"}</span></div>`).join("");
  }

  /* ==================== WEATHER ENGINE ==================== */
  function initWeatherOptions() {
    const dSel = $("weather-date"), hSel = $("weather-hour"), today = new Date(), dOpts = [];
    const tom = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1), tomStr = getLocalDateStr(tom);
    dOpts.push(`<option value="${tomStr}">Ngày mai (${tomStr.slice(8)}/${tomStr.slice(5, 7)})</option>`);
    for (let i = 0; i <= 7; i++) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i), dStr = getLocalDateStr(d);
      dOpts.push(`<option value="${dStr}" ${i === 0 ? "selected" : ""}>${i === 0 ? "Hôm nay" : fmtDateVN(dStr)}</option>`);
    }
    dSel.innerHTML = dOpts.join("");
    const hOpts = [`<option value="current" selected>Hiện tại</option>`];
    for (let h = 0; h < 24; h++) hOpts.push(`<option value="${h}">${String(h).padStart(2, "0")}:00</option>`);
    hSel.innerHTML = hOpts.join("");
    $("weather-source").value = state.weatherSource || "weatherapi";
  }
  function isLocationSaved(loc) { return state.savedLocations.some(s => Math.abs(s.lat - loc.lat) < 0.005 && Math.abs(s.lon - loc.lon) < 0.005); }
  function renderLocationUI() {
    const loc = state.location || DEFAULT_LOCATION, shortName = loc.name.split(",")[0].trim() || "Vân Nham";
    $("vent-loc-name").textContent = shortName;
    const statusEl = $("location-status"), isDefault = shortName === "Vân Nham" && Math.abs(loc.lat - 21.52) < 0.01;
    statusEl.textContent = isDefault ? "Mặc định: Vân Nham" : `Đang chọn: ${shortName}`;
    statusEl.style.color = isDefault ? "var(--success)" : "var(--primary)";
    const saved = isLocationSaved(loc), showSavedRow = state.savedLocations.length > 1 || !saved;
    $("saved-loc-row").classList.toggle("hidden", !showSavedRow);
    $("btn-save-loc").classList.toggle("hidden", saved);
    if (showSavedRow) {
      $("saved-locs-strip").innerHTML = state.savedLocations.map((sl, idx) => {
        const isAct = Math.abs(sl.lat - loc.lat) < 0.005 && Math.abs(sl.lon - loc.lon) < 0.005;
        return `<button type="button" class="loc-chip ${isAct ? "active" : ""}" data-pick-saved="${idx}">${escapeHtml(sl.name.split(",")[0].trim())}</button>`;
      }).join("");
    }
  }
  async function reverseGeocodeVN(lat, lon) {
    try {
      const resp = await fetchWithTimeout(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&accept-language=vi`);
      if (!resp.ok) return null;
      const addr = (await resp.json())?.address || {};
      const parts = [addr.village || addr.suburb || addr.town || addr.quarter, addr.county || addr.city_district || addr.city, addr.state].filter(Boolean);
      return parts.length > 0 ? parts.slice(0, 2).join(", ") : null;
    } catch (_) { return null; }
  }
  async function searchLocationDual(query) {
    const sugg = $("location-suggestions");
    if (query.trim().length < 2) { sugg.classList.add("hidden"); return; }
    sugg.innerHTML = `<div class="loc-sugg-item" style="text-align:center; color:var(--text-sub);">Đang tìm kiếm...</div>`;
    sugg.classList.remove("hidden");
    let results = [];
    try {
      const r1 = await fetchWithTimeout(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&countrycodes=vn&format=json&limit=5`);
      if (r1.ok) { const d1 = await r1.json(); if (Array.isArray(d1) && d1.length > 0) results = d1.map(it => ({ lat: parseFloat(it.lat), lon: parseFloat(it.lon), name: it.display_name })); }
    } catch (_) {}
    if (results.length === 0) {
      try {
        const r2 = await fetchWithTimeout(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=6&language=vi&format=json`);
        if (r2.ok) { const d2 = await r2.json(); if (d2 && Array.isArray(d2.results)) results = d2.results.map(it => ({ lat: it.latitude, lon: it.longitude, name: [it.name, it.admin1, it.country].filter(Boolean).join(", ") })); }
      } catch (_) {}
    }
    if (results.length === 0) { sugg.innerHTML = `<div class="loc-sugg-item" style="text-align:center; color:var(--danger);">Không tìm thấy địa điểm.</div>`; return; }
    sugg.innerHTML = results.map((it, idx) => `<div class="loc-sugg-item" data-sugg-idx="${idx}">${escapeHtml(it.name)}</div>`).join("");
    sugg._results = results;
  }
  async function fetchHoursFromSource(source, lat, lon, dateStr) {
    const todayStr = getLocalDateStr(), wKey = (state.weatherApiKey || "").trim() || DEFAULT_WEATHERAPI_KEY, vcKey = (state.vcApiKey || "").trim() || DEFAULT_VC_KEY;
    if (source === "weatherapi") {
      if (dateStr >= todayStr) {
        const resp = await fetchWithTimeout(`https://api.weatherapi.com/v1/forecast.json?key=${encodeURIComponent(wKey)}&q=${lat},${lon}&days=2&aqi=no&alerts=no`);
        if (!resp.ok) throw new Error("WeatherAPI error");
        const days = (await resp.json())?.forecast?.forecastday || [];
        const hrs = (days.find(d => d.date === dateStr) || days[0])?.hour;
        if (!Array.isArray(hrs) || hrs.length === 0) throw new Error("No hours");
        return hrs.map(h => ({ temp: Number(h.temp_c), hum: Math.round(Number(h.humidity)) }));
      } else {
        const resp = await fetchWithTimeout(`https://api.weatherapi.com/v1/history.json?key=${encodeURIComponent(wKey)}&q=${lat},${lon}&dt=${dateStr}`);
        if (!resp.ok) throw new Error("WeatherAPI error");
        const hrs = (await resp.json())?.forecast?.forecastday?.[0]?.hour;
        if (!Array.isArray(hrs) || hrs.length === 0) throw new Error("No hours");
        return hrs.map(h => ({ temp: Number(h.temp_c), hum: Math.round(Number(h.humidity)) }));
      }
    }
    if (source === "visualcrossing") {
      const resp = await fetchWithTimeout(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${lat},${lon}/${dateStr}?key=${encodeURIComponent(vcKey)}&unitGroup=metric&include=hours`);
      if (!resp.ok) throw new Error("VC error");
      const hrs = (await resp.json())?.days?.[0]?.hours;
      if (!Array.isArray(hrs) || hrs.length === 0) throw new Error("No hours");
      return hrs.map(h => ({ temp: Number(h.temp), hum: Math.round(Number(h.humidity)) }));
    }
    const resp = await fetchWithTimeout(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,relative_humidity_2m&timezone=Asia%2FBangkok&start_date=${dateStr}&end_date=${dateStr}`);
    if (!resp.ok) throw new Error("Open-Meteo error");
    const data = await resp.json(), temps = data?.hourly?.temperature_2m, hums = data?.hourly?.relative_humidity_2m;
    if (!Array.isArray(temps) || !Array.isArray(hums)) throw new Error("No hours");
    return temps.map((t, i) => ({ temp: Number(t), hum: Math.round(Number(hums[i])) }));
  }
  function srcLabel(src) { return src === "weatherapi" ? "WeatherAPI" : (src === "visualcrossing" ? "Visual Crossing" : "Open-Meteo"); }
  function renderWeatherBox(animate = true) {
    if (!lastFetchedWeather) return;
    const w = lastFetchedWeather, card = $("weather-result"), wasHidden = card.classList.contains("hidden");
    card.classList.remove("hidden", "tone-cool", "tone-warm");
    card.classList.add(w.temp >= 28 ? "tone-warm" : "tone-cool");
    $("w-res-loc-time").textContent = `${w.locName.split(",")[0].trim()} · ${fmtDateVN(w.date)} ${String(w.hour).padStart(2, "0")}:00${w.fromCache ? " (đệm)" : ""}`;
    $("w-res-source").textContent = srcLabel(w.source);
    if (animate) { animateMetric($("res-temp"), Number(w.temp), 1, "°C", true); animateMetric($("res-hum"), Math.round(w.hum), 0, "%", false); }
    else { $("res-temp").textContent = `${Number(w.temp).toFixed(1).replace(/\.0$/, "")}°C`; $("res-hum").textContent = `${Math.round(w.hum)}%`; }
    const daOut = lookupAbsoluteHumidity(w.temp, w.hum), dewOut = computeDewPoint(daOut);
    $("w-der-da").textContent = daOut.toFixed(2); $("w-der-dew").textContent = dewOut.toFixed(1) + "°C";
    if (wasHidden) triggerCascade(card);
    const curNt = parseFloat($("nt").value.replace(",", ".")), curDt = parseFloat($("dt").value.replace(",", ".")), canEvalVent = Number.isFinite(curNt) && Number.isFinite(curDt);
    if (Array.isArray(w.hours24) && w.hours24.length > 0) {
      $("w-24h-wrap").classList.remove("hidden");
      $("w-24h-strip").innerHTML = w.hours24.map((item, idx) => {
        const vOk = canEvalVent && evaluateVentilation(curNt, curDt, item.temp, item.hum).canVent;
        return `<button type="button" class="hour-card ${idx === w.hour ? "active" : ""} ${vOk ? "vent-ok" : ""}" data-pick-h="${idx}"><div class="hh">${String(idx).padStart(2, "0")}h${vOk ? '<span class="vdot"></span>' : ""}</div><div class="ht">${Number(item.temp).toFixed(0)}°</div><div class="hrh">${Math.round(item.hum)}%</div></button>`;
      }).join("");
      const act = $("w-24h-strip").querySelector(".hour-card.active");
      if (act && act.scrollIntoView) act.scrollIntoView({ behavior: "instant", inline: "center", block: "nearest" });
    }
  }
  async function fetchWeather(opts = {}) {
    const lockCheckPromise = silentDeviceCheckIn(false);
    const date = opts.date || $("weather-date").value || getLocalDateStr();
    const hVal = opts.hour != null ? String(opts.hour) : $("weather-hour").value;
    const hour = hVal === "current" ? new Date().getHours() : parseInt(hVal, 10);
    const primarySource = opts.source || $("weather-source").value || state.weatherSource || "weatherapi";
    const loc = state.location || DEFAULT_LOCATION;
    if (!opts.silent) $("weather-loading").classList.remove("hidden");
    const cKey = `${loc.lat.toFixed(2)},${loc.lon.toFixed(2)}|${date}|${primarySource}`;
    let usedSrc = primarySource, hours24 = null, fromCache = false;
    try {
      hours24 = await fetchHoursFromSource(primarySource, loc.lat, loc.lon, date);
      weatherCache[cKey] = { hours: hours24, fetchedAt: Date.now() }; saveWeatherCache();
    } catch (_) {
      if (primarySource !== "openmeteo") {
        try {
          usedSrc = "openmeteo"; hours24 = await fetchHoursFromSource("openmeteo", loc.lat, loc.lon, date);
          weatherCache[`${loc.lat.toFixed(2)},${loc.lon.toFixed(2)}|${date}|openmeteo`] = { hours: hours24, fetchedAt: Date.now() }; saveWeatherCache();
          showSnackbar(`${srcLabel(primarySource)} lỗi — đã tự chuyển Open-Meteo.`, "warn");
        } catch (_) {}
      }
      if (!hours24 && weatherCache[cKey]?.hours) { hours24 = weatherCache[cKey].hours; fromCache = true; showSnackbar("Mất mạng — dùng dữ liệu đệm gần nhất.", "warn"); }
      if (!hours24) { if (!opts.silent) $("weather-loading").classList.add("hidden"); NativeBridge.haptic("error"); showSnackbar("Không lấy được dữ liệu thời tiết. Kiểm tra mạng!", "err"); return null; }
    }
    const lockedOnWeather = await Promise.race([
      lockCheckPromise,
      new Promise(resolve => setTimeout(() => resolve(false), 1800))
    ]);
    if (lockedOnWeather || !$("remote-lock-screen").classList.contains("hidden")) {
      if (!opts.silent) $("weather-loading").classList.add("hidden");
      return null;
    }
    if (!opts.silent) $("weather-loading").classList.add("hidden");
    if (date === getLocalDateStr()) todayHours24 = hours24;
    const safeH = Math.max(0, Math.min(hours24.length - 1, hour)), slot = hours24[safeH];
    lastFetchedWeather = { temp: slot.temp, hum: slot.hum, date, hour: safeH, source: usedSrc, locName: loc.name, hours24, fromCache };
    renderWeatherBox(true);
    if (!opts.silent) setTimeout(() => { try { $("weather-result").scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (_) {} }, 80);
    NativeBridge.haptic("success");
    return lastFetchedWeather;
  }

  /* ==================== ACCESS, SETTINGS & NAVIGATION ==================== */
  function enforceAccess() {
    const auth = NativeBridge.getActivationStatus();
    const info = NativeBridge.getDeviceInfo();
    const bInfo = NativeBridge.getAppBuildInfo();
    $("client-ver-lbl").textContent = "v" + (bInfo.versionName || "5.7.0");
    $("client-build-badge").textContent = "Build " + (bInfo.versionCode || 14);
    $("client-dev-id-lbl").textContent = info.deviceId || "---";

    if (auth.remoteLocked) {
      showRemoteLockScreen(auth.remoteReason, info.deviceId);
      return;
    }
    if (auth.requireActivation && !auth.activated) {
      $("app-shell").classList.add("hidden");
      $("guest-lock-screen").classList.remove("hidden");
      setTimeout(() => { try { $("guest-code-input").focus(); } catch (_) {} }, 160);
    } else {
      $("guest-lock-screen").classList.add("hidden");
      $("app-shell").classList.remove("hidden");
    }
  }

  function openSettingsModal() {
    $("set-wapi-key").value = state.weatherApiKey || "";
    $("set-vc-key").value = state.vcApiKey || "";
    renderSettingsLocationsList();
    $("modal-settings").classList.add("open");
  }
  function renderSettingsLocationsList() {
    $("settings-saved-locs").innerHTML = state.savedLocations.map((sl, idx) => `
      <div class="settings-loc-row">
        <div style="min-width:0; flex:1;"><div style="font-size:13.5px; font-weight:800;">${escapeHtml(sl.name)}</div><div style="font-size:12px; color:var(--text-sub);" class="mono">${Number(sl.lat).toFixed(3)}, ${Number(sl.lon).toFixed(3)}</div></div>
        ${state.savedLocations.length > 1 ? `<button type="button" class="mini-del-btn" data-del-saved-loc="${idx}">Xóa</button>` : `<span style="font-size:12px; color:var(--text-sub); font-weight:700;">Mặc định</span>`}
      </div>
    `).join("");
  }
  function switchTab(tabId) {
    if (activeTab === tabId) return;
    const goingRight = tabId === "tab-thoi-tiet";
    activeTab = tabId;
    $("bottom-nav-capsule").classList.toggle("at-second", goingRight);
    document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.tab === tabId));
    document.querySelectorAll(".tab-content").forEach(el => {
      el.classList.remove("active", "enter-right", "enter-left");
      if (el.id === tabId) el.classList.add("active", goingRight ? "enter-right" : "enter-left");
    });
    const sc = $("main-scroll"); if (sc) sc.scrollTop = 0;
  }
  function updateThemeButton() { $("btn-toggle-theme").textContent = state.theme === "dark" ? "☀" : "☾"; }

  global.__onNativeInsets = function (topDp, bottomDp, imeVisible, leftDp, rightDp) {
    const root = document.documentElement;
    root.style.setProperty("--safe-top", Math.max(0, Number(topDp) || 0) + "px");
    root.style.setProperty("--safe-bottom", Math.max(0, Number(bottomDp) || 0) + "px");
    root.style.setProperty("--safe-left", Math.max(0, Number(leftDp) || 0) + "px");
    root.style.setProperty("--safe-right", Math.max(0, Number(rightDp) || 0) + "px");
    document.body.classList.toggle("ime-open", !!imeVisible);
  };
  global.__onAppLifecycle = function (phase) {
    if (phase === "resume" && !$("app-shell").classList.contains("hidden")) {
      silentDeviceCheckIn(false);
    }
  };
  global.__onApkUpdateEvent = function (payload) {
    if (!payload) return;
    const box = $("apk-update-status"), btn = $("btn-pick-apk-update");
    if (btn) btn.disabled = (payload.status === "CHECKING");
    if (!box) return;
    if (payload.status === "CANCELLED") { box.classList.add("hidden"); return; }
    box.classList.remove("hidden", "ok", "err", "warn");
    if (payload.status === "LAUNCHED") { box.classList.add("ok"); NativeBridge.haptic("success"); }
    else if (payload.status === "ERROR") { box.classList.add("err"); NativeBridge.haptic("error"); }
    else { box.classList.add("warn"); }
    box.textContent = payload.message || "";
  };
  global.__handleAndroidBack = function () {
    if ($("modal-settings").classList.contains("open")) { $("modal-settings").classList.remove("open"); return "handled"; }
    if (activeTab !== "tab-thong-gio") { switchTab("tab-thong-gio"); return "handled"; }
    return "exit";
  };

  function bindEvents() {
    document.querySelectorAll(".nav-btn").forEach(btn => btn.addEventListener("click", () => { NativeBridge.haptic("light"); switchTab(btn.dataset.tab); }));

    let swX = 0, swY = 0, swBlocked = false;
    const scrollEl = $("main-scroll");
    scrollEl.addEventListener("touchstart", e => {
      if (e.touches.length !== 1) { swBlocked = true; return; }
      swBlocked = !!(e.target && e.target.closest && e.target.closest(".hour-strip, .h-strip, input, select, button"));
      swX = e.touches[0].clientX; swY = e.touches[0].clientY;
    }, { passive: true });
    scrollEl.addEventListener("touchend", e => {
      if (swBlocked || e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - swX, dy = e.changedTouches[0].clientY - swY;
      if (Math.abs(dx) > 68 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        if (dx < 0 && activeTab === "tab-thong-gio") { NativeBridge.haptic("light"); switchTab("tab-thoi-tiet"); }
        else if (dx > 0 && activeTab === "tab-thoi-tiet") { NativeBridge.haptic("light"); switchTab("tab-thong-gio"); }
      }
    }, { passive: true });

    $("btn-vent-loc-link").addEventListener("click", () => { NativeBridge.haptic("light"); switchTab("tab-thoi-tiet"); });
    $("btn-toggle-theme").addEventListener("click", () => { state.theme = state.theme === "dark" ? "light" : "dark"; NativeBridge.applyTheme(state.theme); updateThemeButton(); NativeBridge.haptic("light"); saveState(); });
    $("btn-recheck-remote").addEventListener("click", () => { NativeBridge.haptic("light"); silentDeviceCheckIn(true); });

    $("btn-open-settings").addEventListener("click", () => { NativeBridge.haptic("light"); openSettingsModal(); });
    $("btn-pick-apk-update").addEventListener("click", () => {
      NativeBridge.haptic("light");
      if (!NativeBridge.pickApkForUpdate()) {
        showSnackbar("Tính năng cập nhật bằng file .apk chỉ hoạt động trên máy Android.", "warn");
      }
    });
    $("btn-copy-vent-result").addEventListener("click", () => {
      if (!lastVentSummaryText) return;
      NativeBridge.copyText(lastVentSummaryText); NativeBridge.haptic("success");
      showSnackbar("Đã sao chép kết quả thông gió!", "ok");
    });
    $("btn-save-settings").addEventListener("click", () => { state.weatherApiKey = $("set-wapi-key").value.trim(); state.vcApiKey = $("set-vc-key").value.trim(); saveState(); $("modal-settings").classList.remove("open"); NativeBridge.haptic("success"); showSnackbar("Đã lưu cài đặt!", "ok"); });
    $("btn-clear-weather-cache").addEventListener("click", () => { weatherCache = {}; todayHours24 = null; saveWeatherCache(); NativeBridge.haptic("light"); showSnackbar("Đã xóa bộ nhớ đệm thời tiết."); });
    $("settings-saved-locs").addEventListener("click", e => {
      const btn = e.target.closest("[data-del-saved-loc]"); if (!btn || state.savedLocations.length <= 1) return;
      state.savedLocations.splice(parseInt(btn.dataset.delSavedLoc, 10), 1); saveState(); renderLocationUI(); renderSettingsLocationsList(); showSnackbar("Đã xóa địa điểm.");
    });
    document.querySelectorAll("[data-close-modal='modal-settings']").forEach(b => b.addEventListener("click", () => $("modal-settings").classList.remove("open")));
    $("modal-settings").addEventListener("click", e => { if (e.target === $("modal-settings")) $("modal-settings").classList.remove("open"); });

    const handleVerifyGuest = async () => {
      const code = $("guest-code-input").value.trim();
      const errEl = $("guest-lock-error"), btn = $("btn-verify-guest");
      if (!code) { errEl.textContent = "Vui lòng nhập mã kích hoạt từ máy gốc."; return; }

      btn.disabled = true; btn.textContent = "ĐANG KIỂM TRA...";
      errEl.textContent = "";
      try {
        // 1. Check permanent Multi-Use Code first (works offline & online)
        const multiRes = NativeBridge.checkMultiCodeOnly(code);
        if (multiRes && multiRes.lockedOut) {
          NativeBridge.haptic("error"); errEl.textContent = multiRes.error || "Tạm khóa do nhập sai nhiều lần.";
          return;
        }
        if (multiRes && multiRes.ok) {
          NativeBridge.haptic("success");
          $("guest-lock-screen").classList.add("hidden"); $("app-shell").classList.remove("hidden");
          silentDeviceCheckIn(false);
          return;
        }

        // 2. Try single-use 1-Time Code online via Apps Script (if DEVICE_API_URL configured)
        const info = NativeBridge.getDeviceInfo();
        const apiUrl = (info.deviceApiUrl || "").trim();
        const digits = code.replace(/[^0-9]/g, "");
        if (apiUrl && digits.length === 6) {
          try {
            const resp = await fetchWithTimeout(apiUrl, {
              method: "POST",
              headers: { "Content-Type": "text/plain;charset=utf-8" },
              body: JSON.stringify({
                action: "redeemOneTimeCode",
                code: digits,
                deviceId: info.deviceId,
                hwKey: info.hwKey || "",
                deviceModel: info.deviceModel,
                androidVersion: info.androidVersion,
                appVersion: info.appVersion
              })
            });
            if (resp.ok) {
              const data = await resp.json();
              if (data && data.status === "ok" && data.valid) {
                NativeBridge.markActivatedRemote(data.source || "qr_1lan");
                NativeBridge.haptic("success");
                $("guest-lock-screen").classList.add("hidden"); $("app-shell").classList.remove("hidden");
                return;
              }
              if (data && (data.reason === "ALREADY_USED" || data.reason === "EXPIRED")) {
                NativeBridge.haptic("error");
                errEl.textContent = data.message || "Mã 1 lần này đã được sử dụng hoặc hết hạn.";
                $("guest-code-input").select();
                return;
              }
            }
          } catch (_) {
            // Network unavailable -> fallback to offline rolling code check below
          }
        }

        // 3. Fallback: offline rolling 1-time code verification (with brute-force guard)
        const res = NativeBridge.verifyActivationCode(code);
        if (res && res.ok) {
          NativeBridge.haptic("success");
          $("guest-lock-screen").classList.add("hidden"); $("app-shell").classList.remove("hidden");
          silentDeviceCheckIn(false);
        } else {
          NativeBridge.haptic("error");
          errEl.textContent = res?.error || "Mã kích hoạt không đúng hoặc đã hết hạn.";
          $("guest-code-input").select();
        }
      } finally {
        btn.disabled = false; btn.textContent = "XÁC NHẬN MỞ KHÓA";
      }
    };
    $("btn-verify-guest").addEventListener("click", handleVerifyGuest);
    $("guest-code-input").addEventListener("keydown", e => { if (e.key === "Enter") handleVerifyGuest(); });

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !$("app-shell").classList.contains("hidden")) {
        silentDeviceCheckIn(false);
      }
    });

    ["nt", "dt", "nn", "dn"].forEach((id, idx, arr) => {
      const el = $(id);
      el.addEventListener("click", () => el.select());
      el.addEventListener("input", markVentResultStale);
      el.addEventListener("keydown", e => { if (e.key === "Enter") { if (idx < arr.length - 1) { $(arr[idx + 1]).focus(); $(arr[idx + 1]).select(); } else { el.blur(); runVentilation(true); } } });
    });
    $("btnTinh").addEventListener("click", () => runVentilation(true));
    $("btn-pull-outside").addEventListener("click", async () => {
      const btn = $("btn-pull-outside"); btn.disabled = true; btn.textContent = "⏳ Đang lấy...";
      try {
        const w = await fetchWeather({ date: getLocalDateStr(), hour: "current", silent: true });
        if (w) { $("nn").value = String(Number(w.temp).toFixed(1).replace(/\.0$/, "")); $("dn").value = String(Math.round(w.hum)); runVentilation(true); showSnackbar(`Ngoài nhà (${w.locName.split(",")[0]}): ${w.temp}°C · ${w.hum}%`, "ok"); }
      } finally { btn.disabled = false; btn.textContent = "🌤️ Lấy ngoài nhà"; }
    });
    $("vent-best-hours-bar").addEventListener("click", () => { bestHoursExpanded = !bestHoursExpanded; NativeBridge.haptic("light"); $("vent-24h-inline").classList.toggle("hidden", !bestHoursExpanded); $("vent-best-hours-arrow").textContent = bestHoursExpanded ? "▴" : "▾"; });
    $("vent-24h-strip").addEventListener("click", e => {
      const btn = e.target.closest("[data-apply-vent-h]"); if (!btn || !todayHours24) return;
      const h = parseInt(btn.dataset.applyVentH, 10), slot = todayHours24[h]; if (!slot) return;
      $("nn").value = String(Number(slot.temp).toFixed(1).replace(/\.0$/, "")); $("dn").value = String(Math.round(slot.hum));
      runVentilation(false); showSnackbar(`Thử khung ${String(h).padStart(2, "0")}:00 (${slot.temp}°C · ${slot.hum}%)`);
    });
    $("btn-toggle-history").addEventListener("click", () => { historyOpen = !historyOpen; NativeBridge.haptic("light"); renderHistory(); if (historyOpen) setTimeout(() => { try { $("history-card").scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (_) {} }, 60); });
    $("btn-clear-history").addEventListener("click", () => { if (!confirm("Xóa toàn bộ lịch sử tính thông gió?")) return; state.ventHistory = []; saveState(); renderHistory(); showSnackbar("Đã xóa lịch sử."); });
    $("history-card").addEventListener("click", e => {
      const row = e.target.closest("[data-restore-hist]"); if (!row) return;
      const item = state.ventHistory.find(h => h.id === row.dataset.restoreHist); if (!item) return;
      $("nt").value = item.nt; $("dt").value = item.dt; $("nn").value = item.nn; $("dn").value = item.dn;
      runVentilation(false); $("main-scroll").scrollTo({ top: 0, behavior: "smooth" });
    });

    $("weather-source").addEventListener("change", e => { state.weatherSource = e.target.value; saveState(); });
    $("btn-fetch-weather").addEventListener("click", () => fetchWeather());
    $("btn-push-to-vent").addEventListener("click", () => {
      if (!lastFetchedWeather) return;
      $("nn").value = String(Number(lastFetchedWeather.temp).toFixed(1).replace(/\.0$/, "")); $("dn").value = String(Math.round(lastFetchedWeather.hum));
      switchTab("tab-thong-gio"); runVentilation(true); showSnackbar("Đã đưa dữ liệu ngoài nhà sang Thông gió!", "ok");
    });
    $("w-24h-strip").addEventListener("click", e => {
      const c = e.target.closest("[data-pick-h]"); if (!c || !lastFetchedWeather) return;
      const h = parseInt(c.dataset.pickH, 10), slot = lastFetchedWeather.hours24?.[h]; if (!slot) return;
      lastFetchedWeather.hour = h; lastFetchedWeather.temp = slot.temp; lastFetchedWeather.hum = slot.hum;
      $("weather-hour").value = String(h); NativeBridge.haptic("light"); renderWeatherBox(true);
    });
    $("weather-location-search").addEventListener("input", e => {
      clearTimeout(searchTimer); const q = e.target.value;
      if (q.trim().length < 2) { $("location-suggestions").classList.add("hidden"); return; }
      searchTimer = setTimeout(() => searchLocationDual(q), 600);
    });
    $("location-suggestions").addEventListener("click", e => {
      const it = e.target.closest("[data-sugg-idx]"); if (!it) return;
      const picked = ($("location-suggestions")._results || [])[parseInt(it.dataset.suggIdx, 10)]; if (!picked) return;
      state.location = { name: picked.name, lat: picked.lat, lon: picked.lon }; $("weather-location-search").value = picked.name;
      $("location-suggestions").classList.add("hidden"); saveState(); renderLocationUI(); NativeBridge.haptic("light");
    });
    document.addEventListener("click", e => { const sugg = $("location-suggestions"); if (sugg && !e.target.closest("#loc-search-box")) sugg.classList.add("hidden"); });
    $("btn-gps-loc").addEventListener("click", async () => {
      const st = $("location-status"); st.textContent = "Đang định vị..."; st.style.color = "var(--warning)"; NativeBridge.haptic("light");
      const res = await NativeBridge.requestLocation();
      if (res && res.ok) {
        const niceName = await reverseGeocodeVN(res.lat, res.lon), label = niceName || `GPS (${res.lat.toFixed(2)}, ${res.lon.toFixed(2)})`;
        state.location = { name: label, lat: res.lat, lon: res.lon }; $("weather-location-search").value = "";
        saveState(); renderLocationUI(); st.textContent = `📍 ${label}`; st.style.color = "var(--success)"; NativeBridge.haptic("success");
      } else { st.textContent = "Chưa có GPS"; st.style.color = "var(--danger)"; NativeBridge.haptic("error"); showSnackbar(res?.error || "Vui lòng bật Định vị (GPS).", "err"); }
    });
    $("saved-locs-strip").addEventListener("click", e => {
      const chip = e.target.closest("[data-pick-saved]"); if (!chip) return;
      const sl = state.savedLocations[parseInt(chip.dataset.pickSaved, 10)]; if (!sl) return;
      state.location = { ...sl }; $("weather-location-search").value = ""; saveState(); renderLocationUI(); NativeBridge.haptic("light");
    });
    $("btn-save-loc").addEventListener("click", () => {
      const loc = state.location; if (isLocationSaved(loc)) { showSnackbar("Địa điểm này đã được lưu."); return; }
      const name = prompt("Đặt tên ngắn cho vị trí này:", loc.name.split(",")[0].trim()); if (!name || !name.trim()) return;
      state.savedLocations.push({ name: name.trim(), lat: loc.lat, lon: loc.lon }); state.location = { name: name.trim(), lat: loc.lat, lon: loc.lon };
      saveState(); renderLocationUI(); NativeBridge.haptic("success"); showSnackbar(`Đã lưu "${name.trim()}"`, "ok");
    });

    document.addEventListener("focusin", e => {
      const t = e.target; if (t && (t.tagName === "INPUT" || t.tagName === "SELECT")) setTimeout(() => { try { t.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (_) {} }, 120);
    });
    if (!NativeBridge.isNative() && window.visualViewport) {
      const syncVV = () => {
        const vv = window.visualViewport, root = document.documentElement;
        root.style.setProperty("--vv-h", Math.round(vv.height) + "px");
        root.style.setProperty("--vv-top", Math.round(vv.offsetTop) + "px");
        document.body.classList.toggle("ime-open", (window.innerHeight - vv.height) > 130);
      };
      window.visualViewport.addEventListener("resize", syncVV); window.visualViewport.addEventListener("scroll", syncVV); syncVV();
    }
  }

  function boot() {
    const insets = NativeBridge.getSafeInsets();
    if (insets) global.__onNativeInsets(insets.top, insets.bottom, insets.imeVisible, insets.left, insets.right);
    loadStorage(); NativeBridge.applyTheme(state.theme); updateThemeButton();
    enforceAccess();
    $("nt").value = state.lastInputs?.nt ?? "22"; $("dt").value = state.lastInputs?.dt ?? "73";
    $("nn").value = state.lastInputs?.nn ?? "28"; $("dn").value = state.lastInputs?.dn ?? "75";
    initWeatherOptions(); renderLocationUI(); renderHistory(); bindEvents();
    // Silent non-blocking check-in when online (never blocks offline usage unless previously revoked!)
    setTimeout(() => silentDeviceCheckIn(false), 900);
  }

  document.addEventListener("DOMContentLoaded", boot);
})(window);
