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
      className={cn(
        // shadcn's separator stretches vertically (data-vertical:self-stretch).
        // The override needs the same variant or it loses, pinning the line
        // to the top of the toolbar.
        orientation === "vertical" &&
          "data-vertical:h-6 data-vertical:self-center",
        className
      )}
      {...(decorative ? { role: "none" } : {})}
      {...props}
    />
  )
}
