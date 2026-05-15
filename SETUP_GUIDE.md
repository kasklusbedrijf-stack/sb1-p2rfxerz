# Neon Type Assist - Complete Setup Guide

This guide walks you through setting up the complete Neon Type Assist system from scratch.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Supabase Setup](#supabase-setup)
3. [Environment Configuration](#environment-configuration)
4. [Expo Dashboard Setup](#expo-dashboard-setup)
5. [Android Keyboard Setup](#android-keyboard-setup)
6. [Integration Testing](#integration-testing)
7. [Deployment](#deployment)
8. [Troubleshooting](#troubleshooting)

## Prerequisites

### System Requirements

- **macOS 12+** or **Linux** or **Windows with WSL2**
- **Node.js 18+** (check: `node --version`)
- **npm 9+** (check: `npm --version`)

### For Android Development

- **Android Studio 2023+** (download from https://developer.android.com/studio)
- **Android SDK 34** (installed via Android Studio)
- **Java 17 JDK** (download from https://adoptium.net/)
- **Gradle 8.1+** (bundled with Android Studio)

### For iOS Development (Optional)

- **Xcode 15+** (Mac only)
- **CocoaPods** (run: `sudo gem install cocoapods`)

### Accounts

- **Supabase** - Free account at https://supabase.com
- **OpenAI** - API key from https://platform.openai.com
- **Git** - Version control

## Supabase Setup

### Step 1: Create Supabase Project

1. Go to https://supabase.com and sign up
2. Click "New Project"
3. Configure:
   - **Name**: "Neon Type Assist"
   - **Database Password**: (generate strong password)
   - **Region**: (choose closest to your users)
4. Click "Create new project" (wait 2-3 minutes for initialization)

### Step 2: Get API Credentials

1. Navigate to **Settings → API**
2. Copy:
   - **Project URL** → `EXPO_PUBLIC_SUPABASE_URL`
   - **Anon Key** → `EXPO_PUBLIC_SUPABASE_ANON_KEY`

Save these temporarily - you'll need them in the next section.

### Step 3: Verify Database Migrations

1. Go to **SQL Editor** in Supabase console
2. Run test query:
   ```sql
   SELECT * FROM information_schema.tables 
   WHERE table_schema = 'public';
   ```

3. Verify these tables exist:
   - `users`
   - `translation_history`
   - `favorite_phrases`
   - `ai_cache`
   - `user_settings`
   - `usage_stats`

If tables are missing, the migrations should have already run. Check migration status in **Migrations** tab.

### Step 4: Enable Realtime

1. Go to **Realtime** in the left sidebar
2. Click "Enable Realtime"
3. Select these tables to enable realtime:
   - ✅ `translation_history`
   - ✅ `favorite_phrases`
   - ✅ `user_settings`
   - ❌ `usage_stats` (optional)
   - ❌ `ai_cache` (not needed for realtime)

## Environment Configuration

### Step 1: Get OpenAI API Key

1. Go to https://platform.openai.com/account/api-keys
2. Click "Create new secret key"
3. Copy the key (you won't see it again)
4. Save as `EXPO_PUBLIC_OPENAI_API_KEY`

### Step 2: Update .env File

Edit `/tmp/cc-agent/66534350/project/.env`:

```env
# Supabase (from Step 2 of Supabase Setup)
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# OpenAI (from Step 1 above)
EXPO_PUBLIC_OPENAI_API_KEY=sk-proj-abc123def456...

# Android Keyboard Build (same as Supabase above)
ANDROID_KEYBOARD_SUPABASE_URL=https://your-project.supabase.co
ANDROID_KEYBOARD_SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
ANDROID_KEYBOARD_OPENAI_KEY=sk-proj-abc123def456...
```

### Step 3: Verify Configuration

```bash
# Check that env vars are loaded
npm run typecheck

# Should complete without errors
```

## Expo Dashboard Setup

### Step 1: Install Dependencies

```bash
cd /tmp/cc-agent/66534350/project

# Clean install
rm -rf node_modules package-lock.json
npm install

# Verify installation
npm list @supabase/supabase-js react-native-async-storage

# Both should be in the list
```

### Step 2: Create Async Storage Configuration

Create `/tmp/cc-agent/66534350/project/lib/async-storage.ts`:

```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

export default AsyncStorage;
```

### Step 3: Test Dashboard Locally

```bash
# Start dev server
npm run dev

# Should output:
# ▲ Expo Go is ready at http://localhost:8081
# 
# To run the app with live reloading, launch Expo Go:
# - On Android: npx expo run:android
# - On iOS: npx expo run:ios
# - On Web: Use a browser to open http://localhost:8081
```

### Step 4: Test Web Dashboard

1. Open browser to `http://localhost:8081`
2. Click "Web" or press "w" in terminal
3. Verify:
   - Dashboard loads with Neon colors
   - "Loading..." appears while fetching user
   - No console errors

## Android Keyboard Setup

### Step 1: Open in Android Studio

1. Open Android Studio
2. **File → Open**
3. Navigate to `/tmp/cc-agent/66534350/project/android-keyboard/`
4. Click **Open**
5. Wait for Gradle sync to complete

### Step 2: Configure Build Variables

Edit `/tmp/cc-agent/66534350/project/android-keyboard/build.gradle.kts`:

Find the `buildTypes` section and add:

```kotlin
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

### Step 3: Sync Gradle

In Android Studio, click **Sync Now** in the banner at the top. Wait for sync to complete.

### Step 4: Build Debug APK

```bash
cd android-keyboard

# Build
./gradlew assembleDebug

# Should output:
# BUILD SUCCESSFUL in XXs
# 
# Output: build/outputs/apk/debug/neon-keyboard-debug.apk
```

### Step 5: Install on Device/Emulator

```bash
# Connect device or start emulator
adb devices

# Should show your device

# Install
adb install -r build/outputs/apk/debug/neon-keyboard-debug.apk

# Verify
adb shell pm list packages | grep neontype
# com.neontype.keyboard (should appear)
```

## Integration Testing

### Test 1: Dashboard → Supabase Connection

```
1. Open dashboard in browser (http://localhost:8081)
2. Check browser console (F12)
3. Should NOT see auth errors
4. Open browser DevTools → Network tab
5. Make a request (scroll/refresh)
6. Should see request to https://your-project.supabase.co
7. Response should be 200 OK
```

### Test 2: Keyboard Installation & Display

```
1. On Android device, open Settings → Languages & Input
2. Go to Virtual Keyboard → Management
3. Find and toggle ON "Neon Type Assist"
4. Open any text field (Settings app, Notes, Messaging)
5. Tap text field - Neon Type keyboard should appear at bottom
6. Should see:
   - Dark background (#0A0A0F)
   - Neon blue keys (#00D4FF)
   - Cyan suggestion bar
   - "ABC" layout buttons
```

### Test 3: Keyboard → AI Features

```
1. With keyboard displayed, type a word (e.g., "hello")
2. Wait 500ms
3. Three suggestions should appear above keyboard
4. Tap one → text should be replaced
5. Long press key → should vibrate (if enabled)
6. Press "?123" → layout switches to numbers
7. Press "!@#" → layout switches to symbols
8. Press "ABC" → back to letters
```

### Test 4: Dashboard ↔ Keyboard Sync

```
1. Use keyboard to type "Hello world"
2. Switch to dashboard → History tab
3. Should see translation entry appearing (realtime)
4. In dashboard Settings, toggle a feature OFF
5. In keyboard, check Settings activity
6. Feature should be OFF (realtime sync)
```

### Test 5: OpenAI Integration

```
1. Keyboard must have internet (WiFi or mobile data)
2. Type 5+ characters
3. AI suggestions should appear in 1-2 seconds
4. If suggestions don't appear:
   - Check adb logs: adb logcat | grep OpenAI
   - Verify OpenAI API key is correct in build.gradle.kts
   - Check OpenAI account has active API key
```

## Deployment

### Web Deployment (Expo Dashboard)

#### Option 1: Vercel (Recommended)

```bash
# Export static build
npm run build:web

# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow prompts:
# - Link to Git repo (optional)
# - Project name: "neon-type-assist-dashboard"
# - Framework: "Expo"
# - Build command: (leave default)
# - Output directory: "build/web"

# Done! Get URL like https://neon-type-assist-dashboard.vercel.app
```

#### Option 2: Netlify

```bash
# Export static build
npm run build:web

# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=build/web

# Follow prompts for authentication
# Get URL like https://neon-type-assist.netlify.app
```

### Android Deployment (Play Store)

#### Step 1: Create Release APK

```bash
cd android-keyboard

# Create signed APK
./gradlew assembleRelease

# Output: build/outputs/apk/release/neon-keyboard-release.apk
# Size: ~8-10MB
```

#### Step 2: Create Play Store Account

1. Go to https://play.google.com/console
2. Create developer account ($25 one-time fee)
3. Create new app

#### Step 3: Upload APK

1. In Google Play Console, go to **Release → Production**
2. Click **Create release**
3. Upload `neon-keyboard-release.apk`
4. Add description, screenshots, privacy policy
5. Submit for review (typically 24-48 hours)

### Supabase Deployment

Supabase is already hosted and managed by Supabase Inc. No additional deployment needed!

Backup recommendations:
1. Enable **Database Backups** in Supabase Settings
2. Set backup frequency to Daily
3. Export data weekly using Supabase CLI:
   ```bash
   npx supabase db pull  # Downloads schema
   ```

## Troubleshooting

### Issue: "EXPO_PUBLIC_SUPABASE_URL not found"

**Solution:**
```bash
# Verify .env file exists
ls -la .env

# Should exist and contain EXPO_PUBLIC_* variables

# Restart dev server
npm run dev

# If still fails, manually set in terminal
export EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
npm run dev
```

### Issue: Dashboard shows "Loading..." forever

**Solution:**
```bash
# Check if Supabase is reachable
curl https://your-project.supabase.co/rest/v1/

# Should return: {"error":"Unauthorized"}

# If error, check:
1. EXPO_PUBLIC_SUPABASE_URL is correct in .env
2. No typos in URL
3. Network is working
4. Supabase project is active (not paused)
```

### Issue: Keyboard APK won't install

**Solution:**
```bash
# Uninstall old version
adb uninstall com.neontype.keyboard

# Clear cache
adb shell pm clear com.neontype.keyboard

# Reinstall
adb install -r build/outputs/apk/debug/neon-keyboard-debug.apk

# If still fails:
adb logcat | grep "neon"  # Check for errors
```

### Issue: Keyboard doesn't appear when text field focused

**Solution:**
1. Verify keyboard is enabled:
   ```bash
   adb shell settings get secure default_input_method
   # Should return: com.neontype.keyboard/.ime.NeonKeyboardService
   ```

2. If not set, enable via Settings app:
   - Settings → Languages & Input → Virtual Keyboard
   - Toggle ON "Neon Type Assist"

3. Restart keyboard service:
   ```bash
   adb shell am startservice -n com.neontype.keyboard/.ime.NeonKeyboardService
   ```

### Issue: OpenAI API key not working

**Solution:**
```bash
# Test API key directly
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer sk-proj-YOUR-KEY"

# Should return list of models (no 401 error)

# If error, check:
1. API key copied correctly (no spaces)
2. API key is active (not revoked)
3. Account has credits (https://platform.openai.com/account/usage)
```

### Issue: AI suggestions not appearing

**Solution:**
```bash
# Check logs
adb logcat | grep OpenAI

# Expected flow:
# - requestAISuggestions() called
# - API call made
# - Response received
# - suggestions StateFlow updated

# Common errors:
# - 401: Wrong API key
# - 429: Rate limit exceeded (wait a minute)
# - 500: OpenAI server error (retry)
```

### Issue: Realtime sync not working

**Solution:**
1. Verify Realtime is enabled in Supabase:
   - Go to Supabase console → **Realtime**
   - Ensure `translation_history` is toggled ON

2. Check network connectivity:
   ```bash
   adb shell ping 8.8.8.8
   # Should see PONG responses
   ```

3. Verify JWT is valid:
   - Dashboard Settings → Sign out
   - Sign in again
   - New JWT obtained

## Next Steps

1. **Customize Colors**: Edit `android-keyboard/res/values/colors.xml`
2. **Add More Languages**: Update language picker in dashboard
3. **Integrate Payment**: Add RevenueCat for pro subscriptions
4. **Analytics**: Set up Mixpanel or Amplitude
5. **Marketing**: Create app listing, screenshots, promo video

## Support Resources

- **Supabase Docs**: https://supabase.com/docs
- **Expo Docs**: https://docs.expo.dev
- **OpenAI API Docs**: https://platform.openai.com/docs
- **Jetpack Compose**: https://developer.android.com/jetpack/compose
- **React Native**: https://reactnative.dev

---

**Guide Version**: 1.0  
**Last Updated**: 2026-05-14  
**Estimated Setup Time**: 45 minutes

Good luck! 🚀
