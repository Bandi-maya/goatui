import * as React from "react";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { render, screen, fireEvent } from "@testing-library/react";

import { QuizJokerRow } from "../src/components/quiz-joker-row";
import { QuizPictureRoundRow } from "../src/components/quiz-picture-round-row";
import { QuizAnswerSheetRow } from "../src/components/quiz-answer-sheet-row";
import { QuizThemeNightsRow } from "../src/components/quiz-theme-nights-row";
import { QuizScoreDisputeRow } from "../src/components/quiz-score-dispute-row";
import { QuizTableFlagRow } from "../src/components/quiz-table-flag-row";
import { QuizCaptainRow } from "../src/components/quiz-captain-row";
import { QuizLocalDerbyRow } from "../src/components/quiz-local-derby-row";
import { QuizSpeedRoundRow } from "../src/components/quiz-speed-round-row";
import { QuizHalfTimeRow } from "../src/components/quiz-half-time-row";
import { QuizPenPotRow } from "../src/components/quiz-pen-pot-row";
import { QuizWoodenSpoonRow } from "../src/components/quiz-wooden-spoon-row";

describe("pub quiz and trivia night team registration UI", () => {
  it("QuizJokerRow plays the joker", () => {
    render(<QuizJokerRow />);
    fireEvent.click(screen.getByRole("button", { name: /play our joker/i }));
    expect(screen.getByRole("status").textContent).toMatch(/double points/i);
  });

  it("QuizPictureRoundRow collects the sheet", () => {
    render(<QuizPictureRoundRow />);
    fireEvent.click(screen.getByRole("button", { name: /got the sheet/i }));
    expect(screen.getByRole("status").textContent).toMatch(/number six/i);
  });

  it("QuizAnswerSheetRow hands the sheet in", () => {
    render(<QuizAnswerSheetRow />);
    fireEvent.click(screen.getByRole("button", { name: /hand our sheet in/i }));
    expect(screen.getByRole("status").textContent).toMatch(/crossed-out/i);
  });

  it("QuizThemeNightsRow shows a theme", () => {
    render(<QuizThemeNightsRow />);
    fireEvent.click(screen.getByRole("button", { name: /last thursday/i }));
    expect(screen.getByRole("status").textContent).toMatch(/film night/i);
  });

  it("QuizScoreDisputeRow raises a dispute", () => {
    render(<QuizScoreDisputeRow />);
    fireEvent.click(screen.getByRole("button", { name: /dispute a score/i }));
    expect(screen.getByRole("status").textContent).toMatch(/answer book/i);
  });

  it("QuizTableFlagRow raises the flag", () => {
    render(<QuizTableFlagRow />);
    fireEvent.click(screen.getByRole("button", { name: /raise the flag/i }));
    expect(screen.getByRole("status").textContent).toMatch(/between questions/i);
  });

  it("QuizCaptainRow picks a captain", () => {
    render(<QuizCaptainRow />);
    fireEvent.click(screen.getByRole("button", { name: /june/i }));
    expect(screen.getByRole("status").textContent).toMatch(/armband/i);
  });

  it("QuizLocalDerbyRow joins the derby", () => {
    render(<QuizLocalDerbyRow />);
    fireEvent.click(screen.getByRole("button", { name: /count us in/i }));
    expect(screen.getByRole("status").textContent).toMatch(/fox/i);
  });

  it("QuizSpeedRoundRow readies the table", () => {
    render(<QuizSpeedRoundRow />);
    fireEvent.click(screen.getByRole("button", { name: /we're ready/i }));
    expect(screen.getByRole("status").textContent).toMatch(/first instinct/i);
  });

  it("QuizHalfTimeRow returns from the break", () => {
    render(<QuizHalfTimeRow />);
    fireEvent.click(screen.getByRole("button", { name: /back in ten/i }));
    expect(screen.getByRole("status").textContent).toMatch(/lose a point/i);
  });

  it("QuizPenPotRow asks for sheets", () => {
    render(<QuizPenPotRow />);
    fireEvent.click(screen.getByRole("button", { name: /more sheets/i }));
    expect(screen.getByRole("status").textContent).toMatch(/raise the flag/i);
  });

  it("QuizWoodenSpoonRow holds the spoon", () => {
    render(<QuizWoodenSpoonRow />);
    fireEvent.click(screen.getByRole("button", { name: /holding it this week/i }));
    expect(screen.getByRole("status").textContent).toMatch(/pride/i);
  });

  it("all twelve render from props on the server", () => {
    const html = renderToStaticMarkup(
      <div>
        <QuizJokerRow bonusRound="round two" />
        <QuizPictureRoundRow theme="bridges" />
        <QuizAnswerSheetRow host="Mo" />
        <QuizThemeNightsRow nights={[{ when: "First Friday", theme: "sci-fi" }]} />
        <QuizScoreDisputeRow host="Mo" />
        <QuizTableFlagRow note="flag up for service" />
        <QuizCaptainRow candidates={["Al"]} />
        <QuizLocalDerbyRow rivals="the Crown" />
        <QuizSpeedRoundRow seconds={90} />
        <QuizHalfTimeRow when="after round two" />
        <QuizPenPotRow note="pens on the table" />
        <QuizWoodenSpoonRow holders="the B Team" />
      </div>
    );
    expect(html).toMatch(/bridges/);
    expect(html).toMatch(/First Friday/);
    expect(html).toMatch(/the Crown/);
    expect(html).toMatch(/the B Team/);
  });
});
