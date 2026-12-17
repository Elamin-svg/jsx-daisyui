# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - Unreleased

### Added

- `--overwrite` flag for `jsx-daisyui add` to replace a component that is already installed
- Components that import other jsx-daisyui components install them too (for example `theme-controller` adds `swap`)

### Changed

- `jsx-daisyui add` skips components that already exist instead of overwriting them
- Client components get `"use client"` in Next.js projects when their source lacks it

### Fixed

- `calendar` now installs `react-day-picker`, and `theme-controller` installs `lucide-react`

## [1.0.0] - 2026-05-17

### Added

- Initial release of `jsx-daisyui`
- 60 components across 6 categories: Forms, Data Display, Navigation, Feedback, Layout, Effects
- CLI command `npx jsx-daisyui add <component>` to copy components into your project
- Full TypeScript support with type definitions
- Compatible with daisyUI v5 and Tailwind CSS v4
- React 18+ support
