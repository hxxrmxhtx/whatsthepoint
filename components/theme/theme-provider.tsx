"use client"

import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ComponentProps } from "react"

/**
 * Single source of truth for the theme. next-themes injects a blocking script
 * that sets <html class="dark|light"> BEFORE first paint, so there is no flash
 * and every component reads the same value via useTheme().
 */
export function ThemeProvider(props: ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      storageKey="wtp-theme"
      {...props}
    />
  )
}
