"use client"

import { useState, useSyncExternalStore } from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

const subscribe = () => () => {}

/** `npx shadcn add` for this site's registry, on whatever domain serves it. */
export function InstallCommand() {
  const origin = useSyncExternalStore(
    subscribe,
    () => window.location.origin,
    () => "https://<this-site>"
  )
  const command = `npx shadcn@latest add ${origin}/r/simple-editor.json`
  const [copied, setCopied] = useState(false)

  return (
    <div className="flex w-full items-center gap-2 rounded-lg border bg-muted/50 py-1.5 pr-1.5 pl-3">
      <code className="min-w-0 flex-1 truncate font-mono text-sm">
        {command}
      </code>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={copied ? "Copied" : "Copy install command"}
        onClick={async () => {
          await navigator.clipboard.writeText(command)
          setCopied(true)
          setTimeout(() => setCopied(false), 1500)
        }}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </Button>
    </div>
  )
}
