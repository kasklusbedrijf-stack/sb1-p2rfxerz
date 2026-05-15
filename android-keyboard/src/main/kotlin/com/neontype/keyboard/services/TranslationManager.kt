package com.neontype.keyboard.services

import android.content.Context
import android.util.Log
import androidx.room.Room
import com.neontype.keyboard.data.SupabaseClient
import com.neontype.keyboard.data.database.TranslationDatabase
import com.neontype.keyboard.data.models.TranslationHistory
import io.github.supabase.gotrue.Auth
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

class TranslationManager(context: Context) {

    private val db = Room.databaseBuilder(
        context,
        TranslationDatabase::class.java,
        "neon_keyboard_db"
    ).build()

    private val translationDao = db.translationDao()
    private val scope = CoroutineScope(Dispatchers.IO)

    fun saveTranslation(
        originalText: String,
        translatedText: String,
        sourceLanguage: String,
        targetLanguage: String,
        translationType: String,
        aiModel: String,
        tokensUsed: Int = 0
    ) {
        scope.launch {
            try {
                val userId = getCurrentUserId() ?: return@launch

                val translation = TranslationHistory(
                    id = java.util.UUID.randomUUID().toString(),
                    user_id = userId,
                    source_language = sourceLanguage,
                    target_language = targetLanguage,
                    original_text = originalText,
                    translated_text = translatedText,
                    translation_type = translationType,
                    ai_model_used = aiModel,
                    tokens_used = tokensUsed,
                    is_favorite = false,
                    created_at = System.currentTimeMillis().toString()
                )

                translationDao.insertTranslation(translation)
                syncToSupabase(translation)
            } catch (e: Exception) {
                Log.e("TranslationManager", "Error saving translation", e)
            }
        }
    }

    private suspend fun syncToSupabase(translation: TranslationHistory) {
        try {
            val supabase = SupabaseClient.getInstance()
            supabase.from("translation_history").insert(translation)
        } catch (e: Exception) {
            Log.e("TranslationManager", "Error syncing to Supabase", e)
        }
    }

    private suspend fun getCurrentUserId(): String? {
        return try {
            val supabase = SupabaseClient.getInstance()
            supabase.auth.currentUserOrNull()?.id
        } catch (e: Exception) {
            Log.e("TranslationManager", "Error getting user ID", e)
            null
        }
    }

    fun close() {
        db.close()
    }
}
