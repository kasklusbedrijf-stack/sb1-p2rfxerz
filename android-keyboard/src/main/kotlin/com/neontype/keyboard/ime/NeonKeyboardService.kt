package com.neontype.keyboard.ime

import android.inputmethodservice.InputMethodService
import android.view.View
import android.view.inputmethod.EditorInfo
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.runtime.mutableStateOf
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.ComposeView
import com.neontype.keyboard.ui.composables.KeyboardView
import com.neontype.keyboard.ui.theme.NeonTheme
import com.neontype.keyboard.viewmodel.KeyboardViewModel

class NeonKeyboardService : InputMethodService() {

    private lateinit var composeView: ComposeView
    private lateinit var viewModel: KeyboardViewModel

    override fun onCreateInputView(): View {
        viewModel = KeyboardViewModel(this)

        composeView = ComposeView(this).apply {
            setContent {
                NeonTheme {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .background(Color(0xFF0A0A0F))
                    ) {
                        KeyboardView(
                            viewModel = viewModel,
                            onKeyPress = { key ->
                                handleKeyPress(key)
                            },
                            onDelete = {
                                handleDelete()
                            },
                            onLanguageSwitch = { source, target ->
                                viewModel.switchLanguage(source, target)
                            }
                        )
                    }
                }
            }
        }

        return composeView
    }

    override fun onStartInput(attribute: EditorInfo?, restarting: Boolean) {
        super.onStartInput(attribute, restarting)
        viewModel.onEditorStarted()
    }

    override fun onFinishInput() {
        super.onFinishInput()
        viewModel.onEditorFinished()
    }

    private fun handleKeyPress(key: String) {
        val inputConnection = currentInputConnection ?: return
        inputConnection.commitText(key, 1)
        viewModel.onKeyPressed(key)
    }

    private fun handleDelete() {
        val inputConnection = currentInputConnection ?: return
        inputConnection.deleteSurroundingText(1, 0)
        viewModel.onDelete()
    }

    override fun onDestroy() {
        super.onDestroy()
        viewModel.cleanup()
    }
}
