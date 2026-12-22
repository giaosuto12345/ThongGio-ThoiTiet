package com.thonggiothoitiet.app

import android.Manifest
import android.annotation.SuppressLint
import android.app.DownloadManager
import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.graphics.Color
import android.location.Location
import android.location.LocationListener
import android.location.LocationManager
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.os.Handler
import android.os.Looper
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager
import android.provider.MediaStore
import android.provider.Settings
import android.util.Base64
import android.view.ViewGroup
import android.webkit.GeolocationPermissions
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.webkit.WebViewAssetLoader
import com.google.zxing.BarcodeFormat
import com.google.zxing.EncodeHintType
import com.google.zxing.qrcode.QRCodeWriter
import com.google.zxing.qrcode.decoder.ErrorCorrectionLevel
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.security.MessageDigest

class MainActivity : AppCompatActivity() {

    private lateinit var rootContainer: FrameLayout
    private lateinit var webView: WebView
    private val mainHandler = Handler(Looper.getMainLooper())

    private val authPrefs by lazy {
        getSharedPreferences(AUTH_PREFS_NAME, Context.MODE_PRIVATE)
    }

    private var lastBackPressedTime: Long = 0L
    private var pendingLocationRequestId: String? = null
    private var activeLocationListener: LocationListener? = null
    private var locationTimeoutRunnable: Runnable? = null

    @Volatile private var topInsetDp: Float = 0f
    @Volatile private var bottomInsetDp: Float = 24f
    @Volatile private var lastImeVisible: Boolean = false

    private val locationPermissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestMultiplePermissions()
    ) { grants ->
        val reqId = pendingLocationRequestId ?: return@registerForActivityResult
        val granted = grants[Manifest.permission.ACCESS_FINE_LOCATION] == true ||
            grants[Manifest.permission.ACCESS_COARSE_LOCATION] == true
        if (granted) {
            fetchNativeLocation(reqId)
        } else {
            pendingLocationRequestId = null
            notifyLocationResult(reqId, false, 0.0, 0.0, "Bạn chưa cấp quyền Vị trí (GPS) cho ứng dụng.")
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        enableEdgeToEdge()
        super.onCreate(savedInstanceState)

        rootContainer = FrameLayout(this).apply {
            setBackgroundColor(Color.parseColor("#F2F2F7"))
        }
        webView = WebView(this)
        rootContainer.addView(
            webView,
            FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        )
        setContentView(rootContainer)

        // Resize WebView bottomMargin to exact IME height so inputs never hide behind Gboard
        ViewCompat.setOnApplyWindowInsetsListener(rootContainer) { v, windowInsets ->
            val sysBars = windowInsets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout())
            val mandGestures = windowInsets.getInsets(WindowInsetsCompat.Type.mandatorySystemGestures())
            val ime = windowInsets.getInsets(WindowInsetsCompat.Type.ime())
            val density = v.resources.displayMetrics.density

            topInsetDp = sysBars.top / density
            val imeVisible = ime.bottom > sysBars.bottom
            lastImeVisible = imeVisible

            val rawBottomPx = maxOf(sysBars.bottom, mandGestures.bottom)
            bottomInsetDp = if (imeVisible) 0f else (rawBottomPx / density)

            val targetMarginBottom = if (imeVisible) ime.bottom else 0
            val lp = webView.layoutParams as FrameLayout.LayoutParams
            if (lp.bottomMargin != targetMarginBottom) {
                lp.bottomMargin = targetMarginBottom
                webView.layoutParams = lp
            }

            evalJs("window.__onNativeInsets && window.__onNativeInsets($topInsetDp, $bottomInsetDp, $imeVisible);")
            windowInsets
        }
        ViewCompat.requestApplyInsets(rootContainer)

        val assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            setGeolocationEnabled(true)
            allowFileAccess = false
            allowContentAccess = true
            useWideViewPort = true
            loadWithOverviewMode = true
            setSupportZoom(false)
            builtInZoomControls = false
            displayZoomControls = false
            cacheMode = WebSettings.LOAD_DEFAULT
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
        }

        webView.overScrollMode = WebView.OVER_SCROLL_NEVER
        webView.addJavascriptInterface(AndroidBridge(), "AndroidBridge")

        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? {
                return assetLoader.shouldInterceptRequest(request.url)
            }
            override fun onPageFinished(view: WebView?, url: String?) {
                super.onPageFinished(view, url)
                ViewCompat.requestApplyInsets(rootContainer)
                evalJs("window.__onNativeInsets && window.__onNativeInsets($topInsetDp, $bottomInsetDp, $lastImeVisible);")
            }
        }

        webView.webChromeClient = object : WebChromeClient() {
            override fun onGeolocationPermissionsShowPrompt(
                origin: String?,
                callback: GeolocationPermissions.Callback?
            ) {
                callback?.invoke(origin, hasLocationPermission(), false)
            }
        }

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                webView.evaluateJavascript("window.__handleAndroidBack ? window.__handleAndroidBack() : 'exit';") { raw ->
                    val action = raw?.trim('"') ?: "exit"
                    if (action == "exit") {
                        val now = System.currentTimeMillis()
                        if (now - lastBackPressedTime < 1800L) {
                            finish()
                        } else {
                            lastBackPressedTime = now
                            Toast.makeText(this@MainActivity, "Vuốt lại lần nữa để thoát", Toast.LENGTH_SHORT).show()
                        }
                    }
                }
            }
        })

        webView.loadUrl("https://appassets.androidplatform.net/assets/www/index.html")
    }

    override fun onDestroy() {
        stopActiveLocationListener()
        webView.removeJavascriptInterface("AndroidBridge")
        webView.destroy()
        super.onDestroy()
    }

    private fun evalJs(script: String) {
        runOnUiThread {
            if (!isFinishing && !isDestroyed) {
                webView.evaluateJavascript(script, null)
            }
        }
    }

    /* =========================================================================
       NATIVE EDITION & ROLLING 6-DIGIT CRYPTOGRAPHIC ACTIVATION (100% OFFLINE)
       ========================================================================= */
    private fun sha256Hex(input: String): String {
        val digest = MessageDigest.getInstance("SHA-256").digest(input.toByteArray(Charsets.UTF_8))
        return digest.joinToString("") { "%02x".format(it) }
    }

    @SuppressLint("HardwareIds")
    private fun currentDeviceSignature(): String {
        val androidId = Settings.Secure.getString(contentResolver, Settings.Secure.ANDROID_ID) ?: "unknown_dev"
        return sha256Hex("DEV|$androidId|$ROLLING_SALT")
    }

    private fun currentHourBucket(): Long = System.currentTimeMillis() / 3_600_000L

    private fun computeRollingCode(hourBucket: Long): String {
        val hash = MessageDigest.getInstance("SHA-256")
            .digest("TGTT|$hourBucket|$ROLLING_SALT".toByteArray(Charsets.UTF_8))
        val num = ((hash[0].toInt() and 0x7F) shl 24) or
            ((hash[1].toInt() and 0xFF) shl 16) or
            ((hash[2].toInt() and 0xFF) shl 8) or
            (hash[3].toInt() and 0xFF)
        return String.format("%06d", num % 1_000_000)
    }

    private fun defaultGuestDownloadUrl(): String {
        return "https://github.com/${BuildConfig.GITHUB_REPO}/releases/latest/download/${BuildConfig.GUEST_APK_FILE}"
    }

    private fun isGuestDeviceActivated(): Boolean {
        if (BuildConfig.IS_MASTER) return true
        val saved = authPrefs.getBoolean(KEY_ACTIVATED, false)
        if (!saved) return false
        val savedSig = authPrefs.getString(KEY_DEVICE_SIG, "") ?: ""
        return savedSig == currentDeviceSignature()
    }

    private fun generateQrBitmap(content: String, sizePx: Int = 620): Bitmap {
        val hints = mapOf(
            EncodeHintType.ERROR_CORRECTION to ErrorCorrectionLevel.M,
            EncodeHintType.MARGIN to 2,
            EncodeHintType.CHARACTER_SET to "UTF-8"
        )
        val matrix = QRCodeWriter().encode(content, BarcodeFormat.QR_CODE, sizePx, sizePx, hints)
        val w = matrix.width
        val h = matrix.height
        val pixels = IntArray(w * h)
        for (y in 0 until h) {
            val offset = y * w
            for (x in 0 until w) {
                pixels[offset + x] = if (matrix.get(x, y)) Color.BLACK else Color.WHITE
            }
        }
        return Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888).apply {
            setPixels(pixels, 0, w, 0, 0, w, h)
        }
    }

    /* =========================================================================
       NATIVE GPS LOCATION MANAGER
       ========================================================================= */
    private fun hasLocationPermission(): Boolean {
        val fine = ContextCompat.checkSelfPermission(this, Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED
        val coarse = ContextCompat.checkSelfPermission(this, Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED
        return fine || coarse
    }

    private fun stopActiveLocationListener() {
        locationTimeoutRunnable?.let { mainHandler.removeCallbacks(it) }
        locationTimeoutRunnable = null
        activeLocationListener?.let { listener ->
            try {
                val lm = getSystemService(Context.LOCATION_SERVICE) as? LocationManager
                lm?.removeUpdates(listener)
            } catch (_: Exception) {}
        }
        activeLocationListener = null
    }

    @SuppressLint("MissingPermission")
    private fun fetchNativeLocation(requestId: String) {
        stopActiveLocationListener()
        val lm = getSystemService(Context.LOCATION_SERVICE) as? LocationManager
        if (lm == null) {
            pendingLocationRequestId = null
            notifyLocationResult(requestId, false, 0.0, 0.0, "Thiết bị không hỗ trợ dịch vụ định vị.")
            return
        }

        val gpsOn = try { lm.isProviderEnabled(LocationManager.GPS_PROVIDER) } catch (_: Exception) { false }
        val netOn = try { lm.isProviderEnabled(LocationManager.NETWORK_PROVIDER) } catch (_: Exception) { false }

        var bestLast: Location? = null
        for (prov in listOf(LocationManager.GPS_PROVIDER, LocationManager.NETWORK_PROVIDER, LocationManager.PASSIVE_PROVIDER)) {
            try {
                val loc = lm.getLastKnownLocation(prov)
                if (loc != null && (bestLast == null || loc.time > bestLast.time)) bestLast = loc
            } catch (_: Exception) {}
        }
        if (bestLast != null && (System.currentTimeMillis() - bestLast.time) <= 15 * 60 * 1000L) {
            pendingLocationRequestId = null
            notifyLocationResult(requestId, true, bestLast.latitude, bestLast.longitude, "")
            return
        }

        if (!gpsOn && !netOn) {
            pendingLocationRequestId = null
            if (bestLast != null) notifyLocationResult(requestId, true, bestLast.latitude, bestLast.longitude, "")
            else notifyLocationResult(requestId, false, 0.0, 0.0, "Vui lòng bật Định vị (GPS) trên điện thoại.")
            return
        }

        val listener = object : LocationListener {
            override fun onLocationChanged(location: Location) {
                stopActiveLocationListener()
                pendingLocationRequestId = null
                notifyLocationResult(requestId, true, location.latitude, location.longitude, "")
            }
            @Deprecated("Deprecated in API 29")
            override fun onStatusChanged(provider: String?, status: Int, extras: Bundle?) {}
            override fun onProviderEnabled(provider: String) {}
            override fun onProviderDisabled(provider: String) {}
        }
        activeLocationListener = listener

        val providers = buildList {
            if (netOn) add(LocationManager.NETWORK_PROVIDER)
            if (gpsOn) add(LocationManager.GPS_PROVIDER)
        }
        var registered = false
        for (p in providers) {
            try {
                lm.requestLocationUpdates(p, 0L, 0f, listener, Looper.getMainLooper())
                registered = true
            } catch (_: Exception) {}
        }

        if (!registered) {
            stopActiveLocationListener()
            pendingLocationRequestId = null
            if (bestLast != null) notifyLocationResult(requestId, true, bestLast.latitude, bestLast.longitude, "")
            else notifyLocationResult(requestId, false, 0.0, 0.0, "Không lấy được tín hiệu GPS.")
            return
        }

        val timeoutTask = Runnable {
            stopActiveLocationListener()
            pendingLocationRequestId = null
            if (bestLast != null) notifyLocationResult(requestId, true, bestLast.latitude, bestLast.longitude, "")
            else notifyLocationResult(requestId, false, 0.0, 0.0, "Quá thời gian định vị GPS. Thử nhập tên địa điểm.")
        }
        locationTimeoutRunnable = timeoutTask
        mainHandler.postDelayed(timeoutTask, 8000L)
    }

    private fun notifyLocationResult(requestId: String, ok: Boolean, lat: Double, lon: Double, error: String) {
        val payload = JSONObject().apply {
            put("ok", ok)
            put("lat", lat)
            put("lon", lon)
            put("error", error)
        }
        evalJs("window.__onNativeLocationResult && window.__onNativeLocationResult(${JSONObject.quote(requestId)}, $payload);")
    }

    private fun triggerHaptic(kind: String) {
        try {
            val vibrator: Vibrator? = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                (getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as? VibratorManager)?.defaultVibrator
            } else {
                @Suppress("DEPRECATION")
                getSystemService(Context.VIBRATOR_SERVICE) as? Vibrator
            }
            if (vibrator == null || !vibrator.hasVibrator()) return
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                when (kind) {
                    "success" -> vibrator.vibrate(VibrationEffect.createOneShot(18, VibrationEffect.DEFAULT_AMPLITUDE))
                    "warning" -> vibrator.vibrate(VibrationEffect.createWaveform(longArrayOf(0, 18, 36, 18), -1))
                    "error" -> vibrator.vibrate(VibrationEffect.createOneShot(50, VibrationEffect.DEFAULT_AMPLITUDE))
                    else -> vibrator.vibrate(VibrationEffect.createOneShot(8, 60))
                }
            } else {
                @Suppress("DEPRECATION")
                vibrator.vibrate(if (kind == "error") 45L else 12L)
            }
        } catch (_: Exception) {}
    }

    /* =========================================================================
       JAVASCRIPT BRIDGE
       ========================================================================= */
    inner class AndroidBridge {
        @JavascriptInterface fun isNativeApp(): Boolean = true
        @JavascriptInterface fun isMasterEdition(): Boolean = BuildConfig.IS_MASTER
        @JavascriptInterface fun getAppVersion(): String = BuildConfig.VERSION_NAME

        @JavascriptInterface
        fun getSafeInsetsJson(): String {
            return JSONObject().apply {
                put("top", topInsetDp.toDouble())
                put("bottom", bottomInsetDp.toDouble())
                put("imeVisible", lastImeVisible)
            }.toString()
        }

        @JavascriptInterface
        fun getActivationStatusJson(): String {
            val activated = isGuestDeviceActivated()
            val needsCleanup = !BuildConfig.IS_MASTER && activated && !authPrefs.getBoolean(KEY_CLEANUP_DONE, false)
            return JSONObject().apply {
                put("isMaster", BuildConfig.IS_MASTER)
                put("activated", activated)
                put("needsApkCleanup", needsCleanup)
                put("apkFileName", BuildConfig.GUEST_APK_FILE)
            }.toString()
        }

        @JavascriptInterface
        fun verifyActivationCode(rawCode: String): String {
            if (BuildConfig.IS_MASTER) {
                return JSONObject().apply { put("ok", true); put("needsApkCleanup", false) }.toString()
            }
            val now = System.currentTimeMillis()
            val lockUntil = authPrefs.getLong(KEY_LOCK_UNTIL, 0L)
            if (now < lockUntil) {
                val secs = ((lockUntil - now) / 1000L) + 1L
                return JSONObject().apply {
                    put("ok", false)
                    put("error", "Nhập sai quá nhiều lần. Vui lòng thử lại sau ${secs}s.")
                }.toString()
            }

            val clean = rawCode.replace(Regex("[^0-9]"), "")
            if (clean.length != 6) {
                return JSONObject().apply {
                    put("ok", false)
                    put("error", "Vui lòng nhập đủ 6 chữ số kích hoạt từ máy gốc.")
                }.toString()
            }

            val bucket = currentHourBucket()
            val validNow = computeRollingCode(bucket)
            val validPrev = computeRollingCode(bucket - 1L)

            return if (clean == validNow || clean == validPrev) {
                authPrefs.edit()
                    .putBoolean(KEY_ACTIVATED, true)
                    .putString(KEY_DEVICE_SIG, currentDeviceSignature())
                    .putInt(KEY_FAIL_COUNT, 0)
                    .putLong(KEY_LOCK_UNTIL, 0L)
                    .apply()
                JSONObject().apply {
                    put("ok", true)
                    put("needsApkCleanup", !authPrefs.getBoolean(KEY_CLEANUP_DONE, false))
                    put("apkFileName", BuildConfig.GUEST_APK_FILE)
                }.toString()
            } else {
                val fails = authPrefs.getInt(KEY_FAIL_COUNT, 0) + 1
                val editor = authPrefs.edit().putInt(KEY_FAIL_COUNT, fails)
                if (fails >= 5) {
                    editor.putInt(KEY_FAIL_COUNT, 0).putLong(KEY_LOCK_UNTIL, now + 30_000L)
                }
                editor.apply()
                JSONObject().apply {
                    put("ok", false)
                    put("error", if (fails >= 5) "Sai 5 lần. Tạm khóa 30 giây." else "Mã kích hoạt không đúng hoặc đã hết hạn.")
                }.toString()
            }
        }

        @JavascriptInterface
        fun markApkCleanupDone() {
            authPrefs.edit().putBoolean(KEY_CLEANUP_DONE, true).apply()
        }

        @JavascriptInterface
        fun openDownloadsToDeleteApk(): Boolean {
            return try {
                val intent = Intent(DownloadManager.ACTION_VIEW_DOWNLOADS).apply {
                    addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                }
                startActivity(intent)
                true
            } catch (_: Exception) {
                try {
                    val fallback = Intent(Intent.ACTION_GET_CONTENT).apply {
                        type = "*/*"
                        addCategory(Intent.CATEGORY_OPENABLE)
                        addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    }
                    startActivity(Intent.createChooser(fallback, "Mở Tải xuống để xóa file .apk"))
                    true
                } catch (_: Exception) {
                    false
                }
            }
        }

        @JavascriptInterface
        fun getMasterQrBundle(customUrl: String): String {
            // Physically disabled in Guest edition!
            if (!BuildConfig.IS_MASTER) return ""
            val targetUrl = customUrl.trim().ifBlank { defaultGuestDownloadUrl() }
            val bucket = currentHourBucket()
            val code = computeRollingCode(bucket)
            val minsLeftInBucket = 60 - ((System.currentTimeMillis() / 60_000L) % 60L).toInt()
            val validMinTotal = minsLeftInBucket + 60 // Includes 1-hour grace window

            val bmp = generateQrBitmap(targetUrl, 620)
            val baos = ByteArrayOutputStream()
            bmp.compress(Bitmap.CompressFormat.PNG, 100, baos)
            bmp.recycle()
            val b64 = Base64.encodeToString(baos.toByteArray(), Base64.NO_WRAP)

            return JSONObject().apply {
                put("url", targetUrl)
                put("defaultUrl", defaultGuestDownloadUrl())
                put("qrDataUri", "data:image/png;base64,$b64")
                put("code", code)
                put("validMinutes", validMinTotal)
            }.toString()
        }

        @JavascriptInterface
        fun saveQrImageToGallery(customUrl: String): Boolean {
            if (!BuildConfig.IS_MASTER) return false
            val targetUrl = customUrl.trim().ifBlank { defaultGuestDownloadUrl() }
            return try {
                val bmp = generateQrBitmap(targetUrl, 900)
                val fileName = "QR_CaiDat_ThongGioThoiTiet.png"
                val ok = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    val values = ContentValues().apply {
                        put(MediaStore.Images.Media.DISPLAY_NAME, fileName)
                        put(MediaStore.Images.Media.MIME_TYPE, "image/png")
                        put(MediaStore.Images.Media.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/ThongGioQR")
                        put(MediaStore.Images.Media.IS_PENDING, 1)
                    }
                    val uri = contentResolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values)
                    if (uri != null) {
                        contentResolver.openOutputStream(uri)?.use { out ->
                            bmp.compress(Bitmap.CompressFormat.PNG, 100, out)
                        }
                        values.clear()
                        values.put(MediaStore.Images.Media.IS_PENDING, 0)
                        contentResolver.update(uri, values, null, null)
                        true
                    } else false
                } else {
                    false
                }
                bmp.recycle()
                ok
            } catch (_: Exception) {
                false
            }
        }

        @JavascriptInterface
        fun requestLocation(requestId: String) {
            runOnUiThread {
                pendingLocationRequestId = requestId
                if (hasLocationPermission()) {
                    fetchNativeLocation(requestId)
                } else {
                    locationPermissionLauncher.launch(
                        arrayOf(
                            Manifest.permission.ACCESS_FINE_LOCATION,
                            Manifest.permission.ACCESS_COARSE_LOCATION
                        )
                    )
                }
            }
        }

        @JavascriptInterface
        fun haptic(kind: String) {
            runOnUiThread { triggerHaptic(kind) }
        }

        @JavascriptInterface
        fun setStatusBarTheme(isDark: Boolean) {
            runOnUiThread {
                try {
                    rootContainer.setBackgroundColor(Color.parseColor(if (isDark) "#000000" else "#F2F2F7"))
                    val controller = WindowInsetsControllerCompat(window, window.decorView)
                    controller.isAppearanceLightStatusBars = !isDark
                    controller.isAppearanceLightNavigationBars = !isDark
                } catch (_: Exception) {}
            }
        }
    }

    companion object {
        private const val AUTH_PREFS_NAME = "tgtt_auth_v2"
        private const val KEY_ACTIVATED = "activated"
        private const val KEY_DEVICE_SIG = "device_sig"
        private const val KEY_CLEANUP_DONE = "apk_cleanup_done"
        private const val KEY_FAIL_COUNT = "fail_count"
        private const val KEY_LOCK_UNTIL = "lock_until"
        private val ROLLING_SALT: String get() = BuildConfig.ROLLING_SALT
    }
}
