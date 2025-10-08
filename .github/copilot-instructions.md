# Copilot Instructions for steik25

## Project Overview
This is a Next.js 15.5.4 application using the App Router, React 19, TypeScript, and Tailwind CSS v4. The project uses Turbopack for faster builds and hot module replacement.

## Architecture
- **Framework**: Next.js 15 App Router (all routes in `src/app/`)
- **Styling**: Tailwind CSS v4 with custom CSS variables via `@theme inline` in `globals.css`
- **Fonts**: Geist Sans and Geist Mono loaded via `next/font/google` in `layout.tsx`
- **TypeScript**: Path aliases configured with `@/*` mapping to `./src/*`

## Key Files
- `src/app/page.tsx` - Homepage component
- `src/app/layout.tsx` - Root layout with font configuration and metadata
- `src/app/globals.css` - Global styles with Tailwind v4 import and CSS custom properties

## Development Workflow

### Running the App
```bash
npm run dev      # Start dev server with Turbopack (default port 3000)
npm run build    # Production build with Turbopack
npm start        # Run production server
npm run lint     # Run ESLint
```

### Build System
- **Turbopack** is enabled by default for both dev and build commands
- Dev server runs on `http://localhost:3000`

## Project-Specific Conventions

### Styling Patterns
- Uses Tailwind CSS v4 with `@import "tailwindcss"` (not v3's @tailwind directives)
- Custom theme tokens defined via `@theme inline` in `globals.css`
- CSS variables for theming: `--background`, `--foreground` with dark mode support
- Font variables injected via className on `<body>`: `${geistSans.variable} ${geistMono.variable}`

### Component Structure
- Server Components by default (no "use client" directive unless needed)
- Metadata exported from pages/layouts for SEO
- Images use `next/image` with explicit width/height

### TypeScript Configuration
- Strict mode enabled
- Target ES2017
- Module resolution: "bundler" (Next.js 15+ default)
- Path alias: `@/*` for imports from `src/`

## ESLint Configuration
- Uses flat config format (`eslint.config.mjs`)
- Extends `next/core-web-vitals` and `next/typescript`
- Ignores: `node_modules/`, `.next/`, `out/`, `build/`, `next-env.d.ts`

## CSS Theming
Color scheme responds to system preferences via `prefers-color-scheme: dark`. Reference theme colors using Tailwind utilities:
- `bg-background` / `text-foreground` (mapped from CSS variables)
- `dark:` prefix for dark mode overrides

## Important Notes
- This project uses **React 19** - be aware of API changes from React 18
- **Tailwind CSS v4** uses a different import strategy than v3
- PostCSS configured with `@tailwindcss/postcss` plugin
- No additional directories beyond `src/app/` currently - project is in initial state
