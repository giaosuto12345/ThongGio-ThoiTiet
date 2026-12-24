/**
 * ============================================================================
 * GOOGLE APPS SCRIPT — QUẢN LÝ THIẾT BỊ & CHỐNG TRÙNG (QUẢN LÝ TÀI & THÔNG GIÓ v5.7)
 * ============================================================================
 * HƯỚNG DẪN CẬP NHẬT / CÀI ĐẶT:
 * 1. Mở Google Sheet quản lý thiết bị -> Tiện ích mở rộng -> Apps Script.
 * 2. Xóa hết mã cũ, dán toàn bộ tệp này vào -> bấm Lưu (Ctrl+S).
 * 3. Bấm Triển khai (Deploy):
 *    - Nếu cài mới: Tùy chọn triển khai mới -> Ứng dụng web -> Thực thi: Tôi | Quyền truy cập: Bất kỳ ai.
 *    - Nếu đã có link cũ: Quản lý các bản triển khai -> biểu tượng cây bút -> Phiên bản mới -> Triển khai
 *      (giữ nguyên y hệt đường link /exec cũ, KHÔNG cần đổi DEVICE_API_URL trên GitHub).
 */

const SHEET_DEVICES = "ThietBi";
const SHEET_ONETIME = "MaMotLan";
const ADMIN_TOKEN = "TG97_ADMIN_2026";
const DEFAULT_APK_URL = "https://github.com/giaosuto12345/ThongGio-ThoiTiet/releases/latest/download/ThongGio-CaiDat.apk";
const ONETIME_TTL_MS = 30 * 60 * 1000; // 30 phút

function getOrCreateDeviceSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_DEVICES);
  if (!sh) {
    sh = ss.insertSheet(SHEET_DEVICES);
    sh.appendRow([
      "deviceId", "alias", "deviceModel", "androidVersion",
      "source", "appVersion", "firstSeen", "lastSeen",
      "openCount", "status", "lockReason", "hwKey"
    ]);
    sh.getRange(1, 1, 1, 12).setFontWeight("bold");
    sh.setFrozenRows(1);
    return sh;
  }
  // Auto-upgrade existing 11-column v5.0-v5.4 sheet by adding col 12 "hwKey"
  const lastCol = Math.max(11, sh.getLastColumn());
  const hdrs = sh.getRange(1, 1, 1, lastCol).getValues()[0].map(h => String(h || "").trim());
  if (hdrs.indexOf("hwKey") === -1) {
    sh.getRange(1, 12).setValue("hwKey").setFontWeight("bold");
  }
  return sh;
}

function getOrCreateOneTimeSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_ONETIME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_ONETIME);
    sh.appendRow([
      "token", "code", "apkUrl", "createdAt", "expiresAtMs",
      "codeStatus", "usedByDeviceId", "usedAt"
    ]);
    sh.getRange(1, 1, 1, 8).setFontWeight("bold");
    sh.setFrozenRows(1);
  }
  return sh;
}

function nowVN_() {
  return Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss");
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function randomToken_(len) {
  const chars = "abcdefghjkmnpqrstuvwxyz23456789";
  let out = "";
  for (let i = 0; i < len; i++) {
    out += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return out;
}

function random6Digits_() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function findRowByCol_(sh, colIdx1Based, targetVal) {
  const needle = String(targetVal || "").trim();
  if (!needle) return -1;
  const lastRow = sh.getLastRow();
  if (lastRow < 2) return -1;
  const vals = sh.getRange(2, colIdx1Based, lastRow - 1, 1).getValues();
  for (let i = vals.length - 1; i >= 0; i--) {
    if (String(vals[i][0]).trim() === needle) return i + 2;
  }
  return -1;
}

function getOneTimeColMap_(sh) {
  const headers = sh.getRange(1, 1, 1, Math.max(8, sh.getLastColumn())).getValues()[0]
    .map(h => String(h || "").trim());
  const codeStatusCol = headers.indexOf("codeStatus") + 1;
  const usedByCol = headers.indexOf("usedByDeviceId") + 1;
  const usedAtCol = headers.indexOf("usedAt") + 1;
  return {
    totalCols: Math.max(8, headers.length),
    codeStatusCol: codeStatusCol > 0 ? codeStatusCol : 6,
    usedByCol: usedByCol > 0 ? usedByCol : 7,
    usedAtCol: usedAtCol > 0 ? usedAtCol : 8
  };
}

// Auto-deduplicating upsert: matches by deviceId first, then by hardware hwKey (survives reinstalls!)
// ALWAYS preserves existing alias, status, lockReason, and firstSeen.
function upsertDeviceRow_(sh, deviceId, model, osVer, source, appVer, hwKey) {
  const now = nowVN_();
  const cleanId = String(deviceId || "").trim();
  const cleanHw = String(hwKey || "").trim();

  let rowIdx = findRowByCol_(sh, 1, cleanId);
  if (rowIdx === -1 && cleanHw) {
    rowIdx = findRowByCol_(sh, 12, cleanHw);
  }

  if (rowIdx === -1) {
    sh.appendRow([cleanId, "", model, osVer, source, appVer, now, now, 1, "active", "", cleanHw]);
    return { deviceStatus: "active", lockReason: "" };
  }

  const row = sh.getRange(rowIdx, 1, 1, 12).getValues()[0];
  const keepAlias = String(row[1] || "").trim();
  const keepFirstSeen = String(row[6] || now).trim() || now;
  const openCount = (Number(row[8]) || 0) + 1;
  const devStatus = String(row[9] || "active").trim();
  const lockReason = String(row[10] || "").trim();
  const keepSource = (source && source !== "unknown") ? source : String(row[4] || "unknown");
  const keepHw = cleanHw || String(row[11] || "").trim();

  sh.getRange(rowIdx, 1, 1, 12).setValues([[
    cleanId, keepAlias, model, osVer,
    keepSource, appVer, keepFirstSeen, now,
    openCount, devStatus, lockReason, keepHw
  ]]);
  return { deviceStatus: devStatus, lockReason: lockReason };
}

function rowToDeviceObj_(r) {
  return {
    deviceId: String(r[0] || "").trim(),
    alias: String(r[1] || "").trim(),
    deviceModel: String(r[2] || "").trim(),
    androidVersion: String(r[3] || "").trim(),
    source: String(r[4] || "").trim(),
    appVersion: String(r[5] || "").trim(),
    firstSeen: String(r[6] || "").trim(),
    lastSeen: String(r[7] || "").trim(),
    openCount: Number(r[8]) || 0,
    status: String(r[9] || "active").trim(),
    lockReason: String(r[10] || "").trim(),
    hwKey: String(r[11] || "").trim()
  };
}

function doGet(e) {
  return jsonResponse_({ status: "ok", service: "QuanLyThietBi_v5.7" });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const action = String(body.action || "").trim();
    const shDev = getOrCreateDeviceSheet_();

    // 1. GUEST CHECK-IN (On boot, resume, and RIGHT ON WEATHER FETCH!)
    if (action === "checkin") {
      const deviceId = String(body.deviceId || "").trim();
      if (!deviceId) return jsonResponse_({ status: "error", message: "Missing deviceId" });
      const res = upsertDeviceRow_(
        shDev,
        deviceId,
        String(body.deviceModel || "Android").trim(),
        String(body.androidVersion || "").trim(),
        String(body.source || "unknown").trim(),
        String(body.appVersion || "5.7.0").trim(),
        String(body.hwKey || "").trim()
      );
      return jsonResponse_({ status: "ok", deviceStatus: res.deviceStatus, lockReason: res.lockReason });
    }

    // 2. GUEST REDEEM 1-TIME ACTIVATION CODE (Single-use, bound to 1 deviceId/hwKey)
    if (action === "redeemOneTimeCode") {
      const code = String(body.code || "").replace(/[^0-9]/g, "");
      const deviceId = String(body.deviceId || "").trim();
      const hwKey = String(body.hwKey || "").trim();
      if (code.length !== 6 || !deviceId) {
        return jsonResponse_({ status: "ok", valid: false, reason: "INVALID", message: "Mã kích hoạt không hợp lệ." });
      }
      const shOt = getOrCreateOneTimeSheet_();
      const colMap = getOneTimeColMap_(shOt);
      const rowIdx = findRowByCol_(shOt, 2, code);
      if (rowIdx === -1) {
        return jsonResponse_({ status: "ok", valid: false, reason: "NOT_FOUND", message: "Mã không tồn tại trên hệ thống." });
      }
      const row = shOt.getRange(rowIdx, 1, 1, colMap.totalCols).getValues()[0];
      const expiresAtMs = Number(row[4]) || 0;
      const codeStatus = String(row[colMap.codeStatusCol - 1] || "unused").trim();
      const usedBy = String(row[colMap.usedByCol - 1] || "").trim();

      if (codeStatus === "used") {
        if (usedBy === deviceId || (hwKey && usedBy === hwKey)) {
          return jsonResponse_({ status: "ok", valid: true, source: "qr_1lan" });
        }
        return jsonResponse_({
          status: "ok",
          valid: false,
          reason: "ALREADY_USED",
          message: "Mã 1 lần này đã được sử dụng trên thiết bị khác! Hãy xin mã mới."
        });
      }
      if (Date.now() > expiresAtMs) {
        return jsonResponse_({
          status: "ok",
          valid: false,
          reason: "EXPIRED",
          message: "Mã 1 lần này đã hết hạn (quá 30 phút). Hãy xin mã mới."
        });
      }

      shOt.getRange(rowIdx, colMap.codeStatusCol).setValue("used");
      shOt.getRange(rowIdx, colMap.usedByCol).setValue(hwKey || deviceId);
      shOt.getRange(rowIdx, colMap.usedAtCol).setValue(nowVN_());
      upsertDeviceRow_(
        shDev,
        deviceId,
        String(body.deviceModel || "Android").trim(),
        String(body.androidVersion || "").trim(),
        "qr_1lan",
        String(body.appVersion || "5.7.0").trim(),
        hwKey
      );
      return jsonResponse_({ status: "ok", valid: true, source: "qr_1lan" });
    }

    // ==================== ADMIN ACTIONS BELOW REQUIRE ADMIN_TOKEN ====================
    const adminToken = String(body.adminToken || "").trim();
    if (adminToken !== ADMIN_TOKEN) {
      return jsonResponse_({ status: "error", message: "Sai mã quản trị (ADMIN_TOKEN)." });
    }

    // 3. MASTER CREATE 1-TIME QR TOKEN + 1-TIME 6-DIGIT CODE
    if (action === "createOneTimeInvite") {
      const shOt = getOrCreateOneTimeSheet_();
      const colMap = getOneTimeColMap_(shOt);
      const apkUrl = String(body.apkUrl || DEFAULT_APK_URL).trim() || DEFAULT_APK_URL;
      const token = randomToken_(10);
      let code = random6Digits_();
      let tries = 0;
      while (findRowByCol_(shOt, 2, code) !== -1 && tries < 10) {
        code = random6Digits_();
        tries++;
      }
      const expiresAtMs = Date.now() + ONETIME_TTL_MS;
      const newRow = new Array(colMap.totalCols).fill("");
      newRow[0] = token;
      newRow[1] = code;
      newRow[2] = apkUrl;
      newRow[3] = nowVN_();
      newRow[4] = expiresAtMs;
      newRow[colMap.codeStatusCol - 1] = "unused";
      shOt.appendRow(newRow);

      if (shOt.getLastRow() > 220) {
        shOt.deleteRows(2, shOt.getLastRow() - 200);
      }
      return jsonResponse_({
        status: "ok",
        token: token,
        code: code,
        expiresInSec: Math.floor(ONETIME_TTL_MS / 1000)
      });
    }

    // 4. MASTER POLL STATUS OF A 1-TIME INVITE
    if (action === "checkOneTimeInvite") {
      const shOt = getOrCreateOneTimeSheet_();
      const colMap = getOneTimeColMap_(shOt);
      const token = String(body.token || "").trim();
      const rowIdx = findRowByCol_(shOt, 1, token);
      if (rowIdx === -1) return jsonResponse_({ status: "ok", found: false });
      const row = shOt.getRange(rowIdx, 1, 1, colMap.totalCols).getValues()[0];
      return jsonResponse_({
        status: "ok",
        found: true,
        codeStatus: String(row[colMap.codeStatusCol - 1] || "unused"),
        usedByDeviceId: String(row[colMap.usedByCol - 1] || "")
      });
    }

    // 5. MASTER LIST DEVICES
    if (action === "listDevices") {
      const lastRow = shDev.getLastRow();
      if (lastRow < 2) return jsonResponse_({ status: "ok", devices: [] });
      const rows = shDev.getRange(2, 1, lastRow - 1, 12).getValues();
      const devices = rows
        .filter(r => String(r[0] || "").trim() !== "")
        .map(rowToDeviceObj_)
        .reverse();
      return jsonResponse_({ status: "ok", devices: devices });
    }

    // 6. MASTER UPDATE DEVICE (Rename / Lock / Unlock)
    if (action === "updateDevice") {
      const deviceId = String(body.deviceId || "").trim();
      const rowIdx = findRowByCol_(shDev, 1, deviceId);
      if (rowIdx === -1) return jsonResponse_({ status: "error", message: "Không tìm thấy thiết bị." });

      if (body.alias !== undefined) {
        shDev.getRange(rowIdx, 2).setValue(String(body.alias).trim().slice(0, 30));
      }
      if (body.deviceStatus !== undefined) {
        shDev.getRange(rowIdx, 10).setValue(String(body.deviceStatus).trim());
      }
      if (body.lockReason !== undefined) {
        shDev.getRange(rowIdx, 11).setValue(String(body.lockReason).trim().slice(0, 120));
      }
      const updated = rowToDeviceObj_(shDev.getRange(rowIdx, 1, 1, 12).getValues()[0]);
      return jsonResponse_({ status: "ok", device: updated });
    }

    // 7. MASTER MERGE TWO DUPLICATE DEVICE ROWS INTO ONE
    if (action === "mergeDevices") {
      const keepId = String(body.keepDeviceId || "").trim();
      const removeId = String(body.removeDeviceId || "").trim();
      if (!keepId || !removeId || keepId === removeId) {
        return jsonResponse_({ status: "error", message: "Thiếu mã thiết bị cần gộp." });
      }
      const keepIdx = findRowByCol_(shDev, 1, keepId);
      const remIdx = findRowByCol_(shDev, 1, removeId);
      if (keepIdx === -1 || remIdx === -1) {
        return jsonResponse_({ status: "error", message: "Không tìm thấy đủ 2 thiết bị để gộp." });
      }
      const kRow = shDev.getRange(keepIdx, 1, 1, 12).getValues()[0];
      const rRow = shDev.getRange(remIdx, 1, 1, 12).getValues()[0];

      const mergedAlias = String(kRow[1] || "").trim() || String(rRow[1] || "").trim();
      const mergedOpens = (Number(kRow[8]) || 0) + (Number(rRow[8]) || 0);
      const mergedHw = String(kRow[11] || "").trim() || String(rRow[11] || "").trim();

      shDev.getRange(keepIdx, 2).setValue(mergedAlias);
      shDev.getRange(keepIdx, 9).setValue(mergedOpens);
      shDev.getRange(keepIdx, 12).setValue(mergedHw);
      shDev.deleteRow(remIdx);

      return jsonResponse_({ status: "ok" });
    }

    // 8. MASTER DELETE DEVICE
    if (action === "deleteDevice") {
      const deviceId = String(body.deviceId || "").trim();
      const rowIdx = findRowByCol_(shDev, 1, deviceId);
      if (rowIdx === -1) return jsonResponse_({ status: "error", message: "Không tìm thấy thiết bị." });
      shDev.deleteRow(rowIdx);
      return jsonResponse_({ status: "ok" });
    }

    return jsonResponse_({ status: "error", message: "Unknown action" });
  } catch (err) {
    return jsonResponse_({ status: "error", message: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}
