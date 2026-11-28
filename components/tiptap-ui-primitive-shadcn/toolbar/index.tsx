"use client"

import { forwardRef, useCallback, useEffect, useRef, useState } from "react"
import { Separator } from "@/components/tiptap-ui-primitive-shadcn/separator"
import { cn } from "@/lib/utils"

/* Tiptap's toolbar (keyboard navigation unchanged), styled with shadcn tokens. */
const TOOLBAR_VARIANTS = {
  fixed:
    "sticky top-0 z-50 w-full min-h-(--tt-toolbar-height) border-b bg-background px-2 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-[480px]:absolute max-[480px]:top-auto max-[480px]:h-[calc(var(--tt-toolbar-height)+var(--tt-safe-area-bottom,0px))] max-[480px]:justify-start max-[480px]:border-t max-[480px]:border-b-0 max-[480px]:pb-(--tt-safe-area-bottom)",
  floating:
    "rounded-xl border bg-popover p-0.5 text-popover-foreground shadow-md outline-none max-[480px]:w-full max-[480px]:rounded-none max-[480px]:border-0 max-[480px]:shadow-none",
} as const
import { useMenuNavigation } from "@/hooks/use-menu-navigation"
import { useComposedRef } from "@/hooks/use-composed-ref"

type BaseProps = React.HTMLAttributes<HTMLDivElement>

interface ToolbarProps extends BaseProps {
  variant?: "floating" | "fixed"
}

const FIELD_SELECTOR =
  'input, textarea, select, [contenteditable]:not([contenteditable="false"])'

const useToolbarNavigation = (
  toolbarRef: React.RefObject<HTMLDivElement | null>
) => {
  const [items, setItems] = useState<HTMLElement[]>([])
  const initialContainerTabIndexRef = useRef<number | null | undefined>(
    undefined
  )

  const collectItems = useCallback(() => {
    if (!toolbarRef.current) return []
    return Array.from(
      toolbarRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [role="button"]:not([disabled]), [tabindex="0"]:not([disabled])'
      )
      // Base UI places invisible focus guards (tabindex="0") beside an open
      // menu or popover trigger. They are not toolbar items: counting them
      // shifts the indexes, moves focus onto a guard and closes the menu.
    ).filter((item) => !item.hasAttribute("data-base-ui-focus-guard"))
  }, [toolbarRef])

  useEffect(() => {
    const toolbar = toolbarRef.current
    if (!toolbar) return

    if (initialContainerTabIndexRef.current === undefined) {
      initialContainerTabIndexRef.current =
        toolbar.hasAttribute("tabindex") && toolbar.tabIndex >= 0
          ? toolbar.tabIndex
          : null
    }

    const updateItems = () => setItems(collectItems())

    updateItems()
    const observer = new MutationObserver(updateItems)
    observer.observe(toolbar, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["disabled"],
    })

    return () => observer.disconnect()
  }, [collectItems, toolbarRef])

  const { selectedIndex, setSelectedIndex } = useMenuNavigation<HTMLElement>({
    containerRef: toolbarRef,
    items,
    orientation: "horizontal",
    onSelect: (el) => el.click(),
    autoSelectFirstItem: false,
    loopOnTab: false,
    // Enter acts on the focused item. Dropdown menu triggers open on keydown
    // and ignore click, and text fields handle Enter themselves.
    shouldSelectOnEnter: ({ target }) => {
      const element = target as HTMLElement
      const isTextField =
        element.matches(FIELD_SELECTOR) &&
        !element.matches('[type="checkbox"], [type="radio"]')

      return (
        items.includes(element) &&
        !isTextField &&
        !element.closest('[data-slot="tiptap-dropdown-menu-trigger"]')
      )
    },
  })

  useEffect(() => {
    const toolbar = toolbarRef.current
    if (!toolbar) return

    const handleFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement
      if (toolbar.contains(target)) {
        target.setAttribute("data-focus-visible", "true")
        const itemIndex = items.indexOf(target)
        if (itemIndex >= 0) setSelectedIndex(itemIndex)
      }
    }

    const handleBlur = (e: FocusEvent) => {
      const target = e.target as HTMLElement
      if (toolbar.contains(target)) target.removeAttribute("data-focus-visible")

      const nextTarget = e.relatedTarget
      const NodeConstructor = toolbar.ownerDocument.defaultView?.Node
      const leavesToolbar =
        !nextTarget ||
        !NodeConstructor ||
        !(nextTarget instanceof NodeConstructor) ||
        !toolbar.contains(nextTarget)

      if (leavesToolbar && initialContainerTabIndexRef.current != null) {
        queueMicrotask(() => {
          if (
            toolbar.isConnected &&
            !toolbar.contains(toolbar.ownerDocument.activeElement)
          ) {
            toolbar.tabIndex = initialContainerTabIndexRef.current!
            setSelectedIndex(-1)
          }
        })
      }
    }

    toolbar.addEventListener("focus", handleFocus, true)
    toolbar.addEventListener("blur", handleBlur, true)

    return () => {
      toolbar.removeEventListener("focus", handleFocus, true)
      toolbar.removeEventListener("blur", handleBlur, true)
    }
  }, [items, setSelectedIndex, toolbarRef])

  const lastSelectedIndexRef = useRef(selectedIndex)

  useEffect(() => {
    if (!items.length) return

    const toolbar = toolbarRef.current
    if (!toolbar) return

    // An item list refresh must not take focus from a field. Arrow keys change
    // the selected index, so they still move focus out of it.
    const { activeElement } = toolbar.ownerDocument
    const fieldKeepsFocus =
      lastSelectedIndexRef.current === selectedIndex &&
      activeElement?.matches(FIELD_SELECTOR)
    lastSelectedIndexRef.current = selectedIndex

    // A field that is an item can have a new index after the refresh.
    const fieldIndex = fieldKeepsFocus
      ? items.indexOf(activeElement as HTMLElement)
      : -1
    if (fieldIndex >= 0 && fieldIndex !== selectedIndex) {
      setSelectedIndex(fieldIndex)
      return
    }

    const initialContainerTabIndex = initialContainerTabIndexRef.current
    const currentIndex = selectedIndex ?? -1

    if (initialContainerTabIndex != null) {
      items.forEach((item) => {
        item.tabIndex = -1
      })

      if (currentIndex >= 0 && items[currentIndex]) {
        toolbar.tabIndex = -1
        if (toolbar.contains(activeElement) && !fieldKeepsFocus) {
          items[currentIndex].focus()
        }
      } else {
        toolbar.tabIndex = initialContainerTabIndex
      }
      return
    }

    const existingTabStop = items.findIndex((item) => item.tabIndex === 0)
    const activeIndex =
      currentIndex >= 0 && items[currentIndex]
        ? currentIndex
        : existingTabStop >= 0
          ? existingTabStop
          : 0

    items.forEach((item, index) => {
      item.tabIndex = index === activeIndex ? 0 : -1
    })

    // Only restore focus while it is inside the toolbar. The item list also
    // refreshes when focus legitimately lives elsewhere (e.g. a popover
    // opened from the toolbar autofocused its input), and stealing focus
    // back would dismiss such overlays.
    if (
      currentIndex >= 0 &&
      toolbar.contains(activeElement) &&
      !fieldKeepsFocus
    ) {
      items[activeIndex]?.focus()
    }
  }, [selectedIndex, items, setSelectedIndex, toolbarRef])
}

export const Toolbar = forwardRef<HTMLDivElement, ToolbarProps>(
  ({ children, className, variant = "fixed", ...props }, ref) => {
    const toolbarRef = useRef<HTMLDivElement>(null)
    const composedRef = useComposedRef(toolbarRef, ref)
    useToolbarNavigation(toolbarRef)

    return (
      <div
        ref={composedRef}
        role="toolbar"
        aria-label="toolbar"
        data-variant={variant}
        className={cn(
          "flex items-center gap-1",
          TOOLBAR_VARIANTS[variant],
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
Toolbar.displayName = "Toolbar"

export const ToolbarGroup = forwardRef<HTMLDivElement, BaseProps>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      role="group"
      className={cn(
        "flex shrink-0 items-center gap-0.5 empty:hidden",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
)
ToolbarGroup.displayName = "ToolbarGroup"

export const ToolbarSeparator = forwardRef<HTMLDivElement, BaseProps>(
  ({ ...props }, ref) => (
    <Separator ref={ref} orientation="vertical" decorative {...props} />
  )
)
ToolbarSeparator.displayName = "ToolbarSeparator"
