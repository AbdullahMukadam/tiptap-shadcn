"use client"

import { forwardRef, useMemo } from "react"

import { Button as UIButton } from "@/components/ui/button"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { CheckIcon } from "@/components/tiptap-icons/check-icon"
import { parseShortcutKeys } from "@/lib/tiptap-utils"
import { cn } from "@/lib/utils"

/* Same public API as Tiptap's Button, rendered with shadcn's Button. */

export type ButtonStyle =
  | "default"
  | "ghost"
  | "outline"
  | "primary"
  | "secondary"
  | "tertiary"
  | "subtle"
export type ButtonVariant = ButtonStyle | "check"
export type ButtonSize = "small" | "compact" | "default" | "large"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  showTooltip?: boolean
  tooltip?: React.ReactNode
  shortcutKeys?: string
  variant?: ButtonVariant
  size?: ButtonSize
}

const VARIANTS: Record<
  ButtonStyle,
  "default" | "outline" | "secondary" | "ghost"
> = {
  default: "secondary",
  subtle: "secondary",
  ghost: "ghost",
  tertiary: "ghost",
  outline: "outline",
  primary: "default",
  secondary: "secondary",
}

const SIZES: Record<ButtonSize, "sm" | "default" | "lg"> = {
  small: "sm",
  compact: "sm",
  default: "default",
  large: "lg",
}

export const ShortcutDisplay = ({ shortcuts }: { shortcuts: string[] }) => {
  if (shortcuts.length === 0) return null
  return (
    <KbdGroup>
      {shortcuts.map((key, index) => (
        <Kbd key={index}>{key}</Kbd>
      ))}
    </KbdGroup>
  )
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      children,
      tooltip,
      showTooltip = true,
      shortcutKeys,
      variant,
      size,
      role,
      "aria-checked": ariaChecked,
      ...props
    },
    ref
  ) => {
    const isCheck = variant === "check"
    const style: ButtonStyle = isCheck ? "ghost" : (variant ?? "ghost")
    const buttonSize: ButtonSize = isCheck
      ? (size ?? "small")
      : (size ?? "default")
    const shortcuts = useMemo(
      () => parseShortcutKeys({ shortcutKeys }),
      [shortcutKeys]
    )

    const button = (
      <UIButton
        ref={ref}
        // `tiptap-button` stays as a hook for Tiptap's feature styles.
        className={cn(
          "tiptap-button min-w-8 px-2",
          // Active marks and nodes (bold, H1, …) use the theme's primary color.
          "data-[active-state=on]:bg-primary/10 data-[active-state=on]:text-primary",
          // Keyboard highlight inside Tiptap's own menus.
          "data-[highlighted=true]:bg-muted",
          // Small chevron next to dropdown triggers.
          "[&_.tiptap-button-dropdown-small]:size-3",
          isCheck && "w-full justify-start",
          className
        )}
        variant={VARIANTS[style]}
        size={SIZES[buttonSize]}
        data-style={style}
        data-size={buttonSize}
        data-variant={isCheck ? "check" : undefined}
        role={isCheck ? (role ?? "checkbox") : role}
        aria-checked={isCheck ? (ariaChecked ?? false) : ariaChecked}
        {...props}
      >
        {children}
        {isCheck && (
          <span
            aria-hidden="true"
            className="ml-auto opacity-0 group-aria-checked/button:opacity-100"
          >
            <CheckIcon />
          </span>
        )}
      </UIButton>
    )

    if (!tooltip || !showTooltip) return button

    return (
      <Tooltip>
        <TooltipTrigger delay={200} render={button} />
        <TooltipContent>
          {tooltip}
          <ShortcutDisplay shortcuts={shortcuts} />
        </TooltipContent>
      </Tooltip>
    )
  }
)

Button.displayName = "Button"

export default Button
