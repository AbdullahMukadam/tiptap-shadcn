import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { SimpleEditor } from "@/components/tiptap-templates/simple-shadcn/simple-editor"
import { THEME_INIT_SCRIPT, ThemePicker } from "./theme-picker"
import "./themes.css"

// Fonts used by the demo themes (demo site only, not the registry).
const THEME_FONTS =
  "https://fonts.googleapis.com/css2?family=Architects+Daughter&family=Fira+Code:wght@400;500&family=Geist+Mono:wght@400;500;700&family=JetBrains+Mono:wght@400;500&family=Outfit:wght@400;500;600;700&family=Oxanium:wght@400;500;600;700&family=Source+Code+Pro:wght@400;500&display=swap"

export default function Page() {
  return (
    <div className="flex h-svh flex-col bg-background">
      <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      <link rel="stylesheet" href={THEME_FONTS} precedence="default" />

      <header className="flex h-12 shrink-0 items-center gap-2 border-b px-4">
        <Link href="/" className="font-semibold tracking-tight">
          tiptap-shadcn
        </Link>
        <span className="hidden text-sm text-muted-foreground sm:inline">
          Pick a theme. The editor follows it.
        </span>
        <div className="ml-auto flex items-center gap-2">
          <ThemePicker />
          <a
            href="https://github.com/AbdullahMukadam/tiptap-shadcn"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            GitHub
          </a>
        </div>
      </header>

      <div className="min-h-0 flex-1">
        <SimpleEditor />
      </div>
    </div>
  )
}
