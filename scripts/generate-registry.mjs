// Writes registry.json for the shadcn Simple Editor.
//
// It follows every import from the editor's entry file, so the registry item
// always ships exactly the files the editor uses. shadcn's own components
// (components/ui/*, lib/utils) become registryDependencies instead of files,
// so `shadcn add` installs them in the user's style. Run `npm run registry:build`.

import { readFileSync, statSync, writeFileSync } from "node:fs"
import { dirname, join, normalize } from "node:path"

const ENTRY = "components/tiptap-templates/simple-shadcn/simple-editor.tsx"
const DEMO_PAGE = {
  path: "registry/editor-page.tsx",
  target: "app/editor/page.tsx",
}

const pkg = JSON.parse(readFileSync("package.json", "utf8"))
const versionOf = (name) => {
  const version = pkg.dependencies?.[name] ?? pkg.devDependencies?.[name]
  if (!version) throw new Error(`${name} is imported but not in package.json`)
  return `${name}@${version}`
}

// Provided by shadcn itself in every project, never shipped as files.
const isShadcnProvided = (file) =>
  file.startsWith("components/ui/") || file === "lib/utils.ts"

// Packages a shadcn (Base UI) project already has.
const PROVIDED_PACKAGES = new Set([
  "react",
  "react-dom",
  "next",
  "@base-ui/react",
  "class-variance-authority",
  "clsx",
  "cn",
  "lucide-react",
])

const IMPORT_RE = /(?:from|import)\s+["']([^"']+)["']/g

function resolve(spec, from) {
  let base
  if (spec.startsWith("@/")) base = spec.slice(2)
  else if (spec.startsWith(".")) base = normalize(join(dirname(from), spec))
  else return null
  for (const candidate of [
    base,
    `${base}.tsx`,
    `${base}.ts`,
    `${base}/index.tsx`,
    `${base}/index.ts`,
  ]) {
    if (statSync(candidate, { throwIfNoEntry: false })?.isFile())
      return candidate
  }
  throw new Error(`Cannot resolve "${spec}" from ${from}`)
}

const packageName = (spec) =>
  spec.startsWith("@")
    ? spec.split("/").slice(0, 2).join("/")
    : spec.split("/")[0]

const files = new Set()
const shadcnComponents = new Set()
const packages = new Set()
const queue = [ENTRY]

while (queue.length) {
  const file = queue.pop()
  if (files.has(file)) continue
  if (isShadcnProvided(file)) {
    if (file.startsWith("components/ui/")) {
      shadcnComponents.add(file.replace(/^components\/ui\/|\.tsx?$/g, ""))
    }
    continue
  }
  files.add(file)
  if (!/\.(ts|tsx)$/.test(file)) continue

  for (const [, spec] of readFileSync(file, "utf8").matchAll(IMPORT_RE)) {
    const resolved = resolve(spec, file)
    if (resolved) queue.push(resolved)
    else packages.add(packageName(spec))
  }
}

// next-themes is used through the app's ThemeProvider; the toggle needs it.
packages.add("next-themes")

const dependencies = [...packages]
  .filter((name) => !PROVIDED_PACKAGES.has(name))
  .sort()
  .map(versionOf)

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "tiptap-shadcn",
  // The deployed site. Override with REGISTRY_URL for a custom domain.
  homepage: process.env.REGISTRY_URL ?? "https://tiptap-shadcn.abdullahmukadam21.workers.dev",
  items: [
    {
      name: "simple-editor",
      type: "registry:block",
      title: "Simple Editor (shadcn)",
      description:
        "Tiptap's Simple Editor built on shadcn components and theme tokens. Follows any shadcn theme in light and dark mode, with no Sass and no global styles.",
      dependencies,
      devDependencies: ["@types/lodash.throttle"].map(versionOf),
      registryDependencies: [...shadcnComponents].sort(),
      files: [
        ...[...files].sort().map((path) => ({
          path,
          type: "registry:file",
          target: path,
        })),
        { ...DEMO_PAGE, type: "registry:page" },
      ],
      docs: 'Requires a shadcn project using a Base UI style (base-nova, base-*). Open /editor to see it. Wrap your app in next-themes\' ThemeProvider (attribute="class") for the theme toggle.',
    },
  ],
}

writeFileSync("registry.json", `${JSON.stringify(registry, null, 2)}\n`)
console.log(
  `registry.json: ${files.size} files, ${dependencies.length} packages, ${shadcnComponents.size} shadcn components`
)
