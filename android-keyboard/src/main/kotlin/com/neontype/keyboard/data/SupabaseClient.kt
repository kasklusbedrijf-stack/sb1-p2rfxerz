package com.neontype.keyboard.data

import android.content.Context
import io.github.supabase.supabase_kt.Supabase
import io.github.supabase.supabase_kt.SupabaseClient
import io.ktor.client.HttpClient
import io.ktor.client.plugins.logging.LogLevel
import io.ktor.client.plugins.logging.Logging

object SupabaseClient {
    private lateinit var supabase: SupabaseClient

    fun initialize(context: Context) {
        val supabaseUrl = BuildConfig.SUPABASE_URL
        val supabaseKey = BuildConfig.SUPABASE_ANON_KEY

        supabase = Supabase.client(
            supabaseUrl = supabaseUrl,
            supabaseKey = supabaseKey
        ) {
            install(Logging) {
                level = LogLevel.ALL
            }
        }
    }

    fun getInstance(): SupabaseClient {
        if (!::supabase.isInitialized) {
            throw IllegalStateException("Supabase client not initialized. Call initialize() first.")
        }
        return supabase
    }
}
