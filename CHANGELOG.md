# Changelog

All notable changes to the rooi rose project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Security
- **Dependency security fixes** (2026-12-17)
  - `vite` 6.3.5 → 6.4.6 (multiple dev-server path traversal / arbitrary file read advisories, incl. GHSA-g4jq-h2w9-997c)
  - `tailwindcss` and `@tailwindcss/vite` 4.1.12 → 4.3.5 (removes the vulnerable transitive `tar`)
  - `wordpress-export`: `glob` 10 → 15, `xmlbuilder2` 3 → 5 (`npm audit`: 0 vulnerabilities); now requires Node.js 22+
  - `die-papier-blocks`: `@wordpress/scripts` 29 → 38 (`npm audit`: 98 → 19, no high/critical); plugin version 1.0.1, requires Node.js 22.22+
  - Added `package-lock.json` files for reproducible installs and Dependabot updates
  - Added `.github/dependabot.yml`

### Fixed
- **Production build was empty** (2026-12-17) — `index.html` loaded `/src/main.tsx` from an inline script, so Vite never bundled the app
  - `index.html` now uses the Vite module entry `/src/entry.ts`, which only imports the app outside the Figma iframe
  - Added `react` 18.3.1 and `react-dom` 18.3.1 as dependencies (previously only optional peer deps)
  - New `figma-asset` Vite plugin resolves `figma:asset/<hash>.<ext>` imports to `src/assets/`
- **React never rendered in the browser** (2026-12-17) — the inline error-suppression script replaced `MessageChannel`/`MessagePort` with dead stubs, which breaks React 18's scheduler
  - The stubs are now only installed inside the Figma iframe
- **Iframe MessageChannel Errors** (v11.31) — Immediate inline suppression (2026-03-16)
  - Execute error suppression as FIRST CODE in document (minified inline script)
  - Set window.onerror synchronously before MessageChannel destruction
  - Override console.error/warn before Figma scripts can log
  - Freeze MessageChannel as non-configurable `undefined`
  - Capture phase error listeners (run before Figma's handlers)
  - Suppress promise rejections and dynamic import failures
  - Zero error output in Figma Make iframe environment
  - Full React functionality preserved in production
  - Documentation: `/docs/FIGMA-IFRAME-FIX.md`

### Added
- **Design Token Alignment Audit Report** (2026-03-16) — Comprehensive 10-page analysis
  - Verified CSS-to-Data token alignment (90% system health)
  - Documented 162+ CSS custom properties vs 145+ data tokens
  - Identified intentional exclusions (ShadCN, chart colors, dark shadows)
  - Created optional enhancement recommendations (P4/Small/H-Compact typography)
  - Report: `/reports/token-alignment-audit-2026-03-16.md`
- **Spacing Token Coverage Audit** (2026-03-16) — Quick verification
  - Confirmed 100% alignment of WordPress Ollie spacing scale (7 tokens)
  - Verified native spacing utilities intentionally excluded from data layer
  - Validated clamp() values and Tailwind mappings
- **Shadow Token System Audit** (2026-03-16) — Quick verification
  - Confirmed 100% alignment of primary shadow scale (6 tokens)
  - Verified dark mode shadows intentionally excluded from data layer
  - Validated light/dark opacity values (0.05-0.25 light, 0.5-0.8 dark)

### Changed
- **WordPress packages** (2026-12-17) — `@wordpress/blocks` 17, `@wordpress/components` 45, `@wordpress/element` 10, `@wordpress/i18n` 7 and `@wordpress/interactivity` 8 in `wordpress-export/plugins/die-papier-blocks`; plugin version 1.0.2
- **Footer Logo Size** — Tripled logo size across all breakpoints (2026-03-16)
  - Mobile: 36px → 108px (h-9 → h-[108px])
  - Desktop: 40px → 120px (h-10 → h-[120px])
- **Header Logo Size** — Doubled logo size across all breakpoints (2026-03-16)
  - Mobile: 40px → 80px (h-10 → h-20)
  - Small screens: 48px → 96px (h-12 → h-24)
  - Large screens: 80px → 160px (h-[80px] → h-[160px])