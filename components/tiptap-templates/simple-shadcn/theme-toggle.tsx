"use client"

import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"

// --- UI Primitives ---
import { Button } from "@/components/tiptap-ui-primitive-shadcn/button"

// --- Icons ---
import { MoonStarIcon } from "@/components/tiptap-icons/moon-star-icon"
import { SunIcon } from "@/components/tiptap-icons/sun-icon"

/**
 * Uses the app's next-themes provider instead of toggling `.dark` by hand,
 * so the editor, the rest of the app and the saved preference stay in sync.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  // false during SSR, true in the browser: avoids a hydration mismatch.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )

  const isDarkMode = mounted && resolvedTheme === "dark"

  return (
    <Button
      onClick={() => setTheme(isDarkMode ? "light" : "dark")}
      aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
      variant="ghost"
    >
      {isDarkMode ? (
        <MoonStarIcon className="tiptap-button-icon" />
      ) : (
        <SunIcon className="tiptap-button-icon" />
      )}
    </Button>
  )
}
