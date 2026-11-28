"use client"

import {
  Tooltip as UITooltip,
  TooltipContent,
  TooltipTrigger as UITooltipTrigger,
} from "@/components/ui/tooltip"
import { asChildToRender } from "@/components/tiptap-ui-primitive-shadcn/as-child"

/* Tiptap's Tooltip API (delay on the root, asChild trigger) over shadcn's. */

// Tiptap sets delays on the root. shadcn sets them on the trigger or
// TooltipProvider, so they are accepted here and ignored.
export function Tooltip({
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  delay,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  closeDelay,
  ...props
}: React.ComponentProps<typeof UITooltip> & {
  delay?: number
  closeDelay?: number
}) {
  return <UITooltip {...props} />
}

export function TooltipTrigger({
  asChild,
  children,
  ...props
}: React.ComponentProps<typeof UITooltipTrigger> & { asChild?: boolean }) {
  return <UITooltipTrigger {...props} {...asChildToRender(asChild, children)} />
}

export { TooltipContent }
