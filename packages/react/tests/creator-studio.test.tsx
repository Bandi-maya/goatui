import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ContentCalendarCell, DraftStatusPipeline, PostComposer, ScheduledPostRow, AudienceInsightTile, ThumbnailPicker, PostRevenueRow, FollowerGrowthCard, CommentModerationRow, SponsorshipDealCard, IdeaBacklogCard, PublishingChecklist } from "../src";

describe("ContentCalendarCell", () => {
  it("caps items, counts the rest and fires click", () => {
    const onClick = vi.fn();
    const items = [1, 2, 3, 4].map((n) => ({ id: String(n), title: `P${n}`, status: "draft" as const }));
    render(<ContentCalendarCell day={3} items={items} today onClick={onClick} />);
    expect(screen.getByText("+2 more")).toBeInTheDocument();
    expect(screen.queryByText("P3")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Day 3, 4 items, today" }));
    expect(onClick).toHaveBeenCalled();
  });
});

describe("DraftStatusPipeline", () => {
  it("selects a stage", () => {
    const onValueChange = vi.fn();
    render(<DraftStatusPipeline value="a" onValueChange={onValueChange} stages={[{ id: "a", label: "Ideas", count: 3 }, { id: "b", label: "Live", count: 1 }]} />);
    expect(screen.getByRole("button", { name: /Ideas/ })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: /Live/ }));
    expect(onValueChange).toHaveBeenCalledWith("b");
  });
});

describe("PostComposer", () => {
  it("counts down and blocks over budget", () => {
    const onSubmit = vi.fn();
    const { rerender } = render(<PostComposer value="hello" maxLength={10} onValueChange={() => {}} onSubmit={onSubmit} />);
    expect(screen.getByText("5 left")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Post" }));
    expect(onSubmit).toHaveBeenCalledWith("hello");
    rerender(<PostComposer value="hello world!!" maxLength={10} onValueChange={() => {}} onSubmit={onSubmit} />);
    expect(screen.getByRole("alert")).toHaveTextContent("3 over");
    expect(screen.getByRole("button", { name: "Post" })).toBeDisabled();
    rerender(<PostComposer value="   " maxLength={10} onValueChange={() => {}} />);
    expect(screen.getByRole("button", { name: "Post" })).toBeDisabled();
  });
  it("reports typing", () => {
    const f = vi.fn();
    render(<PostComposer value="" onValueChange={f} />);
    fireEvent.change(screen.getByLabelText("Post text"), { target: { value: "x" } });
    expect(f).toHaveBeenCalledWith("x");
  });
});

describe("ScheduledPostRow", () => {
  it("shows actions only when handlers exist", () => {
    const onCancel = vi.fn();
    const { rerender } = render(<ScheduledPostRow title="T" channel="IG" when="Thu" status="failed" onCancel={onCancel} />);
    expect(screen.getByText("failed")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Reschedule" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Cancel T" }));
    expect(onCancel).toHaveBeenCalled();
    rerender(<ScheduledPostRow title="T" channel="IG" when="Thu" onReschedule={() => {}} />);
    expect(screen.getByRole("button", { name: "Reschedule" })).toBeInTheDocument();
  });
});

describe("AudienceInsightTile", () => {
  it("ranks segments by share", () => {
    render(<AudienceInsightTile title="Age" value="25 to 34" segments={[{ label: "A", share: 10 }, { label: "B", share: 60 }]} />);
    const items = screen.getAllByRole("listitem");
    expect(items[0]).toHaveTextContent("B");
    expect(items[1]).toHaveTextContent("A");
  });
});

describe("ThumbnailPicker", () => {
  const options = [{ id: "1", src: "a.png", alt: "One" }, { id: "2", src: "b.png", alt: "Two" }];
  it("picks by click and arrow key", () => {
    const f = vi.fn();
    render(<ThumbnailPicker options={options} value="1" onValueChange={f} />);
    expect(screen.getByRole("radio", { name: "One" })).toBeChecked();
    fireEvent.click(screen.getByRole("radio", { name: "Two" }));
    expect(f).toHaveBeenLastCalledWith("2");
    fireEvent.keyDown(screen.getByRole("radio", { name: "One" }), { key: "ArrowLeft" });
    expect(f).toHaveBeenLastCalledWith("2");
  });
});

describe("PostRevenueRow", () => {
  it("computes revenue per 1K and handles zero views", () => {
    const { rerender } = render(<PostRevenueRow title="T" published="Nov" revenue={500} views={50000} />);
    expect(screen.getByText("$10.00 per 1K")).toBeInTheDocument();
    rerender(<PostRevenueRow title="T" published="Nov" revenue={500} views={0} />);
    expect(screen.getByText("No views")).toBeInTheDocument();
  });
});

describe("FollowerGrowthCard", () => {
  it("shows signed delta and percent", () => {
    const { rerender } = render(<FollowerGrowthCard followers={1100} delta={100} period="30d" />);
    expect(screen.getByText(/\+100 \(\+10\.0%\)/)).toBeInTheDocument();
    rerender(<FollowerGrowthCard followers={900} delta={-100} period="30d" />);
    expect(screen.getByText(/-100 \(-10\.0%\)/)).toBeInTheDocument();
  });
});

describe("CommentModerationRow", () => {
  it("flags spam and offers actions only while pending", () => {
    const onAction = vi.fn();
    const { rerender } = render(<CommentModerationRow author="a" comment="c" post="p" time="1h" spamScore={0.8} onAction={onAction} />);
    expect(screen.getByText("Likely spam")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Hide" }));
    expect(onAction).toHaveBeenCalledWith("hide");
    rerender(<CommentModerationRow author="a" comment="c" post="p" time="1h" status="hidden" onAction={onAction} />);
    expect(screen.queryByRole("button", { name: "Hide" })).toBeNull();
    expect(screen.queryByText("Likely spam")).toBeNull();
  });
});

describe("SponsorshipDealCard", () => {
  it("formats the fee and marks the current stage", () => {
    render(<SponsorshipDealCard brand="N" campaign="C" fee={4500} stage="signed" deliverables="2 videos" due="Dec 18" />);
    expect(screen.getByText("$4,500")).toBeInTheDocument();
    expect(screen.getByText("signed, current")).toBeInTheDocument();
    expect(screen.getByText("2 videos, due Dec 18")).toBeInTheDocument();
  });
});

describe("IdeaBacklogCard", () => {
  it("votes and promotes", () => {
    const onVote = vi.fn(), onPromote = vi.fn();
    render(<IdeaBacklogCard title="Idea" format="Video" votes={3} voted onVote={onVote} onPromote={onPromote} />);
    const v = screen.getByRole("button", { name: "Vote for Idea, 3 votes" });
    expect(v).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(v);
    fireEvent.click(screen.getByRole("button", { name: "Start draft" }));
    expect(onVote).toHaveBeenCalled();
    expect(onPromote).toHaveBeenCalled();
  });
});

describe("PublishingChecklist", () => {
  it("blocks publish until required items are done", () => {
    const onPublish = vi.fn(), onToggle = vi.fn();
    const items = [{ id: "1", label: "Title", done: false, required: true }, { id: "2", label: "Captions", done: false }];
    const { rerender } = render(<PublishingChecklist items={items} onToggle={onToggle} onPublish={onPublish} />);
    expect(screen.getByRole("button", { name: "1 required left" })).toBeDisabled();
    fireEvent.click(screen.getByLabelText(/Title/));
    expect(onToggle).toHaveBeenCalledWith("1");
    rerender(<PublishingChecklist items={[{ ...items[0], done: true }, items[1]]} onToggle={onToggle} onPublish={onPublish} />);
    fireEvent.click(screen.getByRole("button", { name: "Publish" }));
    expect(onPublish).toHaveBeenCalled();
    expect(screen.getByText("1/2")).toBeInTheDocument();
  });
});
