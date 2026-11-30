import type { ComponentDoc } from "./components-data";

/** Docs entries for the workforce family, spread at the end of COMPONENT_DOCS. */
export const WORKFORCE_DOCS: ComponentDoc[] = [
  {
    "slug": "shift-roster",
    "name": "ShiftRoster",
    "description": "People by day shift grid with add, select and weekly hours.",
    "usage": "import { ShiftRoster } from \"@goatui/react\";\n\n<ShiftRoster people={people} />",
    "propsTitle": "ShiftRoster",
    "props": [
      {
        "name": "people",
        "type": "readonly RosterPerson[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "days",
        "type": "readonly string[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "shifts",
        "type": "readonly RosterShift[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "onShiftSelect",
        "type": "(shift: RosterShift) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onAddShift",
        "type": "(personId: string, day: number) => void",
        "default": "undefined",
        "description": "Called when an empty cell is pressed. Leave out to make empty cells read-only."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "shift-swap-card",
    "name": "ShiftSwapCard",
    "description": "Two shifts trading hands with approve and decline.",
    "usage": "import { ShiftSwapCard } from \"@goatui/react\";\n\n<ShiftSwapCard offered={offered} />",
    "propsTitle": "ShiftSwapCard",
    "props": [
      {
        "name": "offered",
        "type": "SwapShift",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "requested",
        "type": "SwapShift",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "status",
        "type": "SwapStatus",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "note",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onApprove",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onDecline",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "availability-picker",
    "name": "AvailabilityPicker",
    "description": "Weekly availability toggles by day and slot.",
    "usage": "import { AvailabilityPicker } from \"@goatui/react\";\n\n<AvailabilityPicker days={days} />",
    "propsTitle": "AvailabilityPicker",
    "props": [
      {
        "name": "days",
        "type": "readonly string[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "slots",
        "type": "readonly string[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "value",
        "type": "AvailabilityValue",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultValue",
        "type": "AvailabilityValue",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onChange",
        "type": "(value: AvailabilityValue) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "time-off-ring",
    "name": "TimeOffRing",
    "description": "Leave balance ring with used and pending arcs.",
    "usage": "import { TimeOffRing } from \"@goatui/react\";\n\n<TimeOffRing total={total} />",
    "propsTitle": "TimeOffRing",
    "props": [
      {
        "name": "total",
        "type": "number",
        "default": "required",
        "description": "Days or hours, as long as all three use the same unit."
      },
      {
        "name": "used",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "pending",
        "type": "number",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "unit",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "label",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "size",
        "type": "number",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "timesheet-row",
    "name": "TimesheetRow",
    "description": "Weekly hours row with overtime flag and approve.",
    "usage": "import { TimesheetRow } from \"@goatui/react\";\n\n<TimesheetRow name={name} />",
    "propsTitle": "TimesheetRow",
    "props": [
      {
        "name": "name",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "period",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "days",
        "type": "readonly number[]",
        "default": "required",
        "description": "Hours worked per day, in order."
      },
      {
        "name": "overtimeAfter",
        "type": "number",
        "default": "undefined",
        "description": "Hours after which the week counts as overtime. Default 40."
      },
      {
        "name": "status",
        "type": "TimesheetStatus",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onApprove",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onReject",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "clock-in-widget",
    "name": "ClockInWidget",
    "description": "Clock in, break and out with working time.",
    "usage": "import { ClockInWidget } from \"@goatui/react\";\n\n<ClockInWidget />",
    "propsTitle": "ClockInWidget",
    "props": [
      {
        "name": "state",
        "type": "ClockState",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultState",
        "type": "ClockState",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onStateChange",
        "type": "(state: ClockState) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "now",
        "type": "() => number",
        "default": "undefined",
        "description": "Clock source in ms, for tests and servers. Default Date.now."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "overtime-banner",
    "name": "OvertimeBanner",
    "description": "Approaching and over overtime banner.",
    "usage": "import { OvertimeBanner } from \"@goatui/react\";\n\n<OvertimeBanner hours={hours} />",
    "propsTitle": "OvertimeBanner",
    "props": [
      {
        "name": "hours",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "limit",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "warnAt",
        "type": "number",
        "default": "undefined",
        "description": "Share of the limit at which the warning starts. Default 0.9."
      },
      {
        "name": "onReview",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "dismissible",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "coverage-heatmap",
    "name": "CoverageHeatmap",
    "description": "Staffed against required grid, shown in words.",
    "usage": "import { CoverageHeatmap } from \"@goatui/react\";\n\n<CoverageHeatmap rows={rows} />",
    "propsTitle": "CoverageHeatmap",
    "props": [
      {
        "name": "rows",
        "type": "readonly string[]",
        "default": "required",
        "description": "Row labels, for example hours or shifts."
      },
      {
        "name": "columns",
        "type": "readonly string[]",
        "default": "required",
        "description": "Column labels, for example days."
      },
      {
        "name": "cells",
        "type": "readonly (readonly CoverageCell[])[]",
        "default": "required",
        "description": "cells[row][column]"
      },
      {
        "name": "onCellSelect",
        "type": "(row: number, column: number, cell: CoverageCell) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "payroll-summary",
    "name": "PayrollSummary",
    "description": "Pay period totals with confirmed approval.",
    "usage": "import { PayrollSummary } from \"@goatui/react\";\n\n<PayrollSummary period={period} />",
    "propsTitle": "PayrollSummary",
    "props": [
      {
        "name": "period",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "headcount",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "earnings",
        "type": "readonly PayrollLine[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "deductions",
        "type": "readonly PayrollLine[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "currency",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "locale",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onApprove",
        "type": "() => void",
        "default": "undefined",
        "description": "Called when the run is approved."
      },
      {
        "name": "approved",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "onboarding-task-row",
    "name": "OnboardingTaskRow",
    "description": "New hire checklist row.",
    "usage": "import { OnboardingTaskRow } from \"@goatui/react\";\n\n<OnboardingTaskRow title={title} />",
    "propsTitle": "OnboardingTaskRow",
    "props": [
      {
        "name": "title",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "owner",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "due",
        "type": "string",
        "default": "undefined",
        "description": "Due date, shown as given."
      },
      {
        "name": "overdue",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "checked",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultChecked",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onCheckedChange",
        "type": "(checked: boolean) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "description",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "org-chart-node",
    "name": "OrgChartNode",
    "description": "Reporting tree node with collapsible team.",
    "usage": "import { OrgChartNode } from \"@goatui/react\";\n\n<OrgChartNode name={name} />",
    "propsTitle": "OrgChartNode",
    "props": [
      {
        "name": "name",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "title",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "reports",
        "type": "number",
        "default": "undefined",
        "description": "Direct reports count shown when no children are given."
      },
      {
        "name": "children",
        "type": "React.ReactNode",
        "default": "undefined",
        "description": "Nested OrgChartNode elements."
      },
      {
        "name": "defaultExpanded",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onSelect",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "selected",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "review-score-card",
    "name": "ReviewScoreCard",
    "description": "Review result with competency bars.",
    "usage": "import { ReviewScoreCard } from \"@goatui/react\";\n\n<ReviewScoreCard person={person} />",
    "propsTitle": "ReviewScoreCard",
    "props": [
      {
        "name": "person",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "cycle",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "competencies",
        "type": "readonly ReviewCompetency[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "max",
        "type": "number",
        "default": "undefined",
        "description": "Top of the scale. Default 5."
      },
      {
        "name": "comment",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onAcknowledge",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  }
];
