import type { ComponentDoc } from "./components-data";

/** Docs entries for the sustainability family, spread at the end of COMPONENT_DOCS. */
export const ECO_DOCS: ComponentDoc[] = [
  {
    "slug": "carbon-footprint-tile",
    "name": "CarbonFootprintTile",
    "description": "Footprint tile with trend and worded change.",
    "usage": "import { CarbonFootprintTile } from \"@goatui/react\";\n\n<CarbonFootprintTile value={value} />",
    "propsTitle": "CarbonFootprintTile",
    "props": [
      {
        "name": "value",
        "type": "number",
        "default": "required",
        "description": "Current period total."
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
        "name": "period",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "history",
        "type": "readonly number[]",
        "default": "undefined",
        "description": "Earlier values, oldest first, for the trend line and change. The last entry is the previous period."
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
    "slug": "energy-source-mix-bar",
    "name": "EnergySourceMixBar",
    "description": "Energy source mix with a worded legend.",
    "usage": "import { EnergySourceMixBar } from \"@goatui/react\";\n\n<EnergySourceMixBar sources={sources} />",
    "propsTitle": "EnergySourceMixBar",
    "props": [
      {
        "name": "sources",
        "type": "readonly EnergySource[]",
        "default": "required",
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
    "slug": "offset-project-card",
    "name": "OffsetProjectCard",
    "description": "Offset project with progress and support.",
    "usage": "import { OffsetProjectCard } from \"@goatui/react\";\n\n<OffsetProjectCard name={name} />",
    "propsTitle": "OffsetProjectCard",
    "props": [
      {
        "name": "name",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "location",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "kind",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "funded",
        "type": "number",
        "default": "required",
        "description": "Tonnes already funded and the project target."
      },
      {
        "name": "target",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "pricePerTonne",
        "type": "number",
        "default": "required",
        "description": "Price per tonne."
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
        "name": "onSupport",
        "type": "(tonnes: number, cost: number) => void",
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
    "slug": "eco-action-row",
    "name": "EcoActionRow",
    "description": "Daily eco action checklist row.",
    "usage": "import { EcoActionRow } from \"@goatui/react\";\n\n<EcoActionRow title={title} />",
    "propsTitle": "EcoActionRow",
    "props": [
      {
        "name": "title",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "savingKg",
        "type": "number",
        "default": "undefined",
        "description": "Estimated CO2e saved when done, in kg."
      },
      {
        "name": "hint",
        "type": "string",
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
    "slug": "recycling-schedule-row",
    "name": "RecyclingScheduleRow",
    "description": "Bin collection with reminder switch.",
    "usage": "import { RecyclingScheduleRow } from \"@goatui/react\";\n\n<RecyclingScheduleRow stream={stream} />",
    "propsTitle": "RecyclingScheduleRow",
    "props": [
      {
        "name": "stream",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "daysUntil",
        "type": "number",
        "default": "required",
        "description": "Whole days until the next collection; 0 is today."
      },
      {
        "name": "date",
        "type": "string",
        "default": "required",
        "description": "Date text, for example \"Thu 4 Dec\"."
      },
      {
        "name": "note",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "reminder",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultReminder",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onReminderChange",
        "type": "(on: boolean) => void",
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
    "slug": "water-usage-gauge",
    "name": "WaterUsageGauge",
    "description": "Half-circle water gauge against a budget.",
    "usage": "import { WaterUsageGauge } from \"@goatui/react\";\n\n<WaterUsageGauge used={used} />",
    "propsTitle": "WaterUsageGauge",
    "props": [
      {
        "name": "used",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "budget",
        "type": "number",
        "default": "required",
        "description": "Daily budget in the same unit."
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
    "slug": "emissions-category-list",
    "name": "EmissionsCategoryList",
    "description": "Emissions by category with bars.",
    "usage": "import { EmissionsCategoryList } from \"@goatui/react\";\n\n<EmissionsCategoryList categories={categories} />",
    "propsTitle": "EmissionsCategoryList",
    "props": [
      {
        "name": "categories",
        "type": "readonly EmissionCategory[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "unit",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "title",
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
    "slug": "eco-score-badge",
    "name": "EcoScoreBadge",
    "description": "Eco score with named tiers.",
    "usage": "import { EcoScoreBadge } from \"@goatui/react\";\n\n<EcoScoreBadge score={score} />",
    "propsTitle": "EcoScoreBadge",
    "props": [
      {
        "name": "score",
        "type": "number",
        "default": "required",
        "description": "0 to 100."
      },
      {
        "name": "tiers",
        "type": "readonly EcoTier[]",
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
    "slug": "eco-tip-card",
    "name": "EcoTipCard",
    "description": "Tip of the day with previous, next and save.",
    "usage": "import { EcoTipCard } from \"@goatui/react\";\n\n<EcoTipCard tips={tips} />",
    "propsTitle": "EcoTipCard",
    "props": [
      {
        "name": "tips",
        "type": "readonly EcoTip[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "start",
        "type": "number",
        "default": "undefined",
        "description": "Index shown first. Default 0."
      },
      {
        "name": "onSave",
        "type": "(tip: EcoTip, saved: boolean) => void",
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
    "slug": "pledge-slider-row",
    "name": "PledgeSliderRow",
    "description": "Goal pledge slider with save.",
    "usage": "import { PledgeSliderRow } from \"@goatui/react\";\n\n<PledgeSliderRow label={label} />",
    "propsTitle": "PledgeSliderRow",
    "props": [
      {
        "name": "label",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "min",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "max",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "step",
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
        "name": "current",
        "type": "number",
        "default": "undefined",
        "description": "Pledge currently on record."
      },
      {
        "name": "defaultValue",
        "type": "number",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onCommit",
        "type": "(value: number) => void",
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
    "slug": "eco-habit-streak-strip",
    "name": "EcoHabitStreakStrip",
    "description": "Habit streak strip.",
    "usage": "import { EcoHabitStreakStrip } from \"@goatui/react\";\n\n<EcoHabitStreakStrip habit={habit} />",
    "propsTitle": "EcoHabitStreakStrip",
    "props": [
      {
        "name": "habit",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "days",
        "type": "readonly HabitDay[]",
        "default": "required",
        "description": "Days in order, oldest first; the last one is today."
      },
      {
        "name": "onToggle",
        "type": "(id: string, done: boolean) => void",
        "default": "undefined",
        "description": "Called when a day is toggled. If omitted the strip is read-only."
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
    "slug": "commute-mode-row",
    "name": "CommuteModeRow",
    "description": "Commute mode comparison with kg saved.",
    "usage": "import { CommuteModeRow } from \"@goatui/react\";\n\n<CommuteModeRow modes={modes} />",
    "propsTitle": "CommuteModeRow",
    "props": [
      {
        "name": "modes",
        "type": "readonly CommuteMode[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "distanceKm",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "baselineId",
        "type": "string",
        "default": "undefined",
        "description": "Mode the savings are measured against. Defaults to the highest-emitting one."
      },
      {
        "name": "value",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultValue",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onValueChange",
        "type": "(id: string) => void",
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
