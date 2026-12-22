plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

val githubRepoProp = (project.findProperty("GITHUB_REPO") as? String)
    ?.takeIf { it.isNotBlank() }
    ?: "giaosuto12345/ThongGio-ThoiTiet"

val rollingSaltProp = (project.findProperty("ROLLING_SALT") as? String)
    ?.takeIf { it.isNotBlank() }
    ?: "TGTT_97_VN_PRIVATE_KEY_2026_V2"

android {
    namespace = "com.thonggiothoitiet.app"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.thonggiothoitiet.app"
        minSdk = 24
        targetSdk = 34
        versionCode = 2
        versionName = "2.0.0"

        buildConfigField("String", "GITHUB_REPO", "\"$githubRepoProp\"")
        buildConfigField("String", "GUEST_APK_FILE", "\"ThongGioThoiTiet-CaiDat.apk\"")
        buildConfigField("String", "ROLLING_SALT", "\"$rollingSaltProp\"")
    }

    buildFeatures {
        buildConfig = true
    }

    flavorDimensions += "edition"
    productFlavors {
        create("master") {
            dimension = "edition"
            buildConfigField("Boolean", "IS_MASTER", "true")
            manifestPlaceholders["allowBackup"] = "true"
        }
        create("guest") {
            dimension = "edition"
            buildConfigField("Boolean", "IS_MASTER", "false")
            // Disable backup on Guest edition so unlocked activation state cannot be cloned to another device
            manifestPlaceholders["allowBackup"] = "false"
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
        }
        debug {
            isDebuggable = true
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
    implementation("com.google.android.material:material:1.12.0")
    // Pure Java ISO/IEC 18004 QR Code generator (100% offline, used only by Master APK)
    implementation("com.google.zxing:core:3.5.3")
}
