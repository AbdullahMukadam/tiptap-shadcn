"use client"

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent as UIDropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem as UIDropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger as UIDropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { asChildToRender } from "@/components/tiptap-ui-primitive-shadcn/as-child"
import { cn } from "@/lib/utils"

/* Tiptap's dropdown API (Radix-style asChild) over shadcn's Base UI menu. */

function DropdownMenuTrigger({
  asChild,
  children,
  ...props
}: React.ComponentProps<typeof UIDropdownMenuTrigger> & { asChild?: boolean }) {
  return (
    <UIDropdownMenuTrigger {...props} {...asChildToRender(asChild, children)} />
  )
}

function DropdownMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof UIDropdownMenuContent>) {
  return (
    <UIDropdownMenuContent
      // Tiptap keeps focus in the editor when the menu closes.
      finalFocus={false}
      className={cn("w-auto", className)}
      {...props}
    />
  )
}

function DropdownMenuItem({
  asChild,
  children,
  className,
  ...props
}: React.ComponentProps<typeof UIDropdownMenuItem> & { asChild?: boolean }) {
  return (
    <UIDropdownMenuItem
      className={cn(asChild && "h-auto w-full justify-start", className)}
      {...props}
      {...asChildToRender(asChild, children)}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
}
