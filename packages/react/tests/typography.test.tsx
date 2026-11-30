import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { Prose } from "../src/components/prose";
import { Article } from "../src/components/article";
import { Lead } from "../src/components/lead";
import { PullQuote } from "../src/components/pull-quote";
import { Byline } from "../src/components/byline";
import { Figure } from "../src/components/figure";
import { DefinitionList } from "../src/components/definition-list";
import { FootnoteRef, Footnotes } from "../src/components/footnotes";
import { DropCap } from "../src/components/drop-cap";
import { StatCallout } from "../src/components/stat-callout";
import { KeyTakeaways } from "../src/components/key-takeaways";
import { ReadingTime, readingMinutes } from "../src/components/reading-time";
import { AuthorCard } from "../src/components/author-card";

describe("typography", () => {
  it("prose wraps children, merges className last and forwards ref", () => {
    const ref = createRef<HTMLDivElement>();
    render(<Prose ref={ref} size="lg" className="max-w-none"><p>hi</p></Prose>);
    expect(ref.current).toHaveTextContent("hi");
    expect(ref.current!.className).toContain("max-w-none");
    expect(ref.current!.className).not.toContain("max-w-[65ch]");
    expect(ref.current!.className).toContain("text-lg");
  });
  it("article has h1, lead, meta and a labelled aside", () => {
    render(<Article kicker="Guide" title="Hello" lead="Intro" meta={<span>meta</span>} aside={<p>toc</p>} asideLabel="Contents"><p>body</p></Article>);
    expect(screen.getByRole("heading", { level: 1, name: "Hello" })).toBeInTheDocument();
    expect(screen.getByText("Intro")).toBeInTheDocument();
    expect(screen.getByText("meta")).toBeInTheDocument();
    expect(screen.getByRole("complementary", { name: "Contents" })).toHaveTextContent("toc");
    expect(screen.getByRole("article")).toHaveTextContent("body");
  });
  it("article without aside has no complementary landmark", () => {
    render(<Article title="T">x</Article>);
    expect(screen.queryByRole("complementary")).toBeNull();
  });
  it("lead renders a paragraph", () => {
    render(<Lead>standfirst</Lead>);
    expect(screen.getByText("standfirst").tagName).toBe("P");
  });
  it("pull quote uses blockquote and figcaption", () => {
    const { container } = render(<PullQuote author="Ada" authorRole="Engineer" citeUrl="https://x.test">Words</PullQuote>);
    expect(container.querySelector("blockquote")).toHaveAttribute("cite", "https://x.test");
    expect(container.querySelector("figcaption")).toHaveTextContent("Ada, Engineer");
  });
  it("pull quote without attribution has no caption", () => {
    const { container } = render(<PullQuote>Words</PullQuote>);
    expect(container.querySelector("figcaption")).toBeNull();
  });
  it("byline joins names and sets time datetime", () => {
    const { rerender, container } = render(<Byline authors={["A", "B", "C"]} date="2026-03-05" />);
    expect(screen.getByText("A, B, and C")).toBeInTheDocument();
    const t = container.querySelector("time")!;
    expect(t).toHaveAttribute("datetime", "2026-03-05T00:00:00.000Z");
    expect(t).toHaveTextContent("March 5, 2026");
    rerender(<Byline authors={["A", "B"]} date="nope" />);
    expect(screen.getByText("A and B")).toBeInTheDocument();
    expect(container.querySelector("time")).toBeNull();
  });
  it("figure puts caption below or above", () => {
    const { container, rerender } = render(<Figure caption="Cap" credit="Photo: X"><img alt="a" src="/a.png" /></Figure>);
    expect(container.querySelector("figure")!.lastElementChild!.tagName).toBe("FIGCAPTION");
    expect(screen.getByText("Photo: X")).toBeInTheDocument();
    rerender(<Figure caption="Cap" captionSide="above"><img alt="a" src="/a.png" /></Figure>);
    expect(container.querySelector("figure")!.firstElementChild!.tagName).toBe("FIGCAPTION");
  });
  it("figure without caption renders none", () => {
    const { container } = render(<Figure><img alt="a" src="/a.png" /></Figure>);
    expect(container.querySelector("figcaption")).toBeNull();
  });
  it("definition list supports several definitions per term", () => {
    const { container } = render(<DefinitionList items={[{ term: "Lens", definition: ["One", "Two"] }, { term: "Token", definition: "Three" }]} />);
    expect(container.querySelectorAll("dt")).toHaveLength(2);
    expect(container.querySelectorAll("dd")).toHaveLength(3);
  });
  it("footnote ref links to its note and back", () => {
    render(<><p>Text<FootnoteRef id={1} /></p><Footnotes notes={[{ id: 1, content: "Source" }]} /></>);
    const ref = screen.getByRole("link", { name: "Footnote 1" });
    expect(ref).toHaveAttribute("href", "#fn-1");
    expect(ref).toHaveAttribute("id", "fnref-1");
    expect(ref.className).toContain("after:size-11");
    expect(document.getElementById("fn-1")).toHaveTextContent("Source");
    expect(screen.getByRole("link", { name: "Back to text 1" })).toHaveAttribute("href", "#fnref-1");
  });
  it("footnotes honour idPrefix", () => {
    render(<><FootnoteRef id="a" idPrefix="x" /><Footnotes idPrefix="x" notes={[{ id: "a", content: "N" }]} /></>);
    expect(screen.getByRole("link", { name: "Footnote a" })).toHaveAttribute("href", "#x-a");
    expect(document.getElementById("x-a")).not.toBeNull();
  });
  it("drop cap keeps the text whole and handles empty", () => {
    const { container, rerender } = render(<DropCap>Once upon</DropCap>);
    expect(container.querySelector("p")!.textContent).toBe("Once upon");
    expect(container.querySelector("span")!.textContent).toBe("O");
    rerender(<DropCap>{""}</DropCap>);
    expect(container.querySelector("p")!.textContent).toBe("");
  });
  it("stat callout shows value, label and source", () => {
    render(<StatCallout value="92%" label="of tests pass" source="CI, March" />);
    expect(screen.getByText("92%")).toBeInTheDocument();
    expect(screen.getByText("of tests pass")).toBeInTheDocument();
    expect(screen.getByText("CI, March")).toBeInTheDocument();
  });
  it("key takeaways renders a list under the chosen heading level", () => {
    render(<KeyTakeaways headingLevel={3} items={["one", "two"]} />);
    expect(screen.getByRole("heading", { level: 3, name: "Key takeaways" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });
  it("reading time counts words and prefers minutes", () => {
    expect(readingMinutes("")).toBe(1);
    expect(readingMinutes(Array(401).fill("w").join(" "))).toBe(3);
    const { rerender, container } = render(<ReadingTime text={Array(400).fill("w").join(" ")} />);
    expect(screen.getByText("2 min read")).toBeInTheDocument();
    rerender(<ReadingTime minutes={7} text="short" />);
    expect(screen.getByText("7 min read")).toBeInTheDocument();
    rerender(<ReadingTime />);
    expect(container.firstChild).toBeNull();
  });
  it("author card shows initials without image, links and bio", () => {
    render(<AuthorCard name="Ananya Rao" jobTitle="Design lead" bio="Writes." links={[{ label: "Site", href: "https://a.test" }]} />);
    expect(screen.getByText("AR")).toBeInTheDocument();
    expect(screen.getByRole("complementary", { name: "About Ananya Rao" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Site" })).toHaveAttribute("href", "https://a.test");
    expect(screen.getByRole("link", { name: "Site" }).className).toContain("min-h-11");
  });
  it("author card uses an image when given", () => {
    const { container } = render(<AuthorCard name="B" imageSrc="/b.png" />);
    expect(container.querySelector("img")).toHaveAttribute("src", "/b.png");
    expect(screen.queryByText("B")).toBeInTheDocument();
  });
});
