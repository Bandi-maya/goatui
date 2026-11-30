import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { render, screen, fireEvent } from "@testing-library/react";

import { WalkRoutePhotoRow } from "../src/components/walk-route-photo-row";
import { HolidaySurchargeRow } from "../src/components/holiday-surcharge-row";
import { EmergencyContactRow } from "../src/components/emergency-contact-row";
import { HouseSittingRow } from "../src/components/house-sitting-row";
import { PuppyPopInRow } from "../src/components/puppy-pop-in-row";
import { CatVisitRow } from "../src/components/cat-visit-row";
import { SmallPetCareRow } from "../src/components/small-pet-care-row";
import { GardenPlaySessionRow } from "../src/components/garden-play-session-row";
import { WeekendAdventureRow } from "../src/components/weekend-adventure-row";
import { MultiPetDiscountRow } from "../src/components/multi-pet-discount-row";
import { SitterBackupCoverRow } from "../src/components/sitter-backup-cover-row";
import { SitterVerificationRow } from "../src/components/sitter-verification-row";

describe("pet sitter and dog walker booking UI", () => {
  it("WalkRoutePhotoRow shows where the photos were taken", () => {
    render(<WalkRoutePhotoRow />);
    fireEvent.click(screen.getByRole("button", { name: /see where they were taken/i }));
    expect(screen.getByText(/duck pond bend/i)).toBeTruthy();
    expect(screen.getByRole("status").textContent).toMatch(/pinned to the route/i);
  });

  it("HolidaySurchargeRow lists the surcharge dates", () => {
    render(<HolidaySurchargeRow />);
    fireEvent.click(screen.getByRole("button", { name: /show the dates/i }));
    expect(screen.getByText(/boxing day/i)).toBeTruthy();
    expect(screen.getByRole("status").textContent).toMatch(/normal price/i);
  });

  it("EmergencyContactRow reveals the numbers", () => {
    render(<EmergencyContactRow />);
    expect(screen.queryByText(/07700/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /show numbers/i }));
    expect(screen.getByText(/07700 900461/)).toBeTruthy();
    expect(screen.getByRole("status").textContent).toMatch(/save them now/i);
  });

  it("HouseSittingRow sends the dates", () => {
    render(<HouseSittingRow />);
    fireEvent.click(screen.getByRole("button", { name: /check my dates/i }));
    expect(screen.getByRole("status").textContent).toMatch(/within the day/i);
  });

  it("PuppyPopInRow switches the visit plan", () => {
    render(<PuppyPopInRow />);
    fireEvent.click(screen.getByRole("button", { name: /lunch and teatime/i }));
    expect(screen.getByRole("status").textContent).toMatch(/lunch and teatime it is/i);
  });

  it("CatVisitRow swaps the price for two visits", () => {
    render(<CatVisitRow />);
    expect(screen.getByText(/£12 a visit/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /add a second daily visit/i }));
    expect(screen.getByText(/£20 a day for two/)).toBeTruthy();
    expect(screen.getByRole("status").textContent).toMatch(/morning and evening/i);
  });

  it("SmallPetCareRow shows the picked pet detail", () => {
    render(<SmallPetCareRow />);
    fireEvent.click(screen.getByRole("button", { name: /guinea pigs/i }));
    expect(screen.getByRole("status").textContent).toMatch(/happy squeak/i);
  });

  it("GardenPlaySessionRow holds a slot", () => {
    render(<GardenPlaySessionRow />);
    fireEvent.click(screen.getByRole("button", { name: /hold a tuesday slot/i }));
    expect(screen.getByRole("status").textContent).toMatch(/squeaky tunnel/i);
  });

  it("WeekendAdventureRow joins the waiting list", () => {
    render(<WeekendAdventureRow />);
    fireEvent.click(screen.getByRole("button", { name: /join the waiting list/i }));
    expect(screen.getByRole("status").textContent).toMatch(/third in line/i);
  });

  it("MultiPetDiscountRow adds the second dog", () => {
    render(<MultiPetDiscountRow />);
    fireEvent.click(screen.getByRole("button", { name: /add pepper/i }));
    expect(screen.getByRole("status").textContent).toMatch(/£24 for both/i);
  });

  it("SitterBackupCoverRow introduces the backup", () => {
    render(<SitterBackupCoverRow />);
    fireEvent.click(screen.getByRole("button", { name: /meet the backup/i }));
    expect(screen.getByText(/nadia/i)).toBeTruthy();
    expect(screen.getByRole("status").textContent).toMatch(/hands over everything/i);
  });

  it("SitterVerificationRow explains the checks", () => {
    render(<SitterVerificationRow />);
    expect(screen.getByText(/background check/i)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /how the checks work/i }));
    expect(screen.getByRole("status").textContent).toMatch(/repeated on a cycle/i);
  });

  it("all twelve render from props on the server", () => {
    const html = renderToStaticMarkup(
      <div>
        <WalkRoutePhotoRow route="the canal towpath" />
        <HolidaySurchargeRow rate="+75%" />
        <EmergencyContactRow line="always answered" />
        <HouseSittingRow price="£50 a night" />
        <PuppyPopInRow price="£9 a pop-in" />
        <CatVisitRow base="£14 a visit" />
        <SmallPetCareRow price="£11 a visit" />
        <GardenPlaySessionRow price="£16" />
        <WeekendAdventureRow price="£32" />
        <MultiPetDiscountRow extraPet="Biscuit" />
        <SitterBackupCoverRow backup="Tom" />
        <SitterVerificationRow sitter="Tom" />
      </div>
    );
    expect(html).toMatch(/canal towpath/);
    expect(html).toMatch(/Biscuit/);
    expect(html).toMatch(/£50 a night/);
  });
});
