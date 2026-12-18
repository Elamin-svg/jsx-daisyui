# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.3.0] - 2026-12-18

### Added

- SolidJS versions of all 60 components, with unit and end-to-end tests
- The CLI detects whether a project uses React or SolidJS (Next.js, Vite, React Router, Remix, SolidStart, Astro) and adds the matching component; `--framework=react|solid` chooses when a project uses both
- The CLI places components next to the folder the `@/*` or `~/*` import alias points at
- SolidJS docs at `/docs/solid/<component>`, with SolidJS code for every example
- React or SolidJS can be chosen in the docs sidebar and mobile menu
- Sitemap, robots.txt and Vercel Analytics
- Home page FAQ and structured data

### Changed

- Each docs page has its own title, description and canonical URL
- Block pages and the site copy lead with daisyUI blocks and components
- Blocks come first in the navbar
- The registry API answers `?framework=solid` with the SolidJS component; without it, it answers as before

## [2.2.0] - 2026-12-17

### Added

- Block previews have a desktop, tablet and mobile width switch, and the block's breakpoints follow the chosen width
- The theme picker shows the active theme's name and color preview

### Changed

- Home page hero is left-aligned on phones, with full-width buttons and a smaller headline
- Desktop block previews render in the page; only the tablet and mobile widths load the block in an iframe

### Fixed

- The preview header no longer wraps on small screens
- The navbar logo sits next to the wordmark on phones
- The navbar and mobile drawer theme pickers stay in sync

## [2.1.0] - 2026-12-17

### Added

- Theme picker on the website: choose any of the 35 daisyUI themes, with a color preview for each
- Landing page sections for blocks, features and a closing call to action

### Changed

- Landing page hero: centered layout with the daisyUI and React logos in the headline
- Navbar: links in the middle with icons, an underline for the current page and a hover state; tighter wordmark next to the logo

### Fixed

- Code previews use syntax colors that match the active theme instead of only light or dark

## [1.2.0] - 2026-12-17

### Added

- Blocks page on the website: 66 ready-made page sections in 13 categories, built from jsx-daisyui components, with code you can copy
- `--overwrite` flag for `jsx-daisyui add` to replace a component that is already installed
- Components that import other jsx-daisyui components install them too (for example `theme-controller` adds `swap`)

### Changed

- `jsx-daisyui add` skips components that already exist instead of overwriting them
- Client components get `"use client"` in Next.js projects when their source lacks it
- daisyUI 5.8.3

### Fixed

- `calendar` now installs `react-day-picker`, and `theme-controller` installs `lucide-react`

## [1.1.0] - 2026-10-11

### Changed

- Upgraded to daisyUI 5 and widened the compatible daisyUI range
- Removed the custom themes and clarified theme usage in the documentation

### Added

- Code of conduct, contributing guidelines and issue templates

### Fixed

- GitHub links

## [1.0.2] - 2026-05-19

### Fixed

- Documentation, navbar and speed dial
- GitHub link

## [1.0.1] - 2026-05-17

### Fixed

- Component structure and a broken GitHub link
- Loading component layout and extra padding
- Documentation

## [1.0.0] - 2026-05-17

### Added

- Initial release of `jsx-daisyui`
- 60 components across 6 categories: Forms, Data Display, Navigation, Feedback, Layout, Effects
- CLI command `npx jsx-daisyui add <component>` to copy components into your project
- Full TypeScript support with type definitions
- Compatible with daisyUI v5 and Tailwind CSS v4
- React 18+ support

[2.3.0]: https://github.com/Elamin-svg/jsx-daisyui/compare/2.2.0...2.3.0
[2.2.0]: https://github.com/Elamin-svg/jsx-daisyui/compare/2.1.0...2.2.0
[2.1.0]: https://github.com/Elamin-svg/jsx-daisyui/compare/1.2.0...2.1.0
[1.2.0]: https://github.com/Elamin-svg/jsx-daisyui/compare/1.1.0...1.2.0
[1.1.0]: https://github.com/Elamin-svg/jsx-daisyui/compare/v1.0.2...1.1.0
[1.0.2]: https://github.com/Elamin-svg/jsx-daisyui/compare/v.1.0.1...v1.0.2
[1.0.1]: https://github.com/Elamin-svg/jsx-daisyui/compare/v.1.0.0...v.1.0.1
[1.0.0]: https://github.com/Elamin-svg/jsx-daisyui/releases/tag/v.1.0.0
