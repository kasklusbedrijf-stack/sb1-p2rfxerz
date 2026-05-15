package com.neontype.keyboard.services

import android.content.Context
import android.util.Log
import com.neontype.keyboard.data.models.TranslationResponse
import io.ktor.client.HttpClient
import io.ktor.client.call.body
import io.ktor.client.plugins.contentnegotiation.ContentNegotiation
import io.ktor.client.request.header
import io.ktor.client.request.post
import io.ktor.client.request.setBody
import io.ktor.http.ContentType
import io.ktor.serialization.kotlinx.json.json
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive

class OpenAIService(private val context: Context) {

    private val httpClient = HttpClient {
        install(ContentNegotiation) {
            json(Json { ignoreUnknownKeys = true })
        }
    }

    private val apiKey: String
        get() = BuildConfig.OPENAI_API_KEY

    suspend fun translate(
        text: String,
        sourceLanguage: String,
        targetLanguage: String
    ): TranslationResponse {
        return try {
            val prompt = "Translate the following text from $sourceLanguage to $targetLanguage. Only provide the translation, nothing else.\n\nText: $text"
            callOpenAI(prompt)
        } catch (e: Exception) {
            Log.e("OpenAIService", "Translation error", e)
            throw e
        }
    }

    suspend fun getAutocompleteSuggestions(
        text: String,
        language: String
    ): List<String> {
        return try {
            val prompt = "Provide 3 short autocomplete suggestions for the text '$text' in $language. Format as comma-separated values. Only provide the suggestions, nothing else."
            val response = callOpenAI(prompt)
            response.result.split(",").map { it.trim() }.take(3)
        } catch (e: Exception) {
            Log.e("OpenAIService", "Autocomplete error", e)
            emptyList()
        }
    }

    suspend fun grammarCheck(text: String): TranslationResponse {
        return try {
            val prompt = "Fix grammar and spelling errors in the following text. Only provide the corrected text, nothing else.\n\nText: $text"
            callOpenAI(prompt)
        } catch (e: Exception) {
            Log.e("OpenAIService", "Grammar check error", e)
            throw e
        }
    }

    suspend fun rewriteText(
        text: String,
        tone: String = "professional"
    ): TranslationResponse {
        return try {
            val prompt = "Rewrite the following text with a $tone tone. Only provide the rewritten text, nothing else.\n\nText: $text"
            callOpenAI(prompt)
        } catch (e: Exception) {
            Log.e("OpenAIService", "Rewrite error", e)
            throw e
        }
    }

    private suspend fun callOpenAI(prompt: String): TranslationResponse {
        val requestBody = """
            {
                "model": "gpt-4",
                "messages": [
                    {"role": "system", "content": "You are a helpful multilingual translator and writing assistant."},
                    {"role": "user", "content": "$prompt"}
                ],
                "max_tokens": 256,
                "temperature": 0.7
            }
        """.trimIndent()

        val response = httpClient.post("https://api.openai.com/v1/chat/completions") {
            header("Authorization", "Bearer $apiKey")
            header("Content-Type", "application/json")
            setBody(requestBody)
        }

        val json = response.body<kotlinx.serialization.json.JsonElement>()
        val jsonObject = json.jsonObject
        val choices = jsonObject["choices"]?.jsonObject
        val message = choices?.get("message")?.jsonObject
        val content = message?.get("content")?.jsonPrimitive?.content ?: ""
        val usage = jsonObject["usage"]?.jsonObject
        val tokensUsed = usage?.get("total_tokens")?.jsonPrimitive?.content?.toIntOrNull() ?: 0

        return TranslationResponse(
            result = content,
            tokens_used = tokensUsed,
            model = "gpt-4"
        )
    }

    fun close() {
        httpClient.close()
    }
}
