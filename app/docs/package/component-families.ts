import type { ComponentDoc } from "./components-data";

/** Sidebar order. A family with no docs is skipped. */
export const FAMILY_ORDER = [
  "Buttons",
  "Form controls",
  "Checkboxes and switches",
  "Selection and pickers",
  "Overlays",
  "Navigation",
  "Data display",
  "Charts",
  "Lists and timelines",
  "Feedback",
  "Marketing",
  "Other",
] as const;

export type ComponentFamily = (typeof FAMILY_ORDER)[number];

/**
 * Family per docs slug. When a worker adds docs, add the slug here too: the exports test
 * fails for any slug that is missing, so a component never lands in "Other" by accident.
 */
export const SLUG_FAMILY: Record<string, ComponentFamily> = {
  // Buttons
  button: "Buttons", "split-button": "Buttons", "slide-to-confirm": "Buttons",
  // Form controls
  input: "Form controls", textarea: "Form controls", label: "Form controls", field: "Form controls", select: "Form controls",
  "radio-group": "Form controls", "chip-input": "Form controls", "mention-textarea": "Form controls", "smart-date-input": "Form controls",
  "newsletter-form": "Form controls", "stop-slider": "Form controls", "segmented-control": "Form controls",
  // Checkboxes and switches
  checkbox: "Checkboxes and switches", switch: "Checkboxes and switches", toggle: "Checkboxes and switches", "spring-switch": "Checkboxes and switches",
  "drawn-checkbox": "Checkboxes and switches", "checkbox-card": "Checkboxes and switches", "chip-check-group": "Checkboxes and switches",
  "check-list": "Checkboxes and switches", "checkbox-matrix": "Checkboxes and switches", "checkbox-option-group": "Checkboxes and switches",
  "scroll-to-agree": "Checkboxes and switches", "swipe-check-row": "Checkboxes and switches", "dot-matrix-checkbox": "Checkboxes and switches",
  "switch-field": "Checkboxes and switches", "toggle-group": "Checkboxes and switches", "checkbox-tree": "Checkboxes and switches",
  // Selection and pickers
  combobox: "Selection and pickers", "multi-combobox": "Selection and pickers", "search-select": "Selection and pickers",
  "stepper-select": "Selection and pickers", "wheel-select": "Selection and pickers", "card-carousel-select": "Selection and pickers",
  "fan-select": "Selection and pickers", "seat-grid": "Selection and pickers",
  // Overlays
  dialog: "Overlays", popover: "Overlays", tooltip: "Overlays", "dropdown-menu": "Overlays", sheet: "Overlays",
  "confirm-dialog": "Overlays", "hover-card": "Overlays", "command-palette": "Overlays",
  // Navigation
  tabs: "Navigation", accordion: "Navigation", "faq-list": "Navigation", "billing-toggle": "Navigation",
  // Data display
  card: "Data display", badge: "Data display", table: "Data display", avatar: "Data display", separator: "Data display", skeleton: "Data display",
  progress: "Data display", "progress-ring": "Data display", "stat-card": "Data display", "description-list": "Data display",
  "empty-state": "Data display", "avatar-group": "Data display", "status-badge": "Data display", "count-badge": "Data display", "user-avatar": "Data display",
  // Charts
  "bar-chart": "Charts", "line-chart": "Charts", sparkline: "Charts", "donut-chart": "Charts", gauge: "Charts", heatmap: "Charts",
  // Lists and timelines
  timeline: "Lists and timelines", steps: "Lists and timelines", "activity-feed": "Lists and timelines", list: "Lists and timelines", "reorder-list": "Lists and timelines",
  // Feedback
  toast: "Feedback", alert: "Feedback", "error-state": "Feedback", "error-page": "Feedback",
  // Marketing
  "call-to-action": "Marketing", "site-footer": "Marketing", "pricing-card": "Marketing", "testimonial-card": "Marketing",
  "stats-strip": "Marketing", "feature-grid": "Marketing", "logo-cloud": "Marketing", "announcement-banner": "Marketing",
};

export function familyOf(slug: string): ComponentFamily {
  return SLUG_FAMILY[slug] ?? "Other";
}

export interface DocGroup {
  family: ComponentFamily;
  docs: ComponentDoc[];
}

/** Case-insensitive match on name, slug, description, family and prop names. Every word must match somewhere. */
export function matchesQuery(doc: ComponentDoc, query: string): boolean {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const hay = `${doc.name} ${doc.slug.replace(/-/g, " ")} ${doc.description} ${familyOf(doc.slug)} ${doc.props.map((p) => p.name).join(" ")}`.toLowerCase();
  return words.every((w) => hay.includes(w));
}

/** Docs grouped by family in FAMILY_ORDER, each group sorted by name. Empty groups are dropped. */
export function groupDocs(docs: readonly ComponentDoc[], query = ""): DocGroup[] {
  return FAMILY_ORDER.map((family) => ({
    family,
    docs: docs.filter((d) => familyOf(d.slug) === family && matchesQuery(d, query)).sort((a, b) => a.name.localeCompare(b.name)),
  })).filter((g) => g.docs.length > 0);
}
