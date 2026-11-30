import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ProofGallerySelectionCountTile, FavouritePhotoPickRow, PrintSizeFinishOptionRow, RetouchRequestNoteRow, GalleryExpiryCountdownChip, DownloadResolutionOptionRow, AlbumPageLayoutSlotRow, ClientApprovalStatusChip, PrintOrderTotalRow, WatermarkPreviewToggleRow, ShootDeliveryMilestoneRow, UsageLicenceTermsRow } from "../src";

describe("ProofGallerySelectionCountTile", () => {
  it("counts picks left, full and over", () => {
    const { rerender } = render(<ProofGallerySelectionCountTile selected={12} allowed={30} />);
    expect(screen.getByText("12 of 30 selected")).toBeInTheDocument();
    expect(screen.getByText("18 picks left")).toBeInTheDocument();
    rerender(<ProofGallerySelectionCountTile selected={30} allowed={30} />);
    expect(screen.getByText("Selection full")).toBeInTheDocument();
    rerender(<ProofGallerySelectionCountTile selected={33} allowed={30} />);
    expect(screen.getByText("3 over the limit")).toBeInTheDocument();
  });
});
describe("FavouritePhotoPickRow", () => {
  it("toggles the pick", () => {
    const f = vi.fn();
    render(<FavouritePhotoPickRow photo="IMG_0412" note="Window light" picked={false} onPickChange={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Pick IMG_0412" }));
    expect(f).toHaveBeenCalledWith(true);
  });
  it("says Picked", () => {
    render(<FavouritePhotoPickRow photo="IMG_0412" picked />);
    expect(screen.getByText("Picked")).toBeInTheDocument();
  });
});
describe("PrintSizeFinishOptionRow", () => {
  it("chooses an option", () => {
    const f = vi.fn();
    const { rerender } = render(<PrintSizeFinishOptionRow size="8 x 10 in" finish="Matte" price="$12.00" selected={false} onSelect={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Choose 8 x 10 in, Matte" }));
    expect(f).toHaveBeenCalled();
    rerender(<PrintSizeFinishOptionRow size="8 x 10 in" finish="Matte" price="$12.00" selected />);
    expect(screen.getByText("Chosen")).toBeInTheDocument();
  });
});
describe("RetouchRequestNoteRow", () => {
  it("writes each status", () => {
    const { rerender } = render(<RetouchRequestNoteRow photo="IMG_1" note="Remove stray hair" status="requested" />);
    expect(screen.getByText("Requested")).toBeInTheDocument();
    rerender(<RetouchRequestNoteRow photo="IMG_1" note="x" status="working" />);
    expect(screen.getByText("In progress")).toBeInTheDocument();
    rerender(<RetouchRequestNoteRow photo="IMG_1" note="x" status="done" />);
    expect(screen.getByText("Done")).toBeInTheDocument();
  });
});
describe("GalleryExpiryCountdownChip", () => {
  it("writes days, today and closed", () => {
    const { rerender } = render(<GalleryExpiryCountdownChip daysLeft={9} />);
    expect(screen.getByText("Gallery open 9 more days")).toBeInTheDocument();
    rerender(<GalleryExpiryCountdownChip daysLeft={1} />);
    expect(screen.getByText("Gallery open 1 more day")).toBeInTheDocument();
    rerender(<GalleryExpiryCountdownChip daysLeft={0} />);
    expect(screen.getByText("Gallery closes today")).toBeInTheDocument();
    rerender(<GalleryExpiryCountdownChip daysLeft={-2} />);
    expect(screen.getByText("Gallery closed")).toBeInTheDocument();
  });
});
describe("DownloadResolutionOptionRow", () => {
  it("downloads or says locked", () => {
    const f = vi.fn();
    const { rerender } = render(<DownloadResolutionOptionRow name="Web size" dimensions="2048 px" fileSize="1.8 MB" onDownload={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Download Web size" }));
    expect(f).toHaveBeenCalled();
    rerender(<DownloadResolutionOptionRow name="Full" dimensions="6000 px" locked onDownload={f} />);
    expect(screen.getByText("Locked until paid")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("AlbumPageLayoutSlotRow", () => {
  it("says Full or Needs photos", () => {
    const { rerender } = render(<AlbumPageLayoutSlotRow page={3} layout="Two photos" placed={1} slots={2} />);
    expect(screen.getByText("Needs photos")).toBeInTheDocument();
    expect(screen.getByText("1 of 2 photos placed")).toBeInTheDocument();
    rerender(<AlbumPageLayoutSlotRow page={3} layout="Two photos" placed={2} slots={2} />);
    expect(screen.getByText("Full")).toBeInTheDocument();
  });
});
describe("ClientApprovalStatusChip", () => {
  it("writes each status", () => {
    const { rerender } = render(<ClientApprovalStatusChip status="pending" />);
    expect(screen.getByText("Awaiting approval")).toBeInTheDocument();
    rerender(<ClientApprovalStatusChip status="approved" />);
    expect(screen.getByText("Approved")).toBeInTheDocument();
    rerender(<ClientApprovalStatusChip status="changes" />);
    expect(screen.getByText("Changes requested")).toBeInTheDocument();
  });
});
describe("PrintOrderTotalRow", () => {
  it("shows prints, shipping and total", () => {
    render(<PrintOrderTotalRow prints={4} shipping="$8.00" total="$56.00" />);
    expect(screen.getByText("4 prints · shipping $8.00")).toBeInTheDocument();
    expect(screen.getByText("$56.00")).toBeInTheDocument();
  });
});
describe("WatermarkPreviewToggleRow", () => {
  it("is a switch", () => {
    const f = vi.fn();
    const { rerender } = render(<WatermarkPreviewToggleRow checked onCheckedChange={f} />);
    const sw = screen.getByRole("switch");
    expect(sw).toHaveAttribute("aria-checked", "true");
    expect(screen.getByText("Previews show the watermark")).toBeInTheDocument();
    fireEvent.click(sw);
    expect(f).toHaveBeenCalledWith(false);
    rerender(<WatermarkPreviewToggleRow checked={false} onCheckedChange={f} />);
    expect(screen.getByText("Previews are clean")).toBeInTheDocument();
  });
});
describe("ShootDeliveryMilestoneRow", () => {
  it("writes each status", () => {
    const { rerender } = render(<ShootDeliveryMilestoneRow milestone="Edited proofs" date="Mar 10" status="done" />);
    expect(screen.getByText("Delivered")).toBeInTheDocument();
    rerender(<ShootDeliveryMilestoneRow milestone="Prints" status="next" />);
    expect(screen.getByText("Next")).toBeInTheDocument();
    rerender(<ShootDeliveryMilestoneRow milestone="Album" status="later" />);
    expect(screen.getByText("Later")).toBeInTheDocument();
  });
});
describe("UsageLicenceTermsRow", () => {
  it("says the use allowed", () => {
    const { rerender } = render(<UsageLicenceTermsRow licence="Personal use" terms="Prints and sharing." commercial={false} />);
    expect(screen.getByText("Personal use only")).toBeInTheDocument();
    rerender(<UsageLicenceTermsRow licence="Commercial" terms="Ads allowed." commercial />);
    expect(screen.getByText("Commercial use allowed")).toBeInTheDocument();
  });
});
