# Come Nuova Design System

A React + TypeScript component library that encodes the **Come Nuova** brand
identity (guidelines v1.1, May 2024) as design tokens and ready-to-use UI
components. Built with Vite and documented in Storybook.

## Brand foundations

| Token | Value | Notes |
|---|---|---|
| Primary | `#24465C` | "petrol dark blue" — Pantone 654 C |
| Secondary | `#E86664` | light red, used for highlights — Pantone 178 C |
| Background | `#E4E2DB` | "concrete grey" — Pantone Warm Gray 1 C |
| Typeface | **Adelle** (slab serif) | Title = Bold · Subtitle = Regular · Body = Light |

> **Typography note.** Adelle is a commercial typeface and is **not** bundled.
> The library ships [Roboto Slab](https://fonts.google.com/specimen/Roboto+Slab)
> (a free slab serif) as the rendering fallback so previews are on-brand out of
> the box. When you license Adelle, add its web fonts and they take precedence
> automatically — the font stack already lists `"Adelle"` first.
>
> Per the guidelines, prefer **lowercase initial letters** in titles to echo the
> logo.

## Install

```bash
npm install
```

## Develop

```bash
npm run storybook   # interactive component explorer at :6006
npm run build       # produces dist/ (JS + CSS + .d.ts types)
npm run typecheck
```

## Usage

```tsx
import { Button, Card, Logo } from "@comenuova/design-system";
import "@comenuova/design-system/styles.css"; // tokens + component styles + fonts

export function Example() {
  return (
    <Card>
      <Logo height={40} />
      <Button variant="primary">get started</Button>
    </Card>
  );
}
```

To use only the raw design tokens (CSS custom properties):

```css
@import "@comenuova/design-system/tokens.css";
```

## Components

- **Brand** — `Logo` (wordmark + `cn` monogram, any brand color)
- **Foundations** — `Heading`, `Text`, design tokens
- **Components** — `Button`, `Card`, `Input`, `Badge`, `Alert`, `Tabs`, `Table`, `Modal`
- **Layout** — `Header`, `Footer`

The logo art is the brand's official vector mark, extracted from the
`.ai` source files and recolored at runtime via `currentColor`.

## Syncing to claude.ai/design

This repo is structured as a standard Vite + Storybook component library, so it
can be imported into Claude Design with `/design-sync` — every design the agent
produces will then be built from these real components.
