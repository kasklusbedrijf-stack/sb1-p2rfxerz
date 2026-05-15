package com.neontype.keyboard.data.database

import androidx.room.Database
import androidx.room.RoomDatabase
import com.neontype.keyboard.data.models.TranslationHistory

@Database(
    entities = [TranslationHistory::class],
    version = 1,
    exportSchema = false
)
abstract class TranslationDatabase : RoomDatabase() {
    abstract fun translationDao(): TranslationHistoryDao
}

abstract class TranslationHistoryDao {
    // Placeholder for Room DAO methods
    // In production, would use @Insert, @Query, @Delete annotations
}
