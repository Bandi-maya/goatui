import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { CookTypeRow } from "../src/components/cook-type-row";
import { CookLevelRow } from "../src/components/cook-level-row";
import { CookAllergenRow } from "../src/components/cook-allergen-row";
import { CookEquipRow } from "../src/components/cook-equip-row";
import { CookGroupRow } from "../src/components/cook-group-row";
import { CookChefRow } from "../src/components/cook-chef-row";
import { CookMenuRow } from "../src/components/cook-menu-row";
import { CookTakeRow } from "../src/components/cook-take-row";
import { CookDietRow } from "../src/components/cook-diet-row";
import { CookApronRow } from "../src/components/cook-apron-row";
import { CookVoucherRow } from "../src/components/cook-voucher-row";
import { CookPackRow } from "../src/components/cook-pack-row";

describe("cooking class family", () => {
  it("CookTypeRow picks a class and writes it out", () => {
    const fn = vi.fn();
    render(<CookTypeRow onSelectedChange={fn} types={[{ id: "a", name: "Knife skills", length: "2 hours", price: 48 }, { id: "b", name: "Pasta", length: "3 hours", price: 65 }]} />);
    expect(screen.getByText("Pick a class")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(fn).toHaveBeenCalledWith("b");
    expect(screen.getByText("Pasta, 3 hours, $65.00 each")).toBeTruthy();
  });
  it("CookLevelRow compares the pick with the taught level", () => {
    render(<CookLevelRow taughtAt="b" levels={[{ id: "a", name: "Beginner", assumes: "none" }, { id: "b", name: "Confident", assumes: "basics" }]} />);
    fireEvent.click(screen.getByRole("radio", { name: /Beginner/ }));
    expect(screen.getByText("Beginner. Class is taught above your level")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: /Confident/ }));
    expect(screen.getByText("Confident. Class is taught at your level")).toBeTruthy();
  });
  it("CookAllergenRow counts matches with what was told", () => {
    render(<CookAllergenRow told={["Milk"]} ingredients={[{ id: "a", name: "Parmesan", allergens: ["milk"] }, { id: "b", name: "Basil", allergens: [] }]} />);
    expect(screen.getByText("1 ingredient matches what you told us")).toBeTruthy();
    expect(screen.getByText("Contains milk, Matches")).toBeTruthy();
  });
  it("CookAllergenRow says when nothing was told", () => {
    render(<CookAllergenRow told={[]} ingredients={[{ id: "a", name: "Basil", allergens: [] }]} />);
    expect(screen.getByText("Nothing to compare")).toBeTruthy();
  });
  it("CookEquipRow notes the bring list", () => {
    const fn = vi.fn();
    render(<CookEquipRow provided={["Apron"]} bring={["Shoes", "Hair tie"]} onNotedChange={fn} />);
    expect(screen.getByText("Bring list not noted")).toBeTruthy();
    fireEvent.click(screen.getByRole("switch"));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Bring list noted, 2 items")).toBeTruthy();
  });
  it("CookGroupRow works out stations and flags a shortage", () => {
    const fn = vi.fn();
    render(<CookGroupRow stations={4} taken={2} perStation={2} defaultParty={2} onPartyChange={fn} />);
    expect(screen.getByText("2 cooks, 1 station, 1 free after")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "More cooks" }));
    fireEvent.click(screen.getByRole("button", { name: "More cooks" }));
    fireEvent.click(screen.getByRole("button", { name: "More cooks" }));
    expect(fn).toHaveBeenLastCalledWith(5);
    expect(screen.getByText("5 cooks, 3 stations, Not enough stations")).toBeTruthy();
  });
  it("CookChefRow toggles following", () => {
    const fn = vi.fn();
    render(<CookChefRow chef="Marta Rossi" styles={["Pasta"]} onFollowingChange={fn} />);
    expect(screen.getByText("MR")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Follow" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Following this chef")).toBeTruthy();
  });
  it("CookMenuRow counts dishes you cook", () => {
    render(<CookMenuRow date="Sat" courses={[{ id: "a", course: "Starter", dish: "Burrata", kind: "served" }, { id: "b", course: "Main", dish: "Pasta", kind: "cook" }]} />);
    expect(screen.getByText("1 of 2 dishes cooked by you")).toBeTruthy();
    expect(screen.getByText("Served to you")).toBeTruthy();
  });
  it("CookTakeRow counts boxed items", () => {
    const fn = vi.fn();
    render(<CookTakeRow onBoxedChange={fn} items={[{ id: "a", name: "Pasta" }, { id: "b", name: "Ragu" }]} />);
    expect(screen.getByText("0 of 2 boxed to take home")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("checkbox")[0]);
    expect(fn).toHaveBeenCalledWith("a", true);
    expect(screen.getByText("1 of 2 boxed to take home")).toBeTruthy();
  });
  it("CookDietRow disables offered-not diets and confirms on request", () => {
    render(<CookDietRow diets={[{ id: "v", name: "Vegetarian", status: "on-request" }, { id: "g", name: "Gluten free", status: "unavailable" }]} />);
    expect((screen.getByRole("radio", { name: /Gluten free/ }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("radio", { name: /Vegetarian/ }));
    expect(screen.getByText("Vegetarian, The school confirms after booking")).toBeTruthy();
  });
  it("CookApronRow writes size and keep", () => {
    render(<CookApronRow sizes={["S", "M"]} keepPrice={12} />);
    expect(screen.getByText("Pick an apron size")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "M" }));
    expect(screen.getByText("Apron M, borrowed")).toBeTruthy();
    fireEvent.click(screen.getByRole("switch"));
    expect(screen.getByText("Apron M, yours to keep, $12.00")).toBeTruthy();
  });
  it("CookVoucherRow passes the code up and shows the result", () => {
    const fn = vi.fn();
    render(<CookVoucherRow result="expired" onApply={fn} />);
    expect(screen.getByText("Voucher expired")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Apply" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.change(screen.getByLabelText("Voucher code"), { target: { value: " SPRING20 " } });
    fireEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(fn).toHaveBeenCalledWith("SPRING20");
  });
  it("CookPackRow selects a pack", () => {
    const fn = vi.fn();
    render(<CookPackRow onSelectedChange={fn} packs={[{ id: "n", name: "No pack", contents: "None", price: 0 }, { id: "p", name: "Printed", contents: "6 recipes", price: 15 }]} />);
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(fn).toHaveBeenCalledWith("p");
    expect(screen.getByRole("status").textContent).toBe("Printed, $15.00");
  });
});
