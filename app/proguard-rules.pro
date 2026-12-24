-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod

-keepclassmembers class com.thonggiothoitiet.app.MainActivity$AndroidBridge {
    @android.webkit.JavascriptInterface <methods>;
}
-keep class com.thonggiothoitiet.app.MainActivity$AndroidBridge { *; }
-keep class com.google.zxing.** { *; }
