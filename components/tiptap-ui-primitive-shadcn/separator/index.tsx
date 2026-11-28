"use client"

import { Separator as UISeparator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

/* Tiptap's Separator (vertical by default, `decorative`) over shadcn's. */

export type Orientation = "horizontal" | "vertical"

export function Separator({
  decorative,
  orientation = "vertical",
  className,
  ...props
}: React.ComponentProps<typeof UISeparator> & {
  orientation?: Orientation
  decorative?: boolean
}) {
  return (
    <UISeparator
      orientation={orientation}
      className={cn(orientation === "vertical" && "h-5 self-center", className)}
      {...(decorative ? { role: "none" } : {})}
      {...props}
    />
  )
}
