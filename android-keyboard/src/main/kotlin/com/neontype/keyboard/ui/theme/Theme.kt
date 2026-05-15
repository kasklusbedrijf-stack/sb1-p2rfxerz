package com.neontype.keyboard.ui.theme

import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

private val DarkColorScheme = darkColorScheme(
    primary = Color(0xFF00D4FF),
    onPrimary = Color.Black,
    primaryContainer = Color(0xFF0099CC),
    onPrimaryContainer = Color(0xFF33E0FF),
    secondary = Color(0xFF00FFD1),
    onSecondary = Color.Black,
    secondaryContainer = Color(0xFF00CC99),
    onSecondaryContainer = Color(0xFF39FF14),
    tertiary = Color(0xFFFF6B35),
    onTertiary = Color.White,
    tertiaryContainer = Color(0xFFCC5429),
    onTertiaryContainer = Color(0xFFFFB366),
    error = Color(0xFFFF1744),
    onError = Color.White,
    errorContainer = Color(0xFF9C27B0),
    onErrorContainer = Color(0xFFFFABB1),
    background = Color(0xFF0A0A0F),
    onBackground = Color(0xFFFFFFFF),
    surface = Color(0xFF1A1A2E),
    onSurface = Color(0xFFFFFFFF),
    surfaceVariant = Color(0xFF16213E),
    onSurfaceVariant = Color(0xFFBCC7D0),
    outline = Color(0xFF00D4FF),
    outlineVariant = Color(0xFF4A4E57),
    scrim = Color.Black,
    inverseSurface = Color(0xFFF5F5F5),
    inverseOnSurface = Color(0xFF0A0A0F),
    inversePrimary = Color(0xFF00A8CC),
    surfaceDim = Color(0xFF0A0A0F),
    surfaceBright = Color(0xFF363645)
)

@Composable
fun NeonTheme(
    content: @Composable () -> Unit
) {
    MaterialTheme(
        colorScheme = DarkColorScheme,
        typography = NeonTypography,
        shapes = NeonShapes,
        content = content
    )
}

object NeonShapes {
    val small = RoundedCornerShape(4.dp)
    val medium = RoundedCornerShape(8.dp)
    val large = RoundedCornerShape(12.dp)
    val extraLarge = RoundedCornerShape(16.dp)
}

object NeonSpacing {
    val xs = 2.dp
    val sm = 4.dp
    val md = 8.dp
    val lg = 16.dp
    val xl = 24.dp
    val xxl = 32.dp
}

object NeonColors {
    val neonBlue = Color(0xFF00D4FF)
    val neonCyan = Color(0xFF00FFD1)
    val neonGreen = Color(0xFF39FF14)
    val neonOrange = Color(0xFFFF6B35)
    val neonRed = Color(0xFFFF1744)
    val neonPurple = Color(0xFF7B2FFF)
    val darkBg = Color(0xFF0A0A0F)
    val surfaceDark = Color(0xFF1A1A2E)
    val glowBlue = Color(0x4400D4FF)
    val glowCyan = Color(0x4400FFD1)
    val glowGreen = Color(0x4439FF14)
    val glowOrange = Color(0x44FF6B35)
}
