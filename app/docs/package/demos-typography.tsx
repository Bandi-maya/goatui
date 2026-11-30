"use client";

import * as React from "react";
import type { ReactElement } from "react";
import { Article, AuthorCard, Byline, DefinitionList, DropCap, Figure, FootnoteRef, Footnotes, KeyTakeaways, Lead, Prose, PullQuote, ReadingTime, StatCallout } from "@goatui/react";

const Frame = ({ children }: { children: React.ReactNode }) => <div className="max-w-xl rounded-xl border border-border bg-background p-5">{children}</div>;

export const TYPOGRAPHY_DEMOS: Record<string, () => ReactElement> = {
  prose: () => (
    <Frame>
      <Prose>
        <h2>Design tokens</h2>
        <p>Tokens keep <code>color</code> and spacing in one place. Read the <a href="#prose">guide</a>.</p>
        <ul><li>Name by purpose</li><li>Alias, do not copy</li></ul>
        <blockquote>Change one value, change the system.</blockquote>
      </Prose>
    </Frame>
  ),
  article: () => (
    <Frame>
      <Article kicker="Guide" title="Why tokens come first" lead="A short tour of the token ladder." meta={<Byline authors={["Ananya Rao"]} date="2026-03-05" />} aside={<p className="text-sm text-muted-foreground">On this page: Intro, Ladder</p>}>
        <Prose><p>Start with names, then values.</p></Prose>
      </Article>
    </Frame>
  ),
  lead: () => <Frame><Lead>A short intro that sets up the article and says why it matters.</Lead></Frame>,
  "pull-quote": () => <Frame><PullQuote author="Ada Lovelace" authorRole="Mathematician">The engine might compose elaborate pieces of music.</PullQuote></Frame>,
  byline: () => <Frame><Byline authors={["Ada", "Grace", "Linus"]} date="2026-03-05"><ReadingTime minutes={4} /></Byline></Frame>,
  figure: () => (
    <Frame>
      <Figure caption="Three steps on the token ladder." credit="Illustration: GoatUI">
        <svg viewBox="0 0 300 100" role="img" aria-label="Three bars rising left to right" className="h-auto w-full bg-muted">
          <rect x="30" y="60" width="60" height="30" className="fill-muted-foreground" />
          <rect x="120" y="40" width="60" height="50" className="fill-muted-foreground" />
          <rect x="210" y="15" width="60" height="75" className="fill-primary" />
        </svg>
      </Figure>
    </Frame>
  ),
  "definition-list": () => (
    <Frame>
      <DefinitionList layout="inline" items={[{ term: "Token", definition: "A named design value." }, { term: "Alias", definition: ["A token that points at another token.", "Used for themes."] }]} />
    </Frame>
  ),
  footnotes: () => (
    <Frame>
      <p>Contrast of 4.5 to 1 is the floor for body text.<FootnoteRef id={1} idPrefix="demo" /> Large text can go lower.<FootnoteRef id={2} idPrefix="demo" /></p>
      <Footnotes idPrefix="demo" notes={[{ id: 1, content: "WCAG 2.2, success criterion 1.4.3." }, { id: 2, content: "Large means 24px, or 19px bold." }]} />
    </Frame>
  ),
  "drop-cap": () => <Frame><DropCap>Every design system starts as a pile of one-off decisions. Tokens turn that pile into a vocabulary.</DropCap></Frame>,
  "stat-callout": () => <Frame><StatCallout value="92%" label="of components keep keyboard focus visible" source="Internal audit, March" /></Frame>,
  "key-takeaways": () => <Frame><KeyTakeaways items={["Name tokens by purpose", "Keep hit areas at 44px", "Respect reduced motion"]} /></Frame>,
  "reading-time": () => <Frame><div className="flex gap-2"><ReadingTime minutes={4} /><ReadingTime text={"word ".repeat(900)} /></div></Frame>,
  "author-card": () => <Frame><AuthorCard name="Ananya Rao" jobTitle="Design lead" bio="Writes about tokens and type." links={[{ label: "Site", href: "https://example.com" }]} /></Frame>,
};
