// registry/components/solid/index.ts
const baseDependency = ["solid-js", "tailwind-variants"];

export const registry = {
  // ──────────────────── FORMS ────────────────────
  button: {
    file: "forms/button/button.tsx",
    dependencies: baseDependency,
  },
  checkbox: {
    file: "forms/checkbox/checkbox.tsx",
    dependencies: baseDependency,
  },
  dropdown: {
    file: "forms/dropdown/dropdown.tsx",
    dependencies: baseDependency,
  },
  fieldset: {
    file: "forms/fieldset/fieldset.tsx",
    dependencies: baseDependency,
  },
  "file-input": {
    file: "forms/file-input/file-input.tsx",
    dependencies: baseDependency,
  },
  filter: {
    file: "forms/filter/filter.tsx",
    dependencies: baseDependency,
  },
  input: {
    file: "forms/input/input.tsx",
    dependencies: baseDependency,
  },
  label: {
    file: "forms/label/label.tsx",
    dependencies: baseDependency,
  },
  radio: {
    file: "forms/radio/radio.tsx",
    dependencies: baseDependency,
  },
  range: {
    file: "forms/range/range.tsx",
    dependencies: baseDependency,
  },
  rating: {
    file: "forms/rating/rating.tsx",
    dependencies: baseDependency,
  },
  select: {
    file: "forms/select/select.tsx",
    dependencies: baseDependency,
  },
  textarea: {
    file: "forms/textarea/textarea.tsx",
    dependencies: baseDependency,
  },
  toggle: {
    file: "forms/toggle/toggle.tsx",
    dependencies: baseDependency,
  },

  // ──────────────────── DATA DISPLAY ────────────────────
  accordion: {
    file: "data-display/accordion/accordion.tsx",
    dependencies: baseDependency,
  },
  avatar: {
    file: "data-display/avatar/avatar.tsx",
    dependencies: baseDependency,
  },
  badge: {
    file: "data-display/badge/badge.tsx",
    dependencies: baseDependency,
  },
  calendar: {
    file: "data-display/calendar/calendar.tsx",
    dependencies: [...baseDependency, "cally", "lucide-solid"],
  },
  card: {
    file: "data-display/card/card.tsx",
    dependencies: baseDependency,
  },
  carousel: {
    file: "data-display/carousel/carousel.tsx",
    dependencies: baseDependency,
  },
  chat: {
    file: "data-display/chat/chat.tsx",
    dependencies: baseDependency,
  },
  collapse: {
    file: "data-display/collapse/collapse.tsx",
    dependencies: baseDependency,
  },
  countdown: {
    file: "data-display/countdown/countdown.tsx",
    dependencies: baseDependency,
  },
  diff: {
    file: "data-display/diff/diff.tsx",
    dependencies: baseDependency,
  },
  kbd: {
    file: "data-display/kbd/kbd.tsx",
    dependencies: baseDependency,
  },
  list: {
    file: "data-display/list/list.tsx",
    dependencies: baseDependency,
  },
  mask: {
    file: "data-display/mask/mask.tsx",
    dependencies: baseDependency,
  },
  mockup: {
    file: "data-display/mockup/mockup.tsx",
    dependencies: baseDependency,
  },
  stat: {
    file: "data-display/stat/stat.tsx",
    dependencies: baseDependency,
  },
  table: {
    file: "data-display/table/table.tsx",
    dependencies: baseDependency,
  },
  timeline: {
    file: "data-display/timeline/timeline.tsx",
    dependencies: baseDependency,
  },

  // ──────────────────── FEEDBACK ────────────────────
  alert: {
    file: "feedback/alert/alert.tsx",
    dependencies: baseDependency,
  },
  loading: {
    file: "feedback/loading/loading.tsx",
    dependencies: baseDependency,
  },
  modal: {
    file: "feedback/modal/modal.tsx",
    dependencies: baseDependency,
  },
  progress: {
    file: "feedback/progress/progress.tsx",
    dependencies: baseDependency,
  },
  skeleton: {
    file: "feedback/skeleton/skeleton.tsx",
    dependencies: baseDependency,
  },
  status: {
    file: "feedback/status/status.tsx",
    dependencies: baseDependency,
  },
  toast: {
    file: "feedback/toast/toast.tsx",
    dependencies: [...baseDependency, "solid-sonner", "lucide-solid"],
  },
  tooltip: {
    file: "feedback/tooltip/tooltip.tsx",
    dependencies: baseDependency,
  },

  // ──────────────────── NAVIGATION ────────────────────
  breadcrumbs: {
    file: "navigation/breadcrumbs/breadcrumbs.tsx",
    dependencies: baseDependency,
  },
  dock: {
    file: "navigation/dock/dock.tsx",
    dependencies: baseDependency,
  },
  link: {
    file: "navigation/link/link.tsx",
    dependencies: baseDependency,
  },
  menu: {
    file: "navigation/menu/menu.tsx",
    dependencies: baseDependency,
  },
  navbar: {
    file: "navigation/navbar/navbar.tsx",
    dependencies: baseDependency,
  },
  pagination: {
    file: "navigation/pagination/pagination.tsx",
    dependencies: baseDependency,
  },
  steps: {
    file: "navigation/steps/steps.tsx",
    dependencies: baseDependency,
  },
  tabs: {
    file: "navigation/tabs/tabs.tsx",
    dependencies: baseDependency,
  },

  // ──────────────────── LAYOUT ────────────────────
  divider: {
    file: "layout/divider/divider.tsx",
    dependencies: baseDependency,
  },
  drawer: {
    file: "layout/drawer/drawer.tsx",
    dependencies: baseDependency,
  },
  footer: {
    file: "layout/footer/footer.tsx",
    dependencies: baseDependency,
  },
  hero: {
    file: "layout/hero/hero.tsx",
    dependencies: baseDependency,
  },
  indicator: {
    file: "layout/indicator/indicator.tsx",
    dependencies: baseDependency,
  },
  join: {
    file: "layout/join/join.tsx",
    dependencies: baseDependency,
  },
  stack: {
    file: "layout/stack/stack.tsx",
    dependencies: baseDependency,
  },

  // ──────────────────── EFFECTS ────────────────────
  "hover-3d": {
    file: "effects/hover-3d/hover-3d.tsx",
    dependencies: baseDependency,
  },
  "hover-gallery": {
    file: "effects/hover-gallery/hover-gallery.tsx",
    dependencies: baseDependency,
  },
  "speed-dial": {
    file: "effects/speed-dial/speed-dial.tsx",
    dependencies: baseDependency,
  },
  swap: {
    file: "effects/swap/swap.tsx",
    dependencies: baseDependency,
  },
  "text-rotate": {
    file: "effects/text-rotate/text-rotate.tsx",
    dependencies: baseDependency,
  },
  "theme-controller": {
    file: "effects/theme-controller/theme-controller.tsx",
    dependencies: [...baseDependency, "lucide-solid"],
    // Other jsx-daisyui components this one imports.
    registryDependencies: ["swap"],
  },
};
