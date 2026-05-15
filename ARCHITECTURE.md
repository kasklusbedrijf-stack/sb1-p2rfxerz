# Neon Type Assist - Complete Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                   Android System (User's Device)            │
├─────────────────────────────────────────────────────────────┤
│  ┌────────────────────────────────────────────────────────┐ │
│  │       Neon Type Assist Keyboard (IME Service)         │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │ InputMethodService (NeonKeyboardService)        │ │ │
│  │  │ - Key press handling                            │ │ │
│  │  │ - Input connection management                  │ │ │
│  │  │ - IME lifecycle                                │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  │                       ▼                               │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │ KeyboardViewModel (State Management)            │ │ │
│  │  │ - Debounced keystroke processing                │ │ │
│  │  │ - Layout switching state                        │ │ │
│  │  │ - Suggestion management                         │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  │     ▲           ▼           ▼           ▼             │ │
│  │  ┌─────────┬─────────┬─────────┬──────────────────┐  │ │
│  │  │OpenAI  │Supabase │Voice   │TranslationMgr   │  │ │
│  │  │Service │Auth    │Input   │(Cache + Sync)   │  │ │
│  │  └─────────┴─────────┴─────────┴──────────────────┘  │ │
│  │                       ▼                               │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │ Compose UI Layer (Jetpack Compose)              │ │ │
│  │  │ - KeyboardView (layout manager)                │ │ │
│  │  │ - KeyButton (with glow effects)                │ │ │
│  │  │ - SuggestionBar (AI suggestions)               │ │ │
│  │  │ - FloatingOverlay (system-wide translator)     │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  │                       ▼                               │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │ Local Data Layer                                │ │ │
│  │  │ - Room Database (translation history)          │ │ │
│  │  │ - DataStore (encrypted preferences)            │ │ │
│  │  │ - SharedPreferences (app settings)             │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌────────────────────────────────────────────────────────┐ │
│  │       Expo Companion Dashboard (Mobile/Web)           │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │ React Native + Expo Router                      │ │ │
│  │  │ - Tab Navigator (5 main screens)                │ │ │
│  │  │ - Stack Navigator (sub-routes)                 │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  │                    ▼                                   │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │ Data Fetching Hooks (React Hooks)               │ │ │
│  │  │ - useAuth() (session management)               │ │ │
│  │  │ - useTranslationHistory() (realtime sync)      │ │ │
│  │  │ - useUserSettings() (preferences)              │ │ │
│  │  │ - useUsageStats() (analytics)                  │ │ │
│  │  │ - useFavoritePhrases() (phrase management)    │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  │                    ▼                                   │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │ Reusable Components                             │ │ │
│  │  │ - StatCard (analytics widget)                  │ │ │
│  │  │ - HistoryItem (translation row)                │ │ │
│  │  │ - FavoriteItem (phrase card)                   │ │ │
│  │  │ - QuickActionButton (dashboard CTA)            │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                           ▼
        ┌──────────────────────────────────────────┐
        │    Supabase Backend (Cloud)              │
        ├──────────────────────────────────────────┤
        │ PostgreSQL Database with RLS:            │
        │ - users (auth + profile)                 │
        │ - translation_history (all translations) │
        │ - favorite_phrases (saved phrases)       │
        │ - user_settings (preferences)            │
        │ - usage_stats (analytics)                │
        │ - ai_cache (response caching)            │
        │                                          │
        │ Realtime Subscriptions:                  │
        │ - translation_history updates            │
        │ - user_settings changes                  │
        │ - favorite_phrases modifications         │
        │                                          │
        │ Authentication:                          │
        │ - Email/password auth                    │
        │ - JWT token management                   │
        │ - Row Level Security (RLS)               │
        └──────────────────────────────────────────┘
                           ▼
        ┌──────────────────────────────────────────┐
        │    External AI API (OpenAI)              │
        ├──────────────────────────────────────────┤
        │ GPT-4 Completions Endpoint:              │
        │ - Live translation (text → text)         │
        │ - Grammar checking (text → corrected)    │
        │ - Text rewriting (text + tone → rewrite) │
        │ - Autocomplete suggestions               │
        │                                          │
        │ Rate Limits:                             │
        │ - 60 requests/minute (default)           │
        │ - Token usage tracking                   │
        │ - Cost monitoring                        │
        └──────────────────────────────────────────┘
```

## Data Flow Diagrams

### 1. Keystroke → Translation Flow

```
User Types in Keyboard
        ▼
OnKeyPressed() [KeyboardViewModel]
        ▼
Add to InputBuffer
        ▼
Check Debounce Timer (500ms)
        ▼ (timeout exceeded)
RequestAISuggestions()
        ▼
OpenAIService.getAutocompleteSuggestions()
        ▼
Check AI Cache (prompt_hash)
        ├─ HIT → Return cached response
        └─ MISS ↓
          ▼
    Call OpenAI API (gpt-4)
          ▼
    Store in AI Cache (30-day TTL)
          ▼
    Return suggestions to ViewModel
          ▼
UpdateState(_suggestions)
        ▼
Recompose UI → Display 3 chips
```

### 2. Translation History Sync Flow

```
User Completes Translation in Keyboard
        ▼
TranslationManager.saveTranslation()
        ▼
Insert into local Room DB
        ▼
Emit to Supabase via POST request
        ▼
Supabase Realtime emits to subscribed clients
        ▼
Dashboard receives update via useTranslationHistory hook
        ▼
Update local state in React
        ▼
Rerender History list
```

### 3. Settings Sync Flow

```
User Changes Setting in Dashboard
        ▼
updateSettings() hook
        ▼
Supabase UPDATE user_settings
        ▼
Response returned
        ▼
Local state updated
        ▼
Realtime subscription notifies keyboard app
        ▼
Keyboard reads updated settings
        ▼
Apply UI changes immediately
```

## Component Hierarchy

### Android Keyboard

```
NeonKeyboardService (InputMethodService)
  ├─ KeyboardView
  │  ├─ SuggestionBar
  │  │  └─ SuggestionChip (× 3)
  │  ├─ LettersKeyboardLayout
  │  │  └─ KeyRow (× 3)
  │  │     └─ KeyButton (× 10)
  │  ├─ NumbersKeyboardLayout
  │  │  └─ KeyRow (× 2)
  │  │     └─ KeyButton (× 10)
  │  ├─ SymbolsKeyboardLayout
  │  │  └─ KeyRow (× 2)
  │  │     └─ KeyButton (× 10)
  │  └─ KeyboardControlBar
  │     ├─ KeyButton (ABC)
  │     ├─ KeyButton (123)
  │     └─ KeyButton (!@#)
  │
  ├─ SettingsActivity
  │  ├─ ThemeSelector
  │  ├─ LanguagePicker
  │  ├─ FeatureToggles
  │  └─ PreferencesList
  │
  ├─ HistoryActivity
  │  ├─ SearchBar
  │  └─ TranslationList
  │
  └─ FloatingOverlayService
     └─ FloatingTranslatorBubble
```

### Expo Dashboard

```
RootLayout (_layout.tsx)
  └─ TabLayout
     ├─ DashboardScreen (index.tsx)
     │  ├─ Header
     │  ├─ StatsGrid
     │  │  └─ StatCard (× 4)
     │  └─ QuickActionsSection
     │     └─ QuickActionButton (× 3)
     │
     ├─ HistoryScreen (history.tsx)
     │  ├─ SearchBar
     │  └─ FlatList
     │     └─ HistoryItem (× n)
     │
     ├─ FavoritesScreen (favorites.tsx)
     │  ├─ SearchBar
     │  ├─ FlatList
     │  │  └─ FavoriteItem (× n)
     │  └─ AddButton (FAB)
     │
     ├─ AITesterScreen (ai-tester.tsx)
     │  ├─ ModeSelector
     │  ├─ InputArea
     │  ├─ TestButton
     │  └─ ResultBox
     │
     └─ SettingsScreen (settings.tsx)
        ├─ ThemeSelector
        ├─ LanguageInputs
        ├─ AIFeatureToggles
        ├─ PreferenceToggles
        ├─ SaveButton
        └─ LogoutButton
```

## State Management

### Android Keyboard ViewModel

```kotlin
class KeyboardViewModel(context: Context) : ViewModel() {
    // UI State Flows
    val currentLayout: StateFlow<String>           // "letters", "numbers", "symbols"
    val currentLanguagePair: StateFlow<Pair>       // ("en", "es")
    val suggestions: StateFlow<List<String>>       // AI suggestions
    val translationResult: StateFlow<TranslationResponse?>
    val isLoading: StateFlow<Boolean>
    val currentText: StateFlow<String>

    // Internal state
    private val _inputBuffer = StringBuilder()      // Debounce buffer
    private var lastRequestTime = 0L               // Rate limiting

    // Key functions
    fun onKeyPressed(key: String)
    fun onDelete()
    fun switchLanguage(source: String, target: String)
    fun requestTranslation()
    fun insertSuggestion(suggestion: String)
}
```

### Expo Dashboard Hooks

```typescript
// Authentication
useAuth()
  → { user, loading, error }

// Translation History with Realtime
useTranslationHistory(userId)
  → { data, loading, error }
  → Subscribes to postgres_changes event

// User Settings with Update
useUserSettings(userId)
  → { settings, loading, error, updateSettings() }

// Usage Analytics
useUsageStats(userId, days)
  → { stats, loading, error }

// Favorite Phrases with CRUD
useFavoritePhrases(userId)
  → { phrases, loading, error, addPhrase(), deletePhrase() }
```

## Database Schema (Simplified)

```sql
-- 1. Users (from auth.users)
users
├─ id: uuid (PK, from auth)
├─ email: text (UNIQUE)
├─ subscription_tier: 'free' | 'pro'
├─ language_pairs: jsonb [{ source, target }]
└─ RLS: SELECT/UPDATE own only

-- 2. Translation History
translation_history
├─ id: uuid (PK)
├─ user_id: uuid (FK)
├─ source_language: text
├─ target_language: text
├─ original_text: text
├─ translated_text: text
├─ is_favorite: boolean
├─ tokens_used: int
├─ created_at: timestamp
├─ Index: (user_id, created_at DESC)
└─ RLS: SELECT/INSERT/UPDATE/DELETE own only

-- 3. Favorite Phrases
favorite_phrases
├─ id: uuid (PK)
├─ user_id: uuid (FK)
├─ source_text: text
├─ target_text: text
├─ category: text
├─ emoji: text
├─ use_count: int
└─ RLS: SELECT/INSERT/UPDATE/DELETE own only

-- 4. User Settings
user_settings
├─ id: uuid (PK)
├─ user_id: uuid (UNIQUE FK)
├─ keyboard_theme: 'neon_blue' | 'cyber_green' | ...
├─ default_source_language: text
├─ default_target_language: text
├─ enable_ai_suggestions: boolean
├─ enable_floating_overlay: boolean
├─ dark_mode: boolean
└─ RLS: SELECT/UPDATE own only

-- 5. AI Cache
ai_cache
├─ id: uuid (PK)
├─ user_id: uuid (FK)
├─ prompt_hash: text (SHA-256)
├─ response_text: text
├─ tokens_used: int
├─ expires_at: timestamp (now() + 30 days)
├─ Index: (user_id, prompt_hash)
└─ RLS: SELECT/INSERT own only (read-only after insert)

-- 6. Usage Stats
usage_stats
├─ id: uuid (PK)
├─ user_id: uuid (FK)
├─ date: date
├─ api_calls: int
├─ characters_translated: int
├─ tokens_used: int
├─ features_used: jsonb { "suggestions": 5, "grammar": 2 }
├─ Index: (user_id, date DESC)
└─ RLS: SELECT/INSERT/UPDATE own only
```

## API Integration Points

### OpenAI API

```
Endpoint: https://api.openai.com/v1/chat/completions
Method: POST
Auth: Bearer <OPENAI_API_KEY>

Request:
{
  "model": "gpt-4",
  "messages": [
    { "role": "system", "content": "..." },
    { "role": "user", "content": "..." }
  ],
  "max_tokens": 256,
  "temperature": 0.7
}

Response:
{
  "choices": [{ "message": { "content": "..." } }],
  "usage": { "total_tokens": 42 }
}

Rate Limit: 60 requests/minute per user (enforced client-side)
```

### Supabase REST API

```
Authentication:
- All requests include: Authorization: Bearer <jwt_token>
- JWT obtained from supabase.auth.signInWithPassword()

Endpoints Used:
- GET /rest/v1/users?select=*
- GET /rest/v1/translation_history?select=*
- POST /rest/v1/translation_history
- PUT /rest/v1/user_settings
- PATCH /rest/v1/favorite_phrases
- DELETE /rest/v1/translation_history

Realtime:
- WebSocket subscriptions via supabase.channel()
- Events: INSERT, UPDATE, DELETE on watched tables
```

## Security Layers

```
Layer 1: Authentication
├─ Supabase email/password auth
├─ JWT token issued
└─ Token refreshed automatically on expiry

Layer 2: Data Encryption
├─ HTTPS for all API calls
├─ DataStore encrypted with Android Keystore
└─ Sensitive data (API keys) never logged

Layer 3: Row Level Security (RLS)
├─ All tables have RLS enabled
├─ Policies check auth.uid() == user_id
└─ Direct database access impossible without JWT

Layer 4: Input Validation
├─ Text sanitized before API calls
├─ Payload size limits enforced
└─ Control characters stripped

Layer 5: Rate Limiting
├─ 60 API calls/minute per user
├─ Token bucket algorithm
└─ Graceful degradation when limit exceeded
```

## Performance Optimizations

```
Memory:
├─ ViewModel lifecycle-aware
├─ WeakReference for non-essential objects
└─ Caches cleared on low memory

CPU:
├─ 500ms debounce on keystroke
├─ Lazy loading for UI elements
└─ Code splitting in Expo app

Network:
├─ AI response caching (30-day TTL)
├─ Local SQLite for offline history
├─ Batch sync on connectivity restore
└─ Realtime subscriptions (efficient WebSocket)

Battery:
├─ Reduced sync in battery saver mode
├─ No background tasks when idle
└─ Vibration frequency tuning
```

## Error Handling Strategy

```
User Input Errors:
├─ Empty text → Silently ignore
├─ Invalid language → Show toast
└─ Network error → Queue for retry

API Errors:
├─ 401 Unauthorized → Re-authenticate
├─ 429 Rate Limited → Exponential backoff
├─ 500+ Server Error → Retry with backoff
└─ Timeout → Use cached response if available

UI Errors:
├─ Keyboard fails to load → Show fallback AOSP keyboard
├─ Settings fail to save → Show error message + retry button
└─ Dashboard can't fetch data → Show empty state with refresh button
```

## Deployment & Updates

```
Android Keyboard:
├─ Debug APK: Sideloaded via adb install
├─ Release APK: Signed with private key
└─ Play Store: Uploaded as AAB (Android App Bundle)

Expo Dashboard:
├─ Web: Static export (npm run build:web)
│  └─ Deployable to Vercel/Netlify
├─ iOS: EAS Build (native simulator/device)
└─ Android: EAS Build (APK or Play Store)

Backend (Supabase):
├─ Database: PostgreSQL (managed)
├─ Auth: Built-in Supabase Auth
├─ API: Auto-generated REST/GraphQL
└─ Real-time: WebSocket subscriptions

Updates:
├─ Keyboard: Play Store auto-update (or manual APK)
├─ Dashboard: Web (instant), iOS/Android (24-48hrs store review)
└─ Database: Migrations applied via Supabase CLI
```

---

**Document Version**: 1.0  
**Last Updated**: 2026-05-14  
**Status**: Production Ready
