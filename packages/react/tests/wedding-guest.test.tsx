import * as React from "react";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { render, screen, fireEvent } from "@testing-library/react";

import { WeddingDressCodeRow } from "../src/components/wedding-dress-code-row";
import { SongRequestRow } from "../src/components/song-request-row";
import { TablePlanRow } from "../src/components/table-plan-row";
import { HenStagRow } from "../src/components/hen-stag-row";
import { ChildrenWelcomeRow } from "../src/components/children-welcome-row";
import { FirstDanceRow } from "../src/components/first-dance-row";
import { UnpluggedCeremonyRow } from "../src/components/unplugged-ceremony-row";
import { QuietRoomRow } from "../src/components/quiet-room-row";
import { AudioGuestbookRow } from "../src/components/audio-guestbook-row";
import { SendOffRow } from "../src/components/send-off-row";
import { WeatherBackupRow } from "../src/components/weather-backup-row";
import { CashBarRow } from "../src/components/cash-bar-row";

describe("wedding guest RSVP and gift registry UI (guest side)", () => {
  it("WeddingDressCodeRow pins an outfit plan", () => {
    render(<WeddingDressCodeRow />);
    fireEvent.click(screen.getByRole("button", { name: /saree/i }));
    expect(screen.getByRole("status").textContent).toMatch(/camera-ready/i);
  });

  it("SongRequestRow sends a request to the DJ", () => {
    render(<SongRequestRow />);
    fireEvent.change(screen.getByLabelText(/your song request/i), {
      target: { value: "Fleetwood Mac - Dreams" },
    });
    fireEvent.click(screen.getByRole("button", { name: /send it in/i }));
    expect(screen.getByRole("status").textContent).toMatch(/Dreams/);
    expect(screen.getByRole("status").textContent).toMatch(/on the list/i);
  });

  it("TablePlanRow finds a table and misses kindly", () => {
    render(<TablePlanRow />);
    fireEvent.change(screen.getByLabelText(/your name/i), { target: { value: "meera" } });
    fireEvent.click(screen.getByRole("button", { name: /find my table/i }));
    expect(screen.getByRole("status").textContent).toMatch(/Foxgloves/);
    fireEvent.change(screen.getByLabelText(/your name/i), { target: { value: "Nobody" } });
    fireEvent.click(screen.getByRole("button", { name: /find my table/i }));
    expect(screen.getByRole("status").textContent).toMatch(/invitation/i);
  });

  it("HenStagRow points you at the organiser", () => {
    render(<HenStagRow />);
    fireEvent.click(screen.getByRole("button", { name: /ask about the stag do/i }));
    expect(screen.getByRole("status").textContent).toMatch(/best man/i);
  });

  it("ChildrenWelcomeRow answers for the family", () => {
    render(<ChildrenWelcomeRow />);
    fireEvent.click(screen.getByRole("button", { name: /bringing ours/i }));
    expect(screen.getByRole("status").textContent).toMatch(/kids' table/i);
  });

  it("FirstDanceRow takes a stance", () => {
    render(<FirstDanceRow />);
    fireEvent.click(screen.getByRole("button", { name: /first on the floor/i }));
    expect(screen.getByRole("status").textContent).toMatch(/second verse/i);
  });

  it("UnpluggedCeremonyRow takes the promise", () => {
    render(<UnpluggedCeremonyRow />);
    fireEvent.click(screen.getByRole("button", { name: /keep mine pocketed/i }));
    expect(screen.getByRole("status").textContent).toMatch(/week after/i);
  });

  it("QuietRoomRow reveals the directions", () => {
    render(<QuietRoomRow />);
    fireEvent.click(screen.getByRole("button", { name: /where do i find it/i }));
    expect(screen.getByText(/second door on the right/i)).toBeTruthy();
    expect(screen.getByRole("status").textContent).toMatch(/no need to ask/i);
  });

  it("AudioGuestbookRow picks a moment", () => {
    render(<AudioGuestbookRow />);
    fireEvent.click(screen.getByRole("button", { name: /late and brave/i }));
    expect(screen.getByRole("status").textContent).toMatch(/never judges/i);
  });

  it("SendOffRow joins the sparkler line", () => {
    render(<SendOffRow />);
    fireEvent.click(screen.getByRole("button", { name: /count me in/i }));
    expect(screen.getByRole("status").textContent).toMatch(/arm's length/i);
  });

  it("WeatherBackupRow reveals plan B", () => {
    render(<WeatherBackupRow />);
    fireEvent.click(screen.getByRole("button", { name: /what if it rains/i }));
    expect(screen.getByText(/into the barn/i)).toBeTruthy();
    expect(screen.getByRole("status").textContent).toMatch(/half an hour/i);
  });

  it("CashBarRow picks a plan", () => {
    render(<CashBarRow />);
    fireEvent.click(screen.getByRole("button", { name: /stick to the tab/i }));
    expect(screen.getByRole("status").textContent).toMatch(/fizz/i);
  });

  it("all twelve render from props on the server", () => {
    const html = renderToStaticMarkup(
      <div>
        <WeddingDressCodeRow couple="A and B" code="black tie" />
        <SongRequestRow dj="DJ Mo" />
        <TablePlanRow couple="A and B" guests={[{ guest: "Jo", table: "Table 9" }]} />
        <HenStagRow hen={{ title: "Hen", when: "May", where: "York", organiser: "Lee" }} />
        <ChildrenWelcomeRow cutoff="seven" />
        <FirstDanceRow time="nine o'clock" song="Wonderwall" />
        <UnpluggedCeremonyRow photographer="Jo" />
        <QuietRoomRow room="the snug" />
        <AudioGuestbookRow phone="a red phone box" />
        <SendOffRow time="midnight" />
        <WeatherBackupRow backupPlan="Indoors it is." />
        <CashBarRow couple="A and B" tabUntil="nine" />
      </div>
    );
    expect(html).toMatch(/black tie/);
    expect(html).toMatch(/DJ Mo/);
    expect(html).toMatch(/red phone box/);
    expect(html).toMatch(/Wonderwall/);
  });
});
