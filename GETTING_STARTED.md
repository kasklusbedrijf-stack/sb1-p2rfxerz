# 🚀 Getting Started with Neon Type Assist

**Welcome!** This guide gets you from zero to running in **15 minutes**.

## Prerequisites (5 min)

You need:
- ✅ Node.js 18+ (`node -v`)
- ✅ npm 9+ (`npm -v`)
- ✅ Android Studio (for keyboard) - **OPTIONAL for just testing dashboard**
- ✅ Supabase account (free) - https://supabase.com
- ✅ OpenAI API key - https://platform.openai.com

## Step 1: Get API Keys (3 min)

### Supabase
1. Sign up at https://supabase.com
2. Create project named "Neon Type Assist"
3. Wait 2-3 minutes for initialization
4. Go to **Settings → API**
5. Copy:
   - `Project URL` 
   - `Anon Key`

### OpenAI
1. Sign up at https://platform.openai.com
2. Go to **Account → API Keys**
3. Create new secret key
4. Copy it

## Step 2: Configure Environment (2 min)

Edit `.env` file in project root:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
EXPO_PUBLIC_OPENAI_API_KEY=your-openai-key-here
```

Replace with your actual keys from Step 1.

## Step 3: Install & Run Dashboard (5 min)

```bash
# Install dependencies
npm install

# Start dashboard
npm run dev

# Should show:
# ▲ Expo Go is ready at http://localhost:8081
```

### Test Dashboard

1. Open browser: http://localhost:8081
2. Click "Web" or press "w"
3. You should see the dashboard with:
   - Neon blue header
   - Dark background
   - 4 stats cards showing 0s
   - 5 tabs at bottom

✅ **Dashboard is working!**

## Step 4: Build & Test Keyboard (Optional - Android Studio Required)

```bash
cd android-keyboard

# Build debug APK
./gradlew assembleDebug

# Should end with: BUILD SUCCESSFUL

# Install on device/emulator
adb install -r build/outputs/apk/debug/neon-keyboard-debug.apk

# Verify
adb shell pm list packages | grep neontype
# Output: com.neontype.keyboard ✓
```

### Enable Keyboard

On your Android device:
1. Open **Settings → Languages & Input**
2. Go to **Virtual Keyboard** (or "On-screen keyboard")
3. Find **Neon Type Assist** → tap to enable
4. Tap text field → keyboard appears at bottom

✅ **Keyboard is working!**

## Step 5: Test AI Features

### Via Dashboard
1. Open **AI Tester** tab
2. Select **Translate** mode
3. Type: "Hello world"
4. Click **Test AI**
5. See translated result

### Via Keyboard
1. Open any text field
2. Type 5+ characters
3. Wait 1-2 seconds
4. Cyan suggestion bar appears above keyboard
5. Tap suggestion to insert

✅ **AI is working!**

## What You Have

| Component | Status | What It Does |
|-----------|--------|-------------|
| **Dashboard (Web)** | ✅ Running | Analytics, history, settings, AI testing |
| **Keyboard (Android)** | 🟢 Ready | Real-time typing, translations, voice input |
| **Database (Supabase)** | ✅ Live | Stores translations, settings, history |
| **AI (OpenAI)** | ✅ Connected | Powers suggestions, translations, grammar |

## File Structure Overview

```
project/
├── app/                     # Dashboard (React Native + Expo)
│   ├── (tabs)/
│   │   ├── index.tsx       # Analytics
│   │   ├── history.tsx     # Translation history
│   │   ├── favorites.tsx   # Saved phrases
│   │   ├── ai-tester.tsx   # Test AI
│   │   └── settings.tsx    # Preferences
│   └── _layout.tsx         # Navigation
│
├── android-keyboard/        # Native IME Keyboard (Kotlin)
│   ├── src/main/kotlin/    # Source code
│   ├── res/                # Resources (colors, strings)
│   ├── build.gradle.kts    # Build config
│   └── AndroidManifest.xml # Manifest
│
├── lib/
│   └── supabase.ts         # Database client
│
├── hooks/
│   └── useSupabase.ts      # Data fetching hooks
│
├── constants/
│   └── theme.ts            # Neon colors & design system
│
├── supabase/
│   └── migrations/         # Database schema (6 tables)
│
└── .env                    # Configuration
```

## Common Tasks

### View Dashboard
```bash
npm run dev
# Open http://localhost:8081
```

### Build Keyboard
```bash
cd android-keyboard
./gradlew assembleDebug
```

### Check Types
```bash
npm run typecheck
```

### Deploy Dashboard to Web
```bash
npm run build:web
# Output: build/web/
# Deploy to Vercel: vercel
```

## Troubleshooting

### Dashboard Won't Load
```bash
# Check .env has correct keys
cat .env | grep EXPO_PUBLIC

# Restart dev server
npm run dev
```

### Keyboard Won't Build
```bash
# Check Java is installed
java -version

# Sync gradle
cd android-keyboard
./gradlew --version

# Clean and rebuild
./gradlew clean assembleDebug
```

### No AI Suggestions
```bash
# Check OpenAI API key is correct
# Check account has credits: https://platform.openai.com/account/usage

# View keyboard logs
adb logcat | grep OpenAI
```

## Next Steps

1. ✅ Dashboard running → **Try the tabs!**
2. ✅ Keyboard working → **Type in any app!**
3. 📚 Learn more → **Read README.md**
4. 🔧 Configure → **Follow SETUP_GUIDE.md**
5. 🏗️ Understand → **Review ARCHITECTURE.md**

## 30-Second Feature Tour

### Dashboard
- **Dashboard Tab**: See your stats
- **History Tab**: All your translations
- **Favorites Tab**: Save phrases
- **AI Tester**: Test before using keyboard
- **Settings Tab**: Customize theme & language

### Keyboard
- **Type normally**: Keys work like any keyboard
- **Wait 1-2 sec**: AI suggestions appear
- **Press 123**: Switch to numbers
- **Press !@#**: Switch to symbols
- **Press 🎤**: Voice input (if enabled)

## Key Features

✨ **Neon UI**: Cyberpunk aesthetic with glow effects  
🌍 **Multilingual**: Translate between any languages  
🤖 **AI-Powered**: Grammar check, rewrite, tone change  
🗣️ **Voice Input**: Speak instead of type  
📊 **Analytics**: Track your typing stats  
☁️ **Cloud Sync**: Your data synced everywhere  
🔒 **Secure**: Encrypted local storage  
📱 **Offline**: Works without internet  

## Support

**Questions?** Check these files:
- 📖 `README.md` - Complete guide
- 🚀 `SETUP_GUIDE.md` - Detailed setup
- 🏗️ `ARCHITECTURE.md` - How it works
- ✅ `IMPLEMENTATION_CHECKLIST.md` - What's done

## Success!

You now have:
- ✅ Running dashboard
- ✅ AI translations
- ✅ Cloud sync
- ✅ Optional keyboard

**Happy typing!** 🎉

---

**Status**: Production Ready  
**Version**: 1.0.0  
**Last Updated**: 2026-05-14
