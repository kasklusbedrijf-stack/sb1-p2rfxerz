package com.neontype.keyboard.ui.composables

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import com.neontype.keyboard.ui.theme.NeonColors
import com.neontype.keyboard.ui.theme.NeonSpacing
import com.neontype.keyboard.viewmodel.KeyboardViewModel

@Composable
fun KeyboardView(
    viewModel: KeyboardViewModel,
    onKeyPress: (String) -> Unit,
    onDelete: () -> Unit,
    onLanguageSwitch: (String, String) -> Unit
) {
    val currentLayout = viewModel.currentLayout.collectAsState()
    val suggestions = viewModel.suggestions.collectAsState()

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .background(NeonColors.darkBg)
            .padding(NeonSpacing.sm)
    ) {
        SuggestionBar(
            suggestions = suggestions.value,
            onSuggestionClick = { suggestion ->
                viewModel.insertSuggestion(suggestion)
                onKeyPress(suggestion)
            }
        )

        when (currentLayout.value) {
            "letters" -> LettersKeyboardLayout(
                onKeyPress = onKeyPress,
                onDelete = onDelete
            )
            "numbers" -> NumbersKeyboardLayout(onKeyPress = onKeyPress)
            "symbols" -> SymbolsKeyboardLayout(onKeyPress = onKeyPress)
        }

        KeyboardControlBar(
            currentLayout = currentLayout.value,
            onLayoutChange = { viewModel.switchLayout(it) },
            onLanguageSwitch = onLanguageSwitch,
            onDelete = onDelete
        )
    }
}

@Composable
private fun LettersKeyboardLayout(
    onKeyPress: (String) -> Unit,
    onDelete: () -> Unit
) {
    val rows = listOf(
        listOf("Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"),
        listOf("A", "S", "D", "F", "G", "H", "J", "K", "L"),
        listOf("Z", "X", "C", "V", "B", "N", "M")
    )

    Column {
        rows.forEach { row ->
            KeyRow(
                keys = row,
                onKeyPress = onKeyPress
            )
        }
    }
}

@Composable
private fun NumbersKeyboardLayout(onKeyPress: (String) -> Unit) {
    val rows = listOf(
        listOf("1", "2", "3", "4", "5", "6", "7", "8", "9", "0"),
        listOf("-", "/", ":", ";", "(", ")", "$", "&", "@", "\"")
    )

    Column {
        rows.forEach { row ->
            KeyRow(
                keys = row,
                onKeyPress = onKeyPress
            )
        }
    }
}

@Composable
private fun SymbolsKeyboardLayout(onKeyPress: (String) -> Unit) {
    val rows = listOf(
        listOf("[", "]", "{", "}", "#", "%", "^", "*", "+", "="),
        listOf(".", ",", "?", "!", "'", "\"", "-", "(", ")")
    )

    Column {
        rows.forEach { row ->
            KeyRow(
                keys = row,
                onKeyPress = onKeyPress
            )
        }
    }
}

@Composable
private fun KeyRow(
    keys: List<String>,
    onKeyPress: (String) -> Unit
) {
    androidx.compose.foundation.layout.Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = NeonSpacing.xs)
    ) {
        keys.forEach { key ->
            KeyButton(
                text = key,
                onClick = { onKeyPress(key) },
                modifier = Modifier
                    .weight(1f)
                    .padding(horizontal = NeonSpacing.xs)
            )
        }
    }
}

@Composable
fun SuggestionBar(
    suggestions: List<String>,
    onSuggestionClick: (String) -> Unit
) {
    if (suggestions.isEmpty()) return

    androidx.compose.foundation.layout.Row(
        modifier = Modifier
            .fillMaxWidth()
            .background(NeonColors.surfaceDark)
            .padding(NeonSpacing.md)
    ) {
        suggestions.take(3).forEach { suggestion ->
            SuggestionChip(
                text = suggestion,
                onClick = { onSuggestionClick(suggestion) },
                modifier = Modifier
                    .weight(1f)
                    .padding(horizontal = NeonSpacing.xs)
            )
        }
    }
}

@Composable
fun KeyboardControlBar(
    currentLayout: String,
    onLayoutChange: (String) -> Unit,
    onLanguageSwitch: (String, String) -> Unit,
    onDelete: () -> Unit
) {
    androidx.compose.foundation.layout.Row(
        modifier = Modifier
            .fillMaxWidth()
            .background(NeonColors.surfaceDark)
            .padding(NeonSpacing.md)
    ) {
        KeyButton(
            text = "ABC",
            onClick = { onLayoutChange("letters") },
            isActive = currentLayout == "letters"
        )
        KeyButton(
            text = "123",
            onClick = { onLayoutChange("numbers") },
            isActive = currentLayout == "numbers"
        )
        KeyButton(
            text = "!@#",
            onClick = { onLayoutChange("symbols") },
            isActive = currentLayout == "symbols"
        )
    }
}
