import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LostItemReportRowCatalog as LostItemReportRow,
  FrontDeskQueueRow,
  DoNotDisturbScheduleRow,
  PillowMenuRow,
  LuggageStorageRow,
  RoomUpgradeOfferRow,
  NoiseComplaintRow,
  PoolTowelCardRow,
  InRoomSafeRow,
  RoomReadyNotifyRow,
  AllergyFreeRoomRow,
  LateArrivalHoldRow,
} from "../src";

describe("hotel guest stay and front desk UI", () => {
  it("LostItemReportRow files a case", () => {
    const onSubmit = vi.fn();
    render(<LostItemReportRow onSubmit={onSubmit} />);
    fireEvent.change(screen.getByLabelText(/lost item description/i), {
      target: { value: "Black headphones" },
    });
    fireEvent.click(screen.getByRole("button", { name: /report/i }));
    expect(onSubmit).toHaveBeenCalledWith("Black headphones");
    expect(screen.getByText(/report filed: case lf-1042/i)).toBeInTheDocument();
  });

  it("FrontDeskQueueRow checks you in", () => {
    render(<FrontDeskQueueRow />);
    expect(screen.getByText(/3 parties ahead, about 6 min/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /i'm here/i }));
    expect(screen.getByText(/waiting in the lounge/i)).toBeInTheDocument();
  });

  it("DoNotDisturbScheduleRow toggles the schedule", () => {
    const onChange = vi.fn();
    render(<DoNotDisturbScheduleRow onChange={onChange} />);
    const sw = screen.getByRole("switch", { name: /do not disturb schedule/i });
    expect(sw).toHaveAttribute("aria-checked", "false");
    fireEvent.click(sw);
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByText(/sign shows itself from 10 pm to 8 am/i)).toBeInTheDocument();
  });

  it("PillowMenuRow is a radiogroup and announces the choice", () => {
    const onChange = vi.fn();
    render(<PillowMenuRow onChange={onChange} />);
    expect(screen.getByText(/firm: extra neck support/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Feather" }));
    expect(onChange).toHaveBeenCalledWith("feather");
    expect(screen.getByRole("radio", { name: "Feather" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByText(/feather: classic, airy/i)).toBeInTheDocument();
  });

  it("LuggageStorageRow collects the bags", () => {
    render(<LuggageStorageRow />);
    expect(screen.getByText("TAG-221")).toBeInTheDocument();
    expect(screen.getByText(/2 bags stored at 11:05 am/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /mark collected/i }));
    expect(screen.getByText(/bags collected/i)).toBeInTheDocument();
  });

  it("RoomUpgradeOfferRow accepts and declines", () => {
    const onAnswer = vi.fn();
    render(<RoomUpgradeOfferRow onAnswer={onAnswer} />);
    expect(screen.getByText(/corner suite/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /take the suite/i }));
    expect(onAnswer).toHaveBeenCalledWith(true);
    expect(screen.getByText(/new keys at the desk/i)).toBeInTheDocument();
  });

  it("NoiseComplaintRow needs a source before reporting", () => {
    render(<NoiseComplaintRow />);
    expect(screen.getByRole("button", { name: /report noise/i })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Next room" }));
    fireEvent.click(screen.getByRole("button", { name: /report noise/i }));
    expect(screen.getByText(/reported: next room/i)).toBeInTheDocument();
  });

  it("PoolTowelCardRow returns cards down to clear", () => {
    render(<PoolTowelCardRow />);
    expect(screen.getByText(/due back by 6 pm/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /return a card/i }));
    expect(screen.getByText("1 still out.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /return a card/i }));
    expect(screen.getByText("All returned")).toBeInTheDocument();
    expect(screen.getByText("Balance clear.")).toBeInTheDocument();
  });

  it("InRoomSafeRow locks with a PIN", () => {
    render(<InRoomSafeRow />);
    expect(screen.getByText("Open")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /lock with my pin/i }));
    expect(screen.getByText("Locked")).toBeInTheDocument();
    expect(screen.getByText(/locked with your pin/i)).toBeInTheDocument();
  });

  it("RoomReadyNotifyRow arms the text", () => {
    render(<RoomReadyNotifyRow />);
    fireEvent.click(screen.getByRole("button", { name: /text me when ready/i }));
    expect(screen.getByText(/the moment housekeeping signs off/i)).toBeInTheDocument();
  });

  it("AllergyFreeRoomRow requests prep", () => {
    render(<AllergyFreeRoomRow />);
    expect(screen.getByText("Feather-free bedding")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /request prep/i }));
    expect(screen.getByText(/prep scheduled before your arrival/i)).toBeInTheDocument();
  });

  it("LateArrivalHoldRow holds the room", () => {
    render(<LateArrivalHoldRow />);
    expect(screen.getByText("Action needed")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /hold my room/i }));
    expect(screen.getByText(/night desk expects you around 1:30 am/i)).toBeInTheDocument();
  });
});
