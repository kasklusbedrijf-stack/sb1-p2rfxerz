package com.neontype.keyboard.data.models

import kotlinx.serialization.Serializable
import java.time.LocalDateTime

@Serializable
data class User(
    val id: String,
    val email: String,
    val full_name: String? = null,
    val avatar_url: String? = null,
    val subscription_tier: String = "free",
    val api_key_openai: String? = null,
    val language_pairs: List<LanguagePair> = listOf(LanguagePair("en", "es")),
    val created_at: String,
    val updated_at: String
)

@Serializable
data class LanguagePair(
    val source: String,
    val target: String
)

@Serializable
data class TranslationHistory(
    val id: String,
    val user_id: String,
    val source_language: String,
    val target_language: String,
    val original_text: String,
    val translated_text: String,
    val translation_type: String = "translation",
    val ai_model_used: String = "gpt-4",
    val tokens_used: Int = 0,
    val is_favorite: Boolean = false,
    val created_at: String
)

@Serializable
data class FavoritePhrase(
    val id: String,
    val user_id: String,
    val source_text: String,
    val target_text: String,
    val source_language: String,
    val target_language: String,
    val category: String = "general",
    val emoji: String? = null,
    val use_count: Int = 0,
    val created_at: String,
    val updated_at: String
)

@Serializable
data class UserSettings(
    val id: String,
    val user_id: String,
    val keyboard_theme: String = "neon_blue",
    val default_source_language: String = "en",
    val default_target_language: String = "es",
    val enable_ai_suggestions: Boolean = true,
    val enable_grammar_check: Boolean = true,
    val enable_voice_input: Boolean = true,
    val enable_floating_overlay: Boolean = true,
    val enable_realtime_sync: Boolean = true,
    val notification_enabled: Boolean = true,
    val dark_mode: Boolean = true,
    val vibration_feedback: Boolean = true,
    val auto_capitalize: Boolean = true,
    val updated_at: String
)

@Serializable
data class AICache(
    val id: String,
    val user_id: String,
    val prompt_hash: String,
    val prompt_text: String,
    val response_text: String,
    val translation_type: String,
    val source_language: String? = null,
    val target_language: String? = null,
    val ai_model: String = "gpt-4",
    val tokens_used: Int = 0,
    val created_at: String,
    val expires_at: String
)

@Serializable
data class UsageStats(
    val id: String,
    val user_id: String,
    val date: String,
    val api_calls: Int = 0,
    val characters_translated: Int = 0,
    val voice_inputs: Int = 0,
    val features_used: Map<String, Int> = emptyMap(),
    val tokens_used: Int = 0,
    val updated_at: String
)

@Serializable
data class TranslationRequest(
    val text: String,
    val source_language: String,
    val target_language: String,
    val type: String = "translation"
)

@Serializable
data class TranslationResponse(
    val result: String,
    val tokens_used: Int,
    val model: String
)

data class KeyboardTheme(
    val name: String,
    val primaryColor: Int,
    val secondaryColor: Int,
    val backgroundColor: Int,
    val surfaceColor: Int,
    val accentColor: Int,
    val glowColor: Int
)
