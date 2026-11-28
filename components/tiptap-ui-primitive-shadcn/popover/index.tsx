"use client"

import {
  Popover,
  PopoverContent as UIPopoverContent,
  PopoverTrigger as UIPopoverTrigger,
} from "@/components/ui/popover"
import { asChildToRender } from "@/components/tiptap-ui-primitive-shadcn/as-child"
import { cn } from "@/lib/utils"

/* Tiptap's popover API (asChild, collisionPadding) over shadcn's. */

function PopoverTrigger({
  asChild,
  children,
  ...props
}: React.ComponentProps<typeof UIPopoverTrigger> & { asChild?: boolean }) {
  return <UIPopoverTrigger {...props} {...asChildToRender(asChild, children)} />
}

function PopoverContent({
  className,
  // Radix-only prop. Base UI applies its own collision padding.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  collisionPadding,
  ...props
}: React.ComponentProps<typeof UIPopoverContent> & {
  collisionPadding?: number
}) {
  // Tiptap puts a Card inside, so the popover adds the surface, not padding.
  return <UIPopoverContent className={cn("w-auto p-0", className)} {...props} />
}

export { Popover, PopoverTrigger, PopoverContent }
