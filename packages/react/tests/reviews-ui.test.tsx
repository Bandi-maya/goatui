import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { HalfStarInput, ReviewEntry, PhotoReviewForm, NpsFollowUp, FaceReactionPicker, FeedbackPopover, SurveyQuestion, SurveyProgress, FeedbackThanks, RatingSpreadBar, ReportReviewMenu, OwnerReply } from "../src";

describe("reviews and feedback UI", () => {
  it("HalfStarInput steps by halves with the keyboard and clamps", () => {
    const fn = vi.fn();
    render(<HalfStarInput defaultValue={4.5} onValueChange={fn} />);
    const s = screen.getByRole("slider");
    fireEvent.keyDown(s, { key: "ArrowRight" });
    expect(fn).toHaveBeenLastCalledWith(5);
    fireEvent.keyDown(s, { key: "ArrowRight" });
    expect(fn).toHaveBeenLastCalledWith(5);
    fireEvent.keyDown(s, { key: "ArrowLeft" });
    expect(s).toHaveAttribute("aria-valuenow", "4.5");
    fireEvent.keyDown(s, { key: "Home" });
    expect(s).toHaveAttribute("aria-valuetext", "0.5 out of 5 stars");
  });
  it("HalfStarInput picks a half from the pointer position", () => {
    const fn = vi.fn();
    render(<HalfStarInput onValueChange={fn} />);
    const s = screen.getByRole("slider");
    s.getBoundingClientRect = () => ({ left: 0, width: 100, top: 0, height: 10, right: 100, bottom: 10, x: 0, y: 0, toJSON() {} }) as DOMRect;
    fireEvent.click(s, { clientX: 55 });
    expect(fn).toHaveBeenLastCalledWith(3);
    fireEvent.click(s, { clientX: 45 });
    expect(fn).toHaveBeenLastCalledWith(2.5);
  });
  it("ReviewEntry vote toggles and counts", () => {
    const fn = vi.fn();
    render(<ReviewEntry author="Asha" rating={4.5} body="Great" helpfulCount={12} onHelpfulChange={fn}><OwnerReply owner="Cafe" body="Thanks" /></ReviewEntry>);
    const b = screen.getByRole("button", { name: /Helpful/ });
    fireEvent.click(b);
    expect(b).toHaveAttribute("aria-pressed", "true");
    expect(b).toHaveTextContent("(13)");
    fireEvent.click(b);
    expect(b).toHaveTextContent("(12)");
    expect(fn).toHaveBeenLastCalledWith(false);
    expect(screen.getByText("Rated 4.5 out of 5")).toBeInTheDocument();
    expect(screen.getByLabelText("Reply from Cafe")).toBeInTheDocument();
  });
  it("PhotoReviewForm validates, previews, removes and submits", () => {
    const fn = vi.fn();
    render(<PhotoReviewForm onSubmitReview={fn} maxPhotos={2} />);
    fireEvent.click(screen.getByRole("button", { name: "Post review" }));
    expect(screen.getByRole("alert")).toHaveTextContent("rating");
    fireEvent.keyDown(screen.getByRole("slider"), { key: "End" });
    fireEvent.click(screen.getByRole("button", { name: "Post review" }));
    expect(screen.getByRole("alert")).toHaveTextContent("at least 10");
    fireEvent.change(screen.getByLabelText("Your review"), { target: { value: "Really lovely place" } });
    const file = new File(["x"], "a.png", { type: "image/png" });
    const doc = new File(["x"], "a.txt", { type: "text/plain" });
    fireEvent.change(screen.getByLabelText("Add photos"), { target: { files: [file, doc] } });
    expect(screen.getByText("1 of 2 photos")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Remove a.png" }));
    expect(screen.getByText("0 of 2 photos")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Add photos"), { target: { files: [file] } });
    fireEvent.click(screen.getByRole("button", { name: "Post review" }));
    expect(fn).toHaveBeenCalledWith({ rating: 5, text: "Really lovely place", photos: [file] });
  });
  it("NpsFollowUp asks a band specific question and sends", () => {
    const fn = vi.fn();
    render(<NpsFollowUp onSubmitScore={fn} />);
    fireEvent.click(screen.getByRole("radio", { name: "3" }));
    expect(screen.getByLabelText("What went wrong?")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "8" }));
    expect(screen.getByLabelText("What could we do better?")).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("radio", { name: "8" }), { key: "ArrowRight" });
    expect(screen.getByLabelText("What do you like most?")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("What do you like most?"), { target: { value: " fast " } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(fn).toHaveBeenCalledWith({ score: 9, comment: "fast" });
    expect(screen.getByRole("status")).toHaveTextContent("score of 9");
  });
  it("FaceReactionPicker selects, shows the word and moves with keys", () => {
    const fn = vi.fn();
    render(<FaceReactionPicker onValueChange={fn} />);
    fireEvent.click(screen.getByRole("radio", { name: "Good" }));
    expect(fn).toHaveBeenLastCalledWith(4);
    fireEvent.keyDown(screen.getByRole("radio", { name: "Good" }), { key: "ArrowRight" });
    expect(fn).toHaveBeenLastCalledWith(5);
    expect(screen.getByRole("radio", { name: "Great" })).toHaveAttribute("aria-checked", "true");
  });
  it("FeedbackPopover opens, closes on Escape and outside, sends", () => {
    const fn = vi.fn();
    render(<div><FeedbackPopover onSend={fn} /><button>outside</button></div>);
    const t = screen.getByRole("button", { name: "Feedback" });
    fireEvent.click(t);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(t);
    fireEvent.pointerDown(screen.getByText("outside"));
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(t);
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
    fireEvent.click(screen.getByRole("radio", { name: "Problem" }));
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Broken" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(fn).toHaveBeenCalledWith({ category: "Problem", message: "Broken" });
    expect(screen.getByRole("status")).toHaveTextContent("Thanks");
  });
  it("SurveyQuestion single and multiple with a cap", () => {
    const one = vi.fn(), many = vi.fn();
    const opts = [{ id: "a", label: "A" }, { id: "b", label: "B" }, { id: "c", label: "C" }];
    const { unmount } = render(<SurveyQuestion question="Q1" options={opts} onValueChange={one} />);
    fireEvent.click(screen.getByRole("radio", { name: "B" }));
    fireEvent.click(screen.getByRole("radio", { name: "C" }));
    expect(one).toHaveBeenLastCalledWith(["c"]);
    unmount();
    render(<SurveyQuestion question="Q2" options={opts} multiple maxChoices={2} onValueChange={many} />);
    expect(screen.getByText("Choose up to 2")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: "A" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "B" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "C" }));
    expect(many).toHaveBeenLastCalledWith(["a", "b"]);
    fireEvent.click(screen.getByRole("checkbox", { name: "A" }));
    expect(many).toHaveBeenLastCalledWith(["b"]);
  });
  it("SurveyProgress reports position and clamps", () => {
    render(<SurveyProgress current={9} total={5} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuetext", "Question 5 of 5");
  });
  it("FeedbackThanks shows the action when given", () => {
    const fn = vi.fn();
    render(<FeedbackThanks actionLabel="Edit answers" onAction={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Edit answers" }));
    expect(fn).toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent("Thank you");
  });
  it("RatingSpreadBar computes average and handles empty", () => {
    const { rerender } = render(<RatingSpreadBar counts={[8, 0, 0, 0, 2]} />);
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", expect.stringContaining("4.2 out of 5 from 10 reviews"));
    rerender(<RatingSpreadBar counts={[0, 0, 0, 0, 0]} />);
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", "No reviews yet");
  });
  it("ReportReviewMenu needs a reason, then confirms", () => {
    const fn = vi.fn();
    render(<ReportReviewMenu onReport={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Report" }));
    expect(screen.getByRole("button", { name: "Send report" })).toBeDisabled();
    fireEvent.click(screen.getByRole("radio", { name: "Spam" }));
    fireEvent.click(screen.getByRole("button", { name: "Send report" }));
    expect(fn).toHaveBeenCalledWith("Spam");
    expect(screen.getByRole("button", { name: "Reported" })).toBeDisabled();
  });
  it("OwnerReply truncates long text and expands", () => {
    render(<OwnerReply owner="Cafe" body={"word ".repeat(60)} maxChars={40} />);
    const b = screen.getByRole("button", { name: "Show more" });
    expect(screen.getByText(/…$/)).toBeInTheDocument();
    fireEvent.click(b);
    expect(screen.getByRole("button", { name: "Show less" })).toHaveAttribute("aria-expanded", "true");
  });
});
