import type { ComponentDoc, PropRow } from "./components-data";

const cls: PropRow = { name: "className", type: "string", default: "-", description: "Merged last, so overrides win." };

export const SURVEY_DOCS: ComponentDoc[] = [
  {
    slug: "wizard-progress-header",
    name: "WizardProgressHeader",
    description: "Header for multi-step forms: numbered steps joined by a line. Finished steps show a check and can be clicked to go back.",
    usage: `import { WizardProgressHeader } from "@goatui/react";

<WizardProgressHeader steps={[{ id: "a", label: "Account" }, { id: "b", label: "Profile" }]} current={1} onStepClick={setStep} />`,
    propsTitle: "WizardProgressHeader",
    props: [
      { name: "steps", type: "WizardStep[]", default: "-", description: "Steps with id, label, description." },
      { name: "current", type: "number", default: "-", description: "Index of the current step." },
      { name: "onStepClick", type: "(index: number) => void", default: "-", description: "Called for a finished step. Later steps are not clickable." },
      cls,
    ],
  },
  {
    slug: "survey-question-card",
    name: "SurveyQuestionCard",
    description: "Card for editing one survey question: number badge, question text, a type select, then a body and footer slot.",
    usage: `import { SurveyQuestionCard } from "@goatui/react";

<SurveyQuestionCard index={1} title={title} onTitleChange={setTitle} type={type} onTypeChange={setType}>{body}</SurveyQuestionCard>`,
    propsTitle: "SurveyQuestionCard",
    props: [
      { name: "index", type: "number", default: "-", description: "Question number." },
      { name: "title / onTitleChange", type: "string", default: "-", description: "Question text." },
      { name: "type / onTypeChange", type: "string", default: "-", description: "Selected type id." },
      { name: "types", type: "QuestionType[]", default: "5 defaults", description: "Types with id and label." },
      { name: "placeholder", type: "string", default: "\"Untitled question\"", description: "Empty text hint." },
      { name: "children", type: "ReactNode", default: "-", description: "Body for the chosen type." },
      { name: "footer", type: "ReactNode", default: "-", description: "Slot under the body, for example QuestionFooter." },
      cls,
    ],
  },
  {
    slug: "choice-option-editor",
    name: "ChoiceOptionEditor",
    description: "Edit the options of a choice question: rename, move up or down, remove and add. Enter adds a new option below.",
    usage: `import { ChoiceOptionEditor } from "@goatui/react";

<ChoiceOptionEditor options={options} onChange={setOptions} />`,
    propsTitle: "ChoiceOptionEditor",
    props: [
      { name: "options", type: "ChoiceOption[]", default: "-", description: "Options with id and label." },
      { name: "onChange", type: "(options: ChoiceOption[]) => void", default: "-", description: "Called with the new list." },
      { name: "minOptions / maxOptions", type: "number", default: "1 / 12", description: "Limits for remove and add." },
      { name: "addLabel", type: "string", default: "\"Add option\"", description: "Button text." },
      { name: "marker", type: "\"radio\" | \"checkbox\"", default: "\"radio\"", description: "Marker shape." },
      cls,
    ],
  },
  {
    slug: "scale-question",
    name: "ScaleQuestion",
    description: "Number scale answer: rating 1 to 5 or NPS 0 to 10. A radio group with arrow keys. NPS names its group as text.",
    usage: `import { ScaleQuestion } from "@goatui/react";

<ScaleQuestion kind="nps" lowLabel="Not likely" highLabel="Very likely" onValueChange={setScore} />`,
    propsTitle: "ScaleQuestion",
    props: [
      { name: "kind", type: "\"rating\" | \"nps\"", default: "\"rating\"", description: "Preset range." },
      { name: "min / max", type: "number", default: "1 to 5 or 0 to 10", description: "Override the range." },
      { name: "value / defaultValue", type: "number | null", default: "null", description: "Selected value." },
      { name: "onValueChange", type: "(value: number) => void", default: "-", description: "Called on pick." },
      { name: "lowLabel / highLabel", type: "string", default: "-", description: "End captions." },
      { name: "label", type: "string", default: "\"Rating\"", description: "Accessible name." },
      cls,
    ],
  },
  {
    slug: "likert-row",
    name: "LikertRow",
    description: "One row of a Likert matrix: the statement and a radio per option. Native radios keep arrow keys and screen reader behaviour.",
    usage: `import { LikertRow } from "@goatui/react";

<LikertRow statement="The checkout was easy" onValueChange={setAnswer} />`,
    propsTitle: "LikertRow",
    props: [
      { name: "statement", type: "string", default: "-", description: "Text to rate." },
      { name: "options", type: "string[]", default: "Strongly disagree to Strongly agree", description: "Labels, left to right." },
      { name: "value / defaultValue", type: "number | null", default: "null", description: "Selected index." },
      { name: "onValueChange", type: "(index: number) => void", default: "-", description: "Called on pick." },
      { name: "showLabels", type: "boolean", default: "true", description: "Labels under each radio. Off when a header shows them." },
      { name: "name", type: "string", default: "generated", description: "Radio group name." },
      cls,
    ],
  },
  {
    slug: "branching-rule-row",
    name: "BranchingRuleRow",
    description: "One logic rule: if a question's answer matches, then jump to a question, hide it or end the survey.",
    usage: `import { BranchingRuleRow } from "@goatui/react";

<BranchingRuleRow rule={rule} onChange={setRule} onRemove={remove} questions={questions} />`,
    propsTitle: "BranchingRuleRow",
    props: [
      { name: "rule", type: "BranchRule", default: "-", description: "questionId, op, value, action, targetId." },
      { name: "onChange", type: "(rule: BranchRule) => void", default: "-", description: "Called with the edited rule." },
      { name: "onRemove", type: "() => void", default: "-", description: "Shows a remove button." },
      { name: "questions", type: "BranchQuestion[]", default: "-", description: "Questions with id and label." },
      { name: "index", type: "number", default: "1", description: "Position used in the field labels." },
      cls,
    ],
  },
  {
    slug: "question-footer",
    name: "QuestionFooter",
    description: "Footer for a question card: a Required switch with Duplicate and Delete buttons.",
    usage: `import { QuestionFooter } from "@goatui/react";

<QuestionFooter required={required} onRequiredChange={setRequired} onDelete={remove} />`,
    propsTitle: "QuestionFooter",
    props: [
      { name: "required / defaultRequired", type: "boolean", default: "false", description: "Controlled or initial state." },
      { name: "onRequiredChange", type: "(required: boolean) => void", default: "-", description: "Called on toggle." },
      { name: "onDuplicate / onDelete", type: "() => void", default: "-", description: "Show their buttons." },
      { name: "requiredLabel", type: "string", default: "\"Required\"", description: "Switch text." },
      cls,
    ],
  },
  {
    slug: "survey-progress-bar",
    name: "SurveyProgressBar",
    description: "Thin progress bar for a survey. Exposed as a progressbar with the question count as its text.",
    usage: `import { SurveyProgressBar } from "@goatui/react";

<SurveyProgressBar current={3} total={10} showText />`,
    propsTitle: "SurveyProgressBar",
    props: [
      { name: "current", type: "number", default: "-", description: "Questions reached." },
      { name: "total", type: "number", default: "-", description: "Questions overall." },
      { name: "showText", type: "boolean", default: "false", description: "Shows \"Question 3 of 10\" above the bar." },
      { name: "label", type: "string", default: "\"Survey progress\"", description: "Accessible name." },
      cls,
    ],
  },
  {
    slug: "survey-thanks-card",
    name: "SurveyThanksCard",
    description: "Completion card for after a survey or form is sent, with optional stats and actions.",
    usage: `import { SurveyThanksCard } from "@goatui/react";

<SurveyThanksCard title="Thanks" message="Your response was recorded." />`,
    propsTitle: "SurveyThanksCard",
    props: [
      { name: "title / message", type: "ReactNode", default: "defaults", description: "Copy." },
      { name: "stats", type: "ThanksStat[]", default: "-", description: "Small label and value pairs." },
      { name: "actions", type: "ReactNode", default: "-", description: "Buttons under the message." },
      cls,
    ],
  },
  {
    slug: "option-result-bars",
    name: "OptionResultBars",
    description: "Response summary for a choice question: a bar per option with its share and count. Each row reads as text.",
    usage: `import { OptionResultBars } from "@goatui/react";

<OptionResultBars options={[{ id: "a", label: "Yes", count: 30 }, { id: "b", label: "No", count: 10 }]} />`,
    propsTitle: "OptionResultBars",
    props: [
      { name: "options", type: "ResultOption[]", default: "-", description: "Options with id, label, count." },
      { name: "sort", type: "boolean", default: "false", description: "Largest first." },
      { name: "highlightTop", type: "boolean", default: "true", description: "Emphasise the leading option." },
      { name: "showCount", type: "boolean", default: "true", description: "Show raw counts." },
      { name: "label", type: "string", default: "\"Responses\"", description: "List name." },
      cls,
    ],
  },
  {
    slug: "draft-status",
    name: "DraftStatus",
    description: "Autosave indicator: Unsaved changes, Saving, Saved or an error with Retry. A polite live region announces changes.",
    usage: `import { DraftStatus } from "@goatui/react";

<DraftStatus state="saved" savedText="just now" />`,
    propsTitle: "DraftStatus",
    props: [
      { name: "state", type: "\"idle\" | \"saving\" | \"saved\" | \"error\"", default: "-", description: "Current state." },
      { name: "savedText", type: "string", default: "-", description: "Text after Draft saved." },
      { name: "onRetry", type: "() => void", default: "-", description: "Retry button for errors." },
      cls,
    ],
  },
  {
    slug: "form-preview-frame",
    name: "FormPreviewFrame",
    description: "Preview a form at phone, tablet or desktop width. A radio group switches the device and the frame resizes.",
    usage: `import { FormPreviewFrame } from "@goatui/react";

<FormPreviewFrame defaultDevice="phone">{form}</FormPreviewFrame>`,
    propsTitle: "FormPreviewFrame",
    props: [
      { name: "device / defaultDevice", type: "\"phone\" | \"tablet\" | \"desktop\"", default: "\"desktop\"", description: "Controlled or initial device." },
      { name: "onDeviceChange", type: "(device) => void", default: "-", description: "Called on change." },
      { name: "widths", type: "{ phone: number; tablet: number }", default: "360 / 768", description: "Frame widths in px." },
      { name: "children", type: "ReactNode", default: "-", description: "The form to preview." },
      cls,
    ],
  },
];
