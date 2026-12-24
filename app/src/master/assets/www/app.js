(function (global) {
  "use strict";

  /* =========================================================================
     1. CONSTANTS & VERIFIED TABLES (Phụ lục 2 + 5 Fixes & Phụ lục 3 30/30)
     ========================================================================= */
  const BANG_DO_AM = [[3.11,3.17,3.22,3.27,3.32,3.37,3.43,3.48,3.53,3.58,3.63,3.68,3.74,3.79,3.84,3.94,4,4,4.05,4.1,4.15,4.2,4.25,4.31,4.36,4.41,4.46,4.52,4.57,4.62,4.67,4.72,4.77,4.83,4.88,4.93,4.65,5.04,5.09,5.14],[3.33,3.39,3.45,3.5,3.56,3.61,3.67,3.72,3.78,3.83,3.89,3.94,4,4.06,4.11,4.22,4.28,4.28,4.33,4.39,4.45,4.5,4.56,4.61,4.67,4.72,4.78,4.83,4.89,4.95,5,5.06,5.11,5.17,5.22,5.28,4.98,5.39,5.45,5.5],[3.57,3.63,3.69,3.75,3.81,3.86,3.92,3.98,4.04,4.1,4.16,4.22,4.28,4.34,4.4,4.52,4.58,4.58,4.64,4.7,4.76,4.82,4.87,4.93,4.99,5.05,5.11,5.17,5.23,5.29,5.35,5.41,5.47,5.53,5.59,5.65,5.34,5.77,5.83,5.89],[3.82,3.88,3.94,4.01,4.07,4.13,4.2,4.26,4.32,4.39,4.45,4.52,4.59,4.64,4.7,4.83,4.83,4.9,4.96,5.02,5.1,5.16,5.22,5.29,5.35,5.42,5.48,5.54,5.61,5.67,5.72,5.79,5.85,5.91,5.98,6.04,6.1,6.17,6.23,6.29],[4.08,4.14,4.21,4.21,4.35,4.42,4.49,4.55,4.62,4.69,4.76,4.82,4.89,4.96,5.03,5.1,5.16,5.23,5.3,5.37,5.44,5.5,5.57,5.64,5.71,5.78,5.84,5.91,5.98,6.05,6.12,6.18,6.25,6.32,6.39,6.46,6.52,6.59,6.66,6.73],[4.36,4.43,4.5,4.57,4.65,4.72,4.79,4.86,4.94,5.01,5.08,5.15,5.23,5.3,5.37,5.44,5.52,5.59,5.66,5.74,5.81,5.88,5.95,6.03,6.1,6.17,6.24,6.32,6.39,6.46,6.53,6.61,6.68,6.75,6.82,6.9,6.97,7.04,7.11,7.19],[4.65,4.73,4.8,4.88,4.96,5.04,5.11,5.19,5.27,5.35,5.42,5.5,5.58,5.66,5.73,5.81,5.89,5.97,6.04,6.12,6.2,6.28,6.35,6.43,6.51,6.59,6.67,6.74,6.82,6.9,6.97,7.05,7.13,7.21,7.28,7.36,7.44,7.52,7.59,7.67],[4.96,5.04,5.13,5.21,5.29,5.38,5.46,5.54,5.62,5.71,5.79,5.87,5.95,6.04,6.12,6.2,6.28,6.37,6.45,6.53,6.62,6.7,6.78,6.86,6.95,7.03,7.11,7.19,7.29,7.36,7.44,7.53,7.61,7.69,7.77,7.86,7.94,8.02,8.1,8.19],[5.29,5.38,5.47,5.56,5.64,5.73,5.82,5.91,6,6.09,6.17,6.26,6.35,6.45,6.53,6.61,6.7,6.79,6.88,6.97,7.06,7.14,7.29,7.32,7.41,7.5,7.59,7.67,7.76,7.85,7.94,8.05,8.13,8.2,8.29,8.38,8.47,8.56,8.64,8.73],[5.64,5.73,5.83,5.92,6.02,6.11,6.2,6.3,6.39,6.49,6.58,6.67,6.77,6.86,6.96,7.05,7.17,7.24,7.33,7.43,7.52,7.61,7.71,7.8,7.9,7.99,8.08,8.18,8.27,8.37,8.46,8.55,8.65,8.74,8.84,8.93,9.02,9.12,9.21,9.31],[6.01,6.11,6.21,6.31,6.41,6.51,6.61,6.71,6.81,6.91,7.01,7.11,7.21,7.31,7.41,7.51,7.61,7.71,7.81,7.91,8.01,8.11,8.21,8.31,8.41,8.51,8.61,8.71,8.81,8.91,9.01,9.11,9.21,9.31,9.41,9.51,9.61,9.71,9.81,9.91],[6.4,6.5,6.61,6.72,6.82,6.93,7.04,7.14,7.25,7.36,7.46,7.57,7.68,7.78,7.89,8,8.1,8.21,8.32,8.42,8.59,8.64,8.74,8.85,8.96,9.06,9.17,9.28,9.38,9.49,9.6,9.7,9.81,9.92,10.02,10.13,10.24,10.34,10.45,10.56],[6.81,6.92,7.03,7.15,7.26,7.38,7.49,7.6,7.72,7.83,7.94,8.06,8.17,8.28,8.4,8.51,8.62,8.74,8.85,8.96,9.08,9.19,9.3,9.42,9.53,9.64,9.76,9.87,9.98,10.1,10.21,10.33,10.44,10.55,10.67,10.78,10.89,11.01,11.12,11.23],[7.24,7.36,7.48,7.6,7.72,7.84,7.97,8.09,8.21,8.33,8.45,8.57,8.69,8.81,8.93,9.05,9.17,9.29,9.41,9.53,9.66,9.78,9.9,10.02,10.14,10.26,10.38,10.5,10.62,10.74,10.86,10.89,11.09,11.22,11.34,11.47,11.59,11.71,11.83,11.95],[7.7,7.83,7.95,8.08,8.21,8.34,8.47,8.6,8.72,8.85,8.98,9.11,9.24,9.37,9.49,9.62,9.75,9.88,10.01,10.14,10.26,10.39,10.52,10.65,10.78,10.91,11.06,11.16,11.29,11.42,11.55,11.68,11.8,11.93,12.06,12.19,12.32,12.45,12.57,12.7],[8.18,8.32,8.45,8.59,8.73,8.86,9,9.13,9.27,9.41,9.54,9.68,9.82,9.95,10.09,10.23,10.36,10.5,10.63,10.77,10.91,11.04,11.18,11.32,11.45,11.59,11.78,11.86,12,12.19,12.33,12.54,12.68,12.82,12.95,13.09,13.15,13.22,13.36,13.5],[8.69,8.83,8.98,9.12,9.27,9.41,9.56,9.7,9.85,9.99,10.14,10.28,10.43,10.57,10.72,10.86,11.01,11.15,11.29,11.44,11.58,11.73,11.87,12.02,12.16,12.31,12.45,12.6,12.74,12.95,13.03,13.18,13.32,13.47,13.61,13.76,13.9,14.05,14.19,14.34],[9.22,9.38,9.53,9.68,9.84,9.99,10.15,10.3,10.45,10.61,10.76,10.91,11.07,11.22,11.38,11.53,11.68,11.84,11.99,12.14,12.3,12.45,12.6,12.76,12.91,13.07,13.22,13.37,13.53,13.68,13.83,13.99,14.14,14.3,14.45,14.6,14.76,14.91,15.06,15.22],[9.79,9.95,10.11,10.27,10.44,10.6,10.76,10.93,11.09,11.25,11.42,11.58,11.74,11.91,12.07,12.23,12.4,12.56,12.73,12.88,13.05,13.21,13.37,13.54,13.7,13.86,14.03,14.19,14.35,14.52,14.68,14.84,15.01,15.17,15.33,15.49,15.66,15.82,15.98,16.15],[10.38,10.55,10.73,10.9,11.07,11.24,11.42,11.59,11.76,11.94,12.11,12.28,12.46,12.63,12.8,12.97,13.15,13.32,13.49,13.67,13.84,14.01,14.19,14.36,14.53,14.7,14.88,15.05,15.22,15.4,15.57,15.74,15.92,16.09,16.26,16.43,16.61,16.78,16.95,17.13],[11,11.19,11.37,11.55,11.74,11.92,12.1,12.29,12.47,12.67,12.84,13.12,13.2,13.39,13.57,13.75,13.94,14.12,14.3,14.49,14.67,14.85,15.09,15.22,15.4,15.59,15.77,15.95,16.14,16.32,16.5,16.71,16.87,17.05,17.24,17.42,17.6,17.79,17.97,18.15],[11.66,11.85,12.05,12.24,12.43,12.63,12.82,13.02,13.21,13.41,13.6,13.79,14.02,14.18,14.38,14.57,14.77,14.96,15.15,15.35,15.54,15.74,15.93,16.13,16.32,16.51,16.71,16.9,17.1,17.29,17.49,17.68,17.87,18.07,18.26,18.46,18.65,18.85,19.04,19.23],[12.35,12.55,12.76,12.96,13.17,13.37,13.58,13.79,13.99,14.2,14.4,14.61,14.89,15.02,15.23,15.43,15.64,15.84,16.06,16.26,16.46,16.67,16.85,17.68,17.28,17.4,17.7,17.9,18.11,18.31,18.52,18.72,18.93,19.14,19.34,19.55,19.75,19.96,20.17,20.37],[13.07,13.29,13.5,13.72,13.94,14.16,14.38,14.59,14.81,15.13,15.25,15.46,15.68,15.9,16.12,16.34,16.55,16.77,16.99,17.21,17.43,17.64,17.86,18.03,18.3,18.51,18.73,18.95,19.17,19.39,19.6,19.83,20.04,20.26,20.48,20.64,20.91,21.13,21.35,21.56],[13.83,14.06,14.29,14.52,14.75,14.98,15.21,15.44,15.67,15.9,16.13,16.36,16.59,16.82,17.06,17.29,17.52,17.75,17.98,18.21,18.44,18.67,18.9,19.13,19.36,19.59,19.82,20.05,20.28,20.51,20.74,20.97,21.2,21.45,21.67,21.89,22.13,22.36,22.59,22.82],[14.63,14.87,15.11,15.36,15.6,15.84,16.09,16.33,16.58,16.82,17.06,17.31,17.55,17.79,18.04,18.28,18.53,18.77,19.01,19.26,19.5,19.75,19.99,20.23,20.48,20.72,20.96,21.21,21.45,21.7,21.94,22.18,22.43,22.67,22.91,23.16,23.4,23.65,23.89,24.13],[15.46,15.72,15.98,16.23,16.49,16.75,17.01,17.27,17.52,17.78,18.04,18.3,18.55,18.81,19.07,19.33,19.58,19.84,20.1,20.36,20.62,20.87,21.13,21.39,21.65,21.9,22.16,22.42,22.68,22.94,23.19,23.45,23.71,23.97,24.2,24.49,24.74,25,25.25,25.51],[16.34,16.61,16.88,17.16,17.43,17.7,17.97,18.25,18.52,18.79,19.06,19.34,19.61,19.88,20.15,20.42,20.7,20.97,21.24,21.51,21.79,22.06,22.33,22.6,22.87,23.15,23.42,23.69,23.96,24.24,24.51,24.78,25.05,25.33,25.4,25.87,26.14,26.42,26.69,26.96],[17.26,17.55,17.83,18.12,18.41,18.7,18.98,19.27,19.56,19.85,20.13,20.42,20.71,21,21.29,21.57,22.08,22.15,22.44,22.72,23.01,23.3,23.59,23.87,24.16,24.45,24.74,25.02,25.31,25.61,25.89,26.18,26.46,26.75,27.01,27.33,27.59,27.9,28.19,28.48],[18.22,18.53,18.83,19.13,19.44,19.74,20.04,20.35,20.65,20.91,21.26,21.56,21.87,22.17,22.47,23.08,23.22,23.38,23.69,23.99,24.3,24.56,24.96,25.21,25.51,25.81,26.12,26.42,26.73,27.03,27.33,27.64,27.94,28.24,28.55,28.85,29.16,29.46,29.79,30.07],[19.23,19.55,19.87,20.19,20.51,20.83,21.15,21.47,21.79,22.03,22.44,22.76,23.08,23.4,23.72,24.36,24.48,24.68,25.1,25.32,25.64,25.96,26.28,26.61,26.92,27.24,27.56,27.88,28.2,28.53,28.85,29.17,29.49,29.81,30.13,30.45,30.77,31.09,31.41,31.73],[20.29,20.62,20.96,21.3,21.64,21.98,22.31,22.65,22.99,23.32,23.67,24.01,24.34,24.68,25.02,25.37,25.73,26.03,26.37,26.71,27.05,27.39,27.72,28.06,28.4,28.74,29.08,29.42,29.75,30.09,30.43,30.77,31.31,31.44,31.78,32.12,32.46,32.8,33.13,33.47],[21.39,21.75,22.1,22.46,22.82,23.18,23.53,23.83,24.25,24.61,24.96,25.31,25.67,26.03,26.38,26.75,27.1,27.45,27.81,28.17,28.51,28.88,29.26,29.59,29.95,30.31,30.66,31.02,31.38,31.73,32.09,32.45,32.8,33.16,33.52,33.87,34.23,34.59,34.94,35.3],[22.55,22.92,23.3,23.68,24.05,24.43,24.81,25.18,25.56,25.93,26.31,26.68,27.06,27.43,27.81,28.16,28.56,28.94,29.31,29.69,30.07,30.44,30.85,31.19,31.57,31.94,32.32,32.76,33.07,33.45,33.82,34.2,34.57,34.65,35.33,35.7,36.08,36.45,36.83,37.21]];
  const DEW_TABLE_B = [5.18,5.55,5.94,6.33,6.8,7.27,7.74,8.28,8.82,9.41,10.01,10.66,11.45,12.11,12.83,13.64,14.49,15.4,16.32,17.31,18.33,19.43,20.57,21.75,23.02,24.35,25.76,27.2,28.78,30.37];

  const DEFAULT_WEATHERAPI_KEY = "b8bb28c7f1fe4d6e97142012262203";
  const DEFAULT_VC_KEY = "KJ558S6G2GG56PV24J72F35B9";
  const DEFAULT_FINANCE_API_URL = "https://script.google.com/macros/s/AKfycbyLfttV1loLe82Dehpr4JNcajsXtiyNjNEikZ44N-qPTp1HlObSgRimomb0EjqBscjfhQ/exec";
  const DEFAULT_LOCATION = { name: "Vân Nham", lat: 21.52, lon: 106.31 };

  const STORAGE_KEY = "QLT_MASTER_V5_STATE";
  const CACHE_KEY = "QLT_MASTER_V5_WCACHE";

  const DASH_DATA = {
    "tab-thong-gio":   { icon: "💨", title: "Thông gió",  fullTitle: "Thông Gió" },
    "tab-chia-gio":    { icon: "⏰", title: "Chia giờ",   fullTitle: "Chia Giờ" },
    "tab-thoi-tiet":   { icon: "🌤️", title: "Thời tiết",  fullTitle: "Thời Tiết" },
    "tab-danh-muc":    { icon: "📋", title: "Danh mục",   fullTitle: "Danh Mục" },
    "tab-tai-chinh":   { icon: "💰", title: "Tài chính",  fullTitle: "Tài Chính" },
    "tab-cai-dat":     { icon: "⚙️", title: "Cài đặt",    fullTitle: "Cài Đặt" }
  };
  const DEFAULT_TAB_ORDER = ["tab-thong-gio", "tab-chia-gio", "tab-thoi-tiet", "tab-danh-muc", "tab-tai-chinh", "tab-cai-dat"];

  /* =========================================================================
     2. NATIVE ANDROID BRIDGE + WEB PREVIEW FALLBACK
     ========================================================================= */
  const pendingLocReqs = new Map();
  const pendingBioReqs = new Map();
  let previewCodeSlot = 0;

  global.__onNativeLocationResult = function (requestId, payload) {
    const r = pendingLocReqs.get(requestId);
    if (r) { pendingLocReqs.delete(requestId); r(payload); }
  };
  global.__onBiometricResult = function (requestId, payload) {
    const r = pendingBioReqs.get(requestId);
    if (r) { pendingBioReqs.delete(requestId); r(payload); }
  };

  function previewHashCode(bucket, slot) {
    let h = 2166136261;
    const str = `QLT_V5_PREVIEW|${bucket}|${slot}`;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return String(Math.abs(h) % 1000000).padStart(6, "0");
  }

  function makePreviewQrSvg(line1, line2) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#fff"/><rect x="14" y="14" width="50" height="50" fill="none" stroke="#000" stroke-width="8"/><rect x="28" y="28" width="22" height="22" fill="#000"/><rect x="136" y="14" width="50" height="50" fill="none" stroke="#000" stroke-width="8"/><rect x="150" y="28" width="22" height="22" fill="#000"/><rect x="14" y="136" width="50" height="50" fill="none" stroke="#000" stroke-width="8"/><rect x="28" y="150" width="22" height="22" fill="#000"/><text x="100" y="106" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#007AFF">${line1}</text><text x="100" y="125" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#16A34A">${line2}</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  const NativeBridge = {
    isNative() {
      try { return !!(global.AndroidBridge && typeof global.AndroidBridge.isNativeApp === "function" && global.AndroidBridge.isNativeApp()); }
      catch (_) { return false; }
    },
    getAppBuildInfo() {
      if (NativeBridge.isNative() && typeof global.AndroidBridge.getAppBuildInfoJson === "function") {
        try { return JSON.parse(global.AndroidBridge.getAppBuildInfoJson()); } catch (_) {}
      }
      return { versionName: "5.7.0", versionCode: 14, packageName: "com.quanlytai.master", isMaster: true };
    },
    pickApkForUpdate() {
      if (NativeBridge.isNative() && typeof global.AndroidBridge.pickApkForUpdate === "function") {
        global.AndroidBridge.pickApkForUpdate();
        return true;
      }
      return false;
    },
    shareTextFile(fileName, content, mimeType = "application/json") {
      if (NativeBridge.isNative() && typeof global.AndroidBridge.shareTextFile === "function") {
        try { return !!global.AndroidBridge.shareTextFile(fileName, content, mimeType); } catch (_) { return false; }
      }
      return false;
    },
    shareBase64Image(dataUri, fileName) {
      if (NativeBridge.isNative() && typeof global.AndroidBridge.shareBase64Image === "function") {
        try { return !!global.AndroidBridge.shareBase64Image(dataUri, fileName); } catch (_) { return false; }
      }
      return false;
    },
    getDeviceInfo() {
      if (NativeBridge.isNative()) { try { return JSON.parse(global.AndroidBridge.getDeviceInfoJson()); } catch (_) {} }
      return { deviceId: "MASTER_PRE", deviceModel: "Master Preview", androidVersion: "Web", appVersion: "5.0.0", source: "master", deviceApiUrl: "", adminToken: "TG97_ADMIN_2026" };
    },
    getSafeInsets() {
      if (NativeBridge.isNative() && typeof global.AndroidBridge.getSafeInsetsJson === "function") {
        try { return JSON.parse(global.AndroidBridge.getSafeInsetsJson()); } catch (_) {}
      }
      return null;
    },
    canUseBiometric() {
      if (NativeBridge.isNative()) { try { return !!global.AndroidBridge.canUseBiometric(); } catch (_) { return false; } }
      return false;
    },
    authenticateBiometric() {
      if (!NativeBridge.isNative()) return Promise.resolve({ ok: false, error: "Chỉ hỗ trợ trên máy Android." });
      const reqId = "bio_" + Date.now().toString(36);
      return new Promise(resolve => {
        pendingBioReqs.set(reqId, resolve);
        global.AndroidBridge.authenticateBiometric(reqId);
      });
    },
    saveBase64Image(dataUri, fileName, subFolder = "QuanLyTai") {
      if (NativeBridge.isNative()) {
        try { return !!global.AndroidBridge.saveBase64ImageToGallery(dataUri, fileName, subFolder); } catch (_) { return false; }
      }
      const a = document.createElement("a"); a.download = fileName; a.href = dataUri; document.body.appendChild(a); a.click(); a.remove();
      return true;
    },
    saveTextFile(fileName, content, mimeType = "application/json") {
      if (NativeBridge.isNative()) {
        try { return !!global.AndroidBridge.saveTextFileToDownloads(fileName, content, mimeType); } catch (_) { return false; }
      }
      const a = document.createElement("a"); a.download = fileName; a.href = "data:application/json;charset=utf-8," + encodeURIComponent(content); document.body.appendChild(a); a.click(); a.remove();
      return true;
    },
    copyText(text) {
      if (NativeBridge.isNative()) { try { return !!global.AndroidBridge.copyToClipboard(text); } catch (_) {} }
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).catch(() => {}); return true; }
      return false;
    },
    startOneTimeQrServer() {
      if (NativeBridge.isNative()) {
        try { return JSON.parse(global.AndroidBridge.startOneTimeQrServer()); }
        catch (_) { return { ok: false, error: "Không mở được máy chủ phát 1 lần." }; }
      }
      previewCodeSlot = (previewCodeSlot + 1) % 20;
      const nowMs = Date.now(), bucket = Math.floor(nowMs / 1800000);
      return {
        ok: true, ip: "192.168.43.1", sizeMb: "3.5 MB",
        url: "http://192.168.43.1:45821/dl/demo1234/ThongGio-CaiDat.apk",
        code: previewHashCode(bucket, previewCodeSlot),
        secondsLeft: 1800,
        qrDataUri: makePreviewQrSvg("QR 1 LẦN LAN", "App: Thông gió")
      };
    },
    stopOneTimeQrServer() {
      if (NativeBridge.isNative()) { try { global.AndroidBridge.stopOneTimeQrServer(); } catch (_) {} }
    },
    getDefaultGuestDownloadUrl() {
      if (NativeBridge.isNative()) {
        try { return String(global.AndroidBridge.getDefaultGuestDownloadUrl() || ""); } catch (_) {}
      }
      return "https://github.com/giaosuto12345/ThongGio-ThoiTiet/releases/latest/download/ThongGio-CaiDat.apk";
    },
    generateQrDataUri(content) {
      if (NativeBridge.isNative()) {
        try { return String(global.AndroidBridge.generateQrDataUri(String(content || "")) || ""); } catch (_) {}
      }
      return makePreviewQrSvg("QR 1 LẦN", "4G / Wi-Fi");
    },
    getMultiQrBundle(customUrl, rotateTemp = false) {
      if (NativeBridge.isNative()) {
        try { const raw = global.AndroidBridge.getMultiQrBundle(customUrl || "", !!rotateTemp); return raw ? JSON.parse(raw) : null; }
        catch (_) { return null; }
      }
      if (rotateTemp) previewCodeSlot = (previewCodeSlot + 1) % 20;
      const nowMs = Date.now(), bucket = Math.floor(nowMs / 1800000);
      return {
        ok: true,
        url: (customUrl || "").trim() || "https://github.com/giaosuto12345/ThongGio-ThoiTiet/releases/latest/download/ThongGio-CaiDat.apk",
        qrDataUri: makePreviewQrSvg("QR NHIỀU LẦN", "App: Thông gió"),
        multiCode: "886897",
        tempCode: previewHashCode(bucket, previewCodeSlot),
        slotNumber: previewCodeSlot + 1,
        secondsLeft: Math.max(1, Math.floor((1800000 - (nowMs % 1800000)) / 1000))
      };
    },
    saveMultiQrToGallery(customUrl) {
      if (NativeBridge.isNative()) { try { return !!global.AndroidBridge.saveMultiQrToGallery(customUrl || ""); } catch (_) { return false; } }
      return false;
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
        return new Promise(resolve => { pendingLocReqs.set(reqId, resolve); global.AndroidBridge.requestLocation(reqId); });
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

  /* =========================================================================
     3. GLOBAL STATE & HELPERS
     ========================================================================= */
  function createDefaultState() {
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    return {
      schemaVersion: 2,
      theme: prefersDark ? "dark" : "light",
      weatherSource: "weatherapi",
      customQrUrl: "",
      weatherApiKey: "",
      vcApiKey: "",
      deviceApiUrlOverride: "",
      deviceAdminTokenOverride: "",
      location: { ...DEFAULT_LOCATION },
      savedLocations: [{ ...DEFAULT_LOCATION }],
      lastInputs: { nt: "22", dt: "73", nn: "28", dn: "75" },
      ventHistory: [],
      lanIssueLog: [],
      cachedDevices: null,
      excelSearchMode: "and"
    };
  }

  let state = createDefaultState();
  let weatherCache = {};
  let activeTab = "tab-home";
  let lastFetchedWeather = null;
  let todayHours24 = null;
  let bestHoursExpanded = false;
  let historyOpen = false;
  let hasCalculatedOnce = false;
  let searchTimer = null;
  let snackbarTimer = null;
  const numAnimFrames = new Map();

  // Schedule state
  let schedClickCount = 0;
  let schedClickTimer = null;

  // Excel state
  let excelData = [];
  let excelConfig = { fontSize: 14, cot: {} };
  let excelFilteredCache = [];
  let excelSearchIndex = [];
  let excelActiveTokens = [];
  let excelSearchMode = "and";
  let excelPageLimit = 300;
  let excelSearchTimer = null;
  let lastVentSummaryText = "";

  // Finance state
  let finRawData = { listCaNhan: [], listChiChung: [], tongNo: [] };
  let finChartInstance = null;
  let finDebtHidden = true;
  let finTrueDebtValue = "0K";
  let finInputTab = "cn";

  // QR & Device Manager state
  let qmSubTab = "onetime"; // "onetime" | "multi" | "devices"
  let otMode = "auto";      // "auto" (online if API set, else lan) | "lan"
  let activeOtSession = null; // { mode, url, token, code, secondsLeft, dlStatus, codeStatus }
  let otTimerInterval = null;
  let otPollInterval = null;
  let multiBundle = null;
  let multiCodeRevealed = true;
  let remoteDevices = [];
  let devicesLoadedOnce = false;
  let activeDetailDeviceId = null;
  let devFilterStatus = "all";
  let devSearchQuery = "";

  function $(id) { return document.getElementById(id); }
  async function fetchWithTimeout(url, options = {}, timeoutMs = 11000) {
    if (typeof AbortController === "undefined") return fetch(url, options);
    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), timeoutMs);
    try { return await fetch(url, { ...options, signal: ctrl.signal }); }
    finally { clearTimeout(tid); }
  }
  function escapeHtml(str) {
    return String(str == null ? "" : str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function stripAccents(str) {
    return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  }
  function getLocalDateStr(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function fmtDateVN(dateStr) {
    if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr || "";
    const [y, m, d] = dateStr.split("-");
    return `${d}/${m}/${y}`;
  }
  function formatMoney(num) {
    if (!num && num !== 0) return "0K";
    return Number(Math.round(num)).toLocaleString("vi-VN") + "K";
  }
  function parseDateVN_Finance(dateStr) {
    if (!dateStr || typeof dateStr !== "string") return 0;
    const p = dateStr.split("/");
    if (p.length === 3) return new Date(p[2], p[1] - 1, p[0]).getTime();
    return 0;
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
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fmt = v => { let s = v.toFixed(decimals); if (trimZero) s = s.replace(/\.0+$/, ""); return s + suffix; };
    const prev = parseFloat(el.dataset.numVal); el.dataset.numVal = String(targetVal);
    if (reduced || !Number.isFinite(prev) || Math.abs(prev - targetVal) < 0.001) { el.textContent = fmt(targetVal); return; }
    const t0 = performance.now(), dur = 250;
    const step = now => {
      const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(prev + (targetVal - prev) * e);
      if (p < 1) numAnimFrames.set(el, requestAnimationFrame(step));
      else { el.textContent = fmt(targetVal); numAnimFrames.delete(el); }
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
        if (!Array.isArray(state.lanIssueLog)) state.lanIssueLog = [];
        if (Array.isArray(state.cachedDevices)) { remoteDevices = state.cachedDevices; devicesLoadedOnce = true; }
        excelSearchMode = (state.excelSearchMode === "or") ? "or" : "and";
      }
    } catch (_) {}
    try { const rawC = localStorage.getItem(CACHE_KEY); if (rawC) weatherCache = JSON.parse(rawC) || {}; } catch (_) { weatherCache = {}; }
    if (!localStorage.getItem("gasWebAppUrl")) localStorage.setItem("gasWebAppUrl", DEFAULT_FINANCE_API_URL);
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

  /* =========================================================================
     4. MASTER LOCK SCREEN (ANDROID BIOMETRIC + PIN)
     ========================================================================= */
  async function initMasterLock() {
    const lockEnabled = localStorage.getItem("isAppLocked") === "true"; // Default off for instant first launch; user can enable in Cài đặt
    if (!lockEnabled || sessionStorage.getItem("masterUnlocked") === "true") {
      unlockMasterSuccess();
      return;
    }
    $("app-shell").classList.add("hidden");
    $("master-lock-screen").classList.remove("hidden");
    const bioEnabled = localStorage.getItem("useBiometric") !== "false" && NativeBridge.canUseBiometric();
    $("btn-biometric-unlock").classList.toggle("hidden", !bioEnabled);
    if (bioEnabled) {
      const r = await NativeBridge.authenticateBiometric();
      if (r && r.ok) unlockMasterSuccess();
    }
  }

  function unlockMasterSuccess() {
    sessionStorage.setItem("masterUnlocked", "true");
    $("master-lock-screen").classList.add("hidden");
    $("app-shell").classList.remove("hidden");
    bootModulesAfterUnlock();
  }

  /* =========================================================================
     5. DASHBOARD & NAVIGATION
     ========================================================================= */
  function getMainTabOrder() {
    try {
      const saved = localStorage.getItem("mainTabOrder");
      if (saved) {
        let arr = JSON.parse(saved).filter(id => DASH_DATA[id]);
        DEFAULT_TAB_ORDER.forEach(id => { if (!arr.includes(id)) arr.push(id); });
        if (arr.length !== JSON.parse(saved).length) localStorage.setItem("mainTabOrder", JSON.stringify(arr));
        return arr;
      }
    } catch (_) {}
    return [...DEFAULT_TAB_ORDER];
  }

  function renderNavAndDashboard() {
    const order = getMainTabOrder();
    const tabBar = $("main-tab-container");
    const grid = $("dashboard-grid");

    tabBar.innerHTML = order.map(id => `
      <button type="button" class="dock-tab-btn ${activeTab === id ? "active" : ""}" id="nav-${id}" data-tab="${id}">
        <span class="dock-ico">${DASH_DATA[id].icon}</span>
        <span>${DASH_DATA[id].title}</span>
      </button>
    `).join("");

    grid.innerHTML = order.map(id => `
      <div class="dash-card" data-tab="${id}">
        <div class="dash-card-icon">${DASH_DATA[id].icon}</div>
        <div class="dash-card-title">${DASH_DATA[id].title}</div>
      </div>
    `).join("");
  }

  function updateHomeQuickWidgets() {
    const ventEl = $("home-quick-vent-val");
    if (ventEl) {
      const nt = parseFloat(String($("nt").value || "").replace(",", "."));
      const dt = parseFloat(String($("dt").value || "").replace(",", "."));
      if (lastFetchedWeather && Number.isFinite(nt) && Number.isFinite(dt)) {
        const ev = evaluateVentilation(nt, dt, lastFetchedWeather.temp, lastFetchedWeather.hum);
        ventEl.textContent = ev.canVent ? "✓ Đạt ĐK thông gió" : "✕ Không thông gió";
        ventEl.style.color = ev.canVent ? "var(--success)" : "var(--danger)";
      } else {
        ventEl.textContent = "Chạm để tính ngay";
        ventEl.style.color = "var(--text-main)";
      }
    }
    const schedEl = $("home-quick-sched-val");
    if (schedEl) {
      const nTxt = $("sum-nha")?.textContent || "3 Nhà";
      const sTxt = ($("sum-sang")?.textContent || "06:45 - 11:15").split("-")[0].trim();
      schedEl.textContent = `${nTxt} · Sáng ${sTxt}`;
    }
  }

  function switchTab(tabId) {
    if (activeTab === tabId) return;
    closeQrManagerModal();

    activeTab = tabId;
    document.querySelectorAll(".tab-content").forEach(el => {
      el.classList.remove("active", "enter-right", "enter-left");
      if (el.id === tabId) el.classList.add("active", "enter-right");
    });

    $("nav-tab-home").classList.toggle("active", tabId === "tab-home");
    document.querySelectorAll(".dock-tab-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.tab === tabId));

    const bar = $("main-tab-container");
    const activeDock = $("nav-" + tabId);
    if (bar && activeDock) {
      const barRect = bar.getBoundingClientRect();
      const btnRect = activeDock.getBoundingClientRect();
      const rawLeft = bar.scrollLeft + (btnRect.left - barRect.left) - (barRect.width - btnRect.width) / 2;
      const maxLeft = Math.max(0, bar.scrollWidth - bar.clientWidth);
      bar.scrollTo({ left: Math.max(0, Math.min(maxLeft, rawLeft)), behavior: "smooth" });
    } else if (bar && tabId === "tab-home") {
      bar.scrollTo({ left: 0, behavior: "smooth" });
    }

    const titleEl = $("hdr-main-title");
    titleEl.innerHTML = tabId === "tab-home"
      ? `Quản Lý <span>Tài</span>`
      : `<span>${escapeHtml(DASH_DATA[tabId]?.fullTitle || "Quản Lý Tài")}</span>`;

    const sc = $("main-scroll");
    if (sc) sc.scrollTop = 0;

    if (tabId === "tab-tai-chinh") renderFinanceUI();
    if (tabId === "tab-cai-dat") renderSettingsTab();
    
  }

  /* =========================================================================
     6. MODULE 1: THÔNG GIÓ (VERIFIED PHỤ LỤC 2 + 3)
     ========================================================================= */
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
    updateHomeQuickWidgets();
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

  /* =========================================================================
     7. MODULE 2: CHIA GIỜ (100% EXACT TAI97 LOGIC + CLIPBOARD COPY)
     ========================================================================= */
  function formatTime(mins) { const h = Math.floor(mins / 60), m = mins % 60; return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`; }
  function parseTime(t) { const p = String(t || "00:00").split(":"); return (parseInt(p[0], 10) || 0) * 60 + (parseInt(p[1], 10) || 0); }
  function addMinutes(timeStr, mins) { return formatTime(parseTime(timeStr) + mins); }
  function getRandom(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  function taoDayThoiGian(baseMin, isForward, numHouses) {
    const t = []; let c = baseMin;
    for (let i = 0; i < numHouses; i++) { t.push(c); const s = getRandom(5, 10); c = isForward ? c + s : c - s; }
    return t.sort((a, b) => a - b);
  }
  function getHistoryLich() { try { return JSON.parse(localStorage.getItem("lichSuChiaGio") || "[]"); } catch (_) { return []; } }
  function saveHistoryLich(dateStr, raVao, thongGio, isFixed) {
    let h = getHistoryLich().filter(item => item.date !== dateStr);
    h.push({ date: dateStr, bangRaVao: raVao, bangThongGio: thongGio, isFixed });
    if (h.length > 30) h.shift();
    localStorage.setItem("lichSuChiaGio", JSON.stringify(h));
  }
  function taoDuLieuChiaGio() {
    const n = parseInt($("so-nha").value, 10) || 3;
    let fixedConfig = { isFixed: false, data: [] };
    try { fixedConfig = JSON.parse(localStorage.getItem("fixedSchedule") || '{"isFixed":false,"data":[]}'); } catch (_) {}
    if (fixedConfig.isFixed && fixedConfig.data.length !== n) {
      fixedConfig.isFixed = false; localStorage.setItem("fixedSchedule", JSON.stringify(fixedConfig));
    }
    let assignSV = [], assignSR = [], assignCV = [], assignCR = [];
    if (fixedConfig.isFixed) {
      for (let i = 0; i < n; i++) {
        assignSV.push(parseTime(fixedConfig.data[i].sv)); assignSR.push(parseTime(fixedConfig.data[i].sr));
        assignCV.push(parseTime(fixedConfig.data[i].cv)); assignCR.push(parseTime(fixedConfig.data[i].cr));
      }
    } else {
      assignSV = taoDayThoiGian(parseTime($("sang-vao").value), true, n);
      assignSR = taoDayThoiGian(parseTime($("sang-ra").value), false, n);
      assignCV = taoDayThoiGian(parseTime($("chieu-vao").value), true, n);
      assignCR = taoDayThoiGian(parseTime($("chieu-ra").value), false, n);
    }
    const mSV = Math.max(...assignSV), mCV = Math.max(...assignCV);
    const aM2 = taoDayThoiGian(Math.max(480 + getRandom(0, 15), mSV + 60), true, n);
    const aM4 = taoDayThoiGian(Math.max(840 + getRandom(0, 15), mCV + 60), true, n);
    const htmlB1 = [], htmlB2 = [];
    for (let i = 0; i < n; i++) {
      htmlB1.push(`<tr><td>N${i + 1}</td><td class="td-highlight">${formatTime(assignSV[i])}</td><td>${formatTime(assignSR[i])}</td><td class="td-highlight">${formatTime(assignCV[i])}</td><td>${formatTime(assignCR[i])}</td></tr>`);
      htmlB2.push(`<tr><td>N${i + 1}</td><td class="td-highlight">${formatTime(assignSV[i])}</td><td>${formatTime(aM2[i])}</td><td class="td-highlight">${formatTime(assignCV[i])}</td><td>${formatTime(aM4[i])}</td></tr>`);
    }
    const strB1 = htmlB1.join(""), strB2 = htmlB2.join("");
    document.querySelector("#bang-ra-vao tbody").innerHTML = strB1;
    document.querySelector("#bang-thong-gio tbody").innerHTML = strB2;
    saveHistoryLich(new Date().toLocaleDateString("vi-VN"), strB1, strB2, fixedConfig.isFixed);
    $("wrap-bang-ra-vao").classList.toggle("hidden", !!fixedConfig.isFixed);
    $("title-ra-vao").innerHTML = `1. LỊCH RA VÀO ${fixedConfig.isFixed ? '<span style="color:var(--text-sub); font-size:12px;">(Cố định)</span>' : ""}`;
    $("title-thong-gio").textContent = "2. LỊCH THÔNG GIÓ";
    $("ket-qua-chia-gio").classList.remove("hidden");
    localStorage.setItem("sumSang", $("sum-sang").textContent);
    localStorage.setItem("sumChieu", $("sum-chieu").textContent);
    localStorage.setItem("sumNha", $("sum-nha").textContent);
    updateHomeQuickWidgets();
  }
  function renderDanhSachLichSuChiaGio() {
    const history = getHistoryLich(), box = $("danh-sach-lich-su");
    if (history.length === 0) { box.innerHTML = `<div style="font-size:12px; color:var(--text-sub); text-align:center;">Chưa có dữ liệu.</div>`; return; }
    const today = new Date().toLocaleDateString("vi-VN");
    box.innerHTML = history.slice().reverse().map((item, idx) => {
      const isToday = item.date === today;
      return `<button type="button" class="hdr-btn" data-cg-hist-date="${escapeHtml(item.date)}" style="justify-content:flex-start; height:36px; border-color:${isToday ? "var(--warning)" : "var(--border)"}; color:${isToday ? "var(--warning)" : "var(--primary)"};">${isToday ? `Hôm nay (${escapeHtml(item.date)})` : escapeHtml(item.date)}</button>`;
    }).join("");
  }
  function copyCurrentScheduleText() {
    const rowsRV = Array.from(document.querySelectorAll("#bang-ra-vao tbody tr")).map(tr => Array.from(tr.cells).map(c => c.textContent.trim()).join(" | "));
    const rowsTG = Array.from(document.querySelectorAll("#bang-thong-gio tbody tr")).map(tr => Array.from(tr.cells).map(c => c.textContent.trim()).join(" | "));
    const txt = `LỊCH NGÀY ${new Date().toLocaleDateString("vi-VN")}\n1. RA VÀO (Nhà | S.Vào | S.Ra | C.Vào | C.Ra):\n${rowsRV.join("\n")}\n\n2. THÔNG GIÓ (Nhà | S1 | S2 | C1 | C2):\n${rowsTG.join("\n")}`;
    NativeBridge.copyText(txt);
    NativeBridge.haptic("success");
    showSnackbar("Đã sao chép bảng lịch vào bộ nhớ tạm!", "ok");
  }

  /* =========================================================================
     8. MODULE 3: THỜI TIẾT
     ========================================================================= */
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
    $("home-weather-mini").textContent = `📍 ${w.locName.split(",")[0].trim()} · ${Number(w.temp).toFixed(1).replace(/\.0$/, "")}°C · Ẩm ${Math.round(w.hum)}%`;
    updateHomeQuickWidgets();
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
          if (!opts.quiet) showSnackbar(`${srcLabel(primarySource)} lỗi — đã tự chuyển Open-Meteo.`, "warn");
        } catch (_) {}
      }
      if (!hours24 && weatherCache[cKey]?.hours) { hours24 = weatherCache[cKey].hours; fromCache = true; if (!opts.quiet) showSnackbar("Mất mạng — dùng dữ liệu đệm.", "warn"); }
      if (!hours24) { if (!opts.silent) $("weather-loading").classList.add("hidden"); if (!opts.quiet) { NativeBridge.haptic("error"); showSnackbar("Không lấy được dữ liệu thời tiết.", "err"); } return null; }
    }
    if (!opts.silent) $("weather-loading").classList.add("hidden");
    if (date === getLocalDateStr()) todayHours24 = hours24;
    const safeH = Math.max(0, Math.min(hours24.length - 1, hour)), slot = hours24[safeH];
    lastFetchedWeather = { temp: slot.temp, hum: slot.hum, date, hour: safeH, source: usedSrc, locName: loc.name, hours24, fromCache };
    renderWeatherBox(!opts.quiet);
    if (!opts.silent) setTimeout(() => { try { $("weather-result").scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (_) {} }, 80);
    if (!opts.quiet) NativeBridge.haptic("success");
    return lastFetchedWeather;
  }

  /* =========================================================================
     9. MODULE 4: DANH MỤC EXCEL (OFFLINE XLSX + DIACRITIC-INSENSITIVE SEARCH)
     ========================================================================= */
  function rebuildExcelSearchIndex() {
    excelSearchIndex = excelData.map(row =>
      stripAccents(Object.values(row).map(v => (v == null ? "" : String(v))).join(" "))
    );
  }

  function updateExcelModeUI() {
    const btnAnd = $("btn-dm-mode-and"), btnOr = $("btn-dm-mode-or"), inp = $("search-danh-muc");
    if (btnAnd) btnAnd.classList.toggle("active", excelSearchMode === "and");
    if (btnOr) btnOr.classList.toggle("active", excelSearchMode === "or");
    if (inp) {
      inp.placeholder = excelSearchMode === "and"
        ? "Tìm VÀ: nhập a b c (đủ tất cả từ)..."
        : "Tìm HOẶC: nhập a b c (có bất kỳ từ nào)...";
    }
  }

  function parseSearchTokens(rawQuery) {
    const cleaned = stripAccents(String(rawQuery || "").trim());
    if (!cleaned) return [];
    const seen = new Set(), out = [];
    for (const part of cleaned.split(/\s+/)) {
      if (part && !seen.has(part)) { seen.add(part); out.push(part); }
    }
    return out;
  }

  function highlightCellHtml(rawVal, tokens) {
    const str = rawVal !== undefined && rawVal !== null ? String(rawVal) : "";
    if (!str || !tokens || !tokens.length) return escapeHtml(str);

    // Map each normalized character back to its original UTF-16 index (preserves Vietnamese accents & prevents XSS)
    let norm = "";
    const posMap = [];
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (/[\u0300-\u036f]/.test(ch)) continue;
      const nc = stripAccents(ch);
      for (let j = 0; j < nc.length; j++) {
        norm += nc[j];
        posMap.push(i);
      }
    }
    if (!norm) return escapeHtml(str);

    const ranges = [];
    for (let t = 0; t < tokens.length; t++) {
      const tok = tokens[t];
      if (!tok) continue;
      let idx = norm.indexOf(tok, 0);
      while (idx !== -1) {
        const origStart = posMap[idx];
        let origEnd = posMap[idx + tok.length - 1] + 1;
        while (origEnd < str.length && /[\u0300-\u036f]/.test(str[origEnd])) origEnd++;
        ranges.push([origStart, origEnd]);
        idx = norm.indexOf(tok, idx + tok.length);
      }
    }
    if (!ranges.length) return escapeHtml(str);

    ranges.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const merged = [ranges[0]];
    for (let i = 1; i < ranges.length; i++) {
      const last = merged[merged.length - 1];
      if (ranges[i][0] <= last[1]) last[1] = Math.max(last[1], ranges[i][1]);
      else merged.push(ranges[i]);
    }

    let html = "", cursor = 0;
    for (let i = 0; i < merged.length; i++) {
      const [s, e] = merged[i];
      if (s > cursor) html += escapeHtml(str.slice(cursor, s));
      html += `<mark class="dm-hl">${escapeHtml(str.slice(s, e))}</mark>`;
      cursor = e;
    }
    if (cursor < str.length) html += escapeHtml(str.slice(cursor));
    return html;
  }

  function taoCauHinhMacDinhExcel() {
    if (!excelData.length) return;
    const cols = Object.keys(excelData[0]).filter(c => !c.startsWith("__EMPTY"));
    const defW = Math.floor(100 / Math.max(1, cols.length));
    excelConfig.cot = {};
    cols.forEach((c, idx) => { excelConfig.cot[c] = { show: true, width: idx === 0 ? Math.max(defW, 45) : defW }; });
    localStorage.setItem("cauHinhBangExcel", JSON.stringify(excelConfig));
  }
  function hienThiBangDanhMuc(data, resetLimit = true) {
    excelFilteredCache = Array.isArray(data) ? data : [];
    if (resetLimit) excelPageLimit = 300;
    const thead = $("dm-header"), tbody = $("dm-body"), cntBar = $("dm-count-bar"), moreBtn = $("btn-dm-load-more");
    const modeLabel = excelActiveTokens.length > 0
      ? (excelSearchMode === "and"
          ? `Tìm VÀ (${excelActiveTokens.length} từ) · `
          : `Tìm HOẶC (${excelActiveTokens.length} từ) · `)
      : "";

    if (!excelFilteredCache.length) {
      thead.innerHTML = "<th>DỮ LIỆU DANH MỤC</th>";
      tbody.innerHTML = `<tr><td style="color:var(--text-sub); padding:28px; text-align:center;">${excelData.length ? `Không có dòng nào khớp kiểu <strong>${excelSearchMode === "and" ? "VÀ" : "HOẶC"}</strong>.` : "Chưa có dữ liệu.<br><br>Bấm nút <strong>＋</strong> để tải file Excel."}</td></tr>`;
      cntBar.classList.toggle("hidden", excelData.length === 0);
      if (excelData.length > 0) cntBar.textContent = `${modeLabel}Hiển thị 0 / ${excelData.length} dòng`;
      if (moreBtn) moreBtn.classList.add("hidden");
      return;
    }
    const cols = Object.keys(excelConfig.cot).filter(c => excelConfig.cot[c].show && !c.startsWith("__EMPTY"));
    thead.innerHTML = cols.map(c => `<th style="width:${excelConfig.cot[c].width}%;">${escapeHtml(c)}</th>`).join("");
    const fs = Math.max(12, Number(excelConfig.fontSize) || 14) + "px";
    const limit = Math.min(excelFilteredCache.length, excelPageLimit);
    const rows = [];
    for (let i = 0; i < limit; i++) {
      const row = excelFilteredCache[i];
      rows.push("<tr>" + cols.map((c, ci) => `<td style="text-align:${ci === 0 ? "left" : "center"}; font-size:${fs};">${highlightCellHtml(row[c], excelActiveTokens)}</td>`).join("") + "</tr>");
    }
    tbody.innerHTML = rows.join("");
    cntBar.classList.remove("hidden");
    cntBar.textContent = excelFilteredCache.length > limit
      ? `${modeLabel}Đang hiện ${limit} / ${excelFilteredCache.length} dòng khớp (tổng ${excelData.length})`
      : `${modeLabel}Hiển thị ${excelFilteredCache.length} / ${excelData.length} dòng`;
    if (moreBtn) {
      const remain = excelFilteredCache.length - limit;
      moreBtn.classList.toggle("hidden", remain <= 0);
      if (remain > 0) moreBtn.textContent = `⬇️ Xem thêm ${Math.min(300, remain)} dòng (còn ${remain})`;
    }
  }
  function timKiemDanhMuc() {
    const rawQ = $("search-danh-muc").value;
    $("btn-dm-clear-search").classList.toggle("hidden", rawQ.length === 0);
    const tokens = parseSearchTokens(rawQ);
    excelActiveTokens = tokens;
    if (!tokens.length) { hienThiBangDanhMuc(excelData, true); return; }
    if (excelSearchIndex.length !== excelData.length) rebuildExcelSearchIndex();

    const isAnd = excelSearchMode === "and";
    const res = [];
    for (let i = 0; i < excelData.length; i++) {
      const hay = excelSearchIndex[i];
      const matched = isAnd
        ? tokens.every(tok => hay.includes(tok))
        : tokens.some(tok => hay.includes(tok));
      if (matched) res.push(excelData[i]);
    }
    hienThiBangDanhMuc(res, true);
  }
  function xuLyFileExcel(e) {
    const file = e.target.files?.[0]; if (!file) return;
    if (typeof XLSX === "undefined") { showSnackbar("Thư viện đọc Excel chưa sẵn sàng (cần build qua GitHub Actions).", "err"); return; }
    const reader = new FileReader();
    reader.onload = evt => {
      try {
        const wb = XLSX.read(new Uint8Array(evt.target.result), { type: "array" });
        const json = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
        if (!json.length) { showSnackbar("File Excel rỗng!", "err"); return; }
        excelData = json.map(r => { const o = {}; for (const k in r) if (!k.startsWith("__EMPTY")) o[k] = r[k]; return o; });
        rebuildExcelSearchIndex();
        localStorage.setItem("duLieuExcelOffline", JSON.stringify(excelData));
        taoCauHinhMacDinhExcel();
        timKiemDanhMuc();
        NativeBridge.haptic("success"); showSnackbar(`Đã nạp ${excelData.length} dòng từ Excel!`, "ok");
      } catch (err) { NativeBridge.haptic("error"); showSnackbar("Không đọc được file Excel: " + err.message, "err"); }
    };
    reader.readAsArrayBuffer(file);
    e.target.value = "";
  }
  function togglePanelCaiDatDanhMuc() {
    const p = $("panel-cai-dat-danh-muc");
    if (!p.classList.contains("hidden")) { p.classList.add("hidden"); return; }
    if (!excelData.length) { showSnackbar("Vui lòng nạp file Excel trước!", "warn"); return; }
    $("set-fontsize").value = excelConfig.fontSize || 14;
    const cols = Object.keys(excelConfig.cot).filter(c => !c.startsWith("__EMPTY"));
    $("danh-sach-cot-cai-dat").innerHTML = cols.map((c, idx) => `
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:8px; font-size:12.5px; font-weight:700;">
        <label style="display:flex; align-items:center; gap:8px; flex:1; cursor:pointer;">
          <input type="checkbox" class="dm-col-chk" data-col-idx="${idx}" ${excelConfig.cot[c].show ? "checked" : ""} style="transform:scale(1.2); accent-color:var(--warning);" />
          <span>${escapeHtml(c)}</span>
        </label>
        <div style="display:flex; align-items:center; gap:4px;">
          <input type="number" class="ios-input dm-col-w" data-col-idx="${idx}" value="${excelConfig.cot[c].width}" ${excelConfig.cot[c].show ? "" : "disabled"} style="width:62px; min-height:34px; font-size:14px; padding:4px;" />
          <span>%</span>
        </div>
      </div>
    `).join("");
    p.classList.remove("hidden");
  }

  /* =========================================================================
     10. MODULE 5: TÀI CHÍNH (100% EXACT TAI97 API + NATIVE GALLERY INVOICE)
     ========================================================================= */
  function getCleanUrlFinance() {
    let url = (localStorage.getItem("gasWebAppUrl") || DEFAULT_FINANCE_API_URL).trim();
    if (!url) return null;
    if (!url.startsWith("http")) url = "https://" + url;
    if (url.includes("/edit")) url = url.substring(0, url.indexOf("/edit")) + "/exec";
    return url;
  }
  function initFinanceDateSelectors() {
    const d = new Date();
    $("finMonthSelect").value = String(d.getMonth() + 1);
    let opts = "";
    for (let y = d.getFullYear() - 2; y <= d.getFullYear() + 2; y++) {
      opts += `<option value="${y}" ${y === d.getFullYear() ? "selected" : ""}>Năm ${y}</option>`;
    }
    $("finYearSelect").innerHTML = opts;
  }
  async function fetchAllFinanceData() {
    const url = getCleanUrlFinance(); if (!url) return;
    const btn = $("btn-update-finance"); btn.classList.add("spin");
    try {
      const resp = await fetchWithTimeout(`${url}?action=getAllData`);
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      const data = await resp.json();
      if (data.status === "success") {
        const raw = data.data || {};
        raw.listCaNhan = raw.listCaNhan || []; raw.listChiChung = raw.listChiChung || []; raw.tongNo = raw.tongNo || [];
        raw.listCaNhan.forEach((it, idx) => it.originalIndex = idx);
        raw.listChiChung.forEach((it, idx) => it.originalIndex = idx);
        raw.tongNo.forEach(p => {
          if (p.loans) p.loans.forEach((l, idx) => l.originalIndex = idx);
          if (p.commonExpenses) p.commonExpenses.forEach((c, idx) => c.originalIndex = idx);
        });
        finRawData = raw;
        if (activeTab === "tab-tai-chinh") renderFinanceUI();
      }
    } catch (_) {
      if (activeTab === "tab-tai-chinh") showSnackbar("Không tải được dữ liệu Tài chính. Kiểm tra mạng.", "warn");
    } finally {
      btn.classList.remove("spin");
    }
  }
  function renderFinanceUI() {
    const { listCaNhan, listChiChung, tongNo } = finRawData;
    const selMonth = $("finMonthSelect").value, selYear = $("finYearSelect").value;
    const isMatch = dateStr => {
      const ts = parseDateVN_Finance(dateStr); if (!ts) return false;
      const dt = new Date(ts);
      return (selMonth === "" ? true : String(dt.getMonth() + 1) === selMonth) && String(dt.getFullYear()) === selYear;
    };
    const fCN = (listCaNhan || []).filter(i => isMatch(i.date)).map(i => ({ ...i, txType: "Cá nhân" }));
    const fCC = (listChiChung || []).filter(i => isMatch(i.date)).map(i => ({ ...i, txType: "Chi chung" }));
    const totalCN = fCN.reduce((a, b) => a + (Number(b.amount) || 0), 0);
    const totalCC = fCC.reduce((a, b) => a + (Number(b.amount) || 0), 0);
    const totalDebt = (tongNo || []).reduce((a, b) => a + (Number(b.total) || 0), 0);

    $("val-cn").textContent = formatMoney(totalCN);
    $("val-cc").textContent = formatMoney(totalCC);
    finTrueDebtValue = formatMoney(totalDebt);
    $("total-debt-lbl").textContent = finDebtHidden ? "****** ₫" : finTrueDebtValue;

    const budget = parseFloat(localStorage.getItem("myBudget")) || 0;
    const bCard = $("budget-card");
    if (budget > 0) {
      const totExp = totalCN + totalCC, pct = Math.min((totExp / budget) * 100, 100);
      $("total-expense-lbl").textContent = formatMoney(totExp);
      const pBar = $("budget-progress-bar"); pBar.style.width = pct + "%";
      pBar.style.backgroundColor = pct >= 100 ? "var(--danger)" : (pct >= 80 ? "var(--warning)" : "var(--success)");
      $("budget-status-lbl").textContent = `Dự chi: ${formatMoney(budget)}`;
      const lEl = $("budget-left-lbl");
      if (totExp > budget) { lEl.textContent = `Vượt: ${formatMoney(totExp - budget)}`; lEl.style.color = "var(--danger)"; }
      else { lEl.textContent = `Còn lại: ${formatMoney(budget - totExp)}`; lEl.style.color = "var(--text-sub)"; }
      bCard.classList.remove("hidden");
    } else bCard.classList.add("hidden");

    const dBox = $("debt-list-container"), hMsg = $("debt-hidden-msg");
    dBox.classList.toggle("hidden", finDebtHidden);
    hMsg.classList.toggle("hidden", !finDebtHidden);
    if (!tongNo || tongNo.length === 0) {
      dBox.innerHTML = `<div class="card" style="text-align:center; color:var(--text-sub);">Không có khoản nợ nào.</div>`;
    } else {
      dBox.innerHTML = tongNo.map((p, idx) => `
        <div class="debt-card-ios" data-debt-idx="${idx}">
          <div style="display:flex; align-items:center; gap:9px; font-weight:800; font-size:15px;"><span>👤</span><span>${escapeHtml(p.name)}</span></div>
          <div style="display:flex; align-items:center; gap:6px; font-weight:900; font-size:16px; color:var(--danger);" class="mono"><span>${formatMoney(p.total)}</span><span style="color:var(--text-muted);">❯</span></div>
        </div>
      `).join("");
    }

    const recent = [...fCN, ...fCC].sort((a, b) => (parseDateVN_Finance(b.date) - parseDateVN_Finance(a.date)) || ((b.originalIndex || 0) - (a.originalIndex || 0))).slice(0, 20);
    $("recent-tx-container").innerHTML = recent.length === 0
      ? `<div class="card" style="text-align:center; color:var(--text-sub);">Chưa có giao dịch trong kỳ này.</div>`
      : recent.map(tx => {
        const isCN = tx.txType === "Cá nhân";
        return `<div class="tx-row"><div style="display:flex; align-items:center; gap:10px; min-width:0; flex:1;"><div class="tx-ico ${isCN ? "cn" : "cc"}">${isCN ? "💸" : "👥"}</div><div style="min-width:0;"><div style="font-weight:800; font-size:14px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(tx.content || "Chi tiêu")}</div><div style="font-size:12px; color:var(--text-sub);">${escapeHtml(tx.date)} • ${tx.txType}</div></div></div><div style="font-weight:900; font-size:15px;" class="mono">${formatMoney(tx.amount)}</div></div>`;
      }).join("");

    renderFinanceChart(fCN);
  }
  function renderFinanceChart(cnData) {
    const canvas = $("expenseChart"); if (!canvas || typeof Chart === "undefined") return;
    if (typeof ChartDataLabels !== "undefined" && !Chart.registry.plugins.get("datalabels")) {
      try { Chart.register(ChartDataLabels); } catch (_) {}
    }
    if (finChartInstance) { finChartInstance.destroy(); finChartInstance = null; }
    const ctx = canvas.getContext("2d");
    const txtColor = getComputedStyle(document.documentElement).getPropertyValue("--text-main").trim() || "#0F172A";
    const bgCard = getComputedStyle(document.documentElement).getPropertyValue("--bg-card").trim() || "#FFFFFF";
    const emptyEl = $("fin-chart-empty"), wrapEl = $("fin-chart-wrap");
    if (!cnData || cnData.length === 0) {
      if (emptyEl) emptyEl.classList.remove("hidden");
      if (wrapEl) wrapEl.classList.add("hidden");
      return;
    }
    if (emptyEl) emptyEl.classList.add("hidden");
    if (wrapEl) wrapEl.classList.remove("hidden");
    const groups = {}; cnData.forEach(i => { const k = i.content || "Khác"; groups[k] = (groups[k] || 0) + (Number(i.amount) || 0); });
    const sorted = Object.keys(groups).map(k => ({ label: k, value: groups[k] })).sort((a, b) => b.value - a.value);
    const labels = [], data = []; let other = 0;
    sorted.forEach((it, idx) => { if (idx < 9) { labels.push(it.label); data.push(it.value); } else other += it.value; });
    if (other > 0) { labels.push("Khác"); data.push(other); }
    finChartInstance = new Chart(ctx, {
      type: "doughnut",
      data: { labels, datasets: [{ data, backgroundColor: ["#007AFF", "#EF4444", "#22C55E", "#F59E0B", "#8B5CF6", "#0EA5E9", "#EC4899", "#6366F1", "#EAB308", "#94A3B8"], borderWidth: 2, borderColor: bgCard }] },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: "54%",
        plugins: {
          legend: { position: "bottom", labels: { color: txtColor, padding: 14, font: { size: 11.5, weight: "bold" } } },
          datalabels: { color: "#fff", font: { weight: "bold", size: 12 }, formatter: (v, c) => { const sum = c.chart.data.datasets[0].data.reduce((a, b) => a + b, 0); const pct = Math.round(v / sum * 100); return pct >= 5 ? pct + "%" : ""; } }
        }
      }
    });
  }
  function openFinanceDetailModal(title, type) {
    $("fin-modal-title").textContent = title;
    const selMonth = $("finMonthSelect").value, selYear = $("finYearSelect").value;
    const isMatch = dateStr => { const ts = parseDateVN_Finance(dateStr); if (!ts) return false; const dt = new Date(ts); return (selMonth === "" ? true : String(dt.getMonth() + 1) === selMonth) && String(dt.getFullYear()) === selYear; };
    let arr = (type === "caNhan" ? finRawData.listCaNhan : finRawData.listChiChung || []).filter(i => isMatch(i.date));
    if (type === "caNhan") {
      const grp = {}; arr.forEach(it => { const k = it.content || "Khác"; if (!grp[k]) grp[k] = { ...it, amount: 0, count: 0 }; grp[k].amount += Number(it.amount) || 0; grp[k].count++; });
      arr = Object.values(grp).sort((a, b) => b.amount - a.amount);
    } else arr.sort((a, b) => (parseDateVN_Finance(b.date) - parseDateVN_Finance(a.date)) || ((b.originalIndex || 0) - (a.originalIndex || 0)));
    const color = type === "caNhan" ? "var(--warning)" : "var(--success)";
    $("fin-modal-body").innerHTML = arr.length === 0
      ? `<div style="text-align:center; padding:20px; color:var(--text-sub);">Không có giao dịch trong kỳ này.</div>`
      : arr.map(it => {
        if (type === "caNhan") return `<div class="tx-row"><div style="font-weight:800;">${escapeHtml(it.content)} ${it.count > 1 ? `<span style="color:var(--primary); font-size:12px;">(x${it.count})</span>` : ""}</div><div style="font-weight:900; color:${color};" class="mono">${formatMoney(it.amount)}</div></div>`;
        const sub = it.totalBill ? `Tổng bill: ${formatMoney(it.totalBill)} · ${it.participants || ""}` : (it.participants || "");
        return `<div class="tx-row"><div style="flex:1; min-width:0;"><div style="font-size:12px; font-weight:800; color:${color};">${escapeHtml(it.date)}</div><div style="font-weight:800;">${escapeHtml(it.content)}</div>${sub ? `<div style="font-size:12px; color:var(--text-sub);">${escapeHtml(sub)}</div>` : ""}${it.note ? `<div style="font-size:12px; color:var(--text-muted);">${escapeHtml(it.note)}</div>` : ""}</div><div style="font-weight:900; color:${color};" class="mono">${formatMoney(it.amount)}</div></div>`;
      }).join("");
    $("fin-bottom-modal").classList.add("open");
  }
  function openFinanceDebtModal(idx) {
    const p = finRawData.tongNo?.[idx]; if (!p) return;
    $("fin-modal-title").textContent = `👤 ${p.name}`;
    const blocks = [`<div style="color:var(--danger); font-weight:900; font-size:18px; margin-bottom:12px; padding-bottom:9px; border-bottom:1px solid var(--border);" class="mono">Tổng nợ: ${formatMoney(p.total)}</div>`];
    if (p.loans && p.loans.length) {
      blocks.push(`<div style="font-size:12.5px; font-weight:900; color:var(--primary); margin-bottom:7px;">💸 TIỀN VAY (${formatMoney(p.totalLoan)})</div>`);
      [...p.loans].sort((a, b) => (parseDateVN_Finance(b.time) - parseDateVN_Finance(a.time)) || ((b.originalIndex || 0) - (a.originalIndex || 0))).forEach(l => {
        blocks.push(`<div class="tx-row"><div><div style="font-size:12px; font-weight:800; color:var(--primary);">${escapeHtml(l.time || "")}</div><div style="font-weight:800;">${escapeHtml(l.reason || "Cho vay")}</div></div><div style="font-weight:900; color:var(--primary);" class="mono">${formatMoney(l.amount)}</div></div>`);
      });
    }
    if (p.commonExpenses && p.commonExpenses.length) {
      blocks.push(`<div style="font-size:12.5px; font-weight:900; color:var(--success); margin:12px 0 7px;">👥 CHI CHUNG (${formatMoney(p.totalCommon)})</div>`);
      [...p.commonExpenses].sort((a, b) => (parseDateVN_Finance(b.time) - parseDateVN_Finance(a.time)) || ((b.originalIndex || 0) - (a.originalIndex || 0))).forEach(c => {
        const sub = c.total ? `Tổng bill: ${formatMoney(c.total)} · ${c.participants || ""}` : (c.participants || "");
        blocks.push(`<div class="tx-row"><div style="flex:1; min-width:0;"><div style="font-size:12px; font-weight:800; color:var(--success);">${escapeHtml(c.time || "")}</div><div style="font-weight:800;">${escapeHtml(c.content || "Chi tiêu")}</div>${sub ? `<div style="font-size:12px; color:var(--text-sub);">${escapeHtml(sub)}</div>` : ""}${c.payerNote ? `<div style="font-size:12px; color:var(--text-muted);">${escapeHtml(c.payerNote)}</div>` : ""}</div><div style="font-weight:900; color:var(--success);" class="mono">${formatMoney(c.amount)}</div></div>`);
      });
    }
    blocks.push(`<div style="display:flex; gap:8px; margin-top:12px;"><button type="button" class="btn-pill sm" data-export-single-inv="${idx}" style="flex:1.15;">📸 Lưu ảnh</button><button type="button" class="btn-pill blue sm" data-share-single-inv="${idx}" style="flex:0.85;">📤 Chia sẻ</button></div>`);
    $("fin-modal-body").innerHTML = blocks.join("");
    $("fin-bottom-modal").classList.add("open");
  }
  async function generateAndSaveInvoice(person) {
    if (typeof html2canvas === "undefined") { showSnackbar("Thiếu thư viện xuất ảnh html2canvas.", "err"); return false; }
    const tpl = $("invoice-template"), now = new Date();
    $("inv-date").textContent = `Ngày xuất: ${now.toLocaleDateString("vi-VN")} ${now.toLocaleTimeString("vi-VN")}`;
    $("inv-name").textContent = person.name;
    $("inv-total").textContent = formatMoney(person.total);
    let itemsHtml = "";
    if (person.loans && person.loans.length) {
      itemsHtml += `<div style="font-weight:900; color:#007AFF; margin-bottom:7px; font-size:14.5px;">💸 TIỀN VAY</div>`;
      person.loans.forEach(l => { itemsHtml += `<div style="display:flex; justify-content:space-between; font-size:14px; margin-bottom:7px; padding-bottom:7px; border-bottom:1px solid #e2e8f0;"><span style="flex:1; padding-right:10px;">${escapeHtml(l.time || "")}<br><span style="color:#64748b; font-size:12.5px;">Lý do: ${escapeHtml(l.reason || "Không rõ")}</span></span><strong>${formatMoney(l.amount)}</strong></div>`; });
    }
    if (person.commonExpenses && person.commonExpenses.length) {
      itemsHtml += `<div style="font-weight:900; color:#16A34A; margin:12px 0 7px; font-size:14.5px;">👥 CHI CHUNG</div>`;
      person.commonExpenses.forEach(c => { itemsHtml += `<div style="display:flex; justify-content:space-between; font-size:14px; margin-bottom:7px; padding-bottom:7px; border-bottom:1px solid #e2e8f0;"><span style="flex:1; padding-right:10px;">${escapeHtml(c.time || "")}<br><span style="color:#64748b; font-size:12.5px;">${escapeHtml(c.content || "Chi tiêu")}</span></span><strong>${formatMoney(c.amount)}</strong></div>`; });
    }
    $("inv-items").innerHTML = itemsHtml;
    tpl.style.left = "0px"; tpl.style.zIndex = "-1000";
    await new Promise(r => setTimeout(r, 220));
    const canvas = await html2canvas(tpl, { scale: 2, backgroundColor: "#ffffff" });
    tpl.style.left = "-9999px";
    const fileName = `HoaDon_${stripAccents(person.name).replace(/[^a-z0-9]+/g, "_")}_${Date.now().toString().slice(-4)}.png`;
    return { dataUri: canvas.toDataURL("image/png"), fileName };
  }
  async function saveInvoiceToGallery(person) {
    const img = await generateAndSaveInvoice(person);
    if (!img) return false;
    return NativeBridge.saveBase64Image(img.dataUri, img.fileName, "QuanLyTai");
  }
  async function shareInvoiceDirectly(person) {
    const img = await generateAndSaveInvoice(person);
    if (!img) return false;
    if (NativeBridge.shareBase64Image(img.dataUri, img.fileName)) return true;
    return NativeBridge.saveBase64Image(img.dataUri, img.fileName, "QuanLyTai");
  }
  function openMultiExportModal() {
    const tongNo = finRawData.tongNo || [];
    if (!tongNo.length) { showSnackbar("Không có khoản nợ nào để xuất.", "warn"); return; }
    $("fin-modal-title").textContent = "📄 Xuất Hóa Đơn Hàng Loạt";
    $("fin-modal-body").innerHTML = `
      <div style="margin-bottom:10px; background:var(--bg-input); padding:10px 12px; border-radius:12px;">
        <label style="display:flex; align-items:center; gap:8px; font-weight:800; color:var(--primary); cursor:pointer;">
          <input type="checkbox" id="chk-export-all" style="transform:scale(1.25); accent-color:var(--primary);" /> CHỌN TẤT CẢ
        </label>
      </div>
      <div style="max-height:46vh; overflow-y:auto; margin-bottom:12px;">
        ${tongNo.map((p, idx) => `<div class="debt-check-item"><label><input type="checkbox" class="chk-export-item" value="${idx}" /><span>👤 ${escapeHtml(p.name)}</span></label><span style="font-weight:900; color:var(--danger);" class="mono">${formatMoney(p.total)}</span></div>`).join("")}
      </div>
      <button id="btn-exec-multi-inv" type="button" class="btn-pill sm">🚀 LƯU ẢNH HÀNG LOẠT</button>
    `;
    $("fin-bottom-modal").classList.add("open");
  }

  /* Finance Smart 4-Tab Input Modal */
  function switchFinInputTab(tab) {
    finInputTab = tab;
    const idx = ["cn", "cc", "cv", "tn"].indexOf(tab);
    const seg = $("fin-input-seg");
    seg.classList.remove("pos-0", "pos-1", "pos-2", "pos-3");
    seg.classList.add("pos-" + Math.max(0, idx));
    document.querySelectorAll("[data-fin-tab]").forEach(b => b.classList.toggle("active", b.dataset.finTab === tab));
    ["cn", "cc", "cv", "tn"].forEach(k => $("inp-view-" + k).classList.toggle("hidden", k !== tab));
  }
  function updatePayerSelect() {
    const current = $("inp-cc-participants").value.split(",").map(s => s.trim()).filter(Boolean);
    const sel = $("inp-cc-payer"), prev = sel.value;
    let html = `<option value="Tôi">Tôi (Bạn đã trả)</option>`;
    current.forEach(n => { if (n !== "Tôi" && n !== "Tài") html += `<option value="${escapeHtml(n)}">${escapeHtml(n)} trả</option>`; });
    sel.innerHTML = html;
    sel.value = Array.from(sel.options).some(o => o.value === prev) ? prev : "Tôi";
    $("cc-payer-amount-box").classList.toggle("hidden", sel.value === "Tôi");
  }
  function getRecentAmountCN(content) {
    const list = finRawData.listCaNhan || [];
    for (let i = list.length - 1; i >= 0; i--) {
      if (list[i].content && list[i].content.toLowerCase() === content.toLowerCase()) return list[i].amount;
    }
    return "";
  }
  function populateFinanceInputTags() {
    const nameCnt = {}, cnCnt = {}, ccCnt = {}, debtors = [];
    (finRawData.tongNo || []).forEach(p => { nameCnt[p.name] = (nameCnt[p.name] || 0) + 1; if ((p.loans?.length || 0) + (p.commonExpenses?.length || 0) > 0) debtors.push(p); });
    (finRawData.listChiChung || []).forEach(tx => {
      if (tx.participants) tx.participants.split(",").forEach(n => { const t = n.trim(); if (t && t !== "Tôi" && t !== "Tài") nameCnt[t] = (nameCnt[t] || 0) + 1; });
      if (tx.content) ccCnt[tx.content.trim()] = (ccCnt[tx.content.trim()] || 0) + 1;
    });
    (finRawData.listCaNhan || []).forEach(tx => { if (tx.content) cnCnt[tx.content.trim()] = (cnCnt[tx.content.trim()] || 0) + 1; });

    const names = Object.keys(nameCnt).filter(n => n !== "Tôi" && n !== "Tài").sort((a, b) => nameCnt[b] - nameCnt[a]);
    let topCN = Object.keys(cnCnt).sort((a, b) => cnCnt[b] - cnCnt[a]).slice(0, 6);
    let topCC = Object.keys(ccCnt).sort((a, b) => ccCnt[b] - ccCnt[a]).slice(0, 6);
    if (!topCN.length) topCN = ["Ăn sáng", "Cơm trưa", "Cafe", "Xăng xe", "Đi chợ"];
    if (!topCC.length) topCC = ["Nhậu", "Ăn uống", "Tiền điện", "Tiền nước"];

    $("tags-cn-content").innerHTML = topCN.map(c => `<div class="tag-chip" data-cn-tag="${escapeHtml(c)}">${escapeHtml(c)}</div>`).join("");
    $("tags-cc-content").innerHTML = topCC.map(c => `<div class="tag-chip" data-cc-tag="${escapeHtml(c)}">${escapeHtml(c)}</div>`).join("");
    $("tags-cc-participants").innerHTML = `<div class="tag-chip active" data-cc-part="Tôi">Tôi</div>` + names.map(n => `<div class="tag-chip" data-cc-part="${escapeHtml(n)}">${escapeHtml(n)}</div>`).join("");
    $("inp-cc-participants").value = "Tôi"; updatePayerSelect();
    $("tags-cv-person").innerHTML = names.map(n => `<div class="tag-chip" data-cv-person="${escapeHtml(n)}">${escapeHtml(n)}</div>`).join("");
    $("tags-tn-person").innerHTML = debtors.length
      ? debtors.map(d => `<div class="tag-chip" data-tn-person="${escapeHtml(d.name)}">${escapeHtml(d.name)} (${formatMoney(d.total)})</div>`).join("")
      : `<div style="font-size:12.5px; color:var(--text-sub);">Không có ai nợ bạn.</div>`;
    $("tn-debt-container").classList.add("hidden");
  }
  function calcRepaymentTotal() {
    const checked = document.querySelectorAll(".chk-debt-item:checked"), all = document.querySelectorAll(".chk-debt-item");
    let total = 0; checked.forEach(c => total += parseFloat(c.value) || 0);
    $("inp-tn-amount").value = total;
    $("chk-tn-all").checked = checked.length === all.length && all.length > 0;
  }
  async function submitFinanceTx() {
    const url = getCleanUrlFinance();
    if (!url) { showSnackbar("Chưa cấu hình Link Google Script Tài chính!", "err"); return; }
    const payload = { action: "addTransaction", type: finInputTab, data: {} };
    if (finInputTab === "cn") {
      const content = $("inp-cn-content").value.trim(), amount = $("inp-cn-amount").value.trim();
      if (!content || !amount) { showSnackbar("Nhập đủ nội dung & số tiền!", "err"); return; }
      payload.data = { content, amount: Number(amount) };
    } else if (finInputTab === "cc") {
      const content = $("inp-cc-content").value.trim(), total = $("inp-cc-total").value.trim(), participants = $("inp-cc-participants").value.trim();
      const payer = $("inp-cc-payer").value, payerAmount = Number($("inp-cc-payer-amount").value) || 0, payerNote = $("inp-cc-payer-note").value.trim();
      if (!content || !total || !participants) { showSnackbar("Nhập đủ thông tin Chi chung!", "err"); return; }
      payload.data = { content, total: Number(total), participants, payer, payerAmount, payerNote };
    } else if (finInputTab === "cv") {
      const person = $("inp-cv-person").value.trim(), amount = $("inp-cv-amount").value.trim(), reason = $("inp-cv-reason").value.trim();
      if (!person || !amount) { showSnackbar("Nhập đủ người vay & số tiền!", "err"); return; }
      payload.data = { person, amount: Number(amount), reason };
    } else if (finInputTab === "tn") {
      const checked = document.querySelectorAll(".chk-debt-item:checked");
      if (!checked.length) { showSnackbar("Chọn ít nhất 1 khoản nợ!", "err"); return; }
      const items = []; checked.forEach(c => items.push({ type: c.dataset.type, idx: c.dataset.idx, amount: c.value }));
      payload.data = { person: $("tn-selected-name").dataset.personName || "", amount: Number($("inp-tn-amount").value) || 0, items };
    }
    const btn = $("btn-submit-tx"); btn.disabled = true; btn.textContent = "ĐANG GỬI...";
    try {
      await fetchWithTimeout(url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
      NativeBridge.haptic("success"); showSnackbar("Đã ghi giao dịch thành công!", "ok");
      $("input-modal").classList.remove("open");
      ["inp-cn-content", "inp-cn-amount", "inp-cc-content", "inp-cc-total", "inp-cv-person", "inp-cv-amount", "inp-cv-reason", "inp-cc-payer-note", "inp-cc-payer-amount"].forEach(id => { $(id).value = ""; });
      fetchAllFinanceData();
    } catch (e) { NativeBridge.haptic("error"); showSnackbar("Lỗi gửi dữ liệu: " + e.message, "err"); }
    finally { btn.disabled = false; btn.textContent = "LƯU GIAO DỊCH"; }
  }

  /* =========================================================================
     11. MODULE 6: QR (1-TIME + MULTI-USE) & DEVICE MANAGER (OPTION A)
     ========================================================================= */
  global.__onOneTimeQrEvent = function (payload) {
    if (!payload) return;
    const banner = $("ot-status-banner"), stage = $("ot-qr-stage"), overlay = $("ot-consumed-overlay");
    if (payload.status === "DOWNLOADING") {
      banner.className = "status-banner busy"; banner.textContent = "⏳ Đang truyền file ThongGio-CaiDat.apk sang máy nhận...";
      NativeBridge.haptic("light");
    } else if (payload.status === "CONSUMED") {
      banner.className = "status-banner done"; banner.textContent = "✓ Đã gửi xong file — Nhập mã 6 số trên máy khách để mở khóa!";
      stage.classList.add("consumed"); overlay.classList.remove("hidden");
      $("ot-consumed-text").innerHTML = "Đã tải xong 1 máy<br/>Nhập mã 6 số để mở khóa";
      const now = new Date();
      state.lanIssueLog.unshift({ time: `${now.toLocaleTimeString("vi-VN")} · ${now.toLocaleDateString("vi-VN")}`, ip: payload.detail || "LAN" });
      if (state.lanIssueLog.length > 30) state.lanIssueLog.length = 30;
      saveState(); renderLanLog();
      NativeBridge.haptic("success"); showSnackbar("Đã truyền xong 1 máy & tự hủy QR LAN!", "ok");
    }
  };

  function clearOneTimeTimers() {
    if (otTimerInterval) { clearInterval(otTimerInterval); otTimerInterval = null; }
    if (otPollInterval) { clearInterval(otPollInterval); otPollInterval = null; }
  }

  function formatSixDigits(c) {
    const s = String(c || "").replace(/[^0-9]/g, "");
    return s.length === 6 ? `${s.slice(0, 3)} ${s.slice(3)}` : (c || "------");
  }

  function updateOneTimeTimerUI() {
    if (!activeOtSession) return;
    const sec = Math.max(0, activeOtSession.secondsLeft || 0);
    const m = Math.floor(sec / 60), s = sec % 60;
    const modeTag = activeOtSession.mode === "online" ? "Dùng 1 lần (tải thẳng .apk)" : (activeOtSession.mode === "lan" ? "Cục bộ LAN (tải thẳng .apk)" : "Tải thẳng .apk · Mã 30 phút");
    $("ot-code-timer").textContent = sec > 0
      ? `Hiệu lực ${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")} · ${modeTag}`
      : "Mã đã hết hạn — Bấm Tạo QR & Mã mới";
  }

  function startLanOneTimeSession() {
    clearOneTimeTimers();
    const res = NativeBridge.startOneTimeQrServer();
    const banner = $("ot-status-banner"), stage = $("ot-qr-stage"), overlay = $("ot-consumed-overlay");
    const noNet = $("ot-no-net-box"), guide = $("ot-guide-box"), codeCard = $("ot-code-card");
    stage.classList.remove("consumed"); overlay.classList.add("hidden");
    $("btn-toggle-ot-mode").textContent = "🌐 Quay lại QR tải thẳng qua 4G/Wi-Fi";

    if (res && res.ok) {
      noNet.classList.add("hidden"); stage.classList.remove("hidden"); guide.classList.remove("hidden"); codeCard.classList.remove("hidden");
      banner.className = "status-banner live";
      banner.textContent = `🟠 QR 1 lần cục bộ (${res.ip} · ${res.sizeMb}) · Chờ 1 máy quét`;
      $("ot-qr-img").src = res.qrDataUri;
      $("ot-code-title").textContent = "🔑 Mã nhập lần đầu (tạm 30 phút)";
      $("ot-activation-code").textContent = formatSixDigits(res.code);
      activeOtSession = { mode: "lan", url: res.url, token: "", code: res.code, secondsLeft: Number(res.secondsLeft) || 1800 };
      updateOneTimeTimerUI();
      otTimerInterval = setInterval(() => {
        if (!activeOtSession || !$("modal-qr-manager").classList.contains("open")) { clearOneTimeTimers(); return; }
        activeOtSession.secondsLeft = Math.max(0, activeOtSession.secondsLeft - 1);
        updateOneTimeTimerUI();
      }, 1000);
    } else {
      activeOtSession = null;
      stage.classList.add("hidden"); guide.classList.add("hidden"); codeCard.classList.add("hidden"); noNet.classList.remove("hidden");
      banner.className = "status-banner warn"; banner.textContent = "⚠️ Chưa bật Wi-Fi / Điểm phát sóng";
      $("ot-no-net-msg").textContent = res?.error || "Bật Điểm phát sóng Wi-Fi (Hotspot) hoặc dùng QR Online qua 4G.";
    }
  }

  function startDirectOfflineOneTimeSession(reasonMsg) {
    clearOneTimeTimers();
    NativeBridge.stopOneTimeQrServer();
    const b = NativeBridge.getMultiQrBundle(state.customQrUrl || "", true);
    const banner = $("ot-status-banner"), stage = $("ot-qr-stage"), overlay = $("ot-consumed-overlay");
    const noNet = $("ot-no-net-box"), guide = $("ot-guide-box"), codeCard = $("ot-code-card");
    stage.classList.remove("consumed"); overlay.classList.add("hidden");
    noNet.classList.add("hidden"); stage.classList.remove("hidden"); guide.classList.remove("hidden"); codeCard.classList.remove("hidden");

    const baseApkUrl = (state.customQrUrl || "").trim() || NativeBridge.getDefaultGuestDownloadUrl();
    const tag = "s" + (b?.slotNumber || 1) + "_" + Date.now().toString(36).slice(-4);
    const directUrl = `${baseApkUrl.split("#")[0]}#${tag}`;
    const qrUri = NativeBridge.generateQrDataUri(directUrl);
    const code = String(b?.tempCode || "000000");

    $("ot-qr-img").src = qrUri;
    $("ot-code-title").textContent = "🔑 Mã nhập lần đầu (tạm 30 phút)";
    $("ot-activation-code").textContent = formatSixDigits(code);
    banner.className = "status-banner live";
    banner.textContent = "🟢 Quét QR tải thẳng .apk ngay (mã nhập 30 phút)";
    $("btn-toggle-ot-mode").textContent = "📡 Hoặc phát cục bộ LAN (khi máy khách không có 4G)";

    activeOtSession = {
      mode: "offline_direct", url: directUrl, token: tag, code,
      secondsLeft: Number(b?.secondsLeft) || 1800, codeStatus: "unused"
    };
    updateOneTimeTimerUI();
    if (reasonMsg) showSnackbar(reasonMsg, "warn");

    otTimerInterval = setInterval(() => {
      if (!activeOtSession || !$("modal-qr-manager").classList.contains("open")) { clearOneTimeTimers(); return; }
      activeOtSession.secondsLeft = Math.max(0, activeOtSession.secondsLeft - 1);
      updateOneTimeTimerUI();
    }, 1000);
  }

  async function startOnlineOneTimeSession() {
    clearOneTimeTimers();
    NativeBridge.stopOneTimeQrServer();
    const cfg = getDeviceApiConfig();
    if (!cfg.url) {
      startDirectOfflineOneTimeSession("");
      return;
    }

    const banner = $("ot-status-banner"), stage = $("ot-qr-stage"), overlay = $("ot-consumed-overlay");
    const noNet = $("ot-no-net-box"), guide = $("ot-guide-box"), codeCard = $("ot-code-card");
    stage.classList.remove("consumed"); overlay.classList.add("hidden");
    noNet.classList.add("hidden"); stage.classList.remove("hidden"); guide.classList.remove("hidden"); codeCard.classList.remove("hidden");
    banner.className = "status-banner busy";
    banner.textContent = "⏳ Đang tạo QR tải thẳng & mã nhập 1 lần...";
    $("ot-activation-code").textContent = "...";
    $("btn-toggle-ot-mode").textContent = "📡 Hoặc phát cục bộ LAN (khi máy khách không có 4G)";

    const baseApkUrl = ((state.customQrUrl || "").trim() || NativeBridge.getDefaultGuestDownloadUrl()).split("#")[0];
    try {
      const resp = await fetchWithTimeout(cfg.url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "createOneTimeInvite", adminToken: cfg.token, apkUrl: baseApkUrl })
      });
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      const data = await resp.json();
      if (!data || data.status !== "ok" || !data.token || !data.code) {
        throw new Error(data?.message || "Hãy cập nhật Apps Script v5.4.");
      }

      // Direct APK download URL (fragment #token is never sent to server, triggers instant APK download while making each QR unique!)
      const directDownloadUrl = `${baseApkUrl}#${encodeURIComponent(data.token)}`;
      const qrUri = NativeBridge.generateQrDataUri(directDownloadUrl);

      $("ot-qr-img").src = qrUri;
      $("ot-code-title").textContent = "🔑 Mã nhập lần đầu (chỉ dùng 1 lần)";
      $("ot-activation-code").textContent = formatSixDigits(data.code);
      banner.className = "status-banner live";
      banner.textContent = "🟢 Quét QR tải thẳng .apk ngay · Mã 6 số dùng 1 lần!";

      activeOtSession = {
        mode: "online", url: directDownloadUrl, token: data.token, code: data.code,
        secondsLeft: Number(data.expiresInSec) || 1800, codeStatus: "unused"
      };
      updateOneTimeTimerUI();

      const cCard = $("ot-code-card");
      cCard.classList.remove("flash"); void cCard.offsetWidth; cCard.classList.add("flash");
      setTimeout(() => cCard.classList.remove("flash"), 260);

      otTimerInterval = setInterval(() => {
        if (!activeOtSession || !$("modal-qr-manager").classList.contains("open")) { clearOneTimeTimers(); return; }
        activeOtSession.secondsLeft = Math.max(0, activeOtSession.secondsLeft - 1);
        updateOneTimeTimerUI();
      }, 1000);

      otPollInterval = setInterval(async () => {
        if (!activeOtSession || activeOtSession.mode !== "online" || !$("modal-qr-manager").classList.contains("open")) {
          clearOneTimeTimers(); return;
        }
        try {
          const pr = await fetchWithTimeout(cfg.url, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ action: "checkOneTimeInvite", adminToken: cfg.token, token: activeOtSession.token })
          });
          if (!pr.ok) return;
          const pd = await pr.json();
          if (!pd || !pd.found) return;
          if (pd.codeStatus === "used") {
            banner.className = "status-banner done";
            banner.textContent = "✅ Đã kích hoạt xong 1 máy — Mã 6 số đã tự hủy!";
            stage.classList.add("consumed"); overlay.classList.remove("hidden");
            $("ot-consumed-text").innerHTML = "Đã kích hoạt xong 1 máy<br/>Mã 6 số đã tự hủy";
            clearOneTimeTimers();
            NativeBridge.haptic("success");
          }
        } catch (_) {}
      }, 4500);
    } catch (err) {
      // Online API unreachable -> still show DIRECT APK download QR + offline 30-min rolling code!
      startDirectOfflineOneTimeSession("Đang dùng mã 30 phút dự phòng (" + (err.message || "không kết nối API") + ").");
    }
  }

  function startOneTimeQrSession() {
    if (otMode === "lan") startLanOneTimeSession();
    else startOnlineOneTimeSession();
  }

  function renderMultiQrPanel() {
    const b = NativeBridge.getMultiQrBundle(state.customQrUrl || "", false);
    if (!b || !b.ok) return;
    multiBundle = b;
    $("multi-qr-img").src = b.qrDataUri;
    $("inp-custom-qr-url").value = state.customQrUrl || "";
    const rawCode = String(b.multiCode || "886897");
    $("multi-activation-code").textContent = multiCodeRevealed ? formatSixDigits(rawCode) : "•".repeat(rawCode.length);
    $("btn-toggle-code-mask").textContent = multiCodeRevealed ? "🙈 Ẩn" : "👁 Hiện";
  }

  function getDeviceApiConfig() {
    const info = NativeBridge.getDeviceInfo();
    return {
      url: (state.deviceApiUrlOverride || "").trim() || (info.deviceApiUrl || "").trim(),
      token: (state.deviceAdminTokenOverride || "").trim() || (info.adminToken || "TG97_ADMIN_2026").trim()
    };
  }

  function renderLanLog() {
    const box = $("lan-issue-log");
    if (!state.lanIssueLog.length) { box.innerHTML = `<div style="font-size:12.5px; color:var(--text-sub); text-align:center; padding:8px;">Chưa có lượt phát QR 1 lần nào.</div>`; return; }
    box.innerHTML = state.lanIssueLog.map(l => `<div style="display:flex; justify-content:space-between; padding:7px 0; border-bottom:1px solid var(--border); font-size:12.5px;"><span>⚡ QR 1 lần (${escapeHtml(l.ip)})</span><span style="color:var(--text-sub);" class="mono">${escapeHtml(l.time)}</span></div>`).join("");
  }

  function getShortDeviceName(d) {
    if (!d) return "Thiết bị";
    const alias = String(d.alias || "").trim();
    if (alias) return alias;
    let m = String(d.deviceModel || "Android").trim();
    m = m.replace(/^Samsung\s+SM-/i, "Samsung ")
         .replace(/^Xiaomi\s+(Redmi|POCO)\s+/i, "$1 ")
         .replace(/^Vivo\s+/i, "vivo ")
         .replace(/\s+/g, " ")
         .trim();
    return m.length > 24 ? m.slice(0, 23).trim() + "…" : m;
  }

  function formatDeviceSource(src) {
    if (src === "qr_1lan" || src === "qr_1lan_lan") return "⚡ QR 1 lần";
    if (src === "qr_nhieulan") return "♾️ QR Nhiều lần";
    return src || "Không rõ";
  }

  function renderDevicesList() {
    const cfg = getDeviceApiConfig(), box = $("dev-list-box");

    if (!cfg.url) {
      $("dev-stat-total").textContent = "—";
      $("dev-stat-active").textContent = "—";
      $("dev-stat-locked").textContent = "—";
      box.innerHTML = `<div class="mo-ta-box" style="margin-top:0;"><strong>Chưa gắn Link Apps Script Quản lý Thiết bị:</strong><br/>1. Mở file <code>QuanLyThietBi_AppsScript.gs</code> trong gói dự án, dán vào Google Sheet mới và bấm Triển khai (Web App - Bất kỳ ai).<br/>2. Bấm nút <strong>⚙</strong> góc trên phải để dán link Web App vào đây (và thêm Secret <code>DEVICE_API_URL</code> trên GitHub để bản khách tự điểm danh).</div>`;
      return;
    }

    if (!devicesLoadedOnce) {
      $("dev-stat-total").textContent = "—";
      $("dev-stat-active").textContent = "—";
      $("dev-stat-locked").textContent = "—";
      box.innerHTML = `<div style="text-align:center; padding:18px; color:var(--text-sub); font-size:13px;">Đang tải danh sách thiết bị...</div>`;
      return;
    }

    const total = remoteDevices.length, locked = remoteDevices.filter(d => d.status === "locked").length;
    $("dev-stat-total").textContent = total;
    $("dev-stat-active").textContent = total - locked;
    $("dev-stat-locked").textContent = locked;

    if (!remoteDevices.length) {
      box.innerHTML = `<div style="text-align:center; padding:18px; color:var(--text-sub); font-size:13px;">Chưa có thiết bị khách nào điểm danh.<br/>Khi máy cài app <strong>Thông gió</strong> mở có mạng sẽ tự hiện tại đây.</div>`;
      return;
    }

    const qNorm = stripAccents(devSearchQuery.trim());
    const filtered = remoteDevices.filter(d => {
      const isL = d.status === "locked";
      if (devFilterStatus === "active" && isL) return false;
      if (devFilterStatus === "locked" && !isL) return false;
      if (!qNorm) return true;
      const hay = stripAccents(`${d.alias || ""} ${d.deviceModel || ""} ${d.deviceId || ""}`);
      return hay.includes(qNorm);
    });

    if (!filtered.length) {
      box.innerHTML = `<div style="text-align:center; padding:16px; color:var(--text-sub); font-size:13px;">Không có thiết bị nào khớp bộ lọc hiện tại.</div>`;
      return;
    }

    box.innerHTML = filtered.map(d => {
      const isLocked = d.status === "locked";
      const shortName = getShortDeviceName(d);
      return `
        <div class="dev-row-compact ${isLocked ? "locked" : ""}" data-dev-open="${escapeHtml(d.deviceId)}">
          <div class="dev-row-left">
            <span class="dev-dot ${isLocked ? "locked" : "ok"}"></span>
            <span class="dev-row-name">${escapeHtml(shortName)}</span>
          </div>
          <div class="dev-row-right">
            <span class="hist-badge ${isLocked ? "no" : "ok"}">${isLocked ? "Đã khóa" : "Đang dùng"}</span>
            <span class="dev-chev">❯</span>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderDeviceDetailSheet(deviceId) {
    const d = remoteDevices.find(x => x.deviceId === deviceId);
    if (!d) {
      $("modal-device-detail").classList.remove("open");
      activeDetailDeviceId = null;
      return;
    }
    activeDetailDeviceId = d.deviceId;
    const isLocked = d.status === "locked";
    const shortName = getShortDeviceName(d);

    $("dev-detail-title").textContent = shortName;
    const banner = $("dev-detail-status-banner");
    banner.className = "status-banner " + (isLocked ? "warn" : "live");
    banner.innerHTML = isLocked
      ? `🔴 Đã khóa từ xa${d.lockReason ? ` · ${escapeHtml(d.lockReason)}` : ""}`
      : "🟢 Đang hoạt động (khóa sẽ có hiệu lực ngay khi mở app hoặc lấy thời tiết)";

    $("inp-dev-detail-alias").value = d.alias || "";
    $("dev-lock-reason-wrap").classList.add("hidden");

    const hwLabel = d.hwKey ? `✓ Chống trùng (${escapeHtml(d.hwKey.slice(-6))})` : "Bản cũ (chưa có)";
    $("dev-detail-specs").innerHTML = `
      <div class="dev-kv-box"><div class="dev-kv-lbl">Model máy</div><div class="dev-kv-val">${escapeHtml(d.deviceModel || "Android")}</div></div>
      <div class="dev-kv-box"><div class="dev-kv-lbl">Hệ điều hành</div><div class="dev-kv-val">${escapeHtml(d.androidVersion || "—")}</div></div>
      <div class="dev-kv-box"><div class="dev-kv-lbl">Nguồn cài</div><div class="dev-kv-val">${escapeHtml(formatDeviceSource(d.source))}</div></div>
      <div class="dev-kv-box"><div class="dev-kv-lbl">Phiên bản &amp; Số lần mở</div><div class="dev-kv-val mono">v${escapeHtml(d.appVersion || "—")} · ${d.openCount} lần</div></div>
      <div class="dev-kv-box"><div class="dev-kv-lbl">Lần đầu mở</div><div class="dev-kv-val mono">${escapeHtml(d.firstSeen || "—")}</div></div>
      <div class="dev-kv-box"><div class="dev-kv-lbl">Gần nhất</div><div class="dev-kv-val mono">${escapeHtml(d.lastSeen || "—")}</div></div>
      <div class="dev-kv-box"><div class="dev-kv-lbl">Mã máy (ID)</div><div class="dev-kv-val mono">${escapeHtml(d.deviceId)}</div></div>
      <div class="dev-kv-box"><div class="dev-kv-lbl">Chống trùng</div><div class="dev-kv-val" style="color:${d.hwKey ? "var(--success)" : "var(--text-sub)"};">${hwLabel}</div></div>
    `;

    const lockBtn = $("btn-dev-detail-toggle-lock");
    if (isLocked) {
      lockBtn.textContent = "🔓 Mở khóa thiết bị";
      lockBtn.style.background = "var(--success)";
    } else {
      lockBtn.textContent = "🔒 Khóa từ xa";
      lockBtn.style.background = "var(--danger)";
    }

    const others = remoteDevices.filter(x => x.deviceId !== d.deviceId);
    const mergeSec = $("dev-merge-section");
    if (others.length > 0) {
      mergeSec.classList.remove("hidden");
      $("sel-dev-merge-target").innerHTML = others.map(o =>
        `<option value="${escapeHtml(o.deviceId)}">${escapeHtml(getShortDeviceName(o))} (${escapeHtml(o.deviceId.slice(-6))})</option>`
      ).join("");
    } else {
      mergeSec.classList.add("hidden");
    }
  }

  function openDeviceDetailModal(deviceId) {
    renderDeviceDetailSheet(deviceId);
    if (activeDetailDeviceId) $("modal-device-detail").classList.add("open");
  }

  async function fetchRemoteDevices(silent = false) {
    const cfg = getDeviceApiConfig();
    $("inp-dev-api-url").value = cfg.url;
    $("inp-dev-admin-token").value = cfg.token;
    if (!cfg.url) { renderDevicesList(); return false; }

    // Keep old names and cached stats visible intact while syncing (NEVER wipe to 0!)
    renderDevicesList();
    const syncHint = $("dev-sync-hint"), refBtn = $("btn-refresh-devices");
    if (syncHint) syncHint.classList.remove("hidden");
    if (refBtn) refBtn.disabled = true;

    try {
      const resp = await fetchWithTimeout(cfg.url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "listDevices", adminToken: cfg.token })
      });
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      const data = await resp.json();
      if (data.status === "ok") {
        remoteDevices = Array.isArray(data.devices) ? data.devices : [];
        devicesLoadedOnce = true;
        state.cachedDevices = remoteDevices;
        saveState();
        renderDevicesList();
        if (activeDetailDeviceId && $("modal-device-detail").classList.contains("open")) {
          renderDeviceDetailSheet(activeDetailDeviceId);
        }
        return true;
      } else {
        if (!silent) showSnackbar(data.message || "Lỗi xác thực API Thiết bị.", "err");
        return false;
      }
    } catch (_) {
      if (!silent) showSnackbar("Không kết nối được API — giữ nguyên danh sách cũ.", "warn");
      return false;
    } finally {
      if (syncHint) syncHint.classList.add("hidden");
      if (refBtn) refBtn.disabled = false;
    }
  }

  async function callDeviceAdminAction(payload, okMsg, triggerBtn = null) {
    const cfg = getDeviceApiConfig();
    if (!cfg.url) return false;
    const origText = triggerBtn ? triggerBtn.textContent : "";
    let succeeded = false;
    if (triggerBtn) { triggerBtn.disabled = true; triggerBtn.textContent = "⏳ Đang lưu..."; }
    try {
      const resp = await fetchWithTimeout(cfg.url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ ...payload, adminToken: cfg.token })
      });
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      const data = await resp.json();
      if (data.status === "ok") {
        succeeded = true;
        // Wait for server confirmation list before displaying new name/status!
        await fetchRemoteDevices(true);
        NativeBridge.haptic("success");
        showSnackbar(okMsg, "ok");
        return true;
      } else {
        NativeBridge.haptic("error");
        showSnackbar(data.message || "Thao tác thất bại.", "err");
        return false;
      }
    } catch (_) {
      NativeBridge.haptic("error");
      showSnackbar("Lỗi kết nối mạng — giữ nguyên thông tin cũ.", "err");
      return false;
    } finally {
      if (triggerBtn) {
        triggerBtn.disabled = false;
        if (!succeeded || triggerBtn.id !== "btn-dev-detail-toggle-lock") {
          triggerBtn.textContent = origText;
        }
      }
    }
  }

  function setQrManagerSubTab(sub) {
    qmSubTab = sub;
    const seg = $("qr-mgr-seg");
    seg.classList.remove("at-second", "at-third");
    if (sub === "multi") seg.classList.add("at-second");
    if (sub === "devices") seg.classList.add("at-third");
    document.querySelectorAll("[data-qm-tab]").forEach(b => b.classList.toggle("active", b.dataset.qmTab === sub));
    $("qm-panel-onetime").classList.toggle("hidden", sub !== "onetime");
    $("qm-panel-multi").classList.toggle("hidden", sub !== "multi");
    $("qm-panel-devices").classList.toggle("hidden", sub !== "devices");

    if (sub === "onetime") startOneTimeQrSession();
    else {
      clearOneTimeTimers();
      NativeBridge.stopOneTimeQrServer();
      if (sub === "multi") renderMultiQrPanel();
      if (sub === "devices") { renderLanLog(); fetchRemoteDevices(false); }
    }
  }

  function openQrManagerModal(initialSubTab = "onetime") {
    $("modal-qr-manager").classList.add("open");
    setQrManagerSubTab(initialSubTab);
  }

  function closeQrManagerModal() {
    const dm = $("modal-device-detail");
    if (dm && dm.classList.contains("open")) dm.classList.remove("open");
    activeDetailDeviceId = null;
    const m = $("modal-qr-manager");
    if (m && m.classList.contains("open")) m.classList.remove("open");
    clearOneTimeTimers();
    NativeBridge.stopOneTimeQrServer();
  }

  /* =========================================================================
     12. MODULE 7: CÀI ĐẶT & SAO LƯU / KHÔI PHỤC
     ========================================================================= */
  function renderSettingsTab() {
    const bInfo = NativeBridge.getAppBuildInfo();
    $("app-build-info-lbl").textContent = `Quản Lý Tài v${bInfo.versionName || "5.7.0"} · Build ${bInfo.versionCode || 14}`;
    $("chk-app-lock").checked = localStorage.getItem("isAppLocked") === "true";
    $("chk-app-bio").checked = localStorage.getItem("useBiometric") !== "false";
    $("set-app-password").value = localStorage.getItem("appPin") || "18121997";
    $("set-wapi-key").value = state.weatherApiKey || "";
    $("set-vc-key").value = state.vcApiKey || "";

    const order = getMainTabOrder().filter(id => id !== "tab-cai-dat");
    $("sort-tab-list").innerHTML = order.map((id, idx) => `
      <div class="sort-item">
        <span style="font-weight:800; font-size:13.5px;">${DASH_DATA[id].icon} ${DASH_DATA[id].title}</span>
        <div style="display:flex; gap:6px;">
          <button type="button" class="sort-btn-sm up" data-sort-up="${id}" ${idx === 0 ? "disabled" : ""}>▲</button>
          <button type="button" class="sort-btn-sm down" data-sort-down="${id}" ${idx === order.length - 1 ? "disabled" : ""}>▼</button>
        </div>
      </div>
    `).join("");

    $("settings-saved-locs").innerHTML = state.savedLocations.map((sl, idx) => `
      <div class="settings-loc-row">
        <div style="min-width:0; flex:1;"><div style="font-size:13.5px; font-weight:800;">${escapeHtml(sl.name)}</div><div style="font-size:12px; color:var(--text-sub);" class="mono">${Number(sl.lat).toFixed(3)}, ${Number(sl.lon).toFixed(3)}</div></div>
        ${state.savedLocations.length > 1 ? `<button type="button" class="mini-del-btn" data-del-saved-loc="${idx}">Xóa</button>` : `<span style="font-size:12px; color:var(--text-sub); font-weight:700;">Mặc định</span>`}
      </div>
    `).join("");
  }

  /* =========================================================================
     13. SYSTEM CALLBACKS & EVENT BINDINGS
     ========================================================================= */
  global.__onNativeInsets = function (topDp, bottomDp, imeVisible, leftDp, rightDp) {
    const root = document.documentElement;
    root.style.setProperty("--safe-top", Math.max(0, Number(topDp) || 0) + "px");
    root.style.setProperty("--safe-bottom", Math.max(0, Number(bottomDp) || 0) + "px");
    root.style.setProperty("--safe-left", Math.max(0, Number(leftDp) || 0) + "px");
    root.style.setProperty("--safe-right", Math.max(0, Number(rightDp) || 0) + "px");
    document.body.classList.toggle("ime-open", !!imeVisible);
  };
  global.__onAppLifecycle = function (phase) {
    if (phase === "pause") {
      if (otPollInterval) { clearInterval(otPollInterval); otPollInterval = null; }
    } else if (phase === "resume") {
      if (qmSubTab === "devices" && $("modal-qr-manager").classList.contains("open")) {
        fetchRemoteDevices(true);
      }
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
    if ($("modal-device-detail").classList.contains("open")) { $("modal-device-detail").classList.remove("open"); activeDetailDeviceId = null; return "handled"; }
    if ($("modal-qr-manager").classList.contains("open")) { closeQrManagerModal(); return "handled"; }
    for (const mid of ["input-modal", "fin-bottom-modal", "fin-settings-modal"]) {
      if ($(mid).classList.contains("open")) { $(mid).classList.remove("open"); return "handled"; }
    }
    if (activeTab !== "tab-home") { switchTab("tab-home"); return "handled"; }
    return "exit";
  };

  function bindEvents() {
    // Master Lock Screen
    $("btn-biometric-unlock").addEventListener("click", async () => {
      const r = await NativeBridge.authenticateBiometric();
      if (r && r.ok) unlockMasterSuccess();
      else if (r && r.error) $("master-lock-err").textContent = r.error;
    });
    const checkMasterPin = () => {
      const pass = localStorage.getItem("appPin") || "18121997";
      if ($("master-pin-input").value === pass) { NativeBridge.haptic("success"); unlockMasterSuccess(); }
      else { NativeBridge.haptic("error"); $("master-lock-err").textContent = "Sai mật khẩu!"; $("master-pin-input").value = ""; }
    };
    $("btn-pin-unlock").addEventListener("click", checkMasterPin);
    $("master-pin-input").addEventListener("keydown", e => { if (e.key === "Enter") checkMasterPin(); });

    // Top Header & Home & Dock Navigation
    $("btn-toggle-theme").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      NativeBridge.applyTheme(state.theme); $("btn-toggle-theme").textContent = state.theme === "dark" ? "☀" : "☾";
      NativeBridge.haptic("light"); saveState();
      if (activeTab === "tab-tai-chinh") renderFinanceUI();
    });
    $("btn-set-open-qr1").addEventListener("click", () => { NativeBridge.haptic("light"); openQrManagerModal("onetime"); });
    $("btn-set-open-qrm").addEventListener("click", () => { NativeBridge.haptic("light"); openQrManagerModal("multi"); });
    $("btn-set-open-dev").addEventListener("click", () => { NativeBridge.haptic("light"); openQrManagerModal("devices"); });
    $("home-weather-mini").addEventListener("click", () => { NativeBridge.haptic("light"); switchTab("tab-thoi-tiet"); });
    $("home-quick-vent").addEventListener("click", () => { NativeBridge.haptic("light"); switchTab("tab-thong-gio"); });
    $("home-quick-sched").addEventListener("click", () => { NativeBridge.haptic("light"); switchTab("tab-chia-gio"); });
    $("nav-tab-home").addEventListener("click", () => { NativeBridge.haptic("light"); switchTab("tab-home"); });

    document.addEventListener("click", e => {
      const navTarget = e.target.closest("#main-tab-container [data-tab], #dashboard-grid [data-tab]");
      if (navTarget) { NativeBridge.haptic("light"); switchTab(navTarget.dataset.tab); return; }
      const closeM = e.target.closest("[data-close-modal]");
      if (closeM) { if (closeM.dataset.closeModal === "modal-qr-manager") closeQrManagerModal(); else { $(closeM.dataset.closeModal).classList.remove("open"); if (closeM.dataset.closeModal === "modal-device-detail") activeDetailDeviceId = null; } return; }
    });
    ["fin-bottom-modal", "fin-settings-modal", "input-modal"].forEach(id => {
      $(id).addEventListener("click", e => { if (e.target === $(id)) $(id).classList.remove("open"); });
    });
    $("modal-qr-manager").addEventListener("click", e => { if (e.target === $("modal-qr-manager")) closeQrManagerModal(); });
    $("modal-device-detail").addEventListener("click", e => { if (e.target === $("modal-device-detail")) { $("modal-device-detail").classList.remove("open"); activeDetailDeviceId = null; } });

    // Tab 1: Thông gió
    $("btn-vent-loc-link").addEventListener("click", () => { NativeBridge.haptic("light"); switchTab("tab-thoi-tiet"); });
    ["nt", "dt", "nn", "dn"].forEach((id, idx, arr) => {
      const el = $(id);
      el.addEventListener("click", () => el.select());
      el.addEventListener("input", markVentResultStale);
      el.addEventListener("keydown", e => { if (e.key === "Enter") { if (idx < arr.length - 1) { $(arr[idx + 1]).focus(); $(arr[idx + 1]).select(); } else { el.blur(); runVentilation(true); } } });
    });
    $("btnTinh").addEventListener("click", () => runVentilation(true));
    $("btn-copy-vent-result").addEventListener("click", () => {
      if (!lastVentSummaryText) return;
      NativeBridge.copyText(lastVentSummaryText); NativeBridge.haptic("success");
      showSnackbar("Đã sao chép kết quả thông gió!", "ok");
    });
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
    $("btn-toggle-history").addEventListener("click", () => { historyOpen = !historyOpen; NativeBridge.haptic("light"); renderHistory(); });
    $("btn-clear-history").addEventListener("click", () => { if (!confirm("Xóa toàn bộ lịch sử tính thông gió?")) return; state.ventHistory = []; saveState(); renderHistory(); showSnackbar("Đã xóa lịch sử."); });
    $("history-card").addEventListener("click", e => {
      const row = e.target.closest("[data-restore-hist]"); if (!row) return;
      const item = state.ventHistory.find(h => h.id === row.dataset.restoreHist); if (!item) return;
      $("nt").value = item.nt; $("dt").value = item.dt; $("nn").value = item.nn; $("dn").value = item.dn;
      runVentilation(false); $("main-scroll").scrollTo({ top: 0, behavior: "smooth" });
    });

    // Tab 2: Chia giờ
    $("btn-cg-history").addEventListener("click", () => {
      NativeBridge.haptic("light"); $("mo-ta-content").classList.add("hidden"); $("view-edit").classList.add("hidden"); $("view-summary").classList.remove("hidden");
      const box = $("view-lich-su");
      if (box.classList.contains("hidden")) { renderDanhSachLichSuChiaGio(); box.classList.remove("hidden"); } else box.classList.add("hidden");
    });
    $("btn-cg-info").addEventListener("click", () => { NativeBridge.haptic("light"); $("view-lich-su").classList.add("hidden"); $("mo-ta-content").classList.toggle("hidden"); });
    $("view-summary").addEventListener("click", () => { NativeBridge.haptic("light"); $("view-summary").classList.add("hidden"); $("view-edit").classList.remove("hidden"); $("mo-ta-content").classList.add("hidden"); $("view-lich-su").classList.add("hidden"); });
    $("btn-luu-khung-sua").addEventListener("click", () => {
      NativeBridge.haptic("success");
      $("sum-sang").textContent = `${$("sang-vao").value} - ${$("sang-ra").value}`;
      $("sum-chieu").textContent = `${$("chieu-vao").value} - ${$("chieu-ra").value}`;
      $("sum-nha").textContent = `${$("so-nha").value} Nhà`;
      $("view-summary").classList.remove("hidden"); $("view-edit").classList.add("hidden");
      taoDuLieuChiaGio();
    });
    $("btn-chia-lich").addEventListener("click", () => {
      NativeBridge.haptic("light");
      schedClickCount++;
      if (schedClickCount === 1) schedClickTimer = setTimeout(() => { schedClickCount = 0; }, 900);
      if (schedClickCount === 3) {
        clearTimeout(schedClickTimer); schedClickCount = 0;
        if (confirm("Tạo lại lịch chia ngẫu nhiên mới cho ngày HÔM NAY?")) { taoDuLieuChiaGio(); showSnackbar("Đã tạo lịch chia mới!", "ok"); }
      } else if ($("ket-qua-chia-gio").classList.contains("hidden")) {
        taoDuLieuChiaGio();
      } else if (schedClickCount === 1) {
        showSnackbar("Bấm liên tiếp 3 lần để tạo lại lịch mới hôm nay.");
      }
    });
    $("btn-copy-schedule").addEventListener("click", copyCurrentScheduleText);
    $("btn-cg-fixed").addEventListener("click", () => {
      NativeBridge.haptic("light");
      const p = $("panel-co-dinh");
      if (!p.classList.contains("hidden")) { p.classList.add("hidden"); return; }
      const n = parseInt($("so-nha").value, 10) || 3;
      let fc = { isFixed: false, data: [] };
      try { fc = JSON.parse(localStorage.getItem("fixedSchedule") || '{"isFixed":false,"data":[]}'); } catch (_) {}
      if (fc.data.length !== n) {
        fc.data = []; let sv = "06:45", sr = "11:00", cv = "13:30", cr = "16:30";
        for (let i = 0; i < n; i++) { fc.data.push({ sv, sr, cv, cr }); sv = addMinutes(sv, i % 2 === 0 ? 7 : 8); sr = addMinutes(sr, i % 2 === 0 ? 8 : 7); cv = addMinutes(cv, i % 2 === 0 ? 8 : 7); cr = addMinutes(cr, i % 2 === 0 ? 7 : 8); }
      }
      $("chk-co-dinh").checked = !!fc.isFixed;
      $("form-co-dinh-list").innerHTML = fc.data.map((it, i) => `
        <div style="background:var(--bg-card); padding:8px; border-radius:10px; margin-bottom:7px; border:1px solid var(--border);">
          <div style="font-size:12px; font-weight:800; color:var(--primary); margin-bottom:5px;">🏠 NHÀ ${i + 1}</div>
          <div class="time-flex"><span style="font-size:12px; width:40px; font-weight:700;">Sáng:</span><input type="time" id="fix-sv-${i}" class="ios-input" value="${it.sv}" style="min-height:34px; font-size:14px; padding:4px;" /><span>-</span><input type="time" id="fix-sr-${i}" class="ios-input" value="${it.sr}" style="min-height:34px; font-size:14px; padding:4px;" /></div>
          <div class="time-flex" style="margin-bottom:0;"><span style="font-size:12px; width:40px; font-weight:700;">Chiều:</span><input type="time" id="fix-cv-${i}" class="ios-input" value="${it.cv}" style="min-height:34px; font-size:14px; padding:4px;" /><span>-</span><input type="time" id="fix-cr-${i}" class="ios-input" value="${it.cr}" style="min-height:34px; font-size:14px; padding:4px;" /></div>
        </div>
      `).join("");
      $("form-co-dinh-list").classList.toggle("hidden", !fc.isFixed);
      p.classList.remove("hidden");
    });
    $("chk-co-dinh").addEventListener("change", () => $("form-co-dinh-list").classList.toggle("hidden", !$("chk-co-dinh").checked));
    $("btn-luu-co-dinh").addEventListener("click", () => {
      const isFixed = $("chk-co-dinh").checked, n = parseInt($("so-nha").value, 10) || 3, data = [];
      if (isFixed) { for (let i = 0; i < n; i++) data.push({ sv: $(`fix-sv-${i}`).value, sr: $(`fix-sr-${i}`).value, cv: $(`fix-cv-${i}`).value, cr: $(`fix-cr-${i}`).value }); }
      localStorage.setItem("fixedSchedule", JSON.stringify({ isFixed, data }));
      $("panel-co-dinh").classList.add("hidden"); taoDuLieuChiaGio(); showSnackbar("Đã lưu cấu hình cố định!", "ok");
    });
    $("danh-sach-lich-su").addEventListener("click", e => {
      const btn = e.target.closest("[data-cg-hist-date]"); if (!btn) return;
      const item = getHistoryLich().find(x => x.date === btn.dataset.cgHistDate); if (!item) return;
      document.querySelector("#bang-ra-vao tbody").innerHTML = item.bangRaVao;
      document.querySelector("#bang-thong-gio tbody").innerHTML = item.bangThongGio;
      $("title-ra-vao").innerHTML = `1. LỊCH RA VÀO <span style="color:var(--text-sub); font-size:12px;">(${escapeHtml(item.date)})</span>`;
      $("title-thong-gio").innerHTML = `2. LỊCH THÔNG GIÓ <span style="color:var(--text-sub); font-size:12px;">(${escapeHtml(item.date)})</span>`;
      $("wrap-bang-ra-vao").classList.toggle("hidden", !!item.isFixed);
      $("ket-qua-chia-gio").classList.remove("hidden");
      $("view-lich-su").classList.add("hidden");
    });

    // Tab 3: Thời tiết
    $("weather-source").addEventListener("change", e => { state.weatherSource = e.target.value; saveState(); });
    $("btn-fetch-weather").addEventListener("click", () => fetchWeather());
    $("btn-push-to-vent").addEventListener("click", () => {
      if (!lastFetchedWeather) return;
      $("nn").value = String(Number(lastFetchedWeather.temp).toFixed(1).replace(/\.0$/, "")); $("dn").value = String(Math.round(lastFetchedWeather.hum));
      switchTab("tab-thong-gio"); runVentilation(true); showSnackbar("Đã đưa ngoài nhà sang Thông gió!", "ok");
    });
    $("w-24h-strip").addEventListener("click", e => {
      const c = e.target.closest("[data-pick-h]"); if (!c || !lastFetchedWeather) return;
      const h = parseInt(c.dataset.pickH, 10), slot = lastFetchedWeather.hours24?.[h]; if (!slot) return;
      lastFetchedWeather.hour = h; lastFetchedWeather.temp = slot.temp; lastFetchedWeather.hum = slot.hum;
      $("weather-hour").value = String(h); NativeBridge.haptic("light"); renderWeatherBox(true);
    });
    $("weather-location-search").addEventListener("input", e => { clearTimeout(searchTimer); const q = e.target.value; if (q.trim().length < 2) { $("location-suggestions").classList.add("hidden"); return; } searchTimer = setTimeout(() => searchLocationDual(q), 600); });
    $("location-suggestions").addEventListener("click", e => {
      const it = e.target.closest("[data-sugg-idx]"); if (!it) return;
      const picked = ($("location-suggestions")._results || [])[parseInt(it.dataset.suggIdx, 10)]; if (!picked) return;
      state.location = { name: picked.name, lat: picked.lat, lon: picked.lon }; $("weather-location-search").value = picked.name;
      $("location-suggestions").classList.add("hidden"); saveState(); renderLocationUI(); NativeBridge.haptic("light");
    });
    document.addEventListener("click", e => { const s = $("location-suggestions"); if (s && !e.target.closest("#loc-search-box")) s.classList.add("hidden"); });
    $("btn-gps-loc").addEventListener("click", async () => {
      const st = $("location-status"); st.textContent = "Đang định vị..."; st.style.color = "var(--warning)"; NativeBridge.haptic("light");
      const res = await NativeBridge.requestLocation();
      if (res && res.ok) {
        const niceName = await reverseGeocodeVN(res.lat, res.lon), label = niceName || `GPS (${res.lat.toFixed(2)}, ${res.lon.toFixed(2)})`;
        state.location = { name: label, lat: res.lat, lon: res.lon }; $("weather-location-search").value = "";
        saveState(); renderLocationUI(); st.textContent = `📍 ${label}`; st.style.color = "var(--success)"; NativeBridge.haptic("success");
      } else { st.textContent = "Chưa có GPS"; st.style.color = "var(--danger)"; NativeBridge.haptic("error"); showSnackbar(res?.error || "Vui lòng bật GPS.", "err"); }
    });
    $("saved-locs-strip").addEventListener("click", e => {
      const chip = e.target.closest("[data-pick-saved]"); if (!chip) return;
      const sl = state.savedLocations[parseInt(chip.dataset.pickSaved, 10)]; if (!sl) return;
      state.location = { ...sl }; $("weather-location-search").value = ""; saveState(); renderLocationUI(); NativeBridge.haptic("light");
    });
    $("btn-save-loc").addEventListener("click", () => {
      const loc = state.location; if (isLocationSaved(loc)) { showSnackbar("Địa điểm đã có."); return; }
      const name = prompt("Đặt tên ngắn cho vị trí:", loc.name.split(",")[0].trim()); if (!name || !name.trim()) return;
      state.savedLocations.push({ name: name.trim(), lat: loc.lat, lon: loc.lon }); state.location = { name: name.trim(), lat: loc.lat, lon: loc.lon };
      saveState(); renderLocationUI(); NativeBridge.haptic("success"); showSnackbar(`Đã lưu "${name.trim()}"`, "ok");
    });

    // Tab 4: Danh mục Excel
    $("search-danh-muc").addEventListener("input", () => {
      clearTimeout(excelSearchTimer);
      $("btn-dm-clear-search").classList.toggle("hidden", $("search-danh-muc").value.length === 0);
      excelSearchTimer = setTimeout(timKiemDanhMuc, 180);
    });
    $("btn-dm-clear-search").addEventListener("click", () => {
      $("search-danh-muc").value = ""; NativeBridge.haptic("light"); timKiemDanhMuc();
    });
    document.querySelectorAll("[data-dm-mode]").forEach(btn => btn.addEventListener("click", () => {
      const nextMode = btn.dataset.dmMode === "or" ? "or" : "and";
      if (excelSearchMode === nextMode) return;
      excelSearchMode = nextMode;
      state.excelSearchMode = nextMode;
      saveState();
      updateExcelModeUI();
      NativeBridge.haptic("light");
      timKiemDanhMuc();
    }));
    $("btn-dm-load-more").addEventListener("click", () => {
      excelPageLimit += 300; NativeBridge.haptic("light"); hienThiBangDanhMuc(excelFilteredCache, false);
    });
    $("btn-dm-upload").addEventListener("click", () => { NativeBridge.haptic("light"); $("excel-upload").click(); });
    $("excel-upload").addEventListener("change", xuLyFileExcel);
    $("btn-dm-settings").addEventListener("click", () => { NativeBridge.haptic("light"); togglePanelCaiDatDanhMuc(); });
    $("danh-sach-cot-cai-dat").addEventListener("change", e => {
      const chk = e.target.closest(".dm-col-chk"); if (!chk) return;
      const idx = parseInt(chk.dataset.colIdx, 10), allW = Array.from(document.querySelectorAll(".dm-col-w")), allC = Array.from(document.querySelectorAll(".dm-col-chk"));
      const curW = allW[idx], val = parseInt(curW.value, 10) || 0;
      if (!chk.checked) {
        curW.value = 0; curW.disabled = true;
        let given = false;
        for (let i = idx + 1; i < allC.length; i++) { if (allC[i].checked) { allW[i].value = (parseInt(allW[i].value, 10) || 0) + val; given = true; break; } }
        if (!given) { for (let i = idx - 1; i >= 0; i--) { if (allC[i].checked) { allW[i].value = (parseInt(allW[i].value, 10) || 0) + val; break; } } }
      } else { curW.disabled = false; }
    });
    $("btn-luu-dm-settings").addEventListener("click", () => {
      const fs = parseFloat(String($("set-fontsize").value).replace(",", ".")) || 14;
      excelConfig.fontSize = fs;
      const cols = Object.keys(excelConfig.cot).filter(c => !c.startsWith("__EMPTY"));
      const allC = document.querySelectorAll(".dm-col-chk"), allW = document.querySelectorAll(".dm-col-w");
      cols.forEach((c, i) => { excelConfig.cot[c].show = allC[i].checked; excelConfig.cot[c].width = parseInt(allW[i].value, 10) || 0; });
      localStorage.setItem("cauHinhBangExcel", JSON.stringify(excelConfig));
      $("panel-cai-dat-danh-muc").classList.add("hidden"); timKiemDanhMuc(); showSnackbar("Đã áp dụng cài đặt bảng!", "ok");
    });

    // Tab 5: Tài chính
    $("btn-fin-add").addEventListener("click", () => { NativeBridge.haptic("light"); populateFinanceInputTags(); switchFinInputTab("cn"); $("input-modal").classList.add("open"); });
    $("btn-update-finance").addEventListener("click", () => { NativeBridge.haptic("light"); fetchAllFinanceData(); });
    $("btn-fin-settings").addEventListener("click", () => {
      NativeBridge.haptic("light");
      $("gas-url-modal").value = localStorage.getItem("gasWebAppUrl") || DEFAULT_FINANCE_API_URL;
      $("inp-budget").value = localStorage.getItem("myBudget") || "";
      $("fin-settings-modal").classList.add("open");
    });
    $("btn-save-fin-settings").addEventListener("click", () => {
      const u = $("gas-url-modal").value.trim(), b = $("inp-budget").value.trim();
      if (!u) { showSnackbar("Vui lòng nhập link Google Script!", "err"); return; }
      localStorage.setItem("gasWebAppUrl", u); localStorage.setItem("myBudget", b);
      $("fin-settings-modal").classList.remove("open"); fetchAllFinanceData(); showSnackbar("Đã lưu cài đặt Tài chính!", "ok");
    });
    $("btn-toggle-debt").addEventListener("click", () => { NativeBridge.haptic("light"); finDebtHidden = !finDebtHidden; renderFinanceUI(); });
    $("finYearSelect").addEventListener("change", renderFinanceUI);
    $("finMonthSelect").addEventListener("change", renderFinanceUI);
    $("card-fin-cn").addEventListener("click", () => { NativeBridge.haptic("light"); openFinanceDetailModal("💰 CÁ NHÂN", "caNhan"); });
    $("card-fin-cc").addEventListener("click", () => { NativeBridge.haptic("light"); openFinanceDetailModal("👥 CHI CHUNG", "chiChung"); });
    $("btn-multi-invoice").addEventListener("click", () => { NativeBridge.haptic("light"); openMultiExportModal(); });
    $("debt-list-container").addEventListener("click", e => {
      const card = e.target.closest("[data-debt-idx]"); if (!card) return;
      NativeBridge.haptic("light"); openFinanceDebtModal(parseInt(card.dataset.debtIdx, 10));
    });
    $("fin-modal-body").addEventListener("click", async e => {
      const sBtn = e.target.closest("[data-export-single-inv]");
      if (sBtn) {
        const p = finRawData.tongNo?.[parseInt(sBtn.dataset.exportSingleInv, 10)]; if (!p) return;
        sBtn.disabled = true; sBtn.textContent = "⏳ Đang lưu...";
        const ok = await saveInvoiceToGallery(p);
        sBtn.textContent = ok ? "✅ Đã lưu ảnh" : "❌ Lỗi xuất";
        showSnackbar(ok ? "Đã lưu ảnh vào Pictures/QuanLyTai!" : "Không thể lưu ảnh.", ok ? "ok" : "err");
        setTimeout(() => { sBtn.disabled = false; sBtn.textContent = "📸 Lưu ảnh"; }, 1600);
        return;
      }
      const shBtn = e.target.closest("[data-share-single-inv]");
      if (shBtn) {
        const p = finRawData.tongNo?.[parseInt(shBtn.dataset.shareSingleInv, 10)]; if (!p) return;
        shBtn.disabled = true; shBtn.textContent = "⏳ Đang tạo...";
        const ok = await shareInvoiceDirectly(p);
        showSnackbar(ok ? "Đã mở bảng chia sẻ ảnh hóa đơn!" : "Không thể xuất ảnh.", ok ? "ok" : "err");
        shBtn.disabled = false; shBtn.textContent = "📤 Chia sẻ";
        return;
      }
      if (e.target.id === "chk-export-all") {
        document.querySelectorAll(".chk-export-item").forEach(c => c.checked = e.target.checked);
        return;
      }
      if (e.target.id === "btn-exec-multi-inv") {
        const checked = document.querySelectorAll(".chk-export-item:checked");
        if (!checked.length) { showSnackbar("Chọn ít nhất 1 người!", "err"); return; }
        e.target.disabled = true; e.target.textContent = "⏳ ĐANG XUẤT HÀNG LOẠT...";
        let count = 0;
        for (const c of checked) {
          const p = finRawData.tongNo?.[parseInt(c.value, 10)];
          if (p && await saveInvoiceToGallery(p)) count++;
          await new Promise(r => setTimeout(r, 400));
        }
        e.target.textContent = `✅ ĐÃ LƯU ${count} ẢNH`;
        showSnackbar(`Đã lưu ${count} ảnh hóa đơn vào Pictures/QuanLyTai!`, "ok");
        setTimeout(() => $("fin-bottom-modal").classList.remove("open"), 1200);
      }
    });

    // Finance Input Modal Events
    document.querySelectorAll("[data-fin-tab]").forEach(b => b.addEventListener("click", () => { NativeBridge.haptic("light"); switchFinInputTab(b.dataset.finTab); }));
    $("inp-cc-participants").addEventListener("input", updatePayerSelect);
    $("inp-cc-payer").addEventListener("change", () => $("cc-payer-amount-box").classList.toggle("hidden", $("inp-cc-payer").value === "Tôi"));
    $("input-modal").addEventListener("click", e => {
      const cn = e.target.closest("[data-cn-tag]");
      if (cn) {
        NativeBridge.haptic("light"); $("inp-cn-content").value = cn.dataset.cnTag; $("inp-cn-amount").value = getRecentAmountCN(cn.dataset.cnTag);
        document.querySelectorAll("#tags-cn-content .tag-chip").forEach(x => x.classList.remove("active")); cn.classList.add("active"); return;
      }
      const cc = e.target.closest("[data-cc-tag]");
      if (cc) {
        NativeBridge.haptic("light"); $("inp-cc-content").value = cc.dataset.ccTag;
        document.querySelectorAll("#tags-cc-content .tag-chip").forEach(x => x.classList.remove("active")); cc.classList.add("active"); return;
      }
      const part = e.target.closest("[data-cc-part]");
      if (part) {
        NativeBridge.haptic("light"); const name = part.dataset.ccPart;
        const arr = $("inp-cc-participants").value.split(",").map(s => s.trim()).filter(Boolean), idx = arr.indexOf(name);
        if (idx > -1) { arr.splice(idx, 1); part.classList.remove("active"); } else { arr.push(name); part.classList.add("active"); }
        $("inp-cc-participants").value = arr.join(", "); updatePayerSelect(); return;
      }
      const cv = e.target.closest("[data-cv-person]");
      if (cv) {
        NativeBridge.haptic("light"); $("inp-cv-person").value = cv.dataset.cvPerson;
        document.querySelectorAll("#tags-cv-person .tag-chip").forEach(x => x.classList.remove("active")); cv.classList.add("active"); return;
      }
      const tn = e.target.closest("[data-tn-person]");
      if (tn) {
        NativeBridge.haptic("light"); const name = tn.dataset.tnPerson, p = (finRawData.tongNo || []).find(x => x.name === name); if (!p) return;
        document.querySelectorAll("#tags-tn-person .tag-chip").forEach(x => x.classList.remove("active")); tn.classList.add("active");
        $("tn-selected-name").textContent = `Khoản nợ của ${name}`; $("tn-selected-name").dataset.personName = name;
        let html = "", idx = 0;
        (p.loans || []).forEach(l => { html += `<div class="debt-check-item"><label><input type="checkbox" class="chk-debt-item" value="${l.amount}" data-type="loan" data-idx="${idx++}" /><div><div>Vay: ${escapeHtml(l.reason || "Không rõ")}</div><div style="font-size:12px; color:var(--text-sub);">${escapeHtml(l.time || "")}</div></div></label><span style="font-weight:900; color:var(--danger);" class="mono">${formatMoney(l.amount)}</span></div>`; });
        (p.commonExpenses || []).forEach(c => { html += `<div class="debt-check-item"><label><input type="checkbox" class="chk-debt-item" value="${c.amount}" data-type="common" data-idx="${idx++}" /><div><div>Chung: ${escapeHtml(c.content || "")}</div><div style="font-size:12px; color:var(--text-sub);">${escapeHtml(c.time || "")}</div></div></label><span style="font-weight:900; color:var(--danger);" class="mono">${formatMoney(c.amount)}</span></div>`; });
        $("tn-debt-items-list").innerHTML = html; $("chk-tn-all").checked = false; $("inp-tn-amount").value = 0; $("tn-debt-container").classList.remove("hidden");
      }
    });
    $("chk-tn-all").addEventListener("change", () => { document.querySelectorAll(".chk-debt-item").forEach(c => c.checked = $("chk-tn-all").checked); calcRepaymentTotal(); });
    $("tn-debt-items-list").addEventListener("change", e => { if (e.target.classList.contains("chk-debt-item")) calcRepaymentTotal(); });
    $("btn-submit-tx").addEventListener("click", submitFinanceTx);

    // QR & Device Manager (Inside Cài đặt Modal)
    document.querySelectorAll("[data-qm-tab]").forEach(b => b.addEventListener("click", () => { NativeBridge.haptic("light"); setQrManagerSubTab(b.dataset.qmTab); }));
    $("btn-new-onetime-qr").addEventListener("click", () => { NativeBridge.haptic("success"); startOneTimeQrSession(); });
    $("btn-copy-ot-code").addEventListener("click", () => {
      if (!activeOtSession?.code) return;
      NativeBridge.copyText(activeOtSession.code); NativeBridge.haptic("success"); showSnackbar("Đã chép mã 6 số 1 lần!", "ok");
    });
    $("btn-copy-ot-invite").addEventListener("click", () => {
      if (!activeOtSession?.url || !activeOtSession?.code) { showSnackbar("Chưa có QR 1 lần đang hoạt động.", "warn"); return; }
      const cleanUrl = String(activeOtSession.url || "").split("#")[0];
      const txt = `Tải trực tiếp ứng dụng Thông gió (.apk):\n${cleanUrl}\nMã kích hoạt 1 lần: ${activeOtSession.code}`;
      NativeBridge.copyText(txt); NativeBridge.haptic("success"); showSnackbar("Đã chép Link tải 1 lần + Mã 6 số!", "ok");
    });
    $("btn-toggle-ot-mode").addEventListener("click", () => {
      NativeBridge.haptic("light");
      otMode = (otMode === "lan") ? "auto" : "lan";
      startOneTimeQrSession();
    });
    $("btn-switch-multi-from-ot").addEventListener("click", () => { NativeBridge.haptic("light"); setQrManagerSubTab("multi"); });
    $("btn-toggle-code-mask").addEventListener("click", () => { multiCodeRevealed = !multiCodeRevealed; NativeBridge.haptic("light"); renderMultiQrPanel(); });
    $("btn-save-multi-qr").addEventListener("click", () => {
      const ok = NativeBridge.saveMultiQrToGallery(state.customQrUrl || "");
      NativeBridge.haptic(ok ? "success" : "warning");
      showSnackbar(ok ? "Đã lưu ảnh QR vào Pictures/ThongGioQR!" : "Mở trên bản APK gốc để lưu ảnh.", ok ? "ok" : "warn");
    });
    $("btn-copy-multi-info").addEventListener("click", () => {
      if (!multiBundle?.url) return;
      const txt = `Tải ứng dụng Thông gió:\n${multiBundle.url}\nMã kích hoạt: ${multiBundle.multiCode || "886897"}`;
      NativeBridge.copyText(txt); NativeBridge.haptic("success"); showSnackbar("Đã chép Link tải + Mã nhiều lần!", "ok");
    });
    $("btn-toggle-qr-adv").addEventListener("click", () => $("qr-adv-panel").classList.toggle("hidden"));
    $("btn-save-qr-url").addEventListener("click", () => { state.customQrUrl = $("inp-custom-qr-url").value.trim(); saveState(); renderMultiQrPanel(); $("qr-adv-panel").classList.add("hidden"); showSnackbar("Đã lưu link tải QR!", "ok"); });

    $("btn-refresh-devices").addEventListener("click", () => { NativeBridge.haptic("light"); fetchRemoteDevices(false); });
    $("inp-dev-search").addEventListener("input", e => {
      devSearchQuery = e.target.value || "";
      $("btn-dev-clear-search").classList.toggle("hidden", devSearchQuery.length === 0);
      renderDevicesList();
    });
    $("btn-dev-clear-search").addEventListener("click", () => {
      $("inp-dev-search").value = ""; devSearchQuery = "";
      $("btn-dev-clear-search").classList.add("hidden");
      NativeBridge.haptic("light"); renderDevicesList();
    });
    document.querySelectorAll("[data-dev-filter]").forEach(btn => btn.addEventListener("click", () => {
      devFilterStatus = btn.dataset.devFilter || "all";
      document.querySelectorAll("[data-dev-filter]").forEach(b => b.classList.toggle("active", b === btn));
      NativeBridge.haptic("light"); renderDevicesList();
    }));
    $("btn-toggle-dev-cfg").addEventListener("click", () => { NativeBridge.haptic("light"); $("dev-cfg-drawer").classList.toggle("hidden"); });
    $("btn-save-dev-cfg").addEventListener("click", () => {
      state.deviceApiUrlOverride = $("inp-dev-api-url").value.trim();
      state.deviceAdminTokenOverride = $("inp-dev-admin-token").value.trim();
      saveState(); $("dev-cfg-drawer").classList.add("hidden"); fetchRemoteDevices(false);
    });
    $("btn-clear-lan-log").addEventListener("click", () => { state.lanIssueLog = []; saveState(); renderLanLog(); showSnackbar("Đã xóa nhật ký cục bộ."); });
    $("dev-list-box").addEventListener("click", e => {
      const row = e.target.closest("[data-dev-open]");
      if (!row) return;
      NativeBridge.haptic("light");
      openDeviceDetailModal(row.dataset.devOpen);
    });

    $("btn-dev-detail-save-alias").addEventListener("click", () => {
      if (!activeDetailDeviceId) return;
      const newAlias = $("inp-dev-detail-alias").value.trim().slice(0, 26);
      // Old name stays intact in UI until server confirms update!
      callDeviceAdminAction(
        { action: "updateDevice", deviceId: activeDetailDeviceId, alias: newAlias },
        "Đã cập nhật tên thiết bị!",
        $("btn-dev-detail-save-alias")
      );
    });
    $("inp-dev-detail-alias").addEventListener("keydown", e => {
      if (e.key === "Enter") $("btn-dev-detail-save-alias").click();
    });

    $("btn-dev-detail-toggle-lock").addEventListener("click", () => {
      if (!activeDetailDeviceId) return;
      const d = remoteDevices.find(x => x.deviceId === activeDetailDeviceId);
      if (!d) return;
      if (d.status === "locked") {
        callDeviceAdminAction(
          { action: "updateDevice", deviceId: d.deviceId, deviceStatus: "active", lockReason: "" },
          "Đã mở khóa thiết bị!",
          $("btn-dev-detail-toggle-lock")
        );
      } else {
        NativeBridge.haptic("light");
        $("inp-dev-lock-reason").value = d.lockReason || "Quản trị viên đã thu hồi quyền truy cập.";
        $("dev-lock-reason-wrap").classList.remove("hidden");
        setTimeout(() => { try { $("inp-dev-lock-reason").focus(); } catch (_) {} }, 80);
      }
    });

    $("btn-dev-cancel-lock").addEventListener("click", () => {
      $("dev-lock-reason-wrap").classList.add("hidden");
    });

    $("btn-dev-confirm-lock").addEventListener("click", () => {
      if (!activeDetailDeviceId) return;
      const reason = $("inp-dev-lock-reason").value.trim();
      callDeviceAdminAction(
        { action: "updateDevice", deviceId: activeDetailDeviceId, deviceStatus: "locked", lockReason: reason },
        "Đã khóa thiết bị từ xa!",
        $("btn-dev-confirm-lock")
      );
    });

    $("btn-dev-detail-merge").addEventListener("click", () => {
      if (!activeDetailDeviceId) return;
      const remId = $("sel-dev-merge-target").value;
      if (!remId || remId === activeDetailDeviceId) return;
      const remDev = remoteDevices.find(x => x.deviceId === remId);
      if (!confirm(`Gộp dòng "${getShortDeviceName(remDev)}" vào thiết bị này và xóa dòng trùng?`)) return;
      callDeviceAdminAction(
        { action: "mergeDevices", keepDeviceId: activeDetailDeviceId, removeDeviceId: remId },
        "Đã gộp thành công 1 thiết bị duy nhất!",
        $("btn-dev-detail-merge")
      );
    });

    $("btn-dev-detail-delete").addEventListener("click", async () => {
      if (!activeDetailDeviceId) return;
      const d = remoteDevices.find(x => x.deviceId === activeDetailDeviceId);
      if (!confirm(`Xóa "${getShortDeviceName(d)}" khỏi danh sách quản lý?`)) return;
      const ok = await callDeviceAdminAction(
        { action: "deleteDevice", deviceId: activeDetailDeviceId },
        "Đã xóa khỏi danh sách.",
        $("btn-dev-detail-delete")
      );
      if (ok) {
        $("modal-device-detail").classList.remove("open");
        activeDetailDeviceId = null;
      }
    });

    // Tab 7: Cài đặt
    $("btn-save-security").addEventListener("click", () => {
      localStorage.setItem("isAppLocked", $("chk-app-lock").checked ? "true" : "false");
      localStorage.setItem("useBiometric", $("chk-app-bio").checked ? "true" : "false");
      const p = $("set-app-password").value.trim();
      if (p.length >= 4) localStorage.setItem("appPin", p);
      NativeBridge.haptic("success"); showSnackbar("Đã lưu cài đặt bảo mật!", "ok");
    });
    const buildBackupPayload = () => ({
      schemaVersion: 2,
      app: "QuanLyTai",
      exportedAt: new Date().toISOString(),
      fixedSchedule: localStorage.getItem("fixedSchedule"),
      lichSuChiaGio: localStorage.getItem("lichSuChiaGio"),
      duLieuExcelOffline: localStorage.getItem("duLieuExcelOffline"),
      cauHinhBangExcel: localStorage.getItem("cauHinhBangExcel"),
      mainTabOrder: localStorage.getItem("mainTabOrder"),
      gasWebAppUrl: localStorage.getItem("gasWebAppUrl"),
      myBudget: localStorage.getItem("myBudget"),
      masterState: localStorage.getItem(STORAGE_KEY)
    });

    $("btn-pick-apk-update").addEventListener("click", () => {
      NativeBridge.haptic("light");
      if (!NativeBridge.pickApkForUpdate()) {
        showSnackbar("Tính năng cập nhật bằng file .apk chỉ hoạt động trên máy Android.", "warn");
      }
    });

    $("btn-export-json").addEventListener("click", () => {
      const fn = `QuanLyTai_Backup_${getLocalDateStr()}.json`;
      const ok = NativeBridge.saveTextFile(fn, JSON.stringify(buildBackupPayload(), null, 2), "application/json");
      NativeBridge.haptic(ok ? "success" : "error");
      showSnackbar(ok ? `Đã lưu ${fn} vào Downloads!` : "Lỗi lưu file sao lưu.", ok ? "ok" : "err");
    });

    $("btn-share-json").addEventListener("click", () => {
      const fn = `QuanLyTai_Backup_${getLocalDateStr()}.json`;
      const content = JSON.stringify(buildBackupPayload(), null, 2);
      const ok = NativeBridge.shareTextFile(fn, content, "application/json") || NativeBridge.saveTextFile(fn, content, "application/json");
      NativeBridge.haptic(ok ? "success" : "error");
      showSnackbar(ok ? "Đã mở bảng chia sẻ tệp sao lưu!" : "Không thể chia sẻ file sao lưu.", ok ? "ok" : "err");
    });

    $("btn-import-json").addEventListener("click", () => { NativeBridge.haptic("light"); $("import-json-file").click(); });
    $("import-json-file").addEventListener("change", e => {
      const file = e.target.files?.[0]; if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const d = JSON.parse(ev.target.result);
          const knownKeys = ["fixedSchedule", "lichSuChiaGio", "duLieuExcelOffline", "cauHinhBangExcel", "mainTabOrder", "gasWebAppUrl", "myBudget", "masterState"];
          const hasValidKey = d && typeof d === "object" && knownKeys.some(k => d[k] != null);
          if (!hasValidKey) { showSnackbar("File JSON không phải bản sao lưu của Quản Lý Tài!", "err"); return; }
          if (!confirm("Khôi phục dữ liệu từ file sao lưu này? Dữ liệu hiện tại trên máy sẽ được cập nhật.")) return;
          ["fixedSchedule", "lichSuChiaGio", "duLieuExcelOffline", "cauHinhBangExcel", "mainTabOrder", "gasWebAppUrl", "myBudget"].forEach(k => { if (typeof d[k] === "string") localStorage.setItem(k, d[k]); });
          if (typeof d.masterState === "string") localStorage.setItem(STORAGE_KEY, d.masterState);
          NativeBridge.haptic("success"); showSnackbar("Khôi phục thành công! Đang áp dụng...", "ok");
          setTimeout(() => location.reload(), 900);
        } catch (_) { showSnackbar("File không đúng định dạng sao lưu!", "err"); }
      };
      reader.readAsText(file); e.target.value = "";
    });
    $("sort-tab-list").addEventListener("click", e => {
      const up = e.target.closest("[data-sort-up]"), dn = e.target.closest("[data-sort-down]");
      if (!up && !dn) return;
      const arr = getMainTabOrder(), id = up ? up.dataset.sortUp : dn.dataset.sortDown, idx = arr.indexOf(id);
      if (up && idx > 0) { [arr[idx], arr[idx - 1]] = [arr[idx - 1], arr[idx]]; }
      if (dn && idx >= 0 && idx < arr.length - 2) { [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]]; }
      localStorage.setItem("mainTabOrder", JSON.stringify(arr));
      NativeBridge.haptic("light"); renderNavAndDashboard(); renderSettingsTab();
    });
    $("btn-save-wkeys").addEventListener("click", () => { state.weatherApiKey = $("set-wapi-key").value.trim(); state.vcApiKey = $("set-vc-key").value.trim(); saveState(); NativeBridge.haptic("success"); showSnackbar("Đã lưu API Thời tiết!", "ok"); });
    $("settings-saved-locs").addEventListener("click", e => {
      const btn = e.target.closest("[data-del-saved-loc]"); if (!btn || state.savedLocations.length <= 1) return;
      state.savedLocations.splice(parseInt(btn.dataset.delSavedLoc, 10), 1); saveState(); renderLocationUI(); renderSettingsTab(); showSnackbar("Đã xóa địa điểm.");
    });
    $("btn-clear-cg").addEventListener("click", () => { if (!confirm("Xóa toàn bộ lịch sử Chia giờ?")) return; localStorage.removeItem("lichSuChiaGio"); showSnackbar("Đã xóa lịch sử Chia giờ!"); });
    $("btn-clear-excel").addEventListener("click", () => { if (!confirm("Xóa dữ liệu Danh mục Excel?")) return; localStorage.removeItem("duLieuExcelOffline"); localStorage.removeItem("cauHinhBangExcel"); excelData = []; excelSearchIndex = []; excelActiveTokens = []; $("search-danh-muc").value = ""; $("btn-dm-clear-search").classList.add("hidden"); hienThiBangDanhMuc([]); showSnackbar("Đã xóa Danh mục Excel!"); });
    $("btn-clear-wcache").addEventListener("click", () => { weatherCache = {}; todayHours24 = null; saveWeatherCache(); showSnackbar("Đã xóa bộ nhớ đệm Thời tiết!"); });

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

  function bootModulesAfterUnlock() {
    const now = new Date();
    $("home-date-lbl").textContent = now.toLocaleDateString("vi-VN", { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric" });

    renderNavAndDashboard();
    $("nt").value = state.lastInputs?.nt ?? "22"; $("dt").value = state.lastInputs?.dt ?? "73";
    $("nn").value = state.lastInputs?.nn ?? "28"; $("dn").value = state.lastInputs?.dn ?? "75";
    initWeatherOptions(); renderLocationUI(); renderHistory();

    // Restore Chia giờ
    if (localStorage.getItem("sumSang")) $("sum-sang").textContent = localStorage.getItem("sumSang");
    if (localStorage.getItem("sumChieu")) $("sum-chieu").textContent = localStorage.getItem("sumChieu");
    if (localStorage.getItem("sumNha")) $("sum-nha").textContent = localStorage.getItem("sumNha");
    const todayVN = now.toLocaleDateString("vi-VN"), todaySched = getHistoryLich().find(x => x.date === todayVN);
    if (todaySched) {
      document.querySelector("#bang-ra-vao tbody").innerHTML = todaySched.bangRaVao;
      document.querySelector("#bang-thong-gio tbody").innerHTML = todaySched.bangThongGio;
      $("wrap-bang-ra-vao").classList.toggle("hidden", !!todaySched.isFixed);
      $("ket-qua-chia-gio").classList.remove("hidden");
    } else {
      taoDuLieuChiaGio();
    }

    // Restore Excel Danh mục
    updateExcelModeUI();
    const savedDM = localStorage.getItem("duLieuExcelOffline");
    if (savedDM) {
      try {
        excelData = JSON.parse(savedDM) || [];
        rebuildExcelSearchIndex();
        const sc = localStorage.getItem("cauHinhBangExcel");
        if (sc) excelConfig = JSON.parse(sc); else taoCauHinhMacDinhExcel();
        hienThiBangDanhMuc(excelData);
      } catch (_) {}
    }

    // Init Finance & silent background weather + finance refresh
    updateHomeQuickWidgets();
    initFinanceDateSelectors();
    fetchAllFinanceData();
    fetchWeather({ date: getLocalDateStr(), hour: "current", silent: true, quiet: true });
  }

  function boot() {
    const insets = NativeBridge.getSafeInsets();
    if (insets) global.__onNativeInsets(insets.top, insets.bottom, insets.imeVisible, insets.left, insets.right);
    loadStorage();
    NativeBridge.applyTheme(state.theme);
    $("btn-toggle-theme").textContent = state.theme === "dark" ? "☀" : "☾";
    bindEvents();
    initMasterLock();
  }

  document.addEventListener("DOMContentLoaded", boot);
})(window);
