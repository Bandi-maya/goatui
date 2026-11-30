import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Alert, StatusBadge, CountBadge, UserAvatar, CallToAction, NewsletterForm, FaqList } from "../src";

describe("Alert", () => {
  it("picks role by severity and applies variant classes", () => {
    const { rerender } = render(<Alert variant="destructive" title="Failed">Disk full</Alert>);
    expect(screen.getByRole("alert")).toHaveClass("bg-destructive/10");
    expect(screen.getByText("Failed")).toBeInTheDocument();
    rerender(<Alert variant="success" title="Saved" />);
    expect(screen.getByRole("status")).toHaveClass("bg-success/10");
  });
  it("dismisses itself, calls onDismiss, and can be controlled", async () => {
    const onDismiss = vi.fn();
    const { rerender } = render(<Alert dismissible onDismiss={onDismiss} title="Hi" />);
    await userEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Hi")).toBeNull();
    rerender(<Alert open onDismiss={onDismiss} title="Pinned" />);
    await userEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.getByText("Pinned")).toBeInTheDocument();
  });
  it("forwards ref and renders action", () => {
    const ref = createRef<HTMLDivElement>();
    render(<Alert ref={ref} action={<button>Undo</button>} className="x" />);
    expect(ref.current).toHaveClass("x");
    expect(screen.getByRole("button", { name: "Undo" })).toBeInTheDocument();
  });
});

describe("StatusBadge", () => {
  it("shows a status-coloured dot, optional pulse and hidden dot", () => {
    const { container, rerender } = render(<StatusBadge status="success" pulse>Live</StatusBadge>);
    expect(container.querySelector("[data-dot]")).toHaveClass("bg-success", "animate-pulse");
    expect(screen.getByText("Live")).toHaveClass("text-success");
    rerender(<StatusBadge hideDot>Plain</StatusBadge>);
    expect(container.querySelector("[data-dot]")).toBeNull();
  });
});

describe("CountBadge", () => {
  it("caps, hides zero and supports dot mode", () => {
    const { rerender, container } = render(<CountBadge count={120} />);
    expect(screen.getByText("99+")).toBeInTheDocument();
    expect(screen.getByLabelText("120 notifications")).toBeInTheDocument();
    rerender(<CountBadge count={0} />);
    expect(container).toBeEmptyDOMElement();
    rerender(<CountBadge count={0} showZero />);
    expect(screen.getByText("0")).toBeInTheDocument();
    rerender(<CountBadge count={1} dot />);
    expect(screen.getByLabelText("1 notification")).toHaveClass("size-2");
  });
});

describe("UserAvatar", () => {
  it("shows initials and an accessible presence status", () => {
    const { container } = render(<UserAvatar name="Asha Rao" status="online" size="lg" />);
    expect(screen.getByText("AR")).toBeInTheDocument();
    expect(container.querySelector("[data-status=online]")).toHaveClass("bg-success");
    expect(screen.getByText("online")).toHaveClass("sr-only");
  });
});

describe("CallToAction", () => {
  it("renders heading, copy and actions with tone classes", () => {
    render(<CallToAction tone="primary" align="split" eyebrow="New" title="Ship faster" description="Try it" actions={<button>Start</button>} data-testid="cta" />);
    expect(screen.getByRole("heading", { name: "Ship faster" })).toBeInTheDocument();
    expect(screen.getByTestId("cta")).toHaveClass("bg-primary", "sm:flex-row");
    expect(screen.getByRole("button", { name: "Start" })).toBeInTheDocument();
  });
});

describe("NewsletterForm", () => {
  it("rejects invalid email without calling onSubmit", async () => {
    const onSubmit = vi.fn();
    render(<NewsletterForm onSubmit={onSubmit} />);
    await userEvent.type(screen.getByLabelText("Email"), "nope");
    await userEvent.click(screen.getByRole("button", { name: "Subscribe" }));
    expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toHaveAttribute("aria-invalid", "true");
    expect(onSubmit).not.toHaveBeenCalled();
  });
  it("submits a valid email and shows success; shows error on reject", async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const { rerender } = render(<NewsletterForm onSubmit={onSubmit} />);
    await userEvent.type(screen.getByLabelText("Email"), "a@b.co");
    await userEvent.keyboard("{Enter}");
    expect(onSubmit).toHaveBeenCalledWith("a@b.co");
    expect(await screen.findByRole("status")).toHaveTextContent("on the list");
    rerender(<NewsletterForm key="2" onSubmit={() => Promise.reject(new Error("x"))} errorMessage="Nope" />);
    await userEvent.type(screen.getAllByLabelText("Email").at(-1)!, "a@b.co");
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(screen.getByText("Nope")).toBeInTheDocument());
  });
});

describe("FaqList", () => {
  const items = [
    { id: "a", question: "How do refunds work?", answer: "Within 30 days." },
    { id: "b", question: "Is there a free plan?", answer: "Yes, forever." },
  ];
  it("opens one answer at a time by default", async () => {
    render(<FaqList items={items} />);
    await userEvent.click(screen.getByText("How do refunds work?"));
    expect(screen.getByText("Within 30 days.")).toBeVisible();
    await userEvent.click(screen.getByText("Is there a free plan?"));
    await waitFor(() => expect(screen.queryByText("Within 30 days.")).toBeNull());
    expect(screen.getByText("Yes, forever.")).toBeVisible();
  });
  it("supports multiple open and defaultOpen", async () => {
    render(<FaqList items={items} multiple defaultOpen={["a", "b"]} />);
    expect(screen.getByText("Within 30 days.")).toBeVisible();
    expect(screen.getByText("Yes, forever.")).toBeVisible();
  });
  it("filters by search and shows the empty state", async () => {
    render(<FaqList items={items} searchable />);
    await userEvent.type(screen.getByRole("searchbox"), "free");
    expect(screen.queryByText("How do refunds work?")).toBeNull();
    expect(screen.getByText("Is there a free plan?")).toBeInTheDocument();
    await userEvent.clear(screen.getByRole("searchbox"));
    await userEvent.type(screen.getByRole("searchbox"), "zzz");
    expect(screen.getByRole("status")).toHaveTextContent("No questions match");
  });
});
