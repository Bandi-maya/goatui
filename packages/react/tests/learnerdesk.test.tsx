import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { LearnerdeskCallbackRow } from "../src/components/learnerdesk-callback-row";
import { LearnerdeskWeatherRow } from "../src/components/learnerdesk-weather-row";
import { LearnerdeskMagazineRow } from "../src/components/learnerdesk-magazine-row";
import { LearnerdeskParkingRow } from "../src/components/learnerdesk-parking-row";
import { LearnerdeskFuelCardRow } from "../src/components/learnerdesk-fuel-card-row";
import { LearnerdeskHonestyTinRow } from "../src/components/learnerdesk-honesty-tin-row";
import { LearnerdeskAnswerphoneRow } from "../src/components/learnerdesk-answerphone-row";
import { LearnerdeskWindowSignRow } from "../src/components/learnerdesk-window-sign-row";
import { LearnerdeskUmbrellaRow } from "../src/components/learnerdesk-umbrella-row";
import { LearnerdeskPostRow } from "../src/components/learnerdesk-post-row";
import { LearnerdeskShredderRow } from "../src/components/learnerdesk-shredder-row";
import { LearnerdeskFilingRow } from "../src/components/learnerdesk-filing-row";

describe("driving school office UI", () => {
  it("LearnerdeskCallbackRow picks the nervous returner", () => {
    render(<LearnerdeskCallbackRow />);
    fireEvent.click(screen.getByRole("button", { name: /nervous returner/i }));
    expect(screen.getByRole("status").textContent).toMatch(/a familiar car/i);
  });

  it("LearnerdeskWeatherRow picks the ring round", () => {
    render(<LearnerdeskWeatherRow />);
    fireEvent.click(screen.getByRole("button", { name: /ring round/i }));
    expect(screen.getByRole("status").textContent).toMatch(/before eight/i);
  });

  it("LearnerdeskMagazineRow picks the puzzle book", () => {
    render(<LearnerdeskMagazineRow />);
    fireEvent.click(screen.getByRole("button", { name: /puzzle book/i }));
    expect(screen.getByRole("status").textContent).toMatch(/pen has no lid/i);
  });

  it("LearnerdeskParkingRow picks the tricky end bay", () => {
    render(<LearnerdeskParkingRow />);
    fireEvent.click(screen.getByRole("button", { name: /tricky end bay/i }));
    expect(screen.getByRole("status").textContent).toMatch(/practises daily/i);
  });

  it("LearnerdeskFuelCardRow marks the card back", () => {
    render(<LearnerdeskFuelCardRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it back/i }));
    expect(screen.getByRole("status").textContent).toMatch(/paperclipped to the page/i);
  });

  it("LearnerdeskHonestyTinRow marks the tin counted", () => {
    render(<LearnerdeskHonestyTinRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it counted/i }));
    expect(screen.getByRole("status").textContent).toMatch(/on the shopping list/i);
  });

  it("LearnerdeskAnswerphoneRow marks the messages cleared", () => {
    render(<LearnerdeskAnswerphoneRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark them cleared/i }));
    expect(screen.getByRole("status").textContent).toMatch(/time beside it/i);
  });

  it("LearnerdeskWindowSignRow marks the sign flipped", () => {
    render(<LearnerdeskWindowSignRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it flipped/i }));
    expect(screen.getByRole("status").textContent).toMatch(/know by friday/i);
  });

  it("LearnerdeskUmbrellaRow marks the brollies back", () => {
    render(<LearnerdeskUmbrellaRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark them back/i }));
    expect(screen.getByRole("status").textContent).toMatch(/all accounted for/i);
  });

  it("LearnerdeskPostRow marks the post sorted", () => {
    render(<LearnerdeskPostRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it sorted/i }));
    expect(screen.getByRole("status").textContent).toMatch(/straight in the diary/i);
  });

  it("LearnerdeskShredderRow marks the shredder emptied", () => {
    render(<LearnerdeskShredderRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it emptied/i }));
    expect(screen.getByRole("status").textContent).toMatch(/a drawer again/i);
  });

  it("LearnerdeskFilingRow marks the files filed", () => {
    render(<LearnerdeskFilingRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it filed/i }));
    expect(screen.getByRole("status").textContent).toMatch(/on the first push/i);
  });

  it("renders every component to static markup", () => {
    const html = renderToStaticMarkup(
      <>
        <LearnerdeskCallbackRow />
        <LearnerdeskWeatherRow />
        <LearnerdeskMagazineRow />
        <LearnerdeskParkingRow />
        <LearnerdeskFuelCardRow />
        <LearnerdeskHonestyTinRow />
        <LearnerdeskAnswerphoneRow />
        <LearnerdeskWindowSignRow />
        <LearnerdeskUmbrellaRow />
        <LearnerdeskPostRow />
        <LearnerdeskShredderRow />
        <LearnerdeskFilingRow />
      </>
    );
    expect(html).toContain("Callback list");
    expect(html).toContain("The weather call");
    expect(html).toContain("Waiting room");
    expect(html).toContain("The yard shuffle");
    expect(html).toContain("Fuel card");
    expect(html).toContain("Honesty tin");
    expect(html).toContain("Answerphone");
    expect(html).toContain("Window sign");
    expect(html).toContain("Umbrella stand");
    expect(html).toContain("The post");
    expect(html).toContain("The shredder");
    expect(html).toContain("Filing cabinet");
  });
});
