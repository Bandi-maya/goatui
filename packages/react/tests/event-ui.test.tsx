import * as React from "react";
import { describe, expect, it, beforeAll, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import {
  SpeakerLineupCard,
  AgendaTrackView,
  AttendeeBadge,
  SponsorTierStrip,
  VenueInfoCard,
  TicketTierSelector,
  CountdownBanner,
  NetworkingMatchCard,
  SessionRatingRow,
  QaQueue,
  AgendaPersonalizer,
  RecapHighlights,
} from "../src";
import { VenueInfoCardEventUiWorker } from "../src/components/venue-info-card-event-ui-worker";

beforeAll(() => {
  class IO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  (globalThis as unknown as { IntersectionObserver: typeof IO }).IntersectionObserver = IO;
});
afterEach(cleanup);

describe("event and conference", () => {
  it("SpeakerLineupCard renders speakers with talks and initials", () => {
    render(
      <SpeakerLineupCard
        aria-label="SLC"
        title="Speakers"
        speakers={[{ name: "Asha Rao", role: "Designer", talk: "Quiet UI" }, { name: "Ben Okri" }]}
      />
    );
    expect(screen.getByText("Asha Rao")).toBeTruthy();
    expect(screen.getByText("“Quiet UI”")).toBeTruthy();
    expect(screen.getByText("BO")).toBeTruthy();
  });

  it("AgendaTrackView places sessions in their track columns", () => {
    render(
      <AgendaTrackView
        aria-label="ATV"
        tracks={[{ id: "main", name: "Main" }, { id: "workshop", name: "Workshop" }]}
        sessions={[
          { id: "1", trackId: "main", time: "09:00", title: "Keynote", speaker: "Asha" },
          { id: "2", trackId: "workshop", time: "09:00", title: "Hands on" },
          { id: "3", trackId: "main", time: "10:00", title: "Panel" },
        ]}
      />
    );
    expect(screen.getByText("Keynote")).toBeTruthy();
    expect(screen.getByText("Hands on")).toBeTruthy();
    expect(screen.getByText("Panel")).toBeTruthy();
    expect(screen.getByText("09:00")).toBeTruthy();
    expect(screen.getByText("Workshop")).toBeTruthy();
  });

  it("AttendeeBadge renders name, event and qr slot", () => {
    render(
      <AttendeeBadge aria-label="AB" name="Dev Patel" role="Attendee" company="Northwind" eventLabel="GOAT CONF" qr={<span data-testid="qr" />} />
    );
    expect(screen.getByText("Dev Patel")).toBeTruthy();
    expect(screen.getByText("GOAT CONF")).toBeTruthy();
    expect(screen.getByTestId("qr")).toBeTruthy();
  });

  it("SponsorTierStrip sizes tiers and links sponsors", () => {
    render(
      <SponsorTierStrip
        aria-label="STS"
        tiers={[
          { label: "Gold", sponsors: [{ name: "Northwind", href: "#" }] },
          { label: "Silver", sponsors: [{ name: "Lumen" }, { name: "Kestrel" }] },
        ]}
      />
    );
    const gold = screen.getByRole("link", { name: "Northwind" });
    expect(gold.className).toContain("text-lg");
    expect(screen.getByText("Lumen").className).toContain("text-base");
    expect(screen.getByText("Silver")).toBeTruthy();
  });


  it("TicketTierSelector selects a tier and flags low stock", () => {
    let id = "";
    render(
      <TicketTierSelector
        aria-label="TTS"
        tiers={[
          { id: "ga", name: "General", price: "$99", remaining: 140 },
          { id: "vip", name: "VIP", price: "$349", perks: ["Front rows", "Dinner"], remaining: 6 },
        ]}
        onSelectedChange={(v) => { id = v; }}
      />
    );
    fireEvent.click(screen.getByRole("radio", { name: /VIP/ }));
    expect(id).toBe("vip");
    expect(screen.getByRole("radio", { name: /VIP/ }).getAttribute("aria-checked")).toBe("true");
    expect(screen.getByText("6 left").className).toContain("text-warning");
    expect(screen.getByText("140 left").className).toContain("bg-muted");
  });

  it("CountdownBanner ticks toward the target", () => {
    render(<CountdownBanner aria-label="CDB" title="Doors open in" target={Date.now() + 90061 * 1000} ctaLabel="Get tickets" />);
    const timer = screen.getByRole("timer", { name: "CDB" });
    expect(timer.textContent).toContain("days");
    expect(timer.textContent).toContain("hrs");
    expect(screen.getByRole("link", { name: "Get tickets" })).toBeTruthy();
  });

  it("NetworkingMatchCard fires connect and skip", () => {
    let c = 0;
    let s = 0;
    render(
      <NetworkingMatchCard
        aria-label="NMC"
        name="Jun Park"
        role="Engineer"
        company="Lumen"
        shared={["design systems", "running"]}
        matchScore={87}
        onConnect={() => { c += 1; }}
        onSkip={() => { s += 1; }}
      />
    );
    expect(screen.getByText("87%")).toBeTruthy();
    expect(screen.getByText("design systems")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Connect" }));
    fireEvent.click(screen.getByRole("button", { name: "Skip" }));
    expect(c).toBe(1);
    expect(s).toBe(1);
  });

  it("SessionRatingRow rates and swaps to thanks", () => {
    let v = 0;
    render(<SessionRatingRow aria-label="SRR" title="Keynote" speaker="Asha" onValueChange={(n) => { v = n; }} />);
    fireEvent.click(screen.getByRole("radio", { name: "4 stars" }));
    expect(v).toBe(4);
    expect(screen.getByText("Thanks for rating")).toBeTruthy();
    expect(screen.queryByRole("radiogroup")).toBeNull();
  });

  it("QaQueue upvotes, sorts and accepts new questions", () => {
    render(
      <QaQueue
        aria-label="QA"
        defaultQuestions={[
          { id: "a", author: "Asha", text: "Will slides be shared?", votes: 2 },
          { id: "b", author: "Ben", text: "Any workshops?", votes: 5 },
        ]}
      />
    );
    const first = screen.getAllByRole("listitem")[0];
    expect(first.textContent).toContain("Any workshops?");
    fireEvent.click(screen.getByRole("button", { name: "Upvote question by Asha" }));
    expect(screen.getByRole("button", { name: "Upvote question by Asha" }).getAttribute("aria-pressed")).toBe("true");
    fireEvent.change(screen.getByLabelText("Question"), { target: { value: "Is there a recording?" } });
    fireEvent.click(screen.getByRole("button", { name: "Ask" }));
    expect(screen.getByText("Is there a recording?")).toBeTruthy();
  });

  it("AgendaPersonalizer toggles rows and counts the agenda", () => {
    let ids: string[] = [];
    render(
      <AgendaPersonalizer
        aria-label="AP"
        items={[{ id: "k", time: "09:00", title: "Keynote" }, { id: "w", time: "11:00", title: "Workshop", track: "Room B" }]}
        onAddedChange={(v) => { ids = v; }}
      />
    );
    expect(screen.getByText("My agenda: 0")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add Keynote to my agenda" }));
    expect(screen.getByText("My agenda: 1")).toBeTruthy();
    expect(ids).toEqual(["k"]);
    fireEvent.click(screen.getByRole("button", { name: "Remove Keynote from my agenda" }));
    expect(screen.getByText("My agenda: 0")).toBeTruthy();
  });

  it("RecapHighlights renders the lead stat and highlights", () => {
    const { container } = render(
      <RecapHighlights
        aria-label="RH"
        lead={{ value: "2,400", label: "attendees" }}
        stats={[{ value: "38", label: "sessions" }, { value: "12", label: "countries" }]}
        highlights={[{ title: "Best talk", sub: "Quiet UI by Asha" }]}
      />
    );
    expect(screen.getByText("2,400")).toBeTruthy();
    expect(screen.getByText("38")).toBeTruthy();
    expect(screen.getByText("Best talk")).toBeTruthy();
    expect(container.querySelector(".bg-primary")).toBeTruthy();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const VenueInfoCard = VenueInfoCardEventUiWorker;
  it("VenueInfoCard renders facts and a directions link", () => {
    render(
      <VenueInfoCard
        aria-label="VIC"
        name="HICC"
        address="Hyderabad"
        facts={[{ label: "Capacity", value: "4,000" }, { label: "Dates", value: "Dec 12-13" }]}
        directionsHref="/map"
      />
    );
    expect(screen.getByRole("heading", { name: "HICC" })).toBeTruthy();
    expect(screen.getByText("4,000")).toBeTruthy();
    expect(screen.getByRole("link", { name: /Get directions/ }).getAttribute("href")).toBe("/map");
  });
});
