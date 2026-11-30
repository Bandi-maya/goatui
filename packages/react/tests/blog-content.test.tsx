import * as React from "react";
import { describe, expect, it, beforeAll, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import {
  ArticleHeader,
  AuthorCard,
  ReadingProgress,
  TocRail,
  PullQuote,
  CalloutBox,
  RelatedPostsGrid,
  NewsletterInlineForm,
  ShareBar,
  TagCloud,
  CodeBlock,
  PostListRow,
} from "../src";

beforeAll(() => {
  class IO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  (globalThis as unknown as { IntersectionObserver: typeof IO }).IntersectionObserver = IO;
});
afterEach(cleanup);

describe("blog and content", () => {
  it("ArticleHeader renders tags, title, standfirst and meta", () => {
    render(
      <ArticleHeader
        aria-label="AH"
        tags={[{ label: "Design", href: "/tags/design" }, { label: "News" }]}
        title="A long title"
        standfirst="The short version."
        authorName="Asha"
        date="Nov 29"
        readingTime="4 min"
      />
    );
    expect(screen.getByRole("region", { name: "AH" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "A long title", level: 1 })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Design" }).getAttribute("href")).toBe("/tags/design");
    expect(screen.getByText("4 min")).toBeTruthy();
  });


  it("ReadingProgress reflects a controlled value", () => {
    render(<ReadingProgress aria-label="RP" value={42} />);
    const bar = screen.getByRole("progressbar", { name: "RP" });
    expect(bar.getAttribute("aria-valuenow")).toBe("42");
  });

  it("TocRail marks the active item and switches on click", () => {
    render(
      <TocRail
        aria-label="TOC"
        items={[{ id: "intro", label: "Intro" }, { id: "deep", label: "Deep dive", level: 3 }]}
        defaultActiveId="intro"
      />
    );
    const nav = screen.getByRole("navigation", { name: "TOC" });
    expect(nav).toBeTruthy();
    const deep = screen.getByRole("link", { name: "Deep dive" });
    expect(deep.getAttribute("href")).toBe("#deep");
    fireEvent.click(deep);
    expect(deep.getAttribute("aria-current")).toBe("location");
    expect(screen.getByRole("link", { name: "Intro" }).getAttribute("aria-current")).toBeNull();
  });


  it("CalloutBox collapses and expands via its header button", () => {
    render(
      <CalloutBox aria-label="CBX" variant="tip" title="Pro tip" defaultOpen>
        <p>Hidden wisdom.</p>
      </CalloutBox>
    );
    const btn = screen.getByRole("button", { name: /Pro tip/ });
    expect(btn.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Hidden wisdom.")).toBeTruthy();
    fireEvent.click(btn);
    expect(btn.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(btn);
    expect(btn.getAttribute("aria-expanded")).toBe("true");
  });

  it("RelatedPostsGrid renders linked post cards", () => {
    render(
      <RelatedPostsGrid
        aria-label="RPG"
        posts={[
          { title: "First", href: "/p/1", tag: "Guide", excerpt: "Read more.", date: "Nov 1" },
          { title: "Second", href: "/p/2" },
        ]}
      />
    );
    expect(screen.getByRole("heading", { name: "Related reading" })).toBeTruthy();
    expect(screen.getByRole("link", { name: /First/ }).getAttribute("href")).toBe("/p/1");
    expect(screen.getByText("Guide")).toBeTruthy();
  });

  it("NewsletterInlineForm validates email and shows success", async () => {
    let got = "";
    render(<NewsletterInlineForm aria-label="NL" onSubscribe={(e) => { got = e; }} />);
    const input = screen.getByLabelText("Email address");
    fireEvent.change(input, { target: { value: "nope" } });
    fireEvent.click(screen.getByRole("button", { name: "Subscribe" }));
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(got).toBe("");
    fireEvent.change(input, { target: { value: "a@b.co" } });
    fireEvent.click(screen.getByRole("button", { name: "Subscribe" }));
    await screen.findByText("You are on the list.");
    expect(got).toBe("a@b.co");
  });

  it("ShareBar renders item buttons and a copy-link action", () => {
    render(
      <ShareBar
        aria-label="SB"
        items={[{ label: "Post to X", href: "https://x.example" }, { label: "Email", onClick: () => {} }]}
        copyLink
        linkUrl="https://blog.example/post"
      />
    );
    expect(screen.getByRole("link", { name: "Post to X" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Email" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Copy link" }));
    expect(screen.getByText("Copied")).toBeTruthy();
  });

  it("TagCloud sizes by weight and links tags", () => {
    render(
      <TagCloud
        aria-label="TC"
        title="Topics"
        items={[{ label: "react", href: "/t/react", count: 12, weight: 3 }, { label: "css", weight: 1 }]}
      />
    );
    const react = screen.getByRole("link", { name: /react/ });
    expect(react.className).toContain("font-semibold");
    expect(screen.getByText("12")).toBeTruthy();
    expect(screen.getByText("css").className).toContain("text-xs");
  });

  it("CodeBlock shows filename, line numbers and copy feedback", () => {
    render(<CodeBlock aria-label="CBL" filename="app.ts" code={"const a = 1;\nconst b = 2;"} lineNumbers />);
    expect(screen.getByText("app.ts")).toBeTruthy();
    expect(screen.getByText("const a = 1;")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Copy code" }));
    expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy();
  });

  it("PostListRow links a row with date, excerpt and tag", () => {
    render(<PostListRow aria-label="PLR" title="Ship week notes" href="/p/3" date="Nov 20" excerpt="What went out." tag="Notes" />);
    const link = screen.getByRole("link", { name: /Ship week notes/ });
    expect(link.getAttribute("href")).toBe("/p/3");
    expect(screen.getByText("What went out.")).toBeTruthy();
    expect(screen.getByText("Notes")).toBeTruthy();
  });
});
