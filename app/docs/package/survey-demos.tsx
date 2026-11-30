"use client";

import * as React from "react";
import { Button, BranchingRuleRow, ChoiceOptionEditor, DraftStatus, FormPreviewFrame, LikertRow, OptionResultBars, QuestionFooter, ScaleQuestion, SurveyProgressBar, SurveyQuestionCard, SurveyThanksCard, WizardProgressHeader } from "@goatui/react";

function BuilderDemo() {
  const [title, setTitle] = React.useState("Which plan are you on?");
  const [type, setType] = React.useState("choice");
  const [opts, setOpts] = React.useState([{ id: "opt-1", label: "Free" }, { id: "opt-2", label: "Pro" }, { id: "opt-3", label: "Team" }]);
  return (
    <SurveyQuestionCard className="max-w-xl" index={2} title={title} onTitleChange={setTitle} type={type} onTypeChange={setType}
      footer={<QuestionFooter defaultRequired onDuplicate={() => {}} onDelete={() => {}} />}>
      {type === "choice" ? <ChoiceOptionEditor options={opts} onChange={setOpts} /> : type === "scale" ? <ScaleQuestion lowLabel="Poor" highLabel="Great" /> : <p className="text-sm text-muted-foreground">Respondents type their answer.</p>}
    </SurveyQuestionCard>
  );
}
function OptionsDemo() {
  const [opts, setOpts] = React.useState([{ id: "opt-1", label: "Email" }, { id: "opt-2", label: "Phone" }, { id: "opt-3", label: "" }]);
  return <ChoiceOptionEditor className="max-w-sm" marker="checkbox" options={opts} onChange={setOpts} />;
}
function RuleDemo() {
  const qs = [{ id: "q1", label: "Q1 Plan" }, { id: "q2", label: "Q2 Team size" }, { id: "q5", label: "Q5 Feedback" }];
  const [r, setR] = React.useState<React.ComponentProps<typeof BranchingRuleRow>["rule"]>({ questionId: "q1", op: "is", value: "Free", action: "jump", targetId: "q5" });
  return <BranchingRuleRow className="max-w-3xl" rule={r} onChange={setR} onRemove={() => {}} questions={qs} />;
}
function PreviewDemo() {
  return (
    <FormPreviewFrame defaultDevice="phone" className="max-w-2xl">
      <div className="grid gap-3">
        <SurveyProgressBar current={2} total={5} showText />
        <p className="text-sm font-medium">How likely are you to recommend us?</p>
        <ScaleQuestion kind="nps" lowLabel="Not likely" highLabel="Very likely" />
        <Button size="sm" className="w-fit">Next</Button>
      </div>
    </FormPreviewFrame>
  );
}

export const SURVEY_DEMOS: Record<string, () => React.ReactElement> = {
  "wizard-progress-header": () => <WizardProgressHeader className="max-w-xl" current={1} onStepClick={() => {}} steps={[{ id: "a", label: "Account", description: "Email and password" }, { id: "b", label: "Profile", description: "About you" }, { id: "c", label: "Review", description: "Check and send" }]} />,
  "survey-question-card": () => <BuilderDemo />,
  "choice-option-editor": () => <OptionsDemo />,
  "scale-question": () => <div className="grid gap-6"><ScaleQuestion defaultValue={4} lowLabel="Poor" highLabel="Great" /><ScaleQuestion kind="nps" defaultValue={9} label="Likelihood to recommend" lowLabel="Not likely" highLabel="Very likely" /></div>,
  "likert-row": () => <div className="max-w-2xl"><LikertRow statement="The checkout was easy" defaultValue={3} /><LikertRow statement="I would use it again" /><LikertRow statement="Support answered quickly" defaultValue={1} /></div>,
  "branching-rule-row": () => <RuleDemo />,
  "question-footer": () => <QuestionFooter className="max-w-md" defaultRequired onDuplicate={() => {}} onDelete={() => {}} />,
  "survey-progress-bar": () => <div className="grid max-w-md gap-4"><SurveyProgressBar current={3} total={10} showText /><SurveyProgressBar current={9} total={10} /></div>,
  "survey-thanks-card": () => <SurveyThanksCard className="max-w-md" stats={[{ label: "Questions", value: "10" }, { label: "Time", value: "2 min" }]} actions={<><Button size="sm">Done</Button><Button size="sm" variant="outline">Edit response</Button></>} />,
  "option-result-bars": () => <OptionResultBars className="max-w-md" sort options={[{ id: "a", label: "Very satisfied", count: 48 }, { id: "b", label: "Satisfied", count: 31 }, { id: "c", label: "Neutral", count: 12 }, { id: "d", label: "Dissatisfied", count: 6 }, { id: "e", label: "Very dissatisfied", count: 3 }]} />,
  "draft-status": () => <div className="grid gap-2"><DraftStatus state="idle" /><DraftStatus state="saving" /><DraftStatus state="saved" savedText="2 minutes ago" /><DraftStatus state="error" onRetry={() => {}} /></div>,
  "form-preview-frame": () => <PreviewDemo />,
};
