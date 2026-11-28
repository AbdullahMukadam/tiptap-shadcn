"use client"

import { useSyncExternalStore } from "react"
import { CheckIcon, PaletteIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export const THEMES = [
  { id: "default", label: "Lavender", swatch: "oklch(0.6104 0.0767 299.73)" },
  { id: "doom-64", label: "Doom 64", swatch: "oklch(0.5016 0.1887 27.48)" },
  {
    id: "cyberpunk",
    label: "Cyberpunk",
    swatch: "oklch(0.6726 0.2904 341.41)",
  },
  {
    id: "dark-matter",
    label: "Dark Matter",
    swatch: "oklch(0.6716 0.1368 48.51)",
  },
  { id: "notebook", label: "Notebook", swatch: "oklch(0.4891 0 0)" },
] as const

export const THEME_STORAGE_KEY = "demo-theme"

/** Runs before paint (inline in the page) so a saved theme doesn't flash. */
export const THEME_INIT_SCRIPT = `try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t&&t!=="default")document.documentElement.dataset.theme=t}catch(e){}`

const listeners = new Set<() => void>()
const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}
const getTheme = () => document.documentElement.dataset.theme ?? "default"

function setTheme(id: string) {
  if (id === "default") delete document.documentElement.dataset.theme
  else document.documentElement.dataset.theme = id
  try {
    localStorage.setItem(THEME_STORAGE_KEY, id)
  } catch {}
  listeners.forEach((fn) => fn())
}

export function ThemePicker() {
  const current = useSyncExternalStore(subscribe, getTheme, () => "default")
  const theme = THEMES.find((t) => t.id === current) ?? THEMES[0]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="outline" size="sm" />}
        aria-label="Change theme"
      >
        <PaletteIcon />
        {theme.label}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        {THEMES.map((t) => (
          <DropdownMenuItem key={t.id} onClick={() => setTheme(t.id)}>
            <span
              className="size-3 rounded-full ring-1 ring-foreground/15"
              style={{ background: t.swatch }}
            />
            {t.label}
            {t.id === current && <CheckIcon className="ml-auto" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
