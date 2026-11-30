# GoatUI component API conventions

These conventions apply to every component in `@goatui/react`. Migration of existing GoatUI catalog components into the package follows them.

## Naming and structure

- One component per file in `src/components/`, kebab-case file name (`button.tsx`), PascalCase export (`Button`).
- Composed families export a root plus section parts (`Card`, `CardHeader`, `CardContent`, ...).
- Public surface is exported from `src/index.ts` only; internals are never exported.

## Props

- Every component interface extends the native HTML attributes of its underlying element (`React.ButtonHTMLAttributes<HTMLButtonElement>`, etc.).
- No `any`. Variants are string-literal unions produced by `cva` (`VariantProps<typeof buttonVariants>`), never `variant?: string`.
- Refs forward to the underlying element with `React.forwardRef` (works on React 18.3+ and 19).
- Every component accepts `className` and merges it last through `cn()`, so consumer overrides always win.
- `asChild` (Radix `Slot`) is the composition escape hatch where it makes sense (Button, later link-like primitives).
- State props use plain booleans with clear names (`loading`, `hasError`), never style strings.

## Styling

- Styling is Tailwind classes resolved against GoatUI tokens only. Hardcoded palette colors (`bg-blue-600`, `text-slate-500`, hex values) are not allowed; use `bg-primary`, `text-muted-foreground`, `border-input`, `ring-ring`, etc.
- The one allowed exception is the fixed brand gradient tones, and effects such as the glass variant's white overlays.
- Theme switching is token-driven: components never branch on the theme in JS.
- Variants use `class-variance-authority` with explicit `defaultVariants`.

## Theming

- Tokens are `--goat-*` custom properties in `src/styles/tokens.css`; each of the eight themes is a single class (`theme-<name>`) overriding the tokens.
- `GoatProvider` owns theme state and document classes; components stay theme-agnostic.
- Light/dark classification lives in `themeMode()`; `dark:` utilities respond to the `.dark` class via the shared custom variant.

## Accessibility

- Interactive primitives come from Radix where one exists (Checkbox today; Dialog, Popover, Tooltip, Switch as they migrate).
- Visible focus rings: `focus-visible:ring-2 focus-visible:ring-ring` on every interactive element.
- State is exposed to assistive tech (`aria-invalid` on error inputs, `aria-busy` on loading buttons), not only visually.
- Decorative icons are `aria-hidden`.

## Quality gates

Each component lands with:

1. Strict `tsc --noEmit` passing.
2. Vitest + Testing Library tests for rendering, variant classes, state props, ref forwarding and user interaction.
3. Compiled `dist/styles.css` containing its utilities (verified by the build's content scan over `src/`).
4. No imports from `next/*` or app aliases (`@/`), only relative imports inside the package.
