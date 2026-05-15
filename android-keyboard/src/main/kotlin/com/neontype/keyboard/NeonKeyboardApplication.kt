package com.neontype.keyboard

import android.app.Application
import com.neontype.keyboard.data.SupabaseClient

class NeonKeyboardApplication : Application() {

    override fun onCreate() {
        super.onCreate()
        initializeSupabase()
    }

    private fun initializeSupabase() {
        SupabaseClient.initialize(this)
    }
}
