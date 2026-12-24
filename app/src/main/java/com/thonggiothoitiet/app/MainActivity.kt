package com.thonggiothoitiet.app

import android.Manifest
import android.annotation.SuppressLint
import android.app.Activity
import android.content.ClipData
import android.content.ClipboardManager
import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.content.res.Configuration
import android.graphics.Bitmap
import android.graphics.Color
import android.location.Location
import android.location.LocationListener
import android.location.LocationManager
import android.media.MediaDrm
import android.net.Uri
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
import android.view.View
import android.view.ViewGroup
import android.view.WindowManager
import android.webkit.GeolocationPermissions
import android.webkit.JavascriptInterface
import android.webkit.RenderProcessGoneDetail
import android.webkit.ValueCallback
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
import androidx.biometric.BiometricManager
import androidx.biometric.BiometricPrompt
import androidx.core.content.ContextCompat
import androidx.core.content.FileProvider
import androidx.core.content.pm.PackageInfoCompat
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.webkit.WebViewAssetLoader
import com.google.zxing.BarcodeFormat
import com.google.zxing.EncodeHintType
import com.google.zxing.qrcode.QRCodeWriter
import com.google.zxing.qrcode.decoder.ErrorCorrectionLevel
import org.json.JSONObject
import java.io.BufferedReader
import java.io.ByteArrayOutputStream
import java.io.File
import java.io.InputStreamReader
import java.net.Inet4Address
import java.net.NetworkInterface
import java.net.ServerSocket
import java.net.Socket
import java.security.MessageDigest
import java.security.SecureRandom
import java.util.UUID
import java.util.concurrent.ExecutorService
import java.util.concurrent.Executors

class MainActivity : AppCompatActivity() {

    private lateinit var rootContainer: FrameLayout
    private lateinit var webView: WebView
    private val mainHandler = Handler(Looper.getMainLooper())

    private val authPrefs by lazy {
        getSharedPreferences(AUTH_PREFS_NAME, Context.MODE_PRIVATE)
    }

    private val cachedHwKey by lazy { widevineHardwareKey() }

    private var lastBackPressedTime: Long = 0L
    private var pendingLocationRequestId: String? = null
    private var activeLocationListener: LocationListener? = null
    private var locationTimeoutRunnable: Runnable? = null

    // WebView Native File Picker (<input type="file"> for Excel & JSON Backup)
    private var fileUploadCallback: ValueCallback<Array<Uri>>? = null

    // Embedded Self-Destructing 1-Time Local HTTP Server (Master Edition Only)
    private val serverLock = Any()
    @Volatile private var oneTimeServerSocket: ServerSocket? = null
    @Volatile private var oneTimeToken: String = ""
    @Volatile private var oneTimeConsumed: Boolean = false
    @Volatile private var oneTimeLockedClientIp: String? = null
    @Volatile private var oneTimeApkBytes: ByteArray? = null
    private var oneTimeExecutor: ExecutorService? = null
    private var oneTimeShutdownRunnable: Runnable? = null

    @Volatile private var pageReady: Boolean = false
    @Volatile private var topInsetDp: Float = 0f
    @Volatile private var bottomInsetDp: Float = 24f
    @Volatile private var leftInsetDp: Float = 0f
    @Volatile private var rightInsetDp: Float = 0f
    @Volatile private var lastImeVisible: Boolean = false

    // In-App Overwrite APK Updater state
    @Volatile private var pendingUpdateApkFile: File? = null
    @Volatile private var pendingUpdateVersionName: String = ""
    @Volatile private var waitingUnknownSourcesPermission: Boolean = false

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

    private val fileChooserLauncher = registerForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) { result ->
        val cb = fileUploadCallback
        fileUploadCallback = null
        if (cb == null) return@registerForActivityResult
        if (result.resultCode == Activity.RESULT_OK) {
            val data = result.data
            val uris = mutableListOf<Uri>()
            val clip = data?.clipData
            if (clip != null) {
                for (i in 0 until clip.itemCount) {
                    clip.getItemAt(i)?.uri?.let { uris.add(it) }
                }
            } else {
                data?.data?.let { uris.add(it) }
            }
            cb.onReceiveValue(if (uris.isEmpty()) null else uris.toTypedArray())
        } else {
            cb.onReceiveValue(null)
        }
    }

    private val apkPickerLauncher = registerForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) { result ->
        if (result.resultCode != Activity.RESULT_OK) {
            notifyApkUpdateStatus("CANCELLED", "Đã hủy chọn file cập nhật.", "")
            return@registerForActivityResult
        }
        val uri = result.data?.data
        if (uri == null) {
            notifyApkUpdateStatus("ERROR", "Không đọc được đường dẫn tệp đã chọn.", "")
            return@registerForActivityResult
        }
        prepareAndInstallApkFromUri(uri)
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        enableEdgeToEdge()
        super.onCreate(savedInstanceState)

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            window.attributes = window.attributes.apply {
                layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES
            }
        }

        cleanupTempCacheDirs()
        WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG)

        val isSysDark = (resources.configuration.uiMode and Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES
        val initialBg = Color.parseColor(if (isSysDark) "#000000" else "#EEF2F8")

        rootContainer = FrameLayout(this).apply {
            setBackgroundColor(initialBg)
        }
        webView = WebView(this).apply {
            setBackgroundColor(initialBg)
            isVerticalScrollBarEnabled = false
            isHorizontalScrollBarEnabled = false
            overScrollMode = View.OVER_SCROLL_NEVER
        }
        rootContainer.addView(
            webView,
            FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        )
        setContentView(rootContainer)

        ViewCompat.setOnApplyWindowInsetsListener(rootContainer) { v, windowInsets ->
            val sysBars = windowInsets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout())
            val mandGestures = windowInsets.getInsets(WindowInsetsCompat.Type.mandatorySystemGestures())
            val tappable = windowInsets.getInsets(WindowInsetsCompat.Type.tappableElement())
            val ime = windowInsets.getInsets(WindowInsetsCompat.Type.ime())
            val density = v.resources.displayMetrics.density

            topInsetDp = sysBars.top / density
            leftInsetDp = sysBars.left / density
            rightInsetDp = sysBars.right / density
            val imeVisible = ime.bottom > sysBars.bottom
            lastImeVisible = imeVisible

            val rawBottomPx = maxOf(sysBars.bottom, mandGestures.bottom, tappable.bottom)
            bottomInsetDp = if (imeVisible) 0f else (rawBottomPx / density)

            val targetMarginBottom = if (imeVisible) ime.bottom else 0
            val lp = webView.layoutParams as FrameLayout.LayoutParams
            if (lp.bottomMargin != targetMarginBottom) {
                lp.bottomMargin = targetMarginBottom
                webView.layoutParams = lp
            }

            if (pageReady) {
                evalJs("window.__onNativeInsets && window.__onNativeInsets($topInsetDp, $bottomInsetDp, $imeVisible, $leftInsetDp, $rightInsetDp);")
            }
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
            textZoom = 100
            setSupportZoom(false)
            builtInZoomControls = false
            displayZoomControls = false
            cacheMode = WebSettings.LOAD_DEFAULT
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                safeBrowsingEnabled = false
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                isAlgorithmicDarkeningAllowed = false
            }
        }

        webView.addJavascriptInterface(AndroidBridge(), "AndroidBridge")

        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? {
                return assetLoader.shouldInterceptRequest(request.url)
            }
            override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean {
                val uri = request?.url ?: return false
                if (uri.host == "appassets.androidplatform.net") return false
                return try {
                    startActivity(Intent(Intent.ACTION_VIEW, uri).apply { addFlags(Intent.FLAG_ACTIVITY_NEW_TASK) })
                    true
                } catch (_: Exception) {
                    Toast.makeText(this@MainActivity, "Không tìm thấy ứng dụng để mở liên kết này.", Toast.LENGTH_SHORT).show()
                    true
                }
            }
            override fun onPageFinished(view: WebView?, url: String?) {
                super.onPageFinished(view, url)
                pageReady = true
                ViewCompat.requestApplyInsets(rootContainer)
                evalJs("window.__onNativeInsets && window.__onNativeInsets($topInsetDp, $bottomInsetDp, $lastImeVisible, $leftInsetDp, $rightInsetDp);")
            }
            override fun onRenderProcessGone(view: WebView?, detail: RenderProcessGoneDetail?): Boolean {
                pageReady = false
                try {
                    (view?.parent as? ViewGroup)?.removeView(view)
                    view?.destroy()
                } catch (_: Exception) {}
                recreate()
                return true
            }
        }

        webView.webChromeClient = object : WebChromeClient() {
            override fun onGeolocationPermissionsShowPrompt(
                origin: String?,
                callback: GeolocationPermissions.Callback?
            ) {
                callback?.invoke(origin, hasLocationPermission(), false)
            }

            override fun onShowFileChooser(
                webView: WebView?,
                filePathCallback: ValueCallback<Array<Uri>>?,
                fileChooserParams: FileChooserParams?
            ): Boolean {
                this@MainActivity.fileUploadCallback?.onReceiveValue(null)
                this@MainActivity.fileUploadCallback = filePathCallback
                return try {
                    val intent = Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
                        addCategory(Intent.CATEGORY_OPENABLE)
                        type = "*/*"
                    }
                    fileChooserLauncher.launch(intent)
                    true
                } catch (_: Exception) {
                    this@MainActivity.fileUploadCallback?.onReceiveValue(null)
                    this@MainActivity.fileUploadCallback = null
                    false
                }
            }
        }

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (!pageReady) {
                    finish()
                    return
                }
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

    override fun onPause() {
        super.onPause()
        if (pageReady) evalJs("window.__onAppLifecycle && window.__onAppLifecycle('pause');")
    }

    override fun onResume() {
        super.onResume()
        if (pageReady) evalJs("window.__onAppLifecycle && window.__onAppLifecycle('resume');")
        if (waitingUnknownSourcesPermission) {
            waitingUnknownSourcesPermission = false
            val pendingFile = pendingUpdateApkFile
            val pendingVer = pendingUpdateVersionName
            if (pendingFile != null && pendingFile.exists()) {
                if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O || packageManager.canRequestPackageInstalls()) {
                    pendingUpdateApkFile = null
                    launchSystemApkInstaller(pendingFile, pendingVer)
                } else {
                    notifyApkUpdateStatus("ERROR", "Bạn chưa bật quyền \"Cho phép từ nguồn này\". Hãy thử lại và bật công tắc quyền cài đặt.", "")
                }
            }
        }
    }

    override fun onDestroy() {
        pageReady = false
        fileUploadCallback?.onReceiveValue(null)
        fileUploadCallback = null
        stopOneTimeServer()
        stopActiveLocationListener()
        try {
            webView.removeJavascriptInterface("AndroidBridge")
            webView.destroy()
        } catch (_: Exception) {}
        super.onDestroy()
    }

    private fun evalJs(script: String) {
        runOnUiThread {
            if (pageReady && !isFinishing && !isDestroyed) {
                webView.evaluateJavascript(script, null)
            }
        }
    }

    /* =========================================================================
       IN-APP OVERWRITE APK UPDATER & FILEPROVIDER DIRECT SHARE
       ========================================================================= */
    private fun cleanupTempCacheDirs() {
        try {
            for (sub in listOf("apk_updates", "shared_files")) {
                val dir = File(cacheDir, sub)
                if (dir.exists() && dir.isDirectory) {
                    dir.listFiles()?.forEach { f -> try { f.delete() } catch (_: Exception) {} }
                }
            }
        } catch (_: Exception) {}
    }

    private fun notifyApkUpdateStatus(status: String, message: String, versionName: String) {
        val payload = JSONObject().apply {
            put("status", status)
            put("message", message)
            put("versionName", versionName)
        }
        evalJs("window.__onApkUpdateEvent && window.__onApkUpdateEvent($payload);")
    }

    private fun openApkFilePicker() {
        try {
            val intent = Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
                addCategory(Intent.CATEGORY_OPENABLE)
                type = "*/*"
            }
            apkPickerLauncher.launch(intent)
        } catch (e: Exception) {
            notifyApkUpdateStatus("ERROR", "Không mở được trình chọn tệp: ${e.message ?: "lỗi hệ thống"}", "")
        }
    }

    private fun prepareAndInstallApkFromUri(uri: Uri) {
        notifyApkUpdateStatus("CHECKING", "Đang kiểm tra tệp APK...", "")
        Thread { processApkUriOnWorker(uri) }.start()
    }

    private fun processApkUriOnWorker(uri: Uri) {
        try {
            val updDir = File(cacheDir, "apk_updates").apply { if (!exists()) mkdirs() }
            updDir.listFiles()?.forEach { try { it.delete() } catch (_: Exception) {} }
            val outFile = File(updDir, "pending_update.apk")

            var totalBytes = 0L
            val maxBytes = 150L * 1024L * 1024L
            val header = ByteArray(4)
            var headerRead = 0

            contentResolver.openInputStream(uri)?.use { input ->
                outFile.outputStream().use { output ->
                    val buf = ByteArray(32 * 1024)
                    while (true) {
                        val n = input.read(buf)
                        if (n <= 0) break
                        if (headerRead < 4) {
                            val take = minOf(4 - headerRead, n)
                            System.arraycopy(buf, 0, header, headerRead, take)
                            headerRead += take
                        }
                        totalBytes += n
                        if (totalBytes > maxBytes) {
                            throw IllegalStateException("Tệp vượt quá giới hạn 150 MB.")
                        }
                        output.write(buf, 0, n)
                    }
                }
            } ?: throw IllegalStateException("Không thể đọc nội dung tệp đã chọn.")

            if (headerRead < 2 || header[0] != 'P'.code.toByte() || header[1] != 'K'.code.toByte()) {
                outFile.delete()
                notifyApkUpdateStatus("ERROR", "Tệp đã chọn không phải file cài đặt .apk hợp lệ.", "")
                return
            }

            val archiveInfo = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                packageManager.getPackageArchiveInfo(outFile.absolutePath, PackageManager.PackageInfoFlags.of(0L))
            } else {
                @Suppress("DEPRECATION")
                packageManager.getPackageArchiveInfo(outFile.absolutePath, 0)
            }

            if (archiveInfo == null) {
                outFile.delete()
                notifyApkUpdateStatus("ERROR", "Tệp không phải gói cài đặt Android (.apk) hoặc bị hỏng.", "")
                return
            }

            val expectedPkg = packageName
            if (archiveInfo.packageName != expectedPkg) {
                outFile.delete()
                val currentLabel = if (BuildConfig.IS_MASTER) "Quản Lý Tài" else "Thông gió"
                notifyApkUpdateStatus(
                    "ERROR",
                    "File APK này thuộc gói khác (${archiveInfo.packageName}), không thể cập nhật đè lên $currentLabel. Hãy chọn đúng file APK của $currentLabel!",
                    ""
                )
                return
            }

            val targetCode = PackageInfoCompat.getLongVersionCode(archiveInfo)
            val targetVerName = archiveInfo.versionName ?: "mới"
            if (targetCode < BuildConfig.VERSION_CODE.toLong()) {
                outFile.delete()
                notifyApkUpdateStatus(
                    "ERROR",
                    "Bản APK đã chọn (v$targetVerName · Build $targetCode) cũ hơn bản đang cài (v${BuildConfig.VERSION_NAME} · Build ${BuildConfig.VERSION_CODE}). Android không cho hạ cấp khi cập nhật đè.",
                    targetVerName
                )
                return
            }

            runOnUiThread {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !packageManager.canRequestPackageInstalls()) {
                    pendingUpdateApkFile = outFile
                    pendingUpdateVersionName = targetVerName
                    waitingUnknownSourcesPermission = true
                    notifyApkUpdateStatus(
                        "NEED_PERMISSION",
                        "Hãy bật công tắc \"Cho phép từ nguồn này\", sau đó quay lại để cập nhật lên v$targetVerName.",
                        targetVerName
                    )
                    try {
                        val permIntent = Intent(
                            Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                            Uri.parse("package:$packageName")
                        )
                        startActivity(permIntent)
                    } catch (_: Exception) {
                        waitingUnknownSourcesPermission = false
                        notifyApkUpdateStatus("ERROR", "Không mở được trang cấp quyền cài đặt APK trên máy này.", "")
                    }
                } else {
                    launchSystemApkInstaller(outFile, targetVerName)
                }
            }
        } catch (e: Exception) {
            notifyApkUpdateStatus("ERROR", e.message ?: "Không xử lý được tệp APK đã chọn.", "")
        }
    }

    private fun launchSystemApkInstaller(apkFile: File, targetVerName: String) {
        try {
            val contentUri = FileProvider.getUriForFile(this, "$packageName.fileprovider", apkFile)
            val installIntent = Intent(Intent.ACTION_VIEW).apply {
                setDataAndType(contentUri, "application/vnd.android.package-archive")
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            startActivity(installIntent)
            notifyApkUpdateStatus(
                "LAUNCHED",
                "Đang mở trình cập nhật lên v$targetVerName — bấm \"Cập nhật\" để cài đè giữ nguyên dữ liệu!",
                targetVerName
            )
        } catch (e: Exception) {
            notifyApkUpdateStatus("ERROR", "Không khởi chạy được trình cài đặt APK: ${e.message ?: "lỗi hệ thống"}", "")
        }
    }

    private fun shareBytesViaProvider(bytes: ByteArray, fileName: String, mimeType: String, chooserTitle: String): Boolean {
        val safeName = fileName.replace(Regex("[^a-zA-Z0-9._-]"), "_").ifBlank { "QuanLyTai_File" }
        return try {
            val shareDir = File(cacheDir, "shared_files").apply { if (!exists()) mkdirs() }
            shareDir.listFiles()?.forEach { try { it.delete() } catch (_: Exception) {} }
            val outFile = File(shareDir, safeName)
            outFile.writeBytes(bytes)
            val uri = FileProvider.getUriForFile(this, "$packageName.fileprovider", outFile)
            val intent = Intent(Intent.ACTION_SEND).apply {
                type = mimeType
                putExtra(Intent.EXTRA_STREAM, uri)
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            }
            startActivity(Intent.createChooser(intent, chooserTitle).apply { addFlags(Intent.FLAG_ACTIVITY_NEW_TASK) })
            true
        } catch (_: Exception) {
            false
        }
    }

    /* =========================================================================
       NATIVE ANDROID BIOMETRIC PROMPT (MASTER LOCK SCREEN)
       ========================================================================= */
    private fun canAuthenticateBiometric(): Boolean {
        return try {
            val bm = BiometricManager.from(this)
            val res = bm.canAuthenticate(BiometricManager.Authenticators.BIOMETRIC_STRONG or BiometricManager.Authenticators.BIOMETRIC_WEAK)
            res == BiometricManager.BIOMETRIC_SUCCESS
        } catch (_: Exception) {
            false
        }
    }

    private fun promptBiometric(requestId: String) {
        if (!canAuthenticateBiometric()) {
            notifyBiometricResult(requestId, false, "Thiết bị chưa thiết lập vân tay / khuôn mặt.")
            return
        }
        try {
            val executor = ContextCompat.getMainExecutor(this)
            val callback = object : BiometricPrompt.AuthenticationCallback() {
                override fun onAuthenticationSucceeded(result: BiometricPrompt.AuthenticationResult) {
                    notifyBiometricResult(requestId, true, "")
                }
                override fun onAuthenticationError(errorCode: Int, errString: CharSequence) {
                    notifyBiometricResult(requestId, false, errString.toString())
                }
                override fun onAuthenticationFailed() {
                    // Wait for retry or cancel
                }
            }
            val prompt = BiometricPrompt(this, executor, callback)
            val info = BiometricPrompt.PromptInfo.Builder()
                .setTitle("Mở khóa Quản Lý Tài")
                .setSubtitle("Quét vân tay hoặc khuôn mặt để truy cập")
                .setNegativeButtonText("Dùng mật khẩu")
                .setAllowedAuthenticators(BiometricManager.Authenticators.BIOMETRIC_STRONG or BiometricManager.Authenticators.BIOMETRIC_WEAK)
                .build()
            prompt.authenticate(info)
        } catch (e: Exception) {
            notifyBiometricResult(requestId, false, e.message ?: "Không mở được sinh trắc học.")
        }
    }

    private fun notifyBiometricResult(requestId: String, ok: Boolean, error: String) {
        val payload = JSONObject().apply {
            put("ok", ok)
            put("error", error)
        }
        evalJs("window.__onBiometricResult && window.__onBiometricResult(${JSONObject.quote(requestId)}, $payload);")
    }

    /* =========================================================================
       TRUE 1-TIME SELF-DESTRUCTING LOCAL APK SERVER (MASTER EDITION ONLY)
       ========================================================================= */
    private fun findBestLocalIpv4(): String? {
        var hotspotIp: String? = null
        var wifiIp: String? = null
        try {
            val ifaces = NetworkInterface.getNetworkInterfaces() ?: return null
            while (ifaces.hasMoreElements()) {
                val nif = ifaces.nextElement()
                if (!nif.isUp || nif.isLoopback || nif.isPointToPoint) continue
                val name = nif.name.lowercase()
                if (name.startsWith("rmnet") || name.startsWith("r_rmnet") ||
                    name.startsWith("ccmni") || name.startsWith("tun") ||
                    name.startsWith("ppp") || name.startsWith("pdp") ||
                    name.startsWith("dummy") || name.startsWith("v4-") ||
                    name.startsWith("ims") || name.startsWith("epdg")
                ) continue

                val isHotspot = name.startsWith("ap") || name.startsWith("softap") ||
                    name.startsWith("swlan") || name == "wlan1" || name == "wlan2"
                val isWifi = name.startsWith("wlan")
                if (!isHotspot && !isWifi) continue

                val addrs = nif.inetAddresses
                while (addrs.hasMoreElements()) {
                    val addr = addrs.nextElement()
                    if (addr is Inet4Address && !addr.isLoopbackAddress) {
                        val ip = addr.hostAddress ?: continue
                        val isPrivate = ip.startsWith("192.168.") || ip.startsWith("10.") ||
                            Regex("^172\\.(1[6-9]|2[0-9]|3[0-1])\\.").containsMatchIn(ip)
                        if (isPrivate) {
                            if (isHotspot && hotspotIp == null) hotspotIp = ip
                            else if (isWifi && wifiIp == null) wifiIp = ip
                        }
                    }
                }
            }
        } catch (_: Exception) {}
        return hotspotIp ?: wifiIp
    }

    private fun generateRandomToken(len: Int = 12): String {
        val alphabet = "abcdefghjkmnpqrstuvwxyz23456789"
        val rnd = SecureRandom()
        return buildString(len) {
            repeat(len) { append(alphabet[rnd.nextInt(alphabet.length)]) }
        }
    }

    private fun notifyOneTimeEvent(status: String, detail: String) {
        val payload = JSONObject().apply {
            put("status", status)
            put("detail", detail)
        }
        evalJs("window.__onOneTimeQrEvent && window.__onOneTimeQrEvent($payload);")
    }

    private fun stopOneTimeServer() {
        synchronized(serverLock) {
            oneTimeShutdownRunnable?.let { mainHandler.removeCallbacks(it) }
            oneTimeShutdownRunnable = null
            try { oneTimeServerSocket?.close() } catch (_: Exception) {}
            oneTimeServerSocket = null
            try { oneTimeExecutor?.shutdownNow() } catch (_: Exception) {}
            oneTimeExecutor = null
            oneTimeApkBytes = null
            oneTimeToken = ""
            oneTimeLockedClientIp = null
            oneTimeConsumed = false
        }
    }

    private fun startOneTimeServer(): JSONObject {
        if (!BuildConfig.IS_MASTER) {
            return JSONObject().apply { put("ok", false); put("code", "NOT_MASTER") }
        }
        stopOneTimeServer()

        val localIp = findBestLocalIpv4()
            ?: return JSONObject().apply {
                put("ok", false)
                put("code", "NO_LOCAL_NETWORK")
                put("error", "Hãy bật Điểm phát sóng Wi-Fi (Hotspot) hoặc kết nối chung mạng Wi-Fi để phát QR 1 lần tự hủy.")
            }

        val apkData = try {
            assets.open("payload/guest_direct.apk").use { it.readBytes() }
        } catch (_: Exception) {
            return JSONObject().apply {
                put("ok", false)
                put("code", "NO_PAYLOAD")
                put("error", "Bản APK chưa nhúng gói cài 1 lần (hãy build qua GitHub Actions).")
            }
        }

        return try {
            val server = ServerSocket(0)
            val port = server.localPort
            val token = generateRandomToken(12)
            val exec = Executors.newCachedThreadPool()

            synchronized(serverLock) {
                oneTimeServerSocket = server
                oneTimeToken = token
                oneTimeConsumed = false
                oneTimeLockedClientIp = null
                oneTimeApkBytes = apkData
                oneTimeExecutor = exec
            }

            exec.execute {
                while (!server.isClosed) {
                    try {
                        val client = server.accept()
                        exec.execute { handleOneTimeClient(client) }
                    } catch (_: Exception) {
                        break
                    }
                }
            }

            val dlUrl = "http://$localIp:$port/dl/$token/${BuildConfig.GUEST_APK_FILE}"
            val bmp = generateQrBitmap(dlUrl, 640)
            val baos = ByteArrayOutputStream()
            bmp.compress(Bitmap.CompressFormat.PNG, 100, baos)
            bmp.recycle()
            val b64 = Base64.encodeToString(baos.toByteArray(), Base64.NO_WRAP)

            val nowMs = System.currentTimeMillis()
            val bucket = nowMs / BUCKET_MS
            val nextSlot = (authPrefs.getInt(KEY_CODE_SLOT, 0) + 1) % SLOT_COUNT
            authPrefs.edit().putInt(KEY_CODE_SLOT, nextSlot).apply()
            val oneTimeCode = computeRollingCode(bucket, nextSlot)
            val secsLeft = ((BUCKET_MS - (nowMs % BUCKET_MS)) / 1000L).toInt().coerceAtLeast(1)

            JSONObject().apply {
                put("ok", true)
                put("url", dlUrl)
                put("ip", localIp)
                put("sizeMb", String.format("%.1f MB", apkData.size / (1024.0 * 1024.0)))
                put("qrDataUri", "data:image/png;base64,$b64")
                put("code", oneTimeCode)
                put("secondsLeft", secsLeft)
            }
        } catch (e: Exception) {
            stopOneTimeServer()
            JSONObject().apply {
                put("ok", false)
                put("code", "SERVER_ERROR")
                put("error", e.message ?: "Không khởi động được cổng phát QR 1 lần.")
            }
        }
    }

    private fun handleOneTimeClient(socket: Socket) {
        try {
            socket.soTimeout = 15_000
            val reader = BufferedReader(InputStreamReader(socket.getInputStream()))
            val reqLine = reader.readLine() ?: return
            val parts = reqLine.trim().split(" ")
            if (parts.size < 2) return
            val method = parts[0].uppercase()
            val path = parts[1].substringBefore("?")

            var rangeHeader: String? = null
            while (true) {
                val line = reader.readLine() ?: break
                if (line.isEmpty()) break
                if (line.startsWith("Range:", ignoreCase = true)) {
                    rangeHeader = line.substringAfter(":").trim()
                }
            }

            val out = socket.getOutputStream()
            val clientIp = socket.inetAddress?.hostAddress ?: "unknown"
            val expectedPath = "/dl/$oneTimeToken/${BuildConfig.GUEST_APK_FILE}"
            val data = oneTimeApkBytes

            if (data == null || oneTimeConsumed || path != expectedPath) {
                val body = "<!doctype html><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'><body style='font-family:sans-serif;text-align:center;padding:36px;background:#EEF2F8;color:#0F172A'><h2>⛔ Mã QR 1 lần đã hết hiệu lực</h2><p>Mã này chỉ dùng cho 1 lượt tải và đã tự hủy. Vui lòng tạo mã mới trên máy gốc.</p></body>".toByteArray()
                val hdr = "HTTP/1.1 410 Gone\r\nContent-Type: text/html; charset=utf-8\r\nContent-Length: ${body.size}\r\nConnection: close\r\n\r\n"
                out.write(hdr.toByteArray()); out.write(body); out.flush()
                return
            }

            if (method == "HEAD") {
                val hdr = "HTTP/1.1 200 OK\r\n" +
                    "Content-Type: application/vnd.android.package-archive\r\n" +
                    "Content-Disposition: attachment; filename=\"${BuildConfig.GUEST_APK_FILE}\"\r\n" +
                    "Accept-Ranges: bytes\r\n" +
                    "Cache-Control: no-store, no-cache, must-revalidate\r\n" +
                    "Content-Length: ${data.size}\r\n" +
                    "Connection: close\r\n\r\n"
                out.write(hdr.toByteArray()); out.flush()
                return
            }

            if (method != "GET") {
                out.write("HTTP/1.1 405 Method Not Allowed\r\nConnection: close\r\n\r\n".toByteArray())
                out.flush()
                return
            }

            var allowed = false
            var firstHit = false
            synchronized(serverLock) {
                if (!oneTimeConsumed) {
                    if (oneTimeLockedClientIp == null) {
                        oneTimeLockedClientIp = clientIp
                        allowed = true
                        firstHit = true
                    } else if (oneTimeLockedClientIp == clientIp) {
                        allowed = true
                    }
                }
            }

            if (!allowed) {
                val body = "<!doctype html><meta charset=utf-8><body style='font-family:sans-serif;text-align:center;padding:40px'><h2>Mã QR đã có máy khác sử dụng</h2></body>".toByteArray()
                out.write("HTTP/1.1 410 Gone\r\nContent-Type: text/html; charset=utf-8\r\nContent-Length: ${body.size}\r\nConnection: close\r\n\r\n".toByteArray())
                out.write(body); out.flush()
                return
            }

            if (firstHit) notifyOneTimeEvent("DOWNLOADING", clientIp)

            var start = 0
            var end = data.size - 1
            var isPartial = false
            if (rangeHeader != null && rangeHeader.startsWith("bytes=")) {
                val spec = rangeHeader.removePrefix("bytes=").substringBefore(",").trim()
                val dash = spec.indexOf('-')
                if (dash >= 0) {
                    val sStr = spec.substring(0, dash).trim()
                    val eStr = spec.substring(dash + 1).trim()
                    if (sStr.isNotEmpty()) {
                        start = sStr.toIntOrNull()?.coerceIn(0, data.size - 1) ?: 0
                        end = if (eStr.isNotEmpty()) (eStr.toIntOrNull()?.coerceIn(start, data.size - 1) ?: (data.size - 1)) else (data.size - 1)
                        isPartial = true
                    }
                }
            }

            val length = end - start + 1
            val statusLine = if (isPartial) "HTTP/1.1 206 Partial Content" else "HTTP/1.1 200 OK"
            val rangeLine = if (isPartial) "Content-Range: bytes $start-$end/${data.size}\r\n" else ""
            val hdr = "$statusLine\r\n" +
                "Content-Type: application/vnd.android.package-archive\r\n" +
                "Content-Disposition: attachment; filename=\"${BuildConfig.GUEST_APK_FILE}\"\r\n" +
                "Accept-Ranges: bytes\r\n" +
                "Cache-Control: no-store, no-cache, must-revalidate\r\n" +
                rangeLine +
                "Content-Length: $length\r\n" +
                "Connection: close\r\n\r\n"
            out.write(hdr.toByteArray())

            var offset = start
            val chunkSize = 32 * 1024
            while (offset <= end) {
                val toWrite = minOf(chunkSize, end - offset + 1)
                out.write(data, offset, toWrite)
                offset += toWrite
            }
            out.flush()

            if (end >= data.size - 1) {
                synchronized(serverLock) {
                    if (oneTimeShutdownRunnable == null && !oneTimeConsumed) {
                        val task = Runnable {
                            oneTimeConsumed = true
                            stopOneTimeServer()
                            notifyOneTimeEvent("CONSUMED", clientIp)
                        }
                        oneTimeShutdownRunnable = task
                        mainHandler.postDelayed(task, 15_000L)
                    }
                }
            }
        } catch (_: Exception) {
        } finally {
            try { socket.close() } catch (_: Exception) {}
        }
    }

    /* =========================================================================
       CRYPTO, DEVICE SIGNATURE, QR & MEDIA STORAGE HELPERS
       ========================================================================= */
    private fun sha256Hex(input: String): String {
        val digest = MessageDigest.getInstance("SHA-256").digest(input.toByteArray(Charsets.UTF_8))
        return digest.joinToString("") { "%02x".format(it) }
    }

    private fun constantTimeEquals(a: String, b: String): Boolean {
        return MessageDigest.isEqual(a.toByteArray(Charsets.UTF_8), b.toByteArray(Charsets.UTF_8))
    }

    @SuppressLint("HardwareIds")
    private fun currentDeviceSignature(): String {
        val androidId = Settings.Secure.getString(contentResolver, Settings.Secure.ANDROID_ID) ?: "unknown_dev"
        return sha256Hex("DEV|$androidId|$ROLLING_SALT")
    }

    private fun shortDeviceId(): String = currentDeviceSignature().take(12).uppercase()

    private fun widevineHardwareKey(): String {
        return try {
            val widevineUuid = UUID(-0x121074568629b532L, -0x5c37d8232ae2de13L)
            val drm = MediaDrm(widevineUuid)
            try {
                val rawId = drm.getPropertyByteArray(MediaDrm.PROPERTY_DEVICE_UNIQUE_ID)
                if (rawId.isNotEmpty()) {
                    val hex = rawId.joinToString("") { "%02x".format(it) }
                    sha256Hex("HW|$hex|$ROLLING_SALT").take(16).uppercase()
                } else ""
            } finally {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                    drm.close()
                } else {
                    @Suppress("DEPRECATION")
                    drm.release()
                }
            }
        } catch (_: Exception) {
            ""
        }
    }

    private fun deviceModelName(): String {
        val mfg = (Build.MANUFACTURER ?: "").trim()
        val mdl = (Build.MODEL ?: "Android").trim()
        return if (mdl.startsWith(mfg, ignoreCase = true)) mdl
        else "${mfg.replaceFirstChar { it.uppercase() }} $mdl".trim()
    }

    private fun currentTimeBucket(): Long = System.currentTimeMillis() / BUCKET_MS

    private fun computeRollingCode(bucket: Long, slot: Int): String {
        val safeSlot = ((slot % SLOT_COUNT) + SLOT_COUNT) % SLOT_COUNT
        val hash = MessageDigest.getInstance("SHA-256")
            .digest("TGTT_V5|$bucket|$safeSlot|$ROLLING_SALT".toByteArray(Charsets.UTF_8))
        val num = ((hash[0].toInt() and 0x7F) shl 24) or
            ((hash[1].toInt() and 0xFF) shl 16) or
            ((hash[2].toInt() and 0xFF) shl 8) or
            (hash[3].toInt() and 0xFF)
        return String.format("%06d", num % 1_000_000)
    }

    private fun defaultGuestDownloadUrl(): String {
        return "https://github.com/${BuildConfig.GITHUB_REPO}/releases/latest/download/${BuildConfig.GUEST_APK_FILE}"
    }

    private fun isDeviceActivated(): Boolean {
        if (BuildConfig.IS_MASTER || !BuildConfig.REQUIRE_ACTIVATION) return true
        val saved = authPrefs.getBoolean(KEY_ACTIVATED, false)
        if (!saved) return false
        val savedSig = authPrefs.getString(KEY_DEVICE_SIG, "") ?: ""
        return constantTimeEquals(savedSig, currentDeviceSignature())
    }

    private fun generateQrBitmap(content: String, sizePx: Int = 640): Bitmap {
        val hints = mapOf(
            EncodeHintType.ERROR_CORRECTION to ErrorCorrectionLevel.M,
            EncodeHintType.MARGIN to 4,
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

    private fun savePngBytesToPictures(pngBytes: ByteArray, fileName: String, subFolder: String): Boolean {
        val safeName = fileName.replace(Regex("[^a-zA-Z0-9._-]"), "_").ifBlank { "Image_${System.currentTimeMillis()}.png" }
        return try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                val values = ContentValues().apply {
                    put(MediaStore.Images.Media.DISPLAY_NAME, safeName)
                    put(MediaStore.Images.Media.MIME_TYPE, "image/png")
                    put(MediaStore.Images.Media.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/$subFolder")
                    put(MediaStore.Images.Media.IS_PENDING, 1)
                }
                val uri = contentResolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values) ?: return false
                contentResolver.openOutputStream(uri)?.use { it.write(pngBytes) }
                values.clear()
                values.put(MediaStore.Images.Media.IS_PENDING, 0)
                contentResolver.update(uri, values, null, null)
                true
            } else {
                val dir = getExternalFilesDir(Environment.DIRECTORY_PICTURES) ?: return false
                val outFile = java.io.File(dir, safeName)
                outFile.writeBytes(pngBytes)
                true
            }
        } catch (_: Exception) {
            false
        }
    }

    private fun saveTextToDownloadsDir(fileName: String, content: String, mimeType: String): Boolean {
        val safeName = fileName.replace(Regex("[^a-zA-Z0-9._-]"), "_").ifBlank { "QuanLyTai_Backup.json" }
        return try {
            val bytes = content.toByteArray(Charsets.UTF_8)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                val values = ContentValues().apply {
                    put(MediaStore.Downloads.DISPLAY_NAME, safeName)
                    put(MediaStore.Downloads.MIME_TYPE, mimeType)
                    put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS)
                    put(MediaStore.Downloads.IS_PENDING, 1)
                }
                val uri = contentResolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values) ?: return false
                contentResolver.openOutputStream(uri)?.use { it.write(bytes) }
                values.clear()
                values.put(MediaStore.Downloads.IS_PENDING, 0)
                contentResolver.update(uri, values, null, null)
                true
            } else {
                val dir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS) ?: return false
                java.io.File(dir, safeName).writeBytes(bytes)
                true
            }
        } catch (_: Exception) {
            false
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
            if (bestLast != null) {
                notifyLocationResult(requestId, true, bestLast.latitude, bestLast.longitude, "")
            } else {
                notifyLocationResult(requestId, false, 0.0, 0.0, "Quá thời gian định vị GPS. Thử nhập tên địa điểm.")
            }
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
                    "success" -> vibrator.vibrate(VibrationEffect.createOneShot(15, VibrationEffect.DEFAULT_AMPLITUDE))
                    "warning" -> vibrator.vibrate(VibrationEffect.createWaveform(longArrayOf(0, 15, 32, 15), -1))
                    "error" -> vibrator.vibrate(VibrationEffect.createOneShot(44, VibrationEffect.DEFAULT_AMPLITUDE))
                    else -> vibrator.vibrate(VibrationEffect.createOneShot(7, 52))
                }
            } else {
                @Suppress("DEPRECATION")
                vibrator.vibrate(if (kind == "error") 40L else 10L)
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
        fun getAppBuildInfoJson(): String {
            return JSONObject().apply {
                put("versionName", BuildConfig.VERSION_NAME)
                put("versionCode", BuildConfig.VERSION_CODE)
                put("packageName", packageName)
                put("isMaster", BuildConfig.IS_MASTER)
            }.toString()
        }

        @JavascriptInterface
        fun pickApkForUpdate() {
            runOnUiThread { openApkFilePicker() }
        }

        @JavascriptInterface
        fun getSafeInsetsJson(): String {
            return JSONObject().apply {
                put("top", topInsetDp.toDouble())
                put("bottom", bottomInsetDp.toDouble())
                put("left", leftInsetDp.toDouble())
                put("right", rightInsetDp.toDouble())
                put("imeVisible", lastImeVisible)
            }.toString()
        }

        @JavascriptInterface
        fun getDeviceInfoJson(): String {
            return JSONObject().apply {
                put("deviceId", shortDeviceId())
                put("hwKey", cachedHwKey)
                put("deviceModel", deviceModelName())
                put("androidVersion", "Android ${Build.VERSION.RELEASE}")
                put("appVersion", BuildConfig.VERSION_NAME)
                put("source", authPrefs.getString(KEY_INSTALL_SOURCE, BuildConfig.INSTALL_SOURCE) ?: BuildConfig.INSTALL_SOURCE)
                put("deviceApiUrl", BuildConfig.DEVICE_API_URL)
                put("adminToken", if (BuildConfig.IS_MASTER) BuildConfig.DEVICE_ADMIN_TOKEN else "")
            }.toString()
        }

        @JavascriptInterface
        fun getRemoteLockStateJson(): String {
            return JSONObject().apply {
                put("locked", !BuildConfig.IS_MASTER && authPrefs.getBoolean(KEY_REMOTE_LOCKED, false))
                put("reason", authPrefs.getString(KEY_REMOTE_REASON, "") ?: "")
            }.toString()
        }

        @JavascriptInterface
        fun setRemoteLockState(locked: Boolean, reason: String) {
            if (BuildConfig.IS_MASTER) return
            authPrefs.edit()
                .putBoolean(KEY_REMOTE_LOCKED, locked)
                .putString(KEY_REMOTE_REASON, reason.trim())
                .apply()
        }

        @JavascriptInterface
        fun getActivationStatusJson(): String {
            val activated = isDeviceActivated()
            return JSONObject().apply {
                put("isMaster", BuildConfig.IS_MASTER)
                put("requireActivation", BuildConfig.REQUIRE_ACTIVATION)
                put("activated", activated)
                put("remoteLocked", !BuildConfig.IS_MASTER && authPrefs.getBoolean(KEY_REMOTE_LOCKED, false))
                put("remoteReason", authPrefs.getString(KEY_REMOTE_REASON, "") ?: "")
            }.toString()
        }

        @JavascriptInterface
        fun checkMultiCodeOnly(rawCode: String): String {
            if (BuildConfig.IS_MASTER || !BuildConfig.REQUIRE_ACTIVATION) {
                return JSONObject().apply { put("ok", true); put("source", "master") }.toString()
            }
            val now = System.currentTimeMillis()
            val lockUntil = authPrefs.getLong(KEY_LOCK_UNTIL, 0L)
            if (now < lockUntil) {
                val secs = ((lockUntil - now) / 1000L) + 1L
                return JSONObject().apply {
                    put("ok", false)
                    put("lockedOut", true)
                    put("error", "Nhập sai quá nhiều lần. Vui lòng thử lại sau ${secs}s.")
                }.toString()
            }
            val trimmed = rawCode.trim()
            if (trimmed.isEmpty()) {
                return JSONObject().apply { put("ok", false); put("error", "Vui lòng nhập mã kích hoạt từ máy gốc.") }.toString()
            }
            val multiHashCandidate = sha256Hex("MULTI|$trimmed|$ROLLING_SALT")
            return if (constantTimeEquals(multiHashCandidate, BuildConfig.MULTI_CODE_HASH)) {
                authPrefs.edit()
                    .putBoolean(KEY_ACTIVATED, true)
                    .putString(KEY_DEVICE_SIG, currentDeviceSignature())
                    .putString(KEY_INSTALL_SOURCE, "qr_nhieulan")
                    .putInt(KEY_FAIL_COUNT, 0)
                    .putLong(KEY_LOCK_UNTIL, 0L)
                    .apply()
                JSONObject().apply { put("ok", true); put("source", "qr_nhieulan") }.toString()
            } else {
                JSONObject().apply { put("ok", false); put("lockedOut", false) }.toString()
            }
        }

        @JavascriptInterface
        fun markActivatedRemote(source: String): Boolean {
            if (BuildConfig.IS_MASTER) return true
            val safeSrc = source.trim().ifBlank { "qr_1lan" }
            authPrefs.edit()
                .putBoolean(KEY_ACTIVATED, true)
                .putString(KEY_DEVICE_SIG, currentDeviceSignature())
                .putString(KEY_INSTALL_SOURCE, safeSrc)
                .putInt(KEY_FAIL_COUNT, 0)
                .putLong(KEY_LOCK_UNTIL, 0L)
                .apply()
            return true
        }

        @JavascriptInterface
        fun verifyActivationCode(rawCode: String): String {
            if (BuildConfig.IS_MASTER || !BuildConfig.REQUIRE_ACTIVATION) {
                return JSONObject().apply { put("ok", true) }.toString()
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

            val trimmed = rawCode.trim()
            if (trimmed.isEmpty()) {
                return JSONObject().apply { put("ok", false); put("error", "Vui lòng nhập mã kích hoạt từ máy gốc.") }.toString()
            }

            val multiHashCandidate = sha256Hex("MULTI|$trimmed|$ROLLING_SALT")
            var matched = constantTimeEquals(multiHashCandidate, BuildConfig.MULTI_CODE_HASH)
            var matchedSource = "qr_nhieulan"

            if (!matched) {
                val digits = trimmed.replace(Regex("[^0-9]"), "")
                if (digits.length == 6) {
                    val bucket = currentTimeBucket()
                    outer@ for (b in listOf(bucket, bucket - 1L)) {
                        for (s in 0 until SLOT_COUNT) {
                            if (constantTimeEquals(digits, computeRollingCode(b, s))) {
                                matched = true
                                matchedSource = "qr_1lan_lan"
                                break@outer
                            }
                        }
                    }
                }
            }

            return if (matched) {
                authPrefs.edit()
                    .putBoolean(KEY_ACTIVATED, true)
                    .putString(KEY_DEVICE_SIG, currentDeviceSignature())
                    .putString(KEY_INSTALL_SOURCE, matchedSource)
                    .putInt(KEY_FAIL_COUNT, 0)
                    .putLong(KEY_LOCK_UNTIL, 0L)
                    .apply()
                JSONObject().apply {
                    put("ok", true)
                    put("source", matchedSource)
                }.toString()
            } else {
                val fails = authPrefs.getInt(KEY_FAIL_COUNT, 0) + 1
                val editor = authPrefs.edit().putInt(KEY_FAIL_COUNT, fails)
                if (fails >= 5) editor.putInt(KEY_FAIL_COUNT, 0).putLong(KEY_LOCK_UNTIL, now + 30_000L)
                editor.apply()
                JSONObject().apply {
                    put("ok", false)
                    put("error", if (fails >= 5) "Sai 5 lần liên tiếp. Tạm khóa 30 giây." else "Mã kích hoạt không đúng hoặc đã hết hạn.")
                }.toString()
            }
        }

        /* ----- MASTER BIOMETRIC & MEDIA / FILE EXPORT ----- */
        @JavascriptInterface fun canUseBiometric(): Boolean = canAuthenticateBiometric()

        @JavascriptInterface
        fun authenticateBiometric(requestId: String) {
            runOnUiThread { promptBiometric(requestId) }
        }

        @JavascriptInterface
        fun saveBase64ImageToGallery(dataUri: String, fileName: String, subFolder: String): Boolean {
            return try {
                val b64 = dataUri.substringAfter("base64,", dataUri)
                val bytes = Base64.decode(b64, Base64.DEFAULT)
                savePngBytesToPictures(bytes, fileName, subFolder.ifBlank { "QuanLyTai" })
            } catch (_: Exception) {
                false
            }
        }

        @JavascriptInterface
        fun saveTextFileToDownloads(fileName: String, content: String, mimeType: String): Boolean {
            return saveTextToDownloadsDir(fileName, content, mimeType.ifBlank { "application/json" })
        }

        @JavascriptInterface
        fun shareTextFile(fileName: String, content: String, mimeType: String): Boolean {
            val safeMime = mimeType.ifBlank { "application/json" }
            return shareBytesViaProvider(content.toByteArray(Charsets.UTF_8), fileName, safeMime, "Chia sẻ tệp sao lưu")
        }

        @JavascriptInterface
        fun shareBase64Image(dataUri: String, fileName: String): Boolean {
            return try {
                val b64 = dataUri.substringAfter("base64,", dataUri)
                val bytes = Base64.decode(b64, Base64.DEFAULT)
                shareBytesViaProvider(bytes, fileName, "image/png", "Chia sẻ ảnh hóa đơn")
            } catch (_: Exception) {
                false
            }
        }

        @JavascriptInterface
        fun copyToClipboard(text: String): Boolean {
            return try {
                val cm = getSystemService(Context.CLIPBOARD_SERVICE) as? ClipboardManager ?: return false
                cm.setPrimaryClip(ClipData.newPlainText("QuanLyTai", text))
                true
            } catch (_: Exception) {
                false
            }
        }

        /* ----- MASTER-ONLY QR APIs ----- */
        @JavascriptInterface fun startOneTimeQrServer(): String = startOneTimeServer().toString()
        @JavascriptInterface fun stopOneTimeQrServer() { stopOneTimeServer() }
        @JavascriptInterface fun getDefaultGuestDownloadUrl(): String = defaultGuestDownloadUrl()

        @JavascriptInterface
        fun generateQrDataUri(content: String): String {
            if (!BuildConfig.IS_MASTER || content.isBlank()) return ""
            return try {
                val bmp = generateQrBitmap(content.trim(), 640)
                val baos = ByteArrayOutputStream()
                bmp.compress(Bitmap.CompressFormat.PNG, 100, baos)
                bmp.recycle()
                "data:image/png;base64," + Base64.encodeToString(baos.toByteArray(), Base64.NO_WRAP)
            } catch (_: Exception) {
                ""
            }
        }

        @JavascriptInterface
        fun getMultiQrBundle(customUrl: String, rotateTempCode: Boolean): String {
            if (!BuildConfig.IS_MASTER) return ""
            val targetUrl = customUrl.trim().ifBlank { defaultGuestDownloadUrl() }
            val nowMs = System.currentTimeMillis()
            val bucket = nowMs / BUCKET_MS

            var slot = authPrefs.getInt(KEY_CODE_SLOT, 0)
            if (rotateTempCode) {
                slot = (slot + 1) % SLOT_COUNT
                authPrefs.edit().putInt(KEY_CODE_SLOT, slot).apply()
            }

            val tempCode = computeRollingCode(bucket, slot)
            val secsLeft = ((BUCKET_MS - (nowMs % BUCKET_MS)) / 1000L).toInt().coerceAtLeast(1)

            val bmp = generateQrBitmap(targetUrl, 620)
            val baos = ByteArrayOutputStream()
            bmp.compress(Bitmap.CompressFormat.PNG, 100, baos)
            bmp.recycle()
            val b64 = Base64.encodeToString(baos.toByteArray(), Base64.NO_WRAP)

            return JSONObject().apply {
                put("ok", true)
                put("url", targetUrl)
                put("qrDataUri", "data:image/png;base64,$b64")
                put("multiCode", BuildConfig.MULTI_CODE_DISPLAY)
                put("tempCode", tempCode)
                put("slotNumber", slot + 1)
                put("secondsLeft", secsLeft)
            }.toString()
        }

        @JavascriptInterface
        fun saveMultiQrToGallery(customUrl: String): Boolean {
            if (!BuildConfig.IS_MASTER) return false
            val targetUrl = customUrl.trim().ifBlank { defaultGuestDownloadUrl() }
            return try {
                val bmp = generateQrBitmap(targetUrl, 900)
                val baos = ByteArrayOutputStream()
                bmp.compress(Bitmap.CompressFormat.PNG, 100, baos)
                bmp.recycle()
                savePngBytesToPictures(baos.toByteArray(), "QR_ThongGio_NhieuLan.png", "ThongGioQR")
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
                    val bgCol = Color.parseColor(if (isDark) "#000000" else "#EEF2F8")
                    rootContainer.setBackgroundColor(bgCol)
                    webView.setBackgroundColor(bgCol)
                    val controller = WindowInsetsControllerCompat(window, window.decorView)
                    controller.isAppearanceLightStatusBars = !isDark
                    controller.isAppearanceLightNavigationBars = !isDark
                } catch (_: Exception) {}
            }
        }
    }

    companion object {
        private const val AUTH_PREFS_NAME = "tgtt_auth_v5"
        private const val KEY_ACTIVATED = "activated"
        private const val KEY_DEVICE_SIG = "device_sig"
        private const val KEY_FAIL_COUNT = "fail_count"
        private const val KEY_LOCK_UNTIL = "lock_until"
        private const val KEY_CODE_SLOT = "master_code_slot"
        private const val KEY_REMOTE_LOCKED = "remote_locked"
        private const val KEY_REMOTE_REASON = "remote_reason"
        private const val KEY_INSTALL_SOURCE = "install_source"
        private const val BUCKET_MS = 1_800_000L
        private const val SLOT_COUNT = 20
        private val ROLLING_SALT: String get() = BuildConfig.ROLLING_SALT
    }
}
