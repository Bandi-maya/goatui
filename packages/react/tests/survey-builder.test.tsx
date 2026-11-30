import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { WizardProgressHeader } from "../src/components/wizard-progress-header";
import { SurveyQuestionCard } from "../src/components/survey-question-card";
import { ChoiceOptionEditor } from "../src/components/choice-option-editor";
import { ScaleQuestion } from "../src/components/scale-question";
import { LikertRow } from "../src/components/likert-row";
import { BranchingRuleRow } from "../src/components/branching-rule-row";
import { QuestionFooter } from "../src/components/question-footer";
import { SurveyProgressBar } from "../src/components/survey-progress-bar";
import { SurveyThanksCard } from "../src/components/survey-thanks-card";
import { OptionResultBars } from "../src/components/option-result-bars";
import { DraftStatus } from "../src/components/draft-status";
import { FormPreviewFrame } from "../src/components/form-preview-frame";

describe("WizardProgressHeader", () => {
  const steps = [{ id: "a", label: "Account" }, { id: "b", label: "Profile" }, { id: "c", label: "Review" }];
  it("marks done, current and todo steps and lets only done steps be clicked", () => {
    const click = vi.fn();
    const { container } = render(<WizardProgressHeader steps={steps} current={1} onStepClick={click} className="x" />);
    expect(screen.getByRole("navigation")).toHaveClass("x");
    const items = container.querySelectorAll("li");
    expect([...items].map((i) => i.getAttribute("data-state"))).toEqual(["done", "current", "todo"]);
    expect(items[1]).toHaveAttribute("aria-current", "step");
    expect(screen.getAllByRole("button")).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: /Account/ }));
    expect(click).toHaveBeenCalledWith(0);
  });
  it("has no buttons without a handler", () => {
    render(<WizardProgressHeader steps={steps} current={2} />);
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("SurveyQuestionCard", () => {
  it("edits text and type and renders body and footer", () => {
    const t = vi.fn(); const ty = vi.fn();
    render(<SurveyQuestionCard index={2} title="Hi" onTitleChange={t} type="short" onTypeChange={ty} footer={<span>FOOT</span>} className="x"><p>BODY</p></SurveyQuestionCard>);
    expect(screen.getByRole("group", { name: "Question 2" })).toHaveClass("x");
    fireEvent.change(screen.getByLabelText("Question 2 text"), { target: { value: "Name?" } });
    expect(t).toHaveBeenCalledWith("Name?");
    fireEvent.change(screen.getByLabelText("Question 2 type"), { target: { value: "scale" } });
    expect(ty).toHaveBeenCalledWith("scale");
    expect(screen.getByText("BODY")).toBeInTheDocument();
    expect(screen.getByText("FOOT")).toBeInTheDocument();
  });
});

describe("ChoiceOptionEditor", () => {
  const opts = [{ id: "opt-1", label: "A" }, { id: "opt-2", label: "B" }];
  it("renames, moves, removes and adds", () => {
    const on = vi.fn();
    render(<ChoiceOptionEditor options={opts} onChange={on} />);
    fireEvent.change(screen.getByLabelText("Option 1"), { target: { value: "AA" } });
    expect(on).toHaveBeenLastCalledWith([{ id: "opt-1", label: "AA" }, opts[1]]);
    fireEvent.click(screen.getByRole("button", { name: "Move option 1 down" }));
    expect(on).toHaveBeenLastCalledWith([opts[1], opts[0]]);
    expect(screen.getByRole("button", { name: "Move option 1 up" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Remove option 2" }));
    expect(on).toHaveBeenLastCalledWith([opts[0]]);
    fireEvent.click(screen.getByRole("button", { name: "+ Add option" }));
    expect(on).toHaveBeenLastCalledWith([...opts, { id: "opt-3", label: "" }]);
  });
  it("adds after the current option on Enter and respects min and max", () => {
    const on = vi.fn();
    const { rerender } = render(<ChoiceOptionEditor options={opts} onChange={on} />);
    fireEvent.keyDown(screen.getByLabelText("Option 1"), { key: "Enter" });
    expect(on).toHaveBeenLastCalledWith([opts[0], { id: "opt-3", label: "" }, opts[1]]);
    rerender(<ChoiceOptionEditor options={opts} onChange={on} minOptions={2} maxOptions={2} />);
    expect(screen.getByRole("button", { name: "Remove option 1" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "+ Add option" })).toBeDisabled();
  });
  it("focuses a newly added option", () => {
    const Host = () => { const [o, setO] = React.useState(opts); return <ChoiceOptionEditor options={o} onChange={setO} />; };
    render(<Host />);
    fireEvent.click(screen.getByRole("button", { name: "+ Add option" }));
    expect(screen.getByLabelText("Option 3")).toHaveFocus();
  });
});

describe("ScaleQuestion", () => {
  it("is 1 to 5 by default with arrow keys", () => {
    const on = vi.fn();
    render(<ScaleQuestion onValueChange={on} lowLabel="Poor" highLabel="Great" />);
    expect(screen.getAllByRole("radio")).toHaveLength(5);
    expect(screen.getByText("Poor")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "3" }));
    expect(on).toHaveBeenLastCalledWith(3);
    fireEvent.keyDown(screen.getByRole("radio", { name: "3" }), { key: "ArrowRight" });
    expect(on).toHaveBeenLastCalledWith(4);
    fireEvent.keyDown(screen.getByRole("radio", { name: "5" }), { key: "ArrowRight" });
    expect(on).toHaveBeenLastCalledWith(5);
  });
  it("NPS runs 0 to 10 and names the group", () => {
    render(<ScaleQuestion kind="nps" defaultValue={9} />);
    expect(screen.getAllByRole("radio")).toHaveLength(11);
    expect(screen.getByRole("status")).toHaveTextContent("Promoter");
    fireEvent.click(screen.getByRole("radio", { name: "7" }));
    expect(screen.getByRole("status")).toHaveTextContent("Passive");
    fireEvent.click(screen.getByRole("radio", { name: "0" }));
    expect(screen.getByRole("status")).toHaveTextContent("Detractor");
  });
});

describe("LikertRow", () => {
  it("is a radio group named by the statement", () => {
    const on = vi.fn();
    render(<LikertRow statement="I like it" onValueChange={on} />);
    expect(screen.getByRole("radiogroup", { name: "I like it" })).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(5);
    fireEvent.click(screen.getByRole("radio", { name: "Agree" }));
    expect(on).toHaveBeenCalledWith(3);
    expect(screen.getByRole("radio", { name: "Agree" })).toBeChecked();
  });
  it("supports custom options and controlled value", () => {
    render(<LikertRow statement="S" options={["No", "Yes"]} value={1} showLabels={false} />);
    expect(screen.getByRole("radio", { name: "Yes" })).toBeChecked();
  });
});

describe("BranchingRuleRow", () => {
  const qs = [{ id: "q1", label: "Q1" }, { id: "q2", label: "Q2" }];
  const rule = { questionId: "q1", op: "is" as const, value: "Yes", action: "jump" as const, targetId: "q2" };
  it("edits each part and hides the target for end", () => {
    const on = vi.fn(); const rm = vi.fn();
    const { rerender } = render(<BranchingRuleRow rule={rule} questions={qs} onChange={on} onRemove={rm} index={2} className="x" />);
    expect(screen.getByRole("group", { name: "Rule 2" })).toHaveClass("x");
    fireEvent.change(screen.getByLabelText("Rule 2 value"), { target: { value: "No" } });
    expect(on).toHaveBeenLastCalledWith({ ...rule, value: "No" });
    fireEvent.change(screen.getByLabelText("Rule 2 condition"), { target: { value: "contains" } });
    expect(on).toHaveBeenLastCalledWith({ ...rule, op: "contains" });
    fireEvent.change(screen.getByLabelText("Rule 2 question"), { target: { value: "q2" } });
    expect(on).toHaveBeenLastCalledWith({ ...rule, questionId: "q2" });
    fireEvent.change(screen.getByLabelText("Rule 2 action"), { target: { value: "end" } });
    expect(on).toHaveBeenLastCalledWith({ ...rule, action: "end" });
    fireEvent.click(screen.getByRole("button", { name: "Remove rule 2" }));
    expect(rm).toHaveBeenCalled();
    rerender(<BranchingRuleRow rule={{ ...rule, action: "end" }} questions={qs} onChange={on} index={2} />);
    expect(screen.queryByLabelText("Rule 2 target")).toBeNull();
  });
});

describe("QuestionFooter", () => {
  it("toggles required and shows actions only when given", () => {
    const on = vi.fn(); const dup = vi.fn(); const del = vi.fn();
    const { rerender } = render(<QuestionFooter onRequiredChange={on} />);
    const sw = screen.getByRole("switch", { name: "Required" });
    expect(sw).toHaveAttribute("aria-checked", "false");
    expect(screen.queryByRole("button", { name: "Delete" })).toBeNull();
    fireEvent.click(sw);
    expect(on).toHaveBeenCalledWith(true);
    expect(sw).toHaveAttribute("aria-checked", "true");
    rerender(<QuestionFooter required={false} onDuplicate={dup} onDelete={del} />);
    fireEvent.click(screen.getByRole("button", { name: "Duplicate" }));
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(dup).toHaveBeenCalled(); expect(del).toHaveBeenCalled();
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "false");
  });
});

describe("SurveyProgressBar", () => {
  it("exposes progress with text and clamps", () => {
    const { container, rerender } = render(<SurveyProgressBar current={3} total={10} showText className="x" />);
    const bar = screen.getByRole("progressbar", { name: "Survey progress" });
    expect(bar).toHaveAttribute("aria-valuenow", "3");
    expect(bar).toHaveAttribute("aria-valuetext", "Question 3 of 10");
    expect((container.querySelector("[data-fill]") as HTMLElement).style.width).toBe("30%");
    expect(screen.getByText("Question 3 of 10")).toBeInTheDocument();
    rerender(<SurveyProgressBar current={50} total={10} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "10");
    rerender(<SurveyProgressBar current={1} total={0} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "1");
  });
});

describe("SurveyThanksCard", () => {
  it("shows defaults, stats and actions", () => {
    const { rerender } = render(<SurveyThanksCard className="x" />);
    expect(screen.getByRole("status")).toHaveClass("x");
    expect(screen.getByText("Thanks, you're done")).toBeInTheDocument();
    rerender(<SurveyThanksCard title="Sent" message="Bye" stats={[{ label: "Time", value: "2 min" }]} actions={<button>Again</button>} />);
    expect(screen.getByText("Sent")).toBeInTheDocument();
    expect(screen.getByText("2 min")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Again" })).toBeInTheDocument();
  });
});

describe("OptionResultBars", () => {
  const opts = [{ id: "a", label: "A", count: 10 }, { id: "b", label: "B", count: 30 }, { id: "c", label: "C", count: 0 }];
  it("shows share and count, marks the leader, can sort", () => {
    const { container, rerender } = render(<OptionResultBars options={opts} className="x" />);
    expect(screen.getByRole("list", { name: "Responses" })).toHaveClass("x");
    expect(screen.getByText("75% (30)")).toBeInTheDocument();
    expect(screen.getByText("0% (0)")).toBeInTheDocument();
    expect(container.querySelectorAll("[data-lead]")).toHaveLength(1);
    expect(screen.getAllByRole("listitem")[0]).toHaveTextContent("A");
    rerender(<OptionResultBars options={opts} sort showCount={false} />);
    expect(screen.getAllByRole("listitem")[0]).toHaveTextContent("B");
    expect(screen.getByText("75%")).toBeInTheDocument();
  });
  it("handles no responses", () => {
    const { container } = render(<OptionResultBars options={[{ id: "a", label: "A", count: 0 }]} />);
    expect(screen.getByText("0% (0)")).toBeInTheDocument();
    expect(container.querySelector("[data-lead]")).toBeNull();
  });
});

describe("DraftStatus", () => {
  it("shows text for each state and a retry for errors", () => {
    const retry = vi.fn();
    const { rerender } = render(<DraftStatus state="idle" className="x" />);
    expect(screen.getByRole("status")).toHaveClass("x");
    expect(screen.getByText("Unsaved changes")).toBeInTheDocument();
    rerender(<DraftStatus state="saving" />);
    expect(screen.getByText("Saving draft")).toBeInTheDocument();
    rerender(<DraftStatus state="saved" savedText="just now" />);
    expect(screen.getByText("Draft saved just now")).toBeInTheDocument();
    rerender(<DraftStatus state="error" onRetry={retry} />);
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(retry).toHaveBeenCalled();
  });
});

describe("FormPreviewFrame", () => {
  it("switches device width by click and arrows", () => {
    const on = vi.fn();
    const { container } = render(<FormPreviewFrame onDeviceChange={on}><p>Form</p></FormPreviewFrame>);
    const frame = () => container.querySelector("[data-frame]") as HTMLElement;
    expect(frame().style.width).toBe("100%");
    fireEvent.click(screen.getByRole("radio", { name: "Phone" }));
    expect(frame().style.width).toBe("360px");
    expect(on).toHaveBeenLastCalledWith("phone");
    fireEvent.keyDown(screen.getByRole("radio", { name: "Phone" }), { key: "ArrowRight" });
    expect(frame().style.width).toBe("768px");
    expect(screen.getByText("Form")).toBeInTheDocument();
  });
  it("accepts custom widths and a controlled device", () => {
    const { container } = render(<FormPreviewFrame device="phone" widths={{ phone: 320, tablet: 600 }} />);
    expect((container.querySelector("[data-frame]") as HTMLElement).style.width).toBe("320px");
    expect(screen.getByRole("radio", { name: "Phone" })).toHaveAttribute("aria-checked", "true");
  });
});
