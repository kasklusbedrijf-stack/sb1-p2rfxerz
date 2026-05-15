package com.neontype.keyboard.viewmodel

import android.content.Context
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.neontype.keyboard.data.models.TranslationResponse
import com.neontype.keyboard.services.OpenAIService
import com.neontype.keyboard.services.TranslationManager
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import kotlin.system.exitProcess

class KeyboardViewModel(context: Context) : ViewModel() {

    private val translationManager = TranslationManager(context)
    private val openAIService = OpenAIService(context)

    private val _currentLayout = MutableStateFlow("letters")
    val currentLayout: StateFlow<String> = _currentLayout.asStateFlow()

    private val _currentLanguagePair = MutableStateFlow(Pair("en", "es"))
    val currentLanguagePair: StateFlow<Pair<String, String>> = _currentLanguagePair.asStateFlow()

    private val _suggestions = MutableStateFlow<List<String>>(emptyList())
    val suggestions: StateFlow<List<String>> = _suggestions.asStateFlow()

    private val _translationResult = MutableStateFlow<TranslationResponse?>(null)
    val translationResult: StateFlow<TranslationResponse?> = _translationResult.asStateFlow()

    private val _isLoading = MutableStateFlow(false)
    val isLoading: StateFlow<Boolean> = _isLoading.asStateFlow()

    private val _currentText = MutableStateFlow("")
    val currentText: StateFlow<String> = _currentText.asStateFlow()

    private val _inputBuffer = StringBuilder()
    private var lastRequestTime = 0L
    private val debounceDelayMs = 500L

    fun onKeyPressed(key: String) {
        _currentText.value = _currentText.value + key
        _inputBuffer.append(key)

        val currentTime = System.currentTimeMillis()
        if (currentTime - lastRequestTime >= debounceDelayMs) {
            lastRequestTime = currentTime
            requestAISuggestions()
        }
    }

    fun onDelete() {
        val current = _currentText.value
        if (current.isNotEmpty()) {
            _currentText.value = current.dropLast(1)
            _inputBuffer.deleteCharAt(_inputBuffer.length - 1)
        }
    }

    fun onEditorStarted() {
        _currentText.value = ""
        _inputBuffer.clear()
        _suggestions.value = emptyList()
    }

    fun onEditorFinished() {
        _inputBuffer.clear()
        _suggestions.value = emptyList()
    }

    fun switchLanguage(source: String, target: String) {
        _currentLanguagePair.value = Pair(source, target)
        requestAISuggestions()
    }

    fun switchLayout(layout: String) {
        _currentLayout.value = layout
    }

    private fun requestAISuggestions() {
        if (_inputBuffer.isEmpty()) {
            _suggestions.value = emptyList()
            return
        }

        viewModelScope.launch {
            _isLoading.value = true
            try {
                val suggestions = openAIService.getAutocompleteSuggestions(
                    text = _inputBuffer.toString(),
                    language = _currentLanguagePair.value.first
                )
                _suggestions.value = suggestions
            } catch (e: Exception) {
                _suggestions.value = emptyList()
            } finally {
                _isLoading.value = false
            }
        }
    }

    fun insertSuggestion(suggestion: String) {
        _currentText.value = suggestion
        _inputBuffer.clear()
        _inputBuffer.append(suggestion)
    }

    fun requestTranslation() {
        if (_currentText.value.isEmpty()) return

        viewModelScope.launch {
            _isLoading.value = true
            try {
                val response = openAIService.translate(
                    text = _currentText.value,
                    sourceLanguage = _currentLanguagePair.value.first,
                    targetLanguage = _currentLanguagePair.value.second
                )
                _translationResult.value = response
                translationManager.saveTranslation(
                    _currentText.value,
                    response.result,
                    _currentLanguagePair.value.first,
                    _currentLanguagePair.value.second,
                    response.result,
                    response.model
                )
            } catch (e: Exception) {
                _translationResult.value = null
            } finally {
                _isLoading.value = false
            }
        }
    }

    fun cleanup() {
        viewModelScope.launch {
            translationManager.close()
        }
    }
}
