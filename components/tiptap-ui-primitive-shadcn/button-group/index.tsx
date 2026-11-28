"use client"

import { cva, type VariantProps } from "class-variance-authority"

import { ButtonGroupText } from "@/components/ui/button-group"
import { Separator } from "@/components/tiptap-ui-primitive-shadcn/separator"
import { cn } from "@/lib/utils"

/*
 * Tiptap's ButtonGroup is a spaced row of ghost buttons (toolbars, popovers),
 * not shadcn's fused group, so it stays a layout wrapper styled with tokens.
 */

const buttonGroupVariants = cva("flex items-center gap-0.5", {
  variants: {
    variant: {
      default: "",
      segmented:
        "rounded-lg bg-muted p-0.5 [&_[aria-pressed=true]]:bg-background [&_[aria-pressed=true]]:shadow-sm [&_[data-active=true]]:bg-background [&_[data-active=true]]:shadow-sm",
    },
    orientation: {
      horizontal: "flex-row",
      vertical: "flex-col items-stretch",
    },
  },
  defaultVariants: { variant: "default", orientation: "horizontal" },
})

function ButtonGroup({
  className,
  orientation,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
  return (
    <div
      role="group"
      data-slot="tiptap-button-group"
      data-orientation={orientation ?? "horizontal"}
      className={cn(buttonGroupVariants({ orientation, variant }), className)}
      {...props}
    />
  )
}

function ButtonGroupSeparator({
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof Separator>) {
  return <Separator orientation={orientation} {...props} />
}

export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
}
