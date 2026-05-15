# Neon Type Assist - AI Powered Multilingual Keyboard

A complete production-ready AI-powered multilingual keyboard system with live translation, intelligent suggestions, voice input, and a companion web/mobile dashboard.

## Architecture Overview

The system consists of two main components:

1. **Native Android IME Keyboard** - Jetpack Compose-based input method service with real-time AI features
2. **Expo Companion Dashboard** - React Native web/mobile app for analytics, settings, and management

Both connect to **Supabase** as the unified backend with end-to-end encryption and Row Level Security.

## Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- Android Studio with SDK 34 and NDK
- Supabase account (free tier sufficient)
- OpenAI API key (for AI features)

### Setup Steps

#### 1. Supabase Configuration

The database schema is already created with migrations in `supabase/migrations/`. All tables have RLS enabled.

**Verify tables exist:**
```bash
npx supabase db list
```

#### 2. Environment Configuration

Update `.env` file with your credentials:
```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
EXPO_PUBLIC_OPENAI_API_KEY=your-openai-key
```

#### 3. Install Dependencies

```bash
npm install
# Add async storage for Expo app
npm install @react-native-async-storage/async-storage
```

#### 4. Run Expo Dashboard

```bash
npm run dev

# Opens on localhost:8081 (web)
```

## Project Structure

```
project/
├── app/                          # Expo Router app
│   ├── _layout.tsx              # Root layout
│   └── (tabs)/
│       ├── _layout.tsx          # Tab navigator
│       ├── index.tsx            # Dashboard (analytics)
│       ├── history.tsx          # Translation history
│       ├── favorites.tsx        # Saved phrases
│       ├── ai-tester.tsx        # AI feature testing
│       └── settings.tsx         # User settings
├── lib/
│   └── supabase.ts              # Supabase client setup
├── hooks/
│   ├── useFrameworkReady.ts     # Framework initialization
│   └── useSupabase.ts           # Data fetching hooks
├── constants/
│   └── theme.ts                 # Neon color palette & spacing
├── android-keyboard/            # Native Android keyboard
│   ├── build.gradle.kts         # Gradle config
│   ├── AndroidManifest.xml      # Permissions & services
│   ├── src/main/kotlin/
│   │   └── com/neontype/keyboard/
│   │       ├── ime/             # InputMethodService
│   │       ├── services/        # OpenAI, Translation, Voice
│   │       ├── viewmodel/       # UI state management
│   │       ├── ui/              # Compose UI components
│   │       └── data/            # Models & database
│   └── res/                     # Android resources
├── supabase/
│   └── migrations/              # Database schema
├── .env                         # Environment variables
└── package.json
```

## Database Schema

### Core Tables

- **users** - User profiles with subscription tier and API key storage
- **translation_history** - All translations with metadata (indexed by user_id, created_at)
- **favorite_phrases** - Saved translations and custom phrases
- **ai_cache** - Prompt response cache (30-day TTL)
- **user_settings** - Keyboard theme, language pairs, feature toggles
- **usage_stats** - Daily analytics (API calls, tokens, features used)

All tables have:
- Row Level Security (RLS) enabled
- User-specific access policies
- Timestamps for auditing

See `supabase/migrations/` for full schema definitions.

## Dashboard Features

### Dashboard Tab (Analytics)
- Real-time stats: API calls, characters translated, voice inputs
- Quick action buttons
- 30-day historical trends

### History Tab
- Searchable translation history
- Filter by language pair
- Copy, favorite, delete actions
- Realtime sync with cloud

### Favorites Tab
- Custom phrase management
- Category organization
- Usage frequency tracking
- Add/edit/delete interface

### AI Tester Tab
- Test translation, grammar, rewrite, tone features
- See AI responses before using on keyboard
- Copy results to clipboard

### Settings Tab
- Keyboard theme selector (4 themes)
- Default language pair configuration
- Feature toggles (suggestions, grammar, voice, overlay, sync)
- Preference settings (dark mode, vibration, auto-capitalize)
- Sign out

## Android Keyboard Features

### Core IME
- Multi-layout keyboard (letters, numbers, symbols)
- Real-time keystroke processing with debouncing
- Language pair quick switcher
- Delete/backspace with undo

### AI Features
- **Autocomplete suggestions** - 3 suggestions appear as you type
- **Live translation** - Debounced translation as you type
- **Grammar check** - Auto-correct spelling and grammar
- **Rewrite** - Tone-based text rewriting
- **Voice input** - Speech-to-text with confidence scoring

### UI/UX
- Cyberpunk neon theme (4 color schemes)
- Glow effects on keys with shadow elevation
- Press animations and haptic feedback
- Floating translation overlay (above all apps)
- Floating FAB for history/settings

### Performance
- 500ms debounce on input to limit API calls
- Local SQLite cache with Room ORM
- Offline-first with automatic sync when online
- Rate limiting (configurable per minute)
- Battery optimization mode detection

### Security
- Encrypted SharedPreferences for API keys
- JWT token refresh and expiry handling
- Input sanitization before API requests
- HTTPS only for API calls

## OpenAI Integration

All AI requests flow through the keyboard service:

```kotlin
suspend fun translate(text, sourceLang, targetLang): TranslationResponse
suspend fun getAutocompleteSuggestions(text, language): List<String>
suspend fun grammarCheck(text): TranslationResponse
suspend fun rewriteText(text, tone): TranslationResponse
```

Model: GPT-4 (configurable to GPT-3.5-turbo for cost)
Max tokens: 256 per request
Temperature: 0.7 for creative suggestions

## Authentication Flow

1. **Sign up/Login** via Supabase email/password
2. **JWT token** stored in encrypted DataStore
3. **Session persistence** across app restarts
4. **Automatic token refresh** on expiry
5. **Reauthentication** when needed

The keyboard uses the same Supabase auth as the dashboard.

## Building for Android

### Prerequisites
- Android Studio (latest)
- Android SDK 34+
- Gradle 8.0+

### Build Steps

```bash
cd android-keyboard

# Debug APK (for testing)
./gradlew assembleDebug

# Release APK
./gradlew assembleRelease

# Install on device
adb install -r build/outputs/apk/debug/neon-keyboard-debug.apk
```

### Enable Keyboard in Android Settings

1. Install the APK (see above)
2. Go to Settings > Languages & Input > Virtual Keyboard
3. Select "Neon Type Assist" from available keyboards
4. Grant required permissions

## Web Deployment

The Expo dashboard can be deployed as a static web app:

```bash
npm run build:web

# Output: build/web/
# Deploy to Vercel, Netlify, or any static host
```

## Performance Optimization

- **Debouncing**: 500ms on keystroke → AI request
- **Caching**: AI cache table with 30-day TTL
- **Local DB**: Room database for offline history
- **Lazy loading**: Images and heavy components
- **Code splitting**: Route-based splitting in Expo
- **Battery saver**: Reduced sync frequency when battery < 20%

## Rate Limiting

Default: 60 API calls per minute per user

Enforced via:
- Client-side token bucket algorithm
- Server-side quota checks (coming)

## Environment Variables

### Required
```
EXPO_PUBLIC_SUPABASE_URL
EXPO_PUBLIC_SUPABASE_ANON_KEY
EXPO_PUBLIC_OPENAI_API_KEY
```

### Optional
```
ANDROID_KEYBOARD_OPENAI_KEY  # Can differ from Expo app
DEBUG=true                    # Enable verbose logging
```

## Common Issues

### Keyboard not appearing
- Check if enabled in Android Settings > Virtual Keyboard
- Reinstall APK: `adb uninstall com.neontype.keyboard && adb install build/outputs/apk/debug/neon-keyboard-debug.apk`

### Supabase connection fails
- Verify `.env` has correct URL and anon key
- Check network connectivity
- Ensure RLS policies allow authenticated users

### AI suggestions not working
- Verify OpenAI API key is set in `.env`
- Check account has sufficient credits
- Look at logs: `adb logcat | grep NeonType`

### Dashboard not loading
- Run `npm install` to ensure all deps installed
- Clear cache: `npm run dev -- --clear`
- Check browser console for errors

## Development Tips

### Debugging Android Keyboard
```bash
# Real-time logs
adb logcat -s NeonType

# Dump all logs
adb logcat > keyboard.log
```

### Hot reload Expo app
```bash
# Press 'w' in terminal to reload web
# Press 'r' in terminal to reload native
```

### Database inspection
Use Supabase web console at https://supabase.co/dashboard

## Security Best Practices

✅ **Enabled**
- Row Level Security on all tables
- Encrypted storage for sensitive data
- JWT token refresh
- Input validation and sanitization
- HTTPS only for API calls

⚠️ **Production Checklist**
- [ ] Rotate API keys monthly
- [ ] Enable MFA on Supabase account
- [ ] Set up database backups
- [ ] Configure rate limiting policies
- [ ] Monitor usage stats in dashboard
- [ ] Enable audit logging

## Roadmap & Future Features

- [ ] Offline-first translation cache
- [ ] Custom vocabulary/shortcuts
- [ ] Team collaboration features
- [ ] Multi-language switching within sentence
- [ ] Emoji suggestions integrated with keyboard
- [ ] Advanced analytics dashboard
- [ ] Payment integration for pro tier
- [ ] Desktop companion app

## License

MIT

## Support

For issues or questions:
1. Check README and docs
2. Review database migrations for schema
3. Check Supabase logs for auth/RLS errors
4. Run `adb logcat` for Android keyboard logs

---

**Status**: Production Ready  
**Last Updated**: 2026-05-14
