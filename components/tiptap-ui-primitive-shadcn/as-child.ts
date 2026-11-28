import { isValidElement, type ReactElement, type ReactNode } from "react"

/**
 * Tiptap's UI was written against Radix (`asChild`). shadcn's Base UI
 * components use `render` instead. This turns one into the other so the
 * Tiptap UI components work unchanged.
 */
export function asChildToRender(
  asChild: boolean | undefined,
  children: ReactNode
): { render?: ReactElement; children?: ReactNode } {
  if (asChild && isValidElement(children)) {
    return { render: children as ReactElement }
  }
  return { children }
}
