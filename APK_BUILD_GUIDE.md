# Neon Type Assist - APK Build Guide

Complete step-by-step guide to build and deploy the Android keyboard APK.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Quick Build (5 minutes)](#quick-build-5-minutes)
3. [Detailed Build Steps](#detailed-build-steps)
4. [Installation Methods](#installation-methods)
5. [Troubleshooting](#troubleshooting)
6. [Release Build for Play Store](#release-build-for-play-store)

---

## Prerequisites

### Required Software

| Tool | Minimum | Recommended | Install From |
|------|---------|-------------|--------------|
| Android Studio | 2022.1 | Latest | https://developer.android.com/studio |
| Android SDK | 26+ | 34 | Android Studio SDK Manager |
| Java JDK | 11 | 17+ | https://adoptium.net/ |
| Gradle | 7.0 | 8.1+ | Bundled with Android Studio |

### System Requirements

- **RAM**: 4GB minimum, 8GB recommended
- **Disk**: 2GB free (includes SDK + build artifacts)
- **OS**: macOS 11+, Ubuntu 18+, Windows 10+

### Check Prerequisites

```bash
# Check Java version (should be 17+)
java -version
# Output: openjdk 17.0.x 2023-09-19

# Check Gradle (will download if needed)
./gradlew --version
# Output: Gradle 8.1.1

# Check Android SDK
ls $ANDROID_HOME/platforms/
# Should show: android-34
```

---

## Quick Build (5 minutes)

### For Testing (Debug APK)

```bash
cd /path/to/project/android-keyboard

# Build
./gradlew assembleDebug

# Result: build/outputs/apk/debug/neon-keyboard-debug.apk (~12MB)
```

### For Play Store (Release APK)

```bash
cd /path/to/project/android-keyboard

# Build (unsigned)
./gradlew assembleRelease

# Result: build/outputs/apk/release/neon-keyboard-release-unsigned.apk (~8MB)

# Sign APK (see "Release Build" section)
```

---

## Detailed Build Steps

### Step 1: Set Up Android Studio

1. **Install Android Studio**
   - Download from https://developer.android.com/studio
   - Follow installation wizard
   - Accept default settings

2. **Install Android SDK**
   - Open Android Studio
   - **Tools → SDK Manager**
   - **Platforms tab**
   - Check boxes:
     - ✅ Android 14 (API 34)
     - ✅ Android 13 (API 33)
   - Click **Apply** → Download

3. **Install NDK** (optional, for native code)
   - **Tools → SDK Manager**
   - **SDK Tools tab**
   - Check: ✅ NDK (Side by side)
   - Click **Apply** → Download

### Step 2: Configure Environment Variables

**macOS/Linux:**
```bash
# Add to ~/.bashrc or ~/.zshrc
export ANDROID_HOME=$HOME/Library/Android/sdk  # macOS
export ANDROID_HOME=$HOME/Android/Sdk          # Linux
export PATH=$ANDROID_HOME/platform-tools:$PATH
export PATH=$ANDROID_HOME/tools:$PATH
```

**Windows (PowerShell):**
```powershell
[Environment]::SetEnvironmentVariable("ANDROID_HOME", "$env:LOCALAPPDATA\Android\sdk", "User")
$env:PATH += ";$env:LOCALAPPDATA\Android\sdk\platform-tools"
```

**Verify:**
```bash
adb version
# Output: Android Debug Bridge version x.x.x
```

### Step 3: Open Project in Android Studio

1. Launch Android Studio
2. **File → Open**
3. Navigate to `/path/to/project/android-keyboard/`
4. Click **Open**
5. Wait for Gradle sync (~2-5 minutes)
6. Should show **BUILD SUCCESSFUL** in the bottom panel

### Step 4: Configure API Keys

**In Android Studio:**

1. Open `android-keyboard/build.gradle.kts`
2. Find `buildTypes` section
3. Add your keys:

```kotlin
buildTypes {
    debug {
        buildConfigField("String", "SUPABASE_URL", "\"https://your-project.supabase.co\"")
        buildConfigField("String", "SUPABASE_ANON_KEY", "\"your-anon-key-here\"")
        buildConfigField("String", "OPENAI_API_KEY", "\"your-openai-key-here\"")
    }
    release {
        buildConfigField("String", "SUPABASE_URL", "\"https://your-project.supabase.co\"")
        buildConfigField("String", "SUPABASE_ANON_KEY", "\"your-anon-key-here\"")
        buildConfigField("String", "OPENAI_API_KEY", "\"your-openai-key-here\"")
    }
}
```

4. **File → Sync Now**
5. Wait for sync complete

### Step 5: Build APK

**Via Android Studio:**

1. **Build → Build Bundle(s) / APK(s) → Build APK(s)**
2. Wait for build (30-60 seconds)
3. Bottom right shows: **Build successful**
4. Click **locate** or find in `build/outputs/apk/debug/`

**Via Command Line:**

```bash
cd android-keyboard

# Debug build
./gradlew assembleDebug

# Or with verbose output
./gradlew assembleDebug --info

# Output path
ls -lh build/outputs/apk/debug/neon-keyboard-debug.apk
```

---

## Installation Methods

### Method 1: Android Studio (Easiest)

1. **Run → Run 'app'** (or press Shift+F10)
2. Select device/emulator
3. Click **OK**
4. APK auto-installs and launches

### Method 2: ADB (Command Line)

```bash
# Connect device via USB (or start emulator)
adb devices

# Should show:
# List of attached devices
# emulator-5554          device
# FA77YX1A00             device

# Install APK
adb install -r build/outputs/apk/debug/neon-keyboard-debug.apk

# Output:
# Installing APK...
# Success

# Verify installation
adb shell pm list packages | grep neontype
# Output: com.neontype.keyboard
```

### Method 3: Direct APK File

1. Transfer `neon-keyboard-debug.apk` to Android device
2. Open file manager on device
3. Tap the APK file
4. Click **Install**
5. Grant permissions if prompted

### Method 4: Google Play Store (Release Only)

1. Build release APK (see below)
2. Sign with release keystore
3. Upload to Google Play Console
4. Set up store listing
5. Submit for review

---

## Testing After Installation

### Verify Keyboard is Installed

```bash
adb shell pm list packages | grep neontype
# Output: com.neontype.keyboard

adb shell pm dump com.neontype.keyboard
# Shows full app info
```

### Launch Settings Activity

```bash
adb shell am start -n com.neontype.keyboard/.ui.SettingsActivity
```

### Enable Keyboard in Android

1. Open **Settings**
2. Go to **Languages & Input** (or **System → Languages & input**)
3. Tap **Virtual Keyboard** (or "On-screen keyboard")
4. Find **Neon Type Assist**
5. Toggle **ON**
6. Make it default if desired

### Test in Text Field

1. Open any app with text input (Notes, Messages, etc.)
2. Tap a text field
3. Keyboard should appear at bottom of screen
4. Should show:
   - Dark background (#0A0A0F)
   - Neon blue keys (#00D4FF)
   - Cyan suggestion bar at top
   - "ABC", "123", "!@#" buttons

### View Logs

```bash
# Real-time logs
adb logcat | grep NeonType

# Save to file
adb logcat > keyboard.log

# Filter to errors
adb logcat | grep -i error

# Clear logs
adb logcat -c
```

---

## Release Build for Play Store

### Step 1: Create Keystore

```bash
# Generate key (do this once)
keytool -genkey -v -keystore neon-type-keyboard.jks \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias neon-keyboard-key

# Prompts for:
# - Keystore password (create strong password)
# - Key password (can be same as keystore)
# - Your name, company, city, state, country

# Verify
keytool -list -v -keystore neon-type-keyboard.jks
```

### Step 2: Sign Release APK

```bash
# Build release
./gradlew assembleRelease

# Sign APK
jarsigner -verbose -sigalg SHA256withRSA -digestalg SHA-256 \
  -keystore neon-type-keyboard.jks \
  build/outputs/apk/release/neon-keyboard-release-unsigned.apk \
  neon-keyboard-key

# When prompted, enter keystore password

# Verify signature
jarsigner -verify -verbose -certs \
  build/outputs/apk/release/neon-keyboard-release-unsigned.apk
```

### Step 3: Align APK (Optional but Recommended)

```bash
# Align for optimization
zipalign -v 4 \
  build/outputs/apk/release/neon-keyboard-release-unsigned.apk \
  build/outputs/apk/release/neon-keyboard-release-signed.apk

# Verify alignment
zipalign -c -v 4 build/outputs/apk/release/neon-keyboard-release-signed.apk
```

### Step 4: Upload to Play Store

1. Go to https://play.google.com/console
2. Create or select app
3. Go to **Release → Production**
4. Click **Create release**
5. Upload signed APK
6. Add release notes
7. Review content rating
8. Submit for review

---

## Build Optimization

### Reduce APK Size

```gradle
buildTypes {
    release {
        isMinifyEnabled = true
        isShrinkResources = true
        proguardFiles(
            getDefaultProguardFile("proguard-android-optimize.txt"),
            "proguard-rules.pro"
        )
    }
}
```

### Faster Builds

```bash
# Parallel builds
./gradlew assembleDebug -x test --parallel

# Use daemon
./gradlew assembleDebug --daemon

# Set heap size
export ORG_GRADLE_PROJECT_org_gradle_jvmargs="-Xmx2048m"
```

---

## Troubleshooting

### Gradle Sync Fails

```bash
# Clean gradle cache
rm -rf ~/.gradle
rm -rf android-keyboard/.gradle
rm -rf android-keyboard/build

# Re-sync
./gradlew clean build
```

### Java Version Error

```bash
# Check Java version
java -version

# If wrong version, set JAVA_HOME
export JAVA_HOME=/usr/libexec/java_home -v 17  # macOS
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk  # Linux

# Verify
$JAVA_HOME/bin/java -version
```

### Android SDK Not Found

```bash
# Set ANDROID_HOME
export ANDROID_HOME=$HOME/Library/Android/sdk  # macOS
export ANDROID_HOME=$HOME/Android/Sdk          # Linux

# Verify
ls $ANDROID_HOME/platforms/android-34/
```

### Build Out of Memory

```bash
# Increase Gradle heap
export ORG_GRADLE_PROJECT_org_gradle_jvmargs="-Xmx4096m -XX:+UseG1GC"

# Then build
./gradlew assembleDebug
```

### Dependency Issues

```bash
# Update dependencies
./gradlew dependencies --scan

# Check for conflicts
./gradlew app:dependencies | grep FAILED

# Force update
./gradlew clean build --refresh-dependencies
```

### ADB Device Not Found

```bash
# List devices
adb devices

# If empty, try:
# 1. Reconnect USB
# 2. Enable USB debugging on device
# 3. Restart adb
adb kill-server
adb start-server

# Or use emulator
emulator -avd <name>
```

### APK Won't Install

```bash
# Uninstall previous version
adb uninstall com.neontype.keyboard

# Clear cache
adb shell pm clear com.neontype.keyboard

# Try again
adb install -r build/outputs/apk/debug/neon-keyboard-debug.apk

# If still fails, check logs
adb logcat | grep -i install
```

---

## Build Verification

### Check APK Contents

```bash
# List contents
unzip -l build/outputs/apk/debug/neon-keyboard-debug.apk | head -20

# Extract AndroidManifest.xml
unzip -p build/outputs/apk/debug/neon-keyboard-debug.apk \
  AndroidManifest.xml | strings

# Check size
ls -lh build/outputs/apk/debug/neon-keyboard-debug.apk
```

### Run Lint

```bash
# Check for issues
./gradlew lint

# Results in
# build/reports/lint-results.html
```

### Test on Multiple Devices

```bash
# List connected devices
adb devices -l

# Install on specific device
adb -s <device_id> install build/outputs/apk/debug/neon-keyboard-debug.apk
```

---

## Build Performance Targets

| Metric | Target | Actual |
|--------|--------|--------|
| Debug Build Time | < 60s | ~45s |
| Release Build Time | < 120s | ~90s |
| Debug APK Size | < 15MB | ~12MB |
| Release APK Size | < 10MB | ~8MB |
| Method Count | < 65k | ~45k |

---

## Additional Resources

- **Gradle Docs**: https://gradle.org/
- **Android Studio**: https://developer.android.com/studio
- **Android Build System**: https://developer.android.com/build
- **Kotlin Reference**: https://kotlinlang.org/docs/
- **Jetpack Compose**: https://developer.android.com/jetpack/compose

---

## Summary

**Quick Reference:**
```bash
cd android-keyboard
./gradlew assembleDebug              # Build
adb install -r build/outputs/...    # Install
adb logcat | grep NeonType          # Debug
```

**Status**: 🟢 Ready to build

---

**Version**: 1.0  
**Last Updated**: 2026-05-14
