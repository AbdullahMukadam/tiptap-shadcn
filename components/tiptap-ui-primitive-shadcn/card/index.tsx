"use client"

import {
  Card as UICard,
  CardContent,
  CardFooter as UICardFooter,
  CardHeader as UICardHeader,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

/*
 * Tiptap's Card parts over shadcn's Card. Inside a popover the card drops its
 * own ring and background, since the popover already draws the surface.
 */

function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <UICard
      size="sm"
      className={cn(
        "gap-0 py-0 shadow-md",
        "in-data-[slot=popover-content]:bg-transparent in-data-[slot=popover-content]:shadow-none in-data-[slot=popover-content]:ring-0",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <UICardHeader className={cn("px-1.5 pt-1.5", className)} {...props} />
}

function CardBody({ className, ...props }: React.ComponentProps<"div">) {
  return <CardContent className={cn("p-1", className)} {...props} />
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <UICardFooter className={cn("p-1.5", className)} {...props} />
}

function CardItemGroup({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<"div"> & { orientation?: "horizontal" | "vertical" }) {
  return (
    <div
      data-orientation={orientation}
      className={cn(
        "flex gap-1",
        orientation === "horizontal" ? "flex-row items-center" : "flex-col",
        className
      )}
      {...props}
    />
  )
}

function CardGroupLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "px-2 pt-1.5 pb-1 text-xs font-medium text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Card, CardHeader, CardFooter, CardBody, CardItemGroup, CardGroupLabel }
