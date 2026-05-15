package com.neontype.keyboard.ui.composables

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.neontype.keyboard.ui.theme.NeonColors
import com.neontype.keyboard.ui.theme.NeonSpacing

@Composable
fun KeyButton(
    text: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    isActive: Boolean = false
) {
    val isPressed = remember { mutableStateOf(false) }

    val backgroundColor = animateColorAsState(
        targetValue = if (isActive) {
            NeonColors.neonBlue
        } else if (isPressed.value) {
            NeonColors.neonCyan
        } else {
            NeonColors.surfaceDark
        },
        animationSpec = tween(durationMillis = 100),
        label = "KeyButtonBackground"
    )

    val textColor = animateColorAsState(
        targetValue = if (isActive || isPressed.value) {
            Color.Black
        } else {
            Color.White
        },
        animationSpec = tween(durationMillis = 100),
        label = "KeyButtonText"
    )

    Box(
        modifier = modifier
            .clip(RoundedCornerShape(8.dp))
            .shadow(
                elevation = 8.dp,
                shape = RoundedCornerShape(8.dp),
                ambientColor = NeonColors.glowBlue,
                spotColor = NeonColors.glowCyan
            )
            .background(backgroundColor.value)
            .clickable(
                onClick = onClick,
                indication = null,
                interactionSource = remember {
                    androidx.compose.foundation.interaction.MutableInteractionSource()
                }
            )
            .padding(NeonSpacing.md),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = text,
            color = textColor.value,
            fontSize = 16.sp,
            fontWeight = FontWeight.SemiBold
        )
    }
}

@Composable
fun SuggestionChip(
    text: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    Box(
        modifier = modifier
            .clip(RoundedCornerShape(16.dp))
            .background(NeonColors.neonBlue.copy(alpha = 0.1f))
            .clickable(onClick = onClick)
            .padding(vertical = NeonSpacing.sm, horizontal = NeonSpacing.md),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = text,
            color = NeonColors.neonCyan,
            fontSize = 14.sp,
            fontWeight = FontWeight.Medium
        )
    }
}
