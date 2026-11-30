import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { FadeWalkInRow } from "../src/components/fade-walk-in-row";
import { FadeBarberRow } from "../src/components/fade-barber-row";
import { FadeServiceRow } from "../src/components/fade-service-row";
import { FadeDayRow } from "../src/components/fade-day-row";
import { FadeStyleRow } from "../src/components/fade-style-row";
import { FadeCycleRow } from "../src/components/fade-cycle-row";
import { FadeDepositRow } from "../src/components/fade-deposit-row";
import { FadeProductRow } from "../src/components/fade-product-row";
import { FadeBehindRow } from "../src/components/fade-behind-row";
import { FadeMissRow } from "../src/components/fade-miss-row";
import { FadeGradeRow } from "../src/components/fade-grade-row";
import { FadeRebookRow } from "../src/components/fade-rebook-row";

const st = () => screen.getByRole("status").textContent;

describe("Fade family", () => {
  it("FadeWalkInRow words the queue", () => {
    const { rerender } = render(<FadeWalkInRow ticket={17} nowServing={14} waitMinutes={25} />);
    expect(st()).toBe("3 ahead of you, about 25 min");
    rerender(<FadeWalkInRow ticket={17} nowServing={17} />);
    expect(st()).toBe("Your turn");
    rerender(<FadeWalkInRow ticket={17} nowServing={18} />);
    expect(st()).toBe("Served");
  });
  it("FadeBarberRow disables barbers who are off", () => {
    const f = vi.fn();
    render(<FadeBarberRow defaultSelected="a" onSelectedChange={f} barbers={[{ id: "a", name: "Dev", specialty: "Skin fades", nextFree: "10:30", open: true }, { id: "b", name: "Lena", specialty: "Scissor cuts", open: false }, { id: "c", name: "Marcus", specialty: "Beards", open: true }]} />);
    expect(st()).toBe("Dev, skin fades");
    expect((screen.getAllByRole("radio")[1] as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getAllByRole("radio")[2]);
    expect(f).toHaveBeenCalledWith("c");
  });
  it("FadeServiceRow shows the choice with price", () => {
    render(<FadeServiceRow defaultSelected="a" services={[{ id: "a", name: "Skin fade", minutes: 45, price: 30, open: true }, { id: "b", name: "Shave", minutes: 30, price: 25, open: false }]} />);
    expect(st()).toBe("Skin fade, 45 min, $30.00");
    expect(screen.getByText("Not offered today")).toBeTruthy();
  });
  it("FadeDayRow totals booked time", () => {
    render(<FadeDayRow blocks={[{ id: "a", start: 9, end: 9.75, label: "Fade", kind: "booking" }, { id: "b", start: 13, end: 13.5, label: "Lunch", kind: "break" }, { id: "c", start: 14, end: 15, label: "Cut", kind: "booking" }]} />);
    expect(st()).toBe("2 bookings, 1 h 45 min booked");
    expect(screen.getByText("13:00 to 13:30, Lunch (break)")).toBeTruthy();
  });
  it("FadeStyleRow counts notes", () => {
    render(<FadeStyleRow lastCut="12 Oct" notes={[{ id: "a", part: "Sides", setting: "Grade 2" }]} />);
    expect(st()).toBe("1 style note saved");
    expect(screen.getByText("Last cut 12 Oct")).toBeTruthy();
  });
  it("FadeCycleRow words the cycle", () => {
    const { rerender } = render(<FadeCycleRow weeksSince={3} cycleWeeks={4} />);
    expect(st()).toBe("3 of 4 weeks since the last cut");
    rerender(<FadeCycleRow weeksSince={4} cycleWeeks={4} />);
    expect(st()).toBe("Due this week");
    rerender(<FadeCycleRow weeksSince={6} cycleWeeks={4} />);
    expect(st()).toBe("2 weeks past the usual cycle");
  });
  it("FadeDepositRow words paid and unpaid", () => {
    const { rerender } = render(<FadeDepositRow price={30} deposit={10} paid />);
    expect(st()).toBe("Deposit $10.00 paid, $20.00 due at the chair");
    rerender(<FadeDepositRow price={30} deposit={10} paid={false} />);
    expect(st()).toBe("Deposit $10.00 not paid yet");
  });
  it("FadeProductRow counts stock", () => {
    render(<FadeProductRow products={[{ id: "a", name: "Clay", price: 14, left: 6 }, { id: "b", name: "Oil", price: 12, left: 1 }, { id: "c", name: "Pomade", price: 13, left: 0 }]} />);
    expect(st()).toBe("2 of 3 products in stock");
    expect(screen.getByText("Last one")).toBeTruthy();
    expect(screen.getByText("Sold out")).toBeTruthy();
  });
  it("FadeBehindRow words behind and on time", () => {
    const { rerender } = render(<FadeBehindRow booked="14:00" expected="14:10" minutesBehind={10} />);
    expect(st()).toBe("10 min behind");
    rerender(<FadeBehindRow booked="14:00" expected="14:00" minutesBehind={0} />);
    expect(st()).toBe("On time");
  });
  it("FadeMissRow words the limit", () => {
    const { rerender } = render(<FadeMissRow missed={1} allowed={3} />);
    expect(st()).toBe("1 of 3 missed visits used");
    rerender(<FadeMissRow missed={3} allowed={3} />);
    expect(st()).toBe("Limit reached");
  });
  it("FadeGradeRow selects a grade", () => {
    const f = vi.fn();
    render(<FadeGradeRow defaultSelected="b" onSelectedChange={f} grades={[{ id: "a", label: "Grade 1", mm: 3 }, { id: "b", label: "Grade 2", mm: 6 }]} />);
    expect(st()).toBe("Grade 2, 6 mm");
    fireEvent.click(screen.getAllByRole("radio")[0]);
    expect(f).toHaveBeenCalledWith("a");
    expect(st()).toBe("Grade 1, 3 mm");
  });
  it("FadeRebookRow disables full days", () => {
    render(<FadeRebookRow defaultSelected="a" options={[{ id: "a", weeks: 3, date: "Thu 14 Nov", open: true }, { id: "b", weeks: 4, date: "Thu 21 Nov", open: false }]} />);
    expect(st()).toBe("Rebook in 3 weeks, Thu 14 Nov");
    expect((screen.getAllByRole("radio")[1] as HTMLButtonElement).disabled).toBe(true);
  });
});
