import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BarreRosterRow } from "../src/components/barre-roster-row";
import { BarrePlaceRow } from "../src/components/barre-place-row";
import { BarreStartRow } from "../src/components/barre-start-row";
import { BarreInstalmentRow } from "../src/components/barre-instalment-row";
import { BarreMusicRow } from "../src/components/barre-music-row";
import { BarreCardRow } from "../src/components/barre-card-row";
import { BarreGapRow } from "../src/components/barre-gap-row";
import { BarreContactRow } from "../src/components/barre-contact-row";
import { BarreLateRow } from "../src/components/barre-late-row";
import { BarreLoadRow } from "../src/components/barre-load-row";
import { BarreTermRow } from "../src/components/barre-term-row";
import { BarreMilestoneRow } from "../src/components/barre-milestone-row";

const st = () => screen.getByRole("status").textContent;

describe("Barre family", () => {
  it("BarreRosterRow shows its status", () => {
    render(<BarreRosterRow defaultHere={["a", "b", "d"]} people={[{ id: "a", name: "Ines Moreau" }, { id: "b", name: "Tara Okafor" }, { id: "c", name: "Lena Voss" }, { id: "d", name: "Mia Chen" }]} />);
    expect(st()).toBe("3 of 4 here");
  });
  it("BarrePlaceRow shows its status", () => {
    render(<BarrePlaceRow places={12} taken={[2, 3, 7, 8, 11]} defaultSelected={5} />);
    expect(st()).toBe("Place 5, 7 of 12 free");
  });
  it("BarreStartRow shows its status", () => {
    render(<BarreStartRow minutesToStart={-5} doorMinutes={10} />);
    expect(st()).toBe("Door open for 5 more min");
    expect(screen.getByText("Started 5 min ago")).toBeTruthy();
  });
  it("BarreInstalmentRow shows its status", () => {
    render(<BarreInstalmentRow instalments={[{ id: "a", label: "Instalment 1", amount: 60, state: "paid", when: "1 Sep" }, { id: "b", label: "Instalment 2", amount: 60, state: "paid", when: "1 Oct" }, { id: "c", label: "Instalment 3", amount: 60, state: "overdue", when: "1 Nov" }, { id: "d", label: "Instalment 4", amount: 60, state: "due", when: "1 Dec" }]} />);
    expect(st()).toBe("2 of 4 paid, $120.00 to pay");
  });
  it("BarreMusicRow shows its status", () => {
    render(<BarreMusicRow tracks={[12, 14, 10, 16]} classMin={60} />);
    expect(st()).toBe("4 tracks, 52 min, class 60 min, 8 min short");
  });
  it("BarreCardRow shows its status", () => {
    render(<BarreCardRow last4="4821" expiryMonth={3} expiryYear={2027} nowMonth={1} nowYear={2027} />);
    expect(st()).toBe("2 months left");
    expect(screen.getByText("Card ending 4821")).toBeTruthy();
    expect(screen.getByText("Expires 03/2027")).toBeTruthy();
  });
  it("BarreGapRow shows its status", () => {
    render(<BarreGapRow minGap={10} gaps={[{ id: "a", room: "Studio A", minutes: 15 }, { id: "b", room: "Studio B", minutes: 5 }, { id: "c", room: "Studio C", minutes: 10 }]} />);
    expect(st()).toBe("1 of 3 gaps under the 10 min minimum");
  });
  it("BarreContactRow shows its status", () => {
    render(<BarreContactRow fields={[{ id: "a", label: "Phone", value: "555 0142" }, { id: "b", label: "Email", value: "ines@example.test" }, { id: "c", label: "Emergency contact" }, { id: "d", label: "Address", value: "12 Elm Road" }]} />);
    expect(st()).toBe("3 of 4 on file");
  });
  it("BarreLateRow shows its status", () => {
    render(<BarreLateRow windowHours={12} cancels={[{ id: "a", name: "Ines Moreau", hours: 30 }, { id: "b", name: "Tara Okafor", hours: 3 }, { id: "c", name: "Lena Voss", hours: 12 }]} />);
    expect(st()).toBe("1 of 3 late, window 12 h");
  });
  it("BarreLoadRow shows its status", () => {
    render(<BarreLoadRow maxClasses={5} teachers={[{ id: "a", name: "Ana Reyes", classes: 4 }, { id: "b", name: "Sam Brook", classes: 6 }, { id: "c", name: "Priya Nair", classes: 2 }]} />);
    expect(st()).toBe("1 teacher over the limit of 5 classes");
  });
  it("BarreTermRow shows its status", () => {
    render(<BarreTermRow weeks={10} current={5} holidays={[6]} />);
    expect(st()).toBe("Week 5 of 10, 4 class weeks left");
  });
  it("BarreMilestoneRow shows its status", () => {
    render(<BarreMilestoneRow classes={87} milestone={100} />);
    expect(st()).toBe("87 classes, 13 to the 100th class");
  });
  it("BarreRosterRow toggles a dancer", () => {
    render(<BarreRosterRow people={[{ id: "a", name: "Ines Moreau" }, { id: "b", name: "Tara Okafor" }]} />);
    expect(st()).toBe("Nobody here yet");
    fireEvent.click(screen.getByRole("checkbox", { name: /Ines/ }));
    expect(st()).toBe("1 of 2 here");
    fireEvent.click(screen.getByRole("checkbox", { name: /Tara/ }));
    expect(st()).toBe("All 2 here");
  });
  it("BarrePlaceRow disables taken places and says Class full", () => {
    render(<BarrePlaceRow places={2} taken={[1, 2]} />);
    expect(st()).toBe("Class full");
    expect((screen.getByRole("radio", { name: "Place 1, taken" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("BarreStartRow says the door is closed", () => {
    render(<BarreStartRow minutesToStart={-15} doorMinutes={10} />);
    expect(st()).toBe("Door closed");
    expect(screen.getByText("Started 15 min ago")).toBeTruthy();
  });
  it("BarreCardRow says when a card has expired", () => {
    render(<BarreCardRow last4="1111" expiryMonth={1} expiryYear={2027} nowMonth={3} nowYear={2027} />);
    expect(st()).toBe("Expired 2 months ago");
  });
  it("BarreMilestoneRow says when the milestone is reached", () => {
    render(<BarreMilestoneRow classes={100} milestone={100} />);
    expect(st()).toBe("100th class reached");
  });
});
