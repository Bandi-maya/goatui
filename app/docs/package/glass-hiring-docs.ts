import type { ComponentDoc } from "./components-data";

/** Docs entries for the recruiting family, spread at the end of COMPONENT_DOCS. */
export const HIRING_DOCS: ComponentDoc[] = [
  {
    "slug": "candidate-card",
    "name": "CandidateCard",
    "description": "Candidate card with a worded stage chip.",
    "usage": "import { CandidateCard } from \"@goatui/react\";\n\n<CandidateCard name={name} />",
    "propsTitle": "CandidateCard",
    "props": [
      {
        "name": "name",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "role",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "stage",
        "type": "HireStage",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "source",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "daysInStage",
        "type": "number",
        "default": "undefined",
        "description": "Days in the current stage."
      },
      {
        "name": "selected",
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
    "slug": "pipeline-column-header",
    "name": "PipelineColumnHeader",
    "description": "Stage column header with count, limit, add and collapse.",
    "usage": "import { PipelineColumnHeader } from \"@goatui/react\";\n\n<PipelineColumnHeader title={title} />",
    "propsTitle": "PipelineColumnHeader",
    "props": [
      {
        "name": "title",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "count",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "limit",
        "type": "number",
        "default": "undefined",
        "description": "Optional cap; the header says \"at limit\" when reached."
      },
      {
        "name": "collapsed",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onToggle",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onAdd",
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
    "slug": "interview-slot-row",
    "name": "InterviewSlotRow",
    "description": "Interview time with book and release.",
    "usage": "import { InterviewSlotRow } from \"@goatui/react\";\n\n<InterviewSlotRow time={time} />",
    "propsTitle": "InterviewSlotRow",
    "props": [
      {
        "name": "time",
        "type": "string",
        "default": "required",
        "description": "For example \"Tue 10:00 to 10:45\"."
      },
      {
        "name": "interviewer",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "kind",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "state",
        "type": "SlotState",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onBook",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onRelease",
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
    "slug": "scorecard-rating-row",
    "name": "ScorecardRatingRow",
    "description": "Interview rating radio row with arrow keys.",
    "usage": "import { ScorecardRatingRow } from \"@goatui/react\";\n\n<ScorecardRatingRow label={label} />",
    "propsTitle": "ScorecardRatingRow",
    "props": [
      {
        "name": "label",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "value",
        "type": "number",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultValue",
        "type": "number",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onValueChange",
        "type": "(value: number) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "scale",
        "type": "readonly string[]",
        "default": "undefined",
        "description": "Words for each score, from lowest."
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
    "slug": "job-posting-card",
    "name": "JobPostingCard",
    "description": "Opening summary with publish, pause and close.",
    "usage": "import { JobPostingCard } from \"@goatui/react\";\n\n<JobPostingCard title={title} />",
    "propsTitle": "JobPostingCard",
    "props": [
      {
        "name": "title",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "team",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "location",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "applicants",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "inReview",
        "type": "number",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "status",
        "type": "PostingStatus",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onStatusChange",
        "type": "(status: PostingStatus) => void",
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
    "slug": "offer-status-card",
    "name": "OfferStatusCard",
    "description": "Offer letter status with send and withdraw.",
    "usage": "import { OfferStatusCard } from \"@goatui/react\";\n\n<OfferStatusCard candidate={candidate} />",
    "propsTitle": "OfferStatusCard",
    "props": [
      {
        "name": "candidate",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "role",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "salary",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "state",
        "type": "OfferState",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "expires",
        "type": "string",
        "default": "undefined",
        "description": "For example \"Fri 12 Dec\". Shown while sent."
      },
      {
        "name": "onSend",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onWithdraw",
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
    "slug": "resume-preview-frame",
    "name": "ResumePreviewFrame",
    "description": "Resume frame with zoom and download.",
    "usage": "import { ResumePreviewFrame } from \"@goatui/react\";\n\n<ResumePreviewFrame title={title} />",
    "propsTitle": "ResumePreviewFrame",
    "props": [
      {
        "name": "src",
        "type": "string",
        "default": "undefined",
        "description": "URL of the document, shown in an iframe. Leave out to show `children`."
      },
      {
        "name": "title",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "pages",
        "type": "number",
        "default": "undefined",
        "description": "Page count, for the toolbar text."
      },
      {
        "name": "children",
        "type": "React.ReactNode",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "downloadHref",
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
    "slug": "candidate-compare-row",
    "name": "CandidateCompareRow",
    "description": "Candidates side by side with shortlist.",
    "usage": "import { CandidateCompareRow } from \"@goatui/react\";\n\n<CandidateCompareRow candidates={candidates} />",
    "propsTitle": "CandidateCompareRow",
    "props": [
      {
        "name": "candidates",
        "type": "readonly CompareCandidate[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "criteria",
        "type": "readonly string[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "selectedId",
        "type": "string",
        "default": "undefined",
        "description": "id of the highlighted candidate"
      },
      {
        "name": "onSelect",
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
  },
  {
    "slug": "referral-source-tile",
    "name": "ReferralSourceTile",
    "description": "Source tile with hire rate.",
    "usage": "import { ReferralSourceTile } from \"@goatui/react\";\n\n<ReferralSourceTile source={source} />",
    "propsTitle": "ReferralSourceTile",
    "props": [
      {
        "name": "source",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "candidates",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "hires",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "selected",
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
    "slug": "hiring-funnel-step",
    "name": "HiringFunnelStep",
    "description": "Funnel bar with step conversion.",
    "usage": "import { HiringFunnelStep } from \"@goatui/react\";\n\n<HiringFunnelStep stage={stage} />",
    "propsTitle": "HiringFunnelStep",
    "props": [
      {
        "name": "stage",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "count",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "top",
        "type": "number",
        "default": "required",
        "description": "Count at the top of the funnel; width and conversion are measured against it."
      },
      {
        "name": "previous",
        "type": "number",
        "default": "undefined",
        "description": "Count at the previous stage, to show step conversion."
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
    "slug": "interviewer-availability-grid",
    "name": "InterviewerAvailabilityGrid",
    "description": "Who is free when, pick cells.",
    "usage": "import { InterviewerAvailabilityGrid } from \"@goatui/react\";\n\n<InterviewerAvailabilityGrid interviewers={interviewers} />",
    "propsTitle": "InterviewerAvailabilityGrid",
    "props": [
      {
        "name": "interviewers",
        "type": "readonly InterviewerRow[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "slots",
        "type": "readonly { id: string; label: string }[]",
        "default": "required",
        "description": "Column slots, id and label."
      },
      {
        "name": "value",
        "type": "readonly string[]",
        "default": "undefined",
        "description": "Selected pair \"interviewerId:slotId\"."
      },
      {
        "name": "onChange",
        "type": "(value: string[]) => void",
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
    "slug": "rejection-reason-picker",
    "name": "RejectionReasonPicker",
    "description": "Rejection reason with note and email option.",
    "usage": "import { RejectionReasonPicker } from \"@goatui/react\";\n\n<RejectionReasonPicker reasons={reasons} />",
    "propsTitle": "RejectionReasonPicker",
    "props": [
      {
        "name": "reasons",
        "type": "readonly string[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "otherLabel",
        "type": "string",
        "default": "undefined",
        "description": "The reason that asks for a free-text note. Default \"Other\"."
      },
      {
        "name": "onConfirm",
        "type": "(result: RejectionResult) => void",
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
