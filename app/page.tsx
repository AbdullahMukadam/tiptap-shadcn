import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { InstallCommand } from "./install-command"

const REPO = "https://github.com/AbdullahMukadam/tiptap-shadcn"

export default function Page() {
  return (
    <main className="mx-auto flex min-h-svh max-w-2xl flex-col justify-center gap-8 px-6 py-16">
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold tracking-tight">tiptap-shadcn</h1>
        <p className="text-lg text-muted-foreground">
          Tiptap&apos;s Simple Editor, rebuilt on shadcn/ui components and theme
          tokens. It follows your shadcn theme in light and dark mode, with no
          Sass and no global styles.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <InstallCommand />
        <p className="text-sm text-muted-foreground">
          For shadcn projects using a Base UI style (base-nova, base-*). Then
          open <code className="font-mono">/editor</code>.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Link href="/shadcn" className={buttonVariants()}>
          Try the shadcn version
        </Link>
        <Link href="/simple" className={buttonVariants({ variant: "outline" })}>
          Compare with the stock template
        </Link>
        <a href={REPO} className={buttonVariants({ variant: "ghost" })}>
          GitHub
        </a>
      </div>

      <p className="text-sm text-muted-foreground">
        Built on{" "}
        <a href="https://tiptap.dev" className="underline underline-offset-4">
          Tiptap
        </a>
        &apos;s MIT-licensed Simple Editor template.
      </p>
    </main>
  )
}
