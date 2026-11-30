import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { WordPronounceCard } from "../src/components/word-pronounce-card";
import { XpGoalDial } from "../src/components/xp-goal-dial";
import { LessonPathNodeRow } from "../src/components/lesson-path-node-row";
import { SentenceChipBuilder } from "../src/components/sentence-chip-builder";
import { ListenAnswerRow } from "../src/components/listen-answer-row";
import { GrammarTipCard } from "../src/components/grammar-tip-card";
import { StreakFreezeTile } from "../src/components/streak-freeze-tile";
import { WordMasteryMeter } from "../src/components/word-mastery-meter";
import { TranslationRevealRow } from "../src/components/translation-reveal-row";
import { SpeakPracticeTile } from "../src/components/speak-practice-tile";
import { LeagueStandingRow } from "../src/components/league-standing-row";
import { DueReviewChip } from "../src/components/due-review-chip";

describe("language family", () => {
  it("WordPronounceCard plays normal and slow", () => {
    const p = vi.fn(), s = vi.fn();
    render(<WordPronounceCard word="bonjour" meaning="hello" phonetic="bon-ZHOOR" onPlay={p} onPlaySlow={s} />);
    fireEvent.click(screen.getByRole("button", { name: "Play bonjour" }));
    fireEvent.click(screen.getByRole("button", { name: "Play bonjour slowly" }));
    expect(p).toHaveBeenCalled();
    expect(s).toHaveBeenCalled();
  });
  it("XpGoalDial says what is left and when met", () => {
    const { rerender } = render(<XpGoalDial earned={30} goal={50} />);
    expect(screen.getByText("20 XP to go")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("30");
    rerender(<XpGoalDial earned={60} goal={50} />);
    expect(screen.getByText("Goal met")).toBeTruthy();
  });
  it("LessonPathNodeRow disables locked lessons and marks the current one", () => {
    const fn = vi.fn();
    const { rerender } = render(<LessonPathNodeRow lesson="Greetings" state="current" onClick={fn} />);
    const b = screen.getByRole("button");
    expect(b.getAttribute("aria-current")).toBe("step");
    fireEvent.click(b);
    expect(fn).toHaveBeenCalled();
    rerender(<LessonPathNodeRow lesson="Food" state="locked" />);
    expect((screen.getByRole("button") as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("Locked")).toBeTruthy();
  });
  it("SentenceChipBuilder builds, removes and checks", () => {
    const fn = vi.fn();
    render(<SentenceChipBuilder prompt="Translate" words={["water", "I", "drink"]} answer={["I", "drink", "water"]} onCheck={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "I" }));
    fireEvent.click(screen.getByRole("button", { name: "water" }));
    fireEvent.click(screen.getByRole("button", { name: "Remove water" }));
    fireEvent.click(screen.getByRole("button", { name: "drink" }));
    fireEvent.click(screen.getByRole("button", { name: "water" }));
    fireEvent.click(screen.getByRole("button", { name: "Check" }));
    expect(fn).toHaveBeenCalledWith(true, ["I", "drink", "water"]);
    expect(screen.getByRole("status").textContent).toBe("Correct");
  });
  it("ListenAnswerRow is a radio with result words", () => {
    const fn = vi.fn();
    const { rerender } = render(<ListenAnswerRow letter="A" text="The cat" onClick={fn} />);
    const r = screen.getByRole("radio");
    expect(r.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(r);
    expect(fn).toHaveBeenCalled();
    rerender(<ListenAnswerRow letter="B" text="The dog" picked result="wrong" />);
    expect(screen.getByText("Wrong")).toBeTruthy();
    rerender(<ListenAnswerRow letter="C" text="The bird" result="answer" />);
    expect(screen.getByText("Right answer")).toBeTruthy();
  });
  it("GrammarTipCard underlines the mark and shows the warning", () => {
    const { container } = render(<GrammarTipCard rule="Past tense" explanation="Add -ed." examples={[{ text: "I walked home", gloss: "Past", mark: "walked" }]} mistake="Do not say goed." />);
    expect(container.querySelector("u")?.textContent).toBe("walked");
    expect(screen.getByText(/Watch out/)).toBeTruthy();
  });
  it("StreakFreezeTile uses a freeze and disables when active", () => {
    const fn = vi.fn();
    const { rerender } = render(<StreakFreezeTile days={12} held={1} onUseFreeze={fn} />);
    expect(screen.getByText("1 of 2 freezes held")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Use a freeze" }));
    expect(fn).toHaveBeenCalled();
    rerender(<StreakFreezeTile days={12} held={1} active />);
    expect((screen.getByRole("button", { name: "Freeze on" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("WordMasteryMeter names the level", () => {
    render(<WordMasteryMeter word="gato" level={3} next="in 3 days" />);
    expect(screen.getByText("Familiar, level 3")).toBeTruthy();
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("3");
    expect(screen.getByText("Next review in 3 days")).toBeTruthy();
  });
  it("TranslationRevealRow reveals and hides", () => {
    const fn = vi.fn();
    render(<TranslationRevealRow source="Me gusta el cafe" translation="I like coffee" onRevealedChange={fn} />);
    expect(screen.queryByText("I like coffee")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show translation" }));
    expect(screen.getByText("I like coffee")).toBeTruthy();
    expect(fn).toHaveBeenCalledWith(true);
    fireEvent.click(screen.getByRole("button", { name: "Hide" }));
    expect(screen.getByText("Hidden")).toBeTruthy();
  });
  it("SpeakPracticeTile wires start, stop and retry and words the score", () => {
    const a = vi.fn(), b = vi.fn(), c = vi.fn();
    const { rerender } = render(<SpeakPracticeTile phrase="Buenos dias" state="idle" onStart={a} onStop={b} onRetry={c} />);
    fireEvent.click(screen.getByRole("button", { name: "Start speaking" }));
    rerender(<SpeakPracticeTile phrase="Buenos dias" state="listening" onStart={a} onStop={b} onRetry={c} />);
    fireEvent.click(screen.getByRole("button", { name: "Stop" }));
    rerender(<SpeakPracticeTile phrase="Buenos dias" state="done" score={72} onStart={a} onStop={b} onRetry={c} />);
    expect(screen.getByText("Close, 72%")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect([a, b, c].every((f) => f.mock.calls.length === 1)).toBe(true);
  });
  it("LeagueStandingRow marks you and the zone in words", () => {
    render(<ol><LeagueStandingRow rank={2} name="Mira" xp={420} you zone="promotion" /></ol>);
    expect(screen.getByText("You")).toBeTruthy();
    expect(screen.getByText("Moves up")).toBeTruthy();
    expect(screen.getByRole("listitem").getAttribute("aria-current")).toBe("true");
  });
  it("DueReviewChip counts and disables at zero", () => {
    const fn = vi.fn();
    const { rerender } = render(<DueReviewChip due={12} later={5} onClick={fn} />);
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalled();
    expect(screen.getByText("words to review")).toBeTruthy();
    rerender(<DueReviewChip due={0} />);
    expect((screen.getByRole("button") as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("Nothing to review")).toBeTruthy();
  });
});
