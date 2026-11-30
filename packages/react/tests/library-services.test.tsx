import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { render, screen, fireEvent } from "@testing-library/react";

import { StorytimeSessionRow } from "../src/components/storytime-session-row";
import { LibrarianPickRow } from "../src/components/librarian-pick-row";
import { QuietZoneGuideRow } from "../src/components/quiet-zone-guide-row";
import { PrintingPriceListRow } from "../src/components/printing-price-list-row";
import { WifiAccessNoteRow } from "../src/components/wifi-access-note-row";
import { HomeLibraryDeliveryRow } from "../src/components/home-library-delivery-row";
import { BookSaleShelfRow } from "../src/components/book-sale-shelf-row";
import { ToyLibraryInfoRow } from "../src/components/toy-library-info-row";
import { LargePrintCollectionRow } from "../src/components/large-print-collection-row";
import { ReadingNookGuideRow } from "../src/components/reading-nook-guide-row";
import { BookDonationGuideRow } from "../src/components/book-donation-guide-row";
import { CommunityNoticeboardRow } from "../src/components/community-noticeboard-row";

describe("library and book lending services UI", () => {
  it("StorytimeSessionRow saves the session", () => {
    render(<StorytimeSessionRow />);
    fireEvent.click(screen.getByRole("button", { name: /save storytime/i }));
    expect(screen.getByRole("status").textContent).toMatch(/cushions/i);
  });

  it("LibrarianPickRow keeps the pick", () => {
    render(<LibrarianPickRow />);
    fireEvent.click(screen.getByRole("button", { name: /keep this pick/i }));
    expect(screen.getByRole("status").textContent).toMatch(/find you a copy/i);
  });

  it("QuietZoneGuideRow shows the level for the picked zone", () => {
    render(<QuietZoneGuideRow />);
    fireEvent.click(screen.getByRole("button", { name: /reading room/i }));
    expect(screen.getByRole("status").textContent).toMatch(/silent study/i);
  });

  it("PrintingPriceListRow expands the prices", () => {
    render(<PrintingPriceListRow />);
    fireEvent.click(screen.getByRole("button", { name: /see prices/i }));
    expect(screen.getByText("40p")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toMatch(/card or coins/i);
  });

  it("WifiAccessNoteRow copies the network name", () => {
    render(<WifiAccessNoteRow />);
    fireEvent.click(screen.getByRole("button", { name: /copy/i }));
    expect(screen.getByRole("status").textContent).toMatch(/no password needed/i);
  });

  it("HomeLibraryDeliveryRow registers interest with callback", () => {
    const onRegister = vi.fn();
    render(<HomeLibraryDeliveryRow onRegister={onRegister} />);
    fireEvent.click(screen.getByRole("button", { name: /register an interest/i }));
    expect(onRegister).toHaveBeenCalledOnce();
    expect(screen.getByRole("status").textContent).toMatch(/coordinator/i);
  });

  it("BookSaleShelfRow arms the restock reminder", () => {
    render(<BookSaleShelfRow />);
    fireEvent.click(screen.getByRole("button", { name: /remind me on restock day/i }));
    expect(screen.getByRole("status").textContent).toMatch(/each monday/i);
  });

  it("ToyLibraryInfoRow expands how it works", () => {
    render(<ToyLibraryInfoRow />);
    fireEvent.click(screen.getByRole("button", { name: /how it works/i }));
    expect(screen.getByRole("status").textContent).toMatch(/library card/i);
  });

  it("LargePrintCollectionRow completes the checklist", () => {
    render(<LargePrintCollectionRow />);
    for (const label of [/large print novels/i, /dyslexia-friendly/i, /calibre audio/i]) {
      fireEvent.click(screen.getByRole("button", { name: label }));
    }
    expect(screen.getByRole("status").textContent).toMatch(/on request/i);
  });

  it("ReadingNookGuideRow picks a favourite", () => {
    render(<ReadingNookGuideRow />);
    fireEvent.click(screen.getByRole("button", { name: /fireside armchairs/i }));
    expect(screen.getByRole("status").textContent).toMatch(/fine choice/i);
  });

  it("BookDonationGuideRow plans a visit", () => {
    render(<BookDonationGuideRow />);
    fireEvent.click(screen.getByRole("button", { name: /plan a donation visit/i }));
    expect(screen.getByRole("status").textContent).toMatch(/green bin/i);
  });

  it("CommunityNoticeboardRow opens a notice", () => {
    render(<CommunityNoticeboardRow />);
    fireEvent.click(screen.getByRole("button", { name: /chess club/i }));
    expect(screen.getByRole("status").textContent).toMatch(/boards provided/i);
  });

  it("every component renders on the server", () => {
    for (const element of [
      <StorytimeSessionRow key="a" />,
      <LibrarianPickRow key="b" />,
      <QuietZoneGuideRow key="c" />,
      <PrintingPriceListRow key="d" />,
      <WifiAccessNoteRow key="e" />,
      <HomeLibraryDeliveryRow key="f" />,
      <BookSaleShelfRow key="g" />,
      <ToyLibraryInfoRow key="h" />,
      <LargePrintCollectionRow key="i" />,
      <ReadingNookGuideRow key="j" />,
      <BookDonationGuideRow key="k" />,
      <CommunityNoticeboardRow key="l" />,
    ]) {
      expect(renderToStaticMarkup(element).length).toBeGreaterThan(0);
    }
  });
});
