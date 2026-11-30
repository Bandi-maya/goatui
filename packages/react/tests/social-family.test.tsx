import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SocialPostCard, PollCard, StoryRow, FollowerList, FollowButton, ProfileHeader, SocialStats, ReactionPicker, ReactionSummary, ShareSheet, EventInviteCard, GroupMemberGrid, LiveRoomCard, SocialCommentList, SocialLinkPreview, formatCount, formatRelative } from "../src/social";

const NOW = new Date("2026-11-29T12:00:00Z");

describe("utils", () => {
  it("formats counts and relative time", () => {
    expect(formatCount(999)).toBe("999");
    expect(formatCount(12400)).toMatch(/12\.4K|12,4K/);
    expect(formatRelative(new Date("2026-11-29T11:00:00Z"), NOW)).toMatch(/hour/);
  });
});

describe("SocialPostCard", () => {
  it("renders, toggles like uncontrolled, fires actions, forwards ref", async () => {
    const ref = createRef<HTMLElement>();
    const onLike = vi.fn(), onComment = vi.fn(), onShare = vi.fn();
    render(<SocialPostCard ref={ref} author="Asha" postedAt="2026-11-29T11:00:00Z" now={NOW} content="Hello" likes={3} comments={1} onLikeChange={onLike} onComment={onComment} onShare={onShare} className="x" />);
    expect(ref.current).toHaveClass("x");
    expect(screen.getByText("Hello")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /like/i }));
    expect(onLike).toHaveBeenCalledWith(true);
    await userEvent.click(screen.getByRole("button", { name: /comment/i }));
    await userEvent.click(screen.getByRole("button", { name: /share/i }));
    expect(onComment).toHaveBeenCalled();
    expect(onShare).toHaveBeenCalled();
  });
});

describe("PollCard", () => {
  const options = [{ id: "a", label: "Cats", votes: 3 }, { id: "b", label: "Dogs", votes: 1 }];
  it("votes then shows percentages", async () => {
    const onVote = vi.fn();
    render(<PollCard question="Pets?" options={options} onVote={onVote} />);
    expect(screen.getAllByRole("radio")).toHaveLength(2);
    await userEvent.click(screen.getByRole("radio", { name: "Dogs" }));
    expect(onVote).toHaveBeenCalledWith("b");
    expect(screen.getByText("75%")).toBeInTheDocument();
    expect(screen.getByLabelText("Your vote")).toBeInTheDocument();
  });
  it("closed polls show results and zero votes do not divide by zero", () => {
    render(<PollCard question="Q" closed options={[{ id: "a", label: "A", votes: 0 }]} />);
    expect(screen.queryByRole("radio")).toBeNull();
    expect(screen.getByText("0%")).toBeInTheDocument();
    expect(screen.getByText(/Final results/)).toBeInTheDocument();
  });
});

describe("StoryRow", () => {
  it("opens stories and adds", async () => {
    const onOpen = vi.fn(), onAdd = vi.fn();
    render(<StoryRow stories={[{ id: "1", name: "Asha" }, { id: "2", name: "Ravi", seen: true }]} onOpen={onOpen} onAdd={onAdd} />);
    await userEvent.click(screen.getByRole("button", { name: /Ravi/ }));
    expect(onOpen).toHaveBeenCalledWith("2");
    await userEvent.click(screen.getByRole("button", { name: /your story/i }));
    expect(onAdd).toHaveBeenCalled();
  });
});

describe("FollowButton", () => {
  it("toggles and shows accessible name", async () => {
    const fn = vi.fn();
    render(<FollowButton name="Asha" onFollowChange={fn} />);
    const b = screen.getByRole("button", { name: "Follow Asha" });
    await userEvent.click(b);
    expect(fn).toHaveBeenCalledWith(true);
    await waitFor(() => expect(screen.getByRole("button", { name: /Asha/ })).toHaveAttribute("aria-pressed", "true"));
  });
  it("keeps state when the handler rejects", async () => {
    render(<FollowButton name="Asha" onFollowChange={() => Promise.reject(new Error("x"))} />);
    await userEvent.click(screen.getByRole("button"));
    await waitFor(() => expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "false"));
  });
});

describe("FollowerList", () => {
  it("lists people, hides button for self, and shows empty text", () => {
    const { rerender } = render(<FollowerList people={[{ id: "1", name: "Asha" }, { id: "2", name: "Me", isSelf: true }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getAllByRole("button")).toHaveLength(1);
    rerender(<FollowerList people={[]} emptyText="Nobody yet" />);
    expect(screen.getByText("Nobody yet")).toBeInTheDocument();
  });
});

describe("ProfileHeader and SocialStats", () => {
  it("renders name, verified, stats as links", () => {
    render(<ProfileHeader name="Asha Rao" handle="asha" verified bio="Hi" stats={[{ label: "Followers", value: 1200, href: "/f" }]} actions={<button>Edit</button>} />);
    expect(screen.getByRole("heading", { name: /Asha Rao/ })).toBeInTheDocument();
    expect(screen.getByLabelText(/verified/i)).toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveAttribute("href", "/f");
    expect(screen.getByRole("button", { name: "Edit" })).toBeInTheDocument();
  });
  it("SocialStats forwards ref", () => {
    const ref = createRef<HTMLDListElement>();
    render(<SocialStats ref={ref} stats={[{ label: "Posts", value: 4 }]} />);
    expect(ref.current).not.toBeNull();
    expect(screen.getByText("Posts")).toBeInTheDocument();
  });
});

describe("ReactionPicker and ReactionSummary", () => {
  it("selects and deselects", async () => {
    const fn = vi.fn();
    render(<ReactionPicker onValueChange={fn} />);
    const first = screen.getAllByRole("radio")[0];
    await userEvent.click(first);
    expect(fn).toHaveBeenLastCalledWith(expect.any(String));
    await userEvent.click(first);
    expect(fn).toHaveBeenLastCalledWith(null);
  });
  it("summary chips toggle", async () => {
    const fn = vi.fn();
    render(<ReactionSummary reactions={[{ emoji: "👍", count: 2, mine: true, label: "Like" }, { emoji: "❤️", count: 1 }]} onToggle={fn} />);
    await userEvent.click(screen.getAllByRole("button")[1]);
    expect(fn).toHaveBeenCalledWith("❤️");
    expect(screen.getAllByRole("button")[0]).toHaveAttribute("aria-pressed", "true");
  });
});

describe("ShareSheet", () => {
  it("copies the link and calls onShare", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    const onShare = vi.fn(), onCopied = vi.fn();
    render(<ShareSheet open url="https://x.test/p/1" targets={[{ id: "wa", label: "WhatsApp" }]} onShare={onShare} onCopied={onCopied} />);
    await userEvent.click(screen.getByRole("button", { name: "WhatsApp" }));
    expect(onShare).toHaveBeenCalledWith("wa");
    await userEvent.click(screen.getByRole("button", { name: "Copy link" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument());
    expect(onCopied).toHaveBeenCalled();
  });
  it("renders nothing when closed", () => {
    render(<ShareSheet open={false} url="u" />);
    expect(screen.queryByText("Share")).toBeNull();
  });
});

describe("EventInviteCard", () => {
  it("shows details and RSVP choice", async () => {
    const fn = vi.fn();
    render(<EventInviteCard title="Picnic" startsAt="2026-12-05T10:00:00Z" timeZone="UTC" location="Park" host="Asha" goingCount={5} attendees={[{ name: "A" }]} onRsvpChange={fn} />);
    expect(screen.getByText("Picnic")).toBeInTheDocument();
    expect(screen.getByText("5 going")).toBeInTheDocument();
    await userEvent.click(screen.getByText("Going"));
    expect(fn).toHaveBeenCalledWith("going");
  });
});

describe("GroupMemberGrid", () => {
  it("caps with a more tile and selects", async () => {
    const onSelect = vi.fn(), more = vi.fn();
    const members = ["A", "B", "C"].map((n) => ({ id: n, name: n, role: n === "A" ? ("admin" as const) : ("member" as const) }));
    render(<GroupMemberGrid members={members} max={2} onSelect={onSelect} onShowMore={more} />);
    expect(screen.getByText("admin")).toBeInTheDocument();
    await userEvent.click(screen.getByText("+1"));
    expect(more).toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: /^B/ }));
    expect(onSelect).toHaveBeenCalledWith("B");
  });
});

describe("LiveRoomCard", () => {
  it("joins when live and disables when ended", async () => {
    const fn = vi.fn();
    const { rerender } = render(<LiveRoomCard title="Chat" host="Asha" listeners={1500} onJoin={fn} />);
    expect(screen.getByText("Live")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Join" }));
    expect(fn).toHaveBeenCalled();
    rerender(<LiveRoomCard title="Chat" host="Asha" ended onJoin={fn} />);
    expect(screen.getByRole("button", { name: "Join" })).toBeDisabled();
    expect(screen.getByText("Ended")).toBeInTheDocument();
  });
});

describe("SocialCommentList", () => {
  const comments = [{ id: "1", author: "Asha", text: "Nice", postedAt: "2026-11-29T11:00:00Z", likes: 2, replies: [{ id: "2", author: "Ravi", text: "Agree", postedAt: "2026-11-29T11:30:00Z" }] }];
  it("renders nested replies and fires actions; reply only on top level", async () => {
    const onReply = vi.fn(), onLike = vi.fn();
    render(<SocialCommentList comments={comments} now={NOW} onReply={onReply} onLike={onLike} />);
    expect(screen.getByText("Agree")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Reply" })).toHaveLength(1);
    await userEvent.click(screen.getByRole("button", { name: /Reply/ }));
    expect(onReply).toHaveBeenCalledWith("1");
    await userEvent.click(screen.getByRole("button", { name: /Like · 2/ }));
    expect(onLike).toHaveBeenCalledWith("1", true);
  });
  it("shows empty text", () => {
    render(<SocialCommentList comments={[]} />);
    expect(screen.getByText("No comments yet.")).toBeInTheDocument();
  });
});

describe("SocialLinkPreview", () => {
  it("is a safe external link with host fallback", () => {
    const ref = createRef<HTMLAnchorElement>();
    render(<SocialLinkPreview ref={ref} href="https://www.example.com/a" title="T" description="D" />);
    const a = screen.getByRole("link");
    expect(a).toHaveAttribute("rel", "noopener noreferrer");
    expect(a).toHaveAttribute("target", "_blank");
    expect(screen.getByText("example.com")).toBeInTheDocument();
    expect(ref.current).toBe(a);
  });
});
