"use client"

import { forwardRef } from "react"

import { Badge as UIBadge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

/* Tiptap's Badge API over shadcn's Badge. */

export type BadgeSize = "small" | "compact" | "default" | "large"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "ghost" | "white" | "gray" | "green" | "yellow" | "default"
  size?: BadgeSize
  appearance?: "default" | "subdued" | "emphasized"
  trimText?: boolean
}

const VARIANTS = {
  default: "secondary",
  gray: "secondary",
  white: "outline",
  ghost: "ghost",
  green: "outline",
  yellow: "outline",
} as const

export const Badge = forwardRef<HTMLDivElement, BadgeProps>(
  (
    {
      variant = "default",
      size = "default",
      appearance = "default",
      trimText = false,
      className,
      ...props
    },
    ref
  ) => (
    <UIBadge
      ref={ref}
      variant={appearance === "emphasized" ? "default" : VARIANTS[variant]}
      data-size={size}
      className={cn(
        appearance === "subdued" && "text-muted-foreground",
        trimText && "max-w-full truncate",
        className
      )}
      {...props}
    />
  )
)

Badge.displayName = "Badge"

export default Badge
