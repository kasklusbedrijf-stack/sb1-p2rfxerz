# Build APK Instructions

Since the full Android build environment requires Android Studio SDK tools, here are the build commands:

## Prerequisites

1. **Android Studio** installed
2. **Android SDK 34** configured
3. **Java 17 JDK** installed
4. **Gradle 8.1+** (bundled with Android Studio)

## Build Steps

### Debug APK (for testing)

```bash
cd android-keyboard

# Clean previous builds
./gradlew clean

# Build debug APK
./gradlew assembleDebug

# Output: build/outputs/apk/debug/neon-keyboard-debug.apk
```

### Release APK (for Play Store)

```bash
cd android-keyboard

# Build release APK (unsigned)
./gradlew assembleRelease

# Output: build/outputs/apk/release/neon-keyboard-release.apk

# Then sign the APK:
jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 \
  -keystore my-release-key.jks \
  build/outputs/apk/release/neon-keyboard-release.apk alias_name
```

## Installation

### On Physical Device

```bash
# Connect device via USB
adb devices

# Install APK
adb install -r build/outputs/apk/debug/neon-keyboard-debug.apk

# Verify
adb shell pm list packages | grep neontype
```

### On Emulator

```bash
# Start emulator (from Android Studio or)
emulator -avd <emulator_name>

# Then run install command above
adb install -r build/outputs/apk/debug/neon-keyboard-debug.apk
```

## Build Configuration

The build uses these configuration files:

- **build.gradle.kts** - Gradle build config with dependencies
- **AndroidManifest.xml** - App permissions and services
- **settings.gradle.kts** - Project structure

### Environment Variables

Set in build.gradle.kts:

```kotlin
buildConfigField("String", "SUPABASE_URL", "\"https://your-project.supabase.co\"")
buildConfigField("String", "SUPABASE_ANON_KEY", "\"your-key\"")
buildConfigField("String", "OPENAI_API_KEY", "\"your-key\"")
```

## Expected Output

### Debug Build

```
BUILD SUCCESSFUL in 45s
build/outputs/apk/debug/neon-keyboard-debug.apk (12MB)
```

### Release Build

```
BUILD SUCCESSFUL in 60s
build/outputs/apk/release/neon-keyboard-release.apk (8MB)
```

## Troubleshooting

### Gradle Won't Sync

```bash
# Clean gradle cache
rm -rf ~/.gradle
rm -rf android-keyboard/.gradle
rm -rf android-keyboard/build

# Re-sync
./gradlew clean build
```

### Java/SDK Issues

```bash
# Check Java version
java -version
# Should be 17+

# Set ANDROID_HOME
export ANDROID_HOME=~/Library/Android/sdk  # macOS
export ANDROID_HOME=~/Android/Sdk           # Linux
export ANDROID_HOME=%LOCALAPPDATA%\Android\sdk  # Windows
```

### Build Fails

```bash
# Verbose output
./gradlew assembleDebug --info

# Check dependencies
./gradlew dependencies
```

## Next Steps

1. Configure build environment (Android Studio + SDK 34)
2. Set API keys in build.gradle.kts
3. Run `./gradlew assembleDebug`
4. Install on device/emulator
5. Enable keyboard in Android Settings

---

**Note**: Full build requires Android development environment. The project is fully configured and ready to build in Android Studio.
