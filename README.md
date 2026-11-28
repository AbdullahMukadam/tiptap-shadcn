# tiptap-shadcn

[Tiptap's Simple Editor](https://tiptap.dev/docs/ui-components/templates/simple-editor), rebuilt on **shadcn/ui** components and theme tokens. It follows whatever shadcn theme your app uses, in light and dark mode, and installs with one command:

```bash
npx shadcn@latest add https://tiptap-shadcn.abdullahmukadam21.workers.dev/r/simple-editor.json
```

Then open `/editor`. **Live demo:** https://tiptap-shadcn.abdullahmukadam21.workers.dev

> Requires a shadcn project using a **Base UI** style (`base-nova`, `base-*`). Radix-based styles aren't supported yet.

## Why

The stock template is great, but in a shadcn app it brings its own design system:

- **Ignores your theme.** Its 29 SCSS files use their own `--tt-*` palette and none of shadcn's tokens.
- **Restyles your whole app.** It styles `body`, `html` and `*` globally (Inter font, white background, scrollbars) and loads fonts from Google.
- **Two dark-mode systems.** Its toggle flips `.dark` by hand and ignores `next-themes`.
- **Duplicate components.** It ships its own button, dropdown, popover and tooltip on Radix, next to shadcn's.
- **Needs Sass**, and assumes it owns the whole viewport.

This version keeps Tiptap's editor logic and replaces how it looks:

| | Stock template | This repo |
|---|---|---|
| Colors, radius, fonts | `--tt-*` palette | shadcn tokens only |
| Global styles | `body`, `html`, `*` | none, scoped to the editor |
| UI primitives | own Radix-based set | your shadcn components |
| Dark mode | own toggle | `next-themes` |
| Styling | 29 SCSS files, needs `sass` | plain CSS and Tailwind |
| Layout | fills the viewport | fills its parent |

## Bugs fixed along the way

- **Task-list checkboxes were invisible.** The template hides the `<input>` and draws a `<span>` next to it, which current `@tiptap/extension-list` no longer renders. The checkbox is now the real input, drawn like shadcn's Checkbox.
- **Menus closed instantly on Base UI.** Base UI adds focus-guard elements beside open menus, and the toolbar's keyboard navigation focused them. The toolbar now skips them.
- **Image upload drag-over** used a hardcoded blue. It now uses `--primary`.

## Run it locally

```bash
npm install
npm run dev
```

- `/shadcn`: this version
- `/simple`: Tiptap's stock template, unchanged, for comparison

## Project layout

| Path | What it is |
|---|---|
| `components/tiptap-ui-primitive-shadcn/` | Tiptap's primitive API (Button, Toolbar, DropdownMenu…) rendered with shadcn components |
| `components/tiptap-ui-shadcn/` | Tiptap's UI components, pointed at those primitives |
| `components/tiptap-templates/simple-shadcn/` | The editor, `editor.css` and the theme toggle |
| `components/tiptap-*/` (no suffix) | The stock template, kept for comparison |
| `scripts/generate-registry.mjs` | Builds `registry.json` by following the editor's imports |

## Build the registry

```bash
npm run registry:build   # writes registry.json and public/r/*.json
npm run deploy           # builds the static site and deploys it to Cloudflare
```

The site is a static export (`output: "export"`) served by a Cloudflare Worker with static assets (`wrangler.jsonc`), so the registry is plain files under `/r/`. For a custom domain, set `REGISTRY_URL` when building.

## Credits

Built on [Tiptap](https://tiptap.dev)'s MIT-licensed Simple Editor template and UI components, © Tiptap GmbH. See [LICENSE](./LICENSE).
