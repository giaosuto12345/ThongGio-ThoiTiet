import java.security.MessageDigest

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

fun sha256HexGradle(input: String): String {
    val bytes = MessageDigest.getInstance("SHA-256").digest(input.toByteArray(Charsets.UTF_8))
    return bytes.joinToString("") { "%02x".format(it) }
}

val githubRepoProp = (project.findProperty("GITHUB_REPO") as? String)
    ?.takeIf { it.isNotBlank() }
    ?: "giaosuto12345/ThongGio-ThoiTiet"

val rollingSaltProp = (project.findProperty("ROLLING_SALT") as? String)
    ?.takeIf { it.isNotBlank() }
    ?: "TGTT_97_VN_PRIVATE_KEY_2026_V5"

val multiCodeProp = (project.findProperty("MULTI_CODE") as? String)
    ?.takeIf { it.isNotBlank() }
    ?: "886897"

val deviceApiUrlProp = (project.findProperty("DEVICE_API_URL") as? String)
    ?.trim() ?: ""

val deviceAdminTokenProp = (project.findProperty("DEVICE_ADMIN_TOKEN") as? String)
    ?.takeIf { it.isNotBlank() }
    ?: "TG97_ADMIN_2026"

val multiCodeHash = sha256HexGradle("MULTI|${multiCodeProp.trim()}|$rollingSaltProp")

android {
    namespace = "com.thonggiothoitiet.app"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.thonggio.client"
        minSdk = 24
        targetSdk = 34
        versionCode = 14
        versionName = "5.7.0"

        buildConfigField("String", "GITHUB_REPO", "\"$githubRepoProp\"")
        buildConfigField("String", "GUEST_APK_FILE", "\"ThongGio-CaiDat.apk\"")
        buildConfigField("String", "DIRECT_APK_FILE", "\"ThongGio.apk\"")
        buildConfigField("String", "ROLLING_SALT", "\"$rollingSaltProp\"")
        buildConfigField("String", "MULTI_CODE_HASH", "\"$multiCodeHash\"")
        buildConfigField("String", "DEVICE_API_URL", "\"$deviceApiUrlProp\"")
    }

    buildFeatures {
        buildConfig = true
    }

    flavorDimensions += "edition"
    productFlavors {
        // 1. MASTER APP ("Quản Lý Tài"): Separate package ID so it installs side-by-side with Client ("Thông gió")!
        create("master") {
            dimension = "edition"
            applicationId = "com.quanlytai.master"
            buildConfigField("boolean", "IS_MASTER", "true")
            buildConfigField("boolean", "REQUIRE_ACTIVATION", "false")
            buildConfigField("String", "INSTALL_SOURCE", "\"master\"")
            buildConfigField("String", "MULTI_CODE_DISPLAY", "\"${multiCodeProp.trim()}\"")
            buildConfigField("String", "DEVICE_ADMIN_TOKEN", "\"$deviceAdminTokenProp\"")
            manifestPlaceholders["appName"] = "Quản Lý Tài"
            manifestPlaceholders["allowBackup"] = "true"
        }
        // 2. CLIENT DIRECT ("Thông gió"): Served ONLY via Master's self-destructing 1-Time QR — NO activation code
        create("guestDirect") {
            dimension = "edition"
            applicationId = "com.thonggio.client"
            buildConfigField("boolean", "IS_MASTER", "false")
            buildConfigField("boolean", "REQUIRE_ACTIVATION", "false")
            buildConfigField("String", "INSTALL_SOURCE", "\"qr_1lan\"")
            buildConfigField("String", "MULTI_CODE_DISPLAY", "\"\"")
            buildConfigField("String", "DEVICE_ADMIN_TOKEN", "\"\"")
            manifestPlaceholders["appName"] = "Thông gió"
            manifestPlaceholders["allowBackup"] = "false"
        }
        // 3. CLIENT CODED ("Thông gió"): Published on GitHub Release for Multi-Use QR — 1 Activation Code (NO password)
        create("guestCoded") {
            dimension = "edition"
            applicationId = "com.thonggio.client"
            buildConfigField("boolean", "IS_MASTER", "false")
            buildConfigField("boolean", "REQUIRE_ACTIVATION", "true")
            buildConfigField("String", "INSTALL_SOURCE", "\"qr_nhieulan\"")
            buildConfigField("String", "MULTI_CODE_DISPLAY", "\"\"")
            buildConfigField("String", "DEVICE_ADMIN_TOKEN", "\"\"")
            manifestPlaceholders["appName"] = "Thông gió"
            manifestPlaceholders["allowBackup"] = "false"
        }
    }

    signingConfigs {
        getByName("debug") {
            storeFile = file("keystore/quanlytai-fixed.jks")
            storePassword = (project.findProperty("KS_PASS") as? String)?.takeIf { it.isNotBlank() } ?: "QuanLyTai2026Fixed"
            keyAlias = (project.findProperty("KS_ALIAS") as? String)?.takeIf { it.isNotBlank() } ?: "quanlytai"
            keyPassword = (project.findProperty("KS_KEY_PASS") as? String)?.takeIf { it.isNotBlank() } ?: "QuanLyTai2026Fixed"
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            signingConfig = signingConfigs.getByName("debug")
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
        }
        debug {
            isDebuggable = true
            signingConfig = signingConfigs.getByName("debug")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.activity:activity-ktx:1.9.1")
    implementation("androidx.webkit:webkit:1.11.0")
    implementation("androidx.biometric:biometric:1.1.0")
    implementation("com.google.android.material:material:1.12.0")
    implementation("com.google.zxing:core:3.5.3")
}
