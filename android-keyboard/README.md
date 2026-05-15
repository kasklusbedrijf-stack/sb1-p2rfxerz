# Neon Type Assist - Native Android Keyboard

Professional-grade Android IME keyboard built with Jetpack Compose and Kotlin. Features real-time AI translation, voice input, and cyberpunk neon UI.

## Architecture

```
NeonKeyboardService (InputMethodService)
├── KeyboardView (Compose Root)
│   ├── LettersKeyboardLayout
│   ├── NumbersKeyboardLayout
│   └── SymbolsKeyboardLayout
├── SuggestionBar
└── KeyboardControlBar

State Management
├── KeyboardViewModel
├── OpenAIService (HTTP client)
├── TranslationManager (local cache + Supabase sync)
└── VoiceInputManager (speech recognition)

Data Layer
├── Supabase Client
├── Room Database (local cache)
├── DataStore (encrypted preferences)
└── Shared Preferences
```

## Building the Keyboard

### Prerequisites

```bash
# Android Studio
- SDK 34 (Android 14)
- NDK r25 or later
- Gradle 8.1+

# Command Line Tools
- Java 17 JDK
- Android SDK Platform Tools
```

### Setup

1. **Import in Android Studio**
   ```
   File → Open → android-keyboard/
   ```

2. **Configure API Keys** (two methods)

   **Method 1: Build Config (Recommended)**
   ```kotlin
   // android-keyboard/build.gradle.kts
   
   buildTypes {
       debug {
           buildConfigField("String", "SUPABASE_URL", "\"https://your-project.supabase.co\"")
           buildConfigField("String", "SUPABASE_ANON_KEY", "\"your-anon-key\"")
           buildConfigField("String", "OPENAI_API_KEY", "\"your-openai-key\"")
       }
       release {
           buildConfigField("String", "SUPABASE_URL", "\"https://your-project.supabase.co\"")
           buildConfigField("String", "SUPABASE_ANON_KEY", "\"your-anon-key\"")
           buildConfigField("String", "OPENAI_API_KEY", "\"your-openai-key\"")
       }
   }
   ```

   **Method 2: Secrets File**
   ```bash
   # Create: android-keyboard/secrets.properties
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_ANON_KEY=your-anon-key
   OPENAI_API_KEY=your-openai-key
   ```

3. **Sync Gradle**
   ```
   File → Sync Now (or click "Sync Now" in banner)
   ```

### Build Commands

#### Debug APK (for testing)
```bash
./gradlew assembleDebug

# Output: android-keyboard/build/outputs/apk/debug/
# Size: ~15MB
# Debuggable: Yes
# ProGuard: No
```

#### Release APK (production)
```bash
./gradlew assembleRelease

# Output: android-keyboard/build/outputs/apk/release/
# Size: ~8MB
# Debuggable: No
# ProGuard: Yes (minified)
```

#### Run on Device
```bash
# Install debug APK
./gradlew installDebug

# Or manually
adb install build/outputs/apk/debug/neon-keyboard-debug.apk

# Launch settings activity (optional)
adb shell am start -n com.neontype.keyboard/.ui.SettingsActivity
```

## Installing on Device

### Android Device (Physical)

1. **Enable Developer Mode**
   - Settings → About phone → Build number (tap 7 times)
   - Settings → Developer options → USB debugging

2. **Connect via USB**
   ```bash
   adb devices  # Should show your device
   ```

3. **Install APK**
   ```bash
   adb install -r build/outputs/apk/debug/neon-keyboard-debug.apk
   ```

4. **Verify Installation**
   ```bash
   adb shell pm list packages | grep neontype
   ```

### Android Emulator

1. **Create Emulator** (Android Studio)
   - AVD Manager → Create Virtual Device
   - Select API 34
   - Allocate 4GB RAM

2. **Start Emulator**
   ```bash
   # Or use Android Studio IDE
   emulator -avd Neon_Type_Assist
   ```

3. **Install APK**
   ```bash
   adb install -r build/outputs/apk/debug/neon-keyboard-debug.apk
   ```

## Enabling the Keyboard

### System Settings

1. Open **Settings** app
2. Go to **Languages & Input**
3. Tap **Virtual Keyboard** (or "On-screen keyboard")
4. Select **Neon Type Assist**
5. Tap **✓** to set as default

### Alternative (Command Line)

```bash
# Enable keyboard
adb shell settings put secure default_input_method com.neontype.keyboard/.ime.NeonKeyboardService

# Verify
adb shell settings get secure default_input_method
```

## Permissions

The keyboard requires these Android permissions:

| Permission | Purpose |
|-----------|---------|
| BIND_INPUT_METHOD | Core IME functionality |
| INTERNET | API calls to OpenAI & Supabase |
| RECORD_AUDIO | Speech-to-text voice input |
| VIBRATE | Haptic feedback on key press |
| MODIFY_AUDIO_SETTINGS | Volume control for voice |
| READ_CLIPBOARD_URI | Access clipboard for rewrite |

All permissions are declared in `AndroidManifest.xml`. Android 6+ uses runtime permissions - users grant on first use.

## Configuration

### Theme Selection

Users can select from 4 neon themes in Settings:

- **Neon Blue** (default) - Cyan glow on dark background
- **Cyber Green** - Bright green with hacker aesthetic
- **Plasma Orange** - Warm orange with red accents
- **Ghost White** - Minimal dark with light keys

### Default Language Pairs

Set in Settings or via API:

```kotlin
// Update user_settings table
UPDATE user_settings 
SET default_source_language = 'en', 
    default_target_language = 'es'
WHERE user_id = current_user
```

### Feature Toggles

Available in the Settings activity:

- ✅ AI Suggestions
- ✅ Grammar Checker
- ✅ Voice Input
- ✅ Floating Overlay
- ✅ Realtime Sync
- ✅ Vibration Feedback
- ✅ Auto Capitalize

## File Structure

```
android-keyboard/
├── src/main/
│   ├── kotlin/com/neontype/keyboard/
│   │   ├── NeonKeyboardApplication.kt       # App initialization
│   │   ├── ime/
│   │   │   └── NeonKeyboardService.kt       # InputMethodService
│   │   ├── services/
│   │   │   ├── OpenAIService.kt             # OpenAI API client
│   │   │   ├── TranslationManager.kt        # Translation logic
│   │   │   ├── SpeechToTextManager.kt       # Voice input
│   │   │   └── RateLimiter.kt               # Rate limiting
│   │   ├── viewmodel/
│   │   │   └── KeyboardViewModel.kt         # UI state
│   │   ├── ui/
│   │   │   ├── composables/
│   │   │   │   ├── KeyboardView.kt          # Main keyboard
│   │   │   │   └── KeyButton.kt             # Key button component
│   │   │   ├── SettingsActivity.kt
│   │   │   ├── HistoryActivity.kt
│   │   │   └── theme/
│   │   │       └── Theme.kt                 # Neon colors & typography
│   │   ├── data/
│   │   │   ├── SupabaseClient.kt            # Supabase setup
│   │   │   ├── models/
│   │   │   │   └── Models.kt                # Data classes
│   │   │   └── database/
│   │   │       └── TranslationDatabase.kt   # Room DAO
│   │   └── auth/
│   │       └── SupabaseAuthActivity.kt      # Authentication
│   └── AndroidManifest.xml
├── res/
│   ├── values/
│   │   ├── strings.xml
│   │   ├── themes.xml
│   │   └── colors.xml
│   └── xml/
│       └── method.xml                       # IME metadata
├── build.gradle.kts                         # Gradle config
└── README.md
```

## Debugging

### Logcat

View real-time logs from the keyboard:

```bash
# All logs
adb logcat

# Filter to keyboard app
adb logcat | grep NeonType

# Save to file
adb logcat > keyboard.log

# Clear logs
adb logcat -c
```

### Common Log Tags

```
NeonKeyboardService - IME lifecycle & key events
OpenAIService       - API calls & responses
TranslationManager  - Cache hits/misses
KeyboardViewModel   - State changes
```

### Debug Mode

Enable verbose logging:

```kotlin
// In OpenAIService.kt
install(Logging) {
    level = LogLevel.ALL  // Logs all HTTP traffic
}
```

### Android Studio Debugger

1. Click "Debug" button or press `Shift+F9`
2. Set breakpoints by clicking line numbers
3. Use Debug Console to inspect state
4. Step through code with F10 (step over) / F11 (step into)

## Testing

### Manual Testing Checklist

- [ ] Keyboard appears when text field focused
- [ ] Characters are input correctly
- [ ] Delete/backspace works
- [ ] Layout switching (ABC → 123 → !@#) works
- [ ] Language switcher functional
- [ ] AI suggestions appear after typing
- [ ] Translation works with debounce
- [ ] Voice input activates
- [ ] Settings save and persist
- [ ] Vibration feedback works
- [ ] Theme changes apply immediately
- [ ] Floating overlay appears (if enabled)

### Automated Testing

```bash
# Unit tests
./gradlew testDebug

# Instrumented tests (on device)
./gradlew connectedAndroidTest
```

## Performance Tips

### Reducing APK Size

```bash
# Enable minification for release
# android-keyboard/build.gradle.kts

buildTypes {
    release {
        isMinifyEnabled = true
        isShrinkResources = true
        proguardFiles(...)
    }
}
```

### Battery Optimization

- Debounce API requests (500ms default)
- Use WorkManager for background sync
- Detect battery saver mode and reduce requests
- Cache translations locally

### Memory Management

- Use `ViewModel` for lifecycle-aware data
- Close HTTP client in `onDestroy()`
- Clear caches on low memory warnings
- Use `WeakReference` for non-essential objects

## Troubleshooting

### APK Won't Install

```bash
# Clear existing installation
adb uninstall com.neontype.keyboard

# Try again
adb install build/outputs/apk/debug/neon-keyboard-debug.apk

# If still fails, check for conflicts
adb shell pm list packages | grep keyboard
```

### Keyboard Doesn't Appear

1. Verify enabled in Settings:
   ```bash
   adb shell settings get secure default_input_method
   # Should return: com.neontype.keyboard/.ime.NeonKeyboardService
   ```

2. Restart keyboard service:
   ```bash
   adb shell am startservice -n com.neontype.keyboard/.ime.NeonKeyboardService
   ```

3. Clear app cache:
   ```bash
   adb shell pm clear com.neontype.keyboard
   ```

### API Calls Failing

```bash
# Check network connectivity
adb shell ping 8.8.8.8

# Verify API keys in build config
adb shell dumpsys package com.neontype.keyboard | grep BuildConfig

# Check Supabase status
curl https://your-project.supabase.co/rest/v1/
```

### Memory Leaks

Use Android Profiler:
1. Android Studio → Tools → Profiler
2. Start app and wait for leak patterns
3. Take heap dump (`Ctrl+Shift+M`)
4. Analyze retained objects

## Release Checklist

Before publishing to Play Store:

- [ ] Update version code in `build.gradle.kts`
- [ ] Test on multiple Android versions (8, 11, 12, 13, 14)
- [ ] Test on various screen sizes (phones + tablets)
- [ ] Run ProGuard and verify obfuscation
- [ ] Check all strings properly localized
- [ ] Verify all permissions necessary and documented
- [ ] Run security scan with MobSF
- [ ] Create signed APK/AAB
- [ ] Test in Play Store internal test track

## Next Steps

1. Install on device and test keyboard
2. Try all language pairs
3. Enable voice input
4. Switch themes in settings
5. Check floating overlay
6. Review Supabase dashboard for sync status
7. Connect dashboard app to same Supabase project

---

**Status**: Production Ready (Debug Build)  
**Min SDK**: Android 8.0 (API 26)  
**Target SDK**: Android 14 (API 34)
