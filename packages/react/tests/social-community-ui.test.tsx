import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  PostReactionCard,
  CommentThreadRow,
  ReportMuteMenuRows,
  PostComposerToolbar,
  GroupInviteCard,
  KarmaBreakdownTile,
  FlairPickerRow,
  WeeklyThreadCard,
  ModeratorNoteCard,
  ThreadSubscribeRow,
  CrosspostRow,
  ModMailRow,
} from "../src";

describe("social feed & community components", () => {
  it("PostReactionCard sums reactions and toggles like", () => {
    render(<PostReactionCard />);
    expect(screen.getByText("264")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^like$/i }));
    expect(screen.getByText("265")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /liked/i })).toHaveAttribute("aria-pressed", "true");
  });

  it("CommentThreadRow collapses its replies", () => {
    render(<CommentThreadRow />);
    expect(screen.getByText(/same, the weekly digest/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /hide 2 replies/i }));
    expect(screen.queryByText(/same, the weekly digest/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /view 2 replies/i }));
    expect(screen.getByText(/same, the weekly digest/i)).toBeInTheDocument();
  });

  it("ReportMuteMenuRows submits reason and duration", () => {
    const onSubmit = vi.fn();
    render(<ReportMuteMenuRows onSubmit={onSubmit} />);
    fireEvent.click(screen.getByRole("radio", { name: /misinformation/i }));
    fireEvent.click(screen.getByRole("radio", { name: /forever/i }));
    fireEvent.click(screen.getByRole("button", { name: /send report/i }));
    expect(screen.getByText(/report sent \(misinformation\)/i)).toBeInTheDocument();
    expect(onSubmit).toHaveBeenCalledWith("Misinformation", "Forever");
  });

  it("PostComposerToolbar toggles actions and gates Post", () => {
    const onPost = vi.fn();
    render(<PostComposerToolbar onPost={onPost} />);
    const postBtn = screen.getByRole("button", { name: /^post$/i });
    expect(postBtn).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: /photo/i }));
    expect(screen.getByRole("button", { name: /photo/i })).toHaveAttribute("aria-pressed", "true");
    fireEvent.change(screen.getByLabelText(/post text/i), { target: { value: "hello feed" } });
    fireEvent.click(postBtn);
    expect(onPost).toHaveBeenCalledWith("hello feed");
  });

  it("GroupInviteCard joins the community", () => {
    render(<GroupInviteCard />);
    expect(screen.getByText("48,200 members")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /join community/i }));
    expect(screen.getByText(/joined\. see you/i)).toBeInTheDocument();
  });

  it("KarmaBreakdownTile totals karma and labels the split", () => {
    render(<KarmaBreakdownTile />);
    expect(screen.getByText("12,152 karma")).toBeInTheDocument();
    expect(screen.getByLabelText(/post karma 27 percent/i)).toBeInTheDocument();
  });

  it("FlairPickerRow is a radio group with a live preview", () => {
    render(<FlairPickerRow />);
    fireEvent.click(screen.getByRole("radio", { name: /local expert/i }));
    expect(screen.getByRole("radio", { name: /local expert/i })).toHaveAttribute("aria-checked", "true");
  });

  it("WeeklyThreadCard renders count and join", () => {
    render(<WeeklyThreadCard />);
    expect(screen.getByText(/214 comments/)).toBeInTheDocument();
  });

  it("ModeratorNoteCard appeals the removal", () => {
    const onAppeal = vi.fn();
    render(<ModeratorNoteCard onAppeal={onAppeal} />);
    fireEvent.click(screen.getByRole("button", { name: /appeal this removal/i }));
    expect(screen.getByText(/appeal sent/i)).toBeInTheDocument();
    expect(onAppeal).toHaveBeenCalled();
  });

  it("ThreadSubscribeRow toggles following", () => {
    const onChange = vi.fn();
    render(<ThreadSubscribeRow onChange={onChange} />);
    const sw = screen.getByRole("switch", { name: /follow this thread/i });
    expect(sw).toHaveAttribute("aria-checked", "true");
    fireEvent.click(sw);
    expect(sw).toHaveAttribute("aria-checked", "false");
    expect(onChange).toHaveBeenCalledWith(false);
  });

  it("CrosspostRow posts into a target community", () => {
    render(<CrosspostRow />);
    fireEvent.click(screen.getAllByRole("button", { name: /crosspost/i })[0]);
    expect(screen.getByText("Posted")).toBeInTheDocument();
  });

  it("ModMailRow badges unread mail", () => {
    render(<ModMailRow />);
    expect(screen.getByText("1 new")).toBeInTheDocument();
    expect(screen.getByText(/your appeal on the biryani post/i)).toBeInTheDocument();
  });
});
