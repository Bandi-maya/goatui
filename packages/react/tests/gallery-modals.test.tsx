import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ConfirmModal } from "../src/components/confirm-modal";
import { PromptModal } from "../src/components/prompt-modal";
import { SlideSheet } from "../src/components/slide-sheet";
import { Lightbox } from "../src/components/lightbox";
import { StepModal } from "../src/components/step-modal";

describe("ConfirmModal", () => {
  it("opens from the trigger, confirms and closes", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<ConfirmModal trigger={<button>Delete</button>} title="Delete project?" description="This cannot be undone." confirmLabel="Delete it" onConfirm={fn} />);
    expect(screen.queryByRole("alertdialog")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Delete" }));
    const dlg = screen.getByRole("alertdialog", { name: "Delete project?" });
    expect(dlg).toHaveAccessibleDescription("This cannot be undone.");
    await user.click(screen.getByRole("button", { name: "Delete it" }));
    expect(fn).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  });
  it("cancel calls onCancel and does not confirm", async () => {
    const user = userEvent.setup();
    const ok = vi.fn();
    const cancel = vi.fn();
    render(<ConfirmModal defaultOpen title="Sure?" onConfirm={ok} onCancel={cancel} />);
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(cancel).toHaveBeenCalled();
    expect(ok).not.toHaveBeenCalled();
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  });
  it("shows a busy state while an async confirm runs", async () => {
    const user = userEvent.setup();
    let done: () => void = () => {};
    render(<ConfirmModal defaultOpen title="Run" tone="danger" onConfirm={() => new Promise<void>((r) => (done = r))} />);
    await user.click(screen.getByRole("button", { name: "Confirm" }));
    expect(screen.getByRole("button", { name: "Confirm" })).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled();
    done();
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  });
  it("is not dismissed by outside click but Escape closes it", async () => {
    const user = userEvent.setup();
    render(<ConfirmModal defaultOpen title="Keep" />);
    fireEvent.pointerDown(document.body);
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  });
});

describe("PromptModal", () => {
  it("validates, then submits the trimmed value", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<PromptModal defaultOpen title="Rename" label="Name" onSubmit={fn} validate={(v) => (v.length < 3 ? "Too short" : undefined)} />);
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(screen.getByRole("alert")).toHaveTextContent("This field is required");
    await user.type(screen.getByLabelText("Name"), "ab");
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Too short");
    expect(screen.getByLabelText("Name")).toHaveAttribute("aria-invalid", "true");
    await user.type(screen.getByLabelText("Name"), "c  ");
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(fn).toHaveBeenCalledWith("abc");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
  it("starts from defaultValue and submits with Enter", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<PromptModal defaultOpen title="Rename" label="Name" defaultValue="Plan" onSubmit={fn} />);
    expect(screen.getByLabelText("Name")).toHaveValue("Plan");
    await user.type(screen.getByLabelText("Name"), "s{Enter}");
    expect(fn).toHaveBeenCalledWith("Plans");
  });
});

describe("SlideSheet", () => {
  it("opens from the trigger with its content and footer, closes with the close button", async () => {
    const user = userEvent.setup();
    render(<SlideSheet trigger={<button>Filters</button>} title="Filters" description="Narrow results" footer={<button>Apply</button>}><p>Body</p></SlideSheet>);
    await user.click(screen.getByRole("button", { name: "Filters" }));
    expect(screen.getByRole("dialog", { name: "Filters" })).toBeInTheDocument();
    expect(screen.getByText("Body")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Apply" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
  it.each([["left", "inset-y-0"], ["bottom", "bottom-0"], ["top", "top-0"], ["right", "right-0"]] as const)("places the %s sheet on its edge", (side, cls) => {
    render(<SlideSheet defaultOpen side={side} title="S" />);
    expect(screen.getByRole("dialog").className).toContain(cls);
  });
  it("is controlled", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<SlideSheet open title="Ctl" onOpenChange={fn} />);
    await user.keyboard("{Escape}");
    expect(fn).toHaveBeenCalledWith(false);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});

const imgs = [
  { src: "/a.jpg", alt: "First", caption: "One" },
  { src: "/b.jpg", alt: "Second", caption: "Two" },
  { src: "/c.jpg", alt: "Third" },
];

describe("Lightbox", () => {
  it("shows the image, counter and navigates with buttons and keys", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<Lightbox images={imgs} defaultOpen onIndexChange={fn} />);
    expect(screen.getByAltText("First")).toBeInTheDocument();
    expect(screen.getByText("1 / 3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous image" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Next image" }));
    expect(screen.getByAltText("Second")).toBeInTheDocument();
    expect(fn).toHaveBeenCalledWith(1);
    screen.getByRole("button", { name: "Next image" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByText("3 / 3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next image" })).toBeDisabled();
    screen.getByRole("button", { name: "Previous image" }).focus();
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByAltText("Second")).toBeInTheDocument();
  });
  it("wraps when loop is on and handles no images", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<Lightbox images={imgs} defaultOpen loop defaultIndex={2} />);
    await user.click(screen.getByRole("button", { name: "Next image" }));
    expect(screen.getByAltText("First")).toBeInTheDocument();
    unmount();
    render(<Lightbox images={[]} defaultOpen />);
    expect(screen.getByText("No images")).toBeInTheDocument();
  });
});

describe("StepModal", () => {
  const steps = [
    { id: "1", title: "Account", content: <p>Account step</p> },
    { id: "2", title: "Plan", content: <p>Plan step</p>, canContinue: false },
    { id: "3", title: "Done", content: <p>Done step</p> },
  ];
  it("moves between steps, blocks when canContinue is false and finishes", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    const { rerender } = render(<StepModal steps={steps} defaultOpen title="Setup" onFinish={fn} />);
    expect(screen.getByText("Account step")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Back" })).toBeDisabled();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "1");
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("Plan step")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
    rerender(<StepModal steps={[steps[0], { ...steps[1], canContinue: true }, steps[2]]} defaultOpen title="Setup" onFinish={fn} />);
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "3");
    await user.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByText("Plan step")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Next" }));
    await user.click(screen.getByRole("button", { name: "Finish" }));
    expect(fn).toHaveBeenCalled();
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});
