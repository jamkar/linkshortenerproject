----
description: Read this before working on UI components. It contains important rules and guidelines for using shadcn/ui in this project.
----


# UI Components — shadcn/ui

All UI elements in this project use [shadcn/ui](https://ui.shadcn.com). This is non-negotiable.

## Rules

- **Never create custom UI components.** If a component is needed, use the shadcn/ui equivalent.
- **Install components via CLI** before importing them:
  ```bash
  npx shadcn@latest add <component-name>
  ```
- **Import from `@/components/ui/`**, not from the shadcn registry directly.
  ```ts
  import { Button } from "@/components/ui/button";
  ```
- **Do not restyle or wrap shadcn components** with custom CSS classes unless strictly necessary for layout. Prefer the `className` prop with Tailwind utilities.
- **Use the `cn()` utility** from `@/lib/utils` to conditionally merge class names.

## Available Components

Check `components/ui/` for already-installed components before running the CLI. Do not re-add components that are already present.

## Theming

- Colors and design tokens are configured in `app/globals.css` via CSS variables.
- Do not hardcode color values — use the existing CSS variable tokens (e.g., `bg-primary`, `text-muted-foreground`).
