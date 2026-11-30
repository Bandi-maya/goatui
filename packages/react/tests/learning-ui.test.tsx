import * as React from "react";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import {
  LessonRow,
  VideoProgressBar,
  QuizQuestionCard,
  FlashcardFlip,
  CourseProgressHeader,
  CertificateCard,
  AssignmentDueRow,
  DiscussionReplyRow,
  LearningStreakTile,
  ModuleAccordion,
  NotesStrip,
  InstructorCard,
} from "../src";

beforeAll(() => {
  class IO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  // @ts-expect-error jsdom lacks IntersectionObserver
  global.IntersectionObserver = IO;
});

afterEach(cleanup);

describe("learning and course player UI", () => {
  it("LessonRow toggles completion as a checkbox and marks the active lesson", () => {
    const onCompleteChange = vi.fn();
    render(<LessonRow aria-label="Lesson 2" index={2} title="Tokens vs utilities" meta="Video · 12 min" active onCompleteChange={onCompleteChange} />);
    const box = screen.getByRole("checkbox", { name: /mark lesson 2/i });
    expect(box.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(box);
    expect(box.getAttribute("aria-checked")).toBe("true");
    expect(onCompleteChange).toHaveBeenCalledWith(true);
    expect(screen.getByText("Now playing")).toBeTruthy();
  });

  it("VideoProgressBar exposes a slider with chapter ticks and keyboard seek", () => {
    const onSeek = vi.fn();
    const { container } = render(
      <VideoProgressBar aria-label="Lesson progress" progress={40} buffered={65} currentTime="04:12" duration="10:30" chapters={[{ at: 25, label: "Intro" }, { at: 70, label: "Demo" }]} onSeek={onSeek} />
    );
    const slider = screen.getByRole("slider", { name: "Lesson progress" });
    expect(slider.getAttribute("aria-valuenow")).toBe("40");
    expect(slider.getAttribute("aria-valuetext")).toBe("04:12 of 10:30");
    fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(onSeek).toHaveBeenCalledWith(45);
    fireEvent.keyDown(slider, { key: "ArrowLeft" });
    expect(onSeek).toHaveBeenCalledWith(35);
    expect(container.querySelectorAll("span[title]").length).toBe(2);
  });

  it("QuizQuestionCard reveals right and wrong with the explanation", () => {
    const onAnswer = vi.fn();
    const options = [
      { id: "a", label: "var" },
      { id: "b", label: "const" },
      { id: "c", label: "function" },
    ];
    const { unmount } = render(
      <QuizQuestionCard aria-label="Question 1" position="Question 3 of 10" question="Which keyword block-scopes a binding?" options={options} answerId="b" explanation="const and let are block scoped." onAnswer={onAnswer} />
    );
    fireEvent.click(screen.getByRole("button", { name: "var" }));
    expect(onAnswer).toHaveBeenCalledWith("a", false);
    expect(screen.getByText("Not quite")).toBeTruthy();
    expect(screen.getByText(/block scoped/)).toBeTruthy();
    const correctBtn = screen.getByRole("button", { name: "const" });
    expect(correctBtn.className).toContain("border-success");
    unmount();
    render(
      <QuizQuestionCard aria-label="Question 2" question="Fresh card" options={options} answerId="b" onAnswer={onAnswer} />
    );
    fireEvent.click(screen.getByRole("button", { name: "const" }));
    expect(onAnswer).toHaveBeenLastCalledWith("b", true);
    expect(screen.getByText("Correct")).toBeTruthy();
  });

  it("FlashcardFlip flips between prompt and answer", () => {
    const onFlippedChange = vi.fn();
    render(<FlashcardFlip aria-label="Mitochondria card" tag="Biology" front="Powerhouse of the cell?" back="Mitochondria" onFlippedChange={onFlippedChange} />);
    const btn = screen.getByRole("button");
    expect(btn.getAttribute("aria-pressed")).toBe("false");
    expect(btn.getAttribute("aria-label")).toContain("prompt");
    fireEvent.click(btn);
    expect(btn.getAttribute("aria-pressed")).toBe("true");
    expect(btn.getAttribute("aria-label")).toContain("answer");
    expect(onFlippedChange).toHaveBeenCalledWith(true);
  });

  it("CourseProgressHeader renders the ring percent, count and continue", () => {
    const onContinue = vi.fn();
    render(<CourseProgressHeader aria-label="Course progress" title="Design systems 101" category="Design" lessonsDone={7} lessonsTotal={12} onContinue={onContinue} />);
    expect(screen.getByRole("img", { name: /58 percent complete/i })).toBeTruthy();
    expect(screen.getByText("58%")).toBeTruthy();
    expect(screen.getByText("7 of 12 lessons")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(onContinue).toHaveBeenCalledTimes(1);
  });

  it("CertificateCard frames the credential and downloads", () => {
    const onDownload = vi.fn();
    render(<CertificateCard aria-label="Certificate" course="TypeScript Deep Dive" recipient="Bandi Maya" issued="Issued Nov 2026" credentialId="TS-2026-8842" onDownload={onDownload} />);
    const region = screen.getByRole("region", { name: "Certificate" });
    expect(region.textContent).toContain("Bandi Maya");
    expect(region.textContent).toContain("TypeScript Deep Dive");
    expect(region.textContent).toContain("TS-2026-8842");
    fireEvent.click(screen.getByRole("button", { name: "Download PDF" }));
    expect(onDownload).toHaveBeenCalledTimes(1);
  });

  it("AssignmentDueRow styles each status and links the row", () => {
    render(
      <div>
        <AssignmentDueRow aria-label="Essay" title="Design critique essay" course="HCI" due="Due Fri, 11:59 PM" status="due-soon" points="20 pts" href="#" />
        <AssignmentDueRow aria-label="Quiz 4" title="Quiz 4" course="Stats" due="Due Nov 20" status="overdue" />
        <AssignmentDueRow aria-label="Lab 2" title="Lab 2" course="Physics" due="Submitted Nov 12" status="submitted" />
      </div>
    );
    expect(screen.getByText("Due soon").className).toContain("text-warning");
    expect(screen.getByText("Overdue").className).toContain("text-destructive");
    expect(screen.getByText("Submitted").className).toContain("text-success");
    expect(screen.getByRole("link")).toBeTruthy();
  });

  it("DiscussionReplyRow shows author tag, like state and reply", () => {
    const onLike = vi.fn();
    const onReply = vi.fn();
    render(<DiscussionReplyRow aria-label="Reply by Asha" author="Asha Rao" authorTag="TA" body="Try narrowing the tokens first." time="1h ago" likes={4} liked onLike={onLike} onReply={onReply} />);
    const region = screen.getByRole("region", { name: "Reply by Asha" });
    expect(region.textContent).toContain("TA");
    expect(region.textContent).toContain("Try narrowing the tokens first.");
    const like = screen.getByRole("button", { name: "4" });
    expect(like.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(like);
    expect(onLike).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Reply" }));
    expect(onReply).toHaveBeenCalledTimes(1);
  });

  it("LearningStreakTile counts the streak and the week dots", () => {
    render(
      <LearningStreakTile aria-label="Learning streak" days={12} best={30} week={[true, true, false, true, true, true, false]} weekLabels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]} />
    );
    const region = screen.getByRole("region", { name: "Learning streak" });
    expect(region.textContent).toContain("12");
    expect(region.textContent).toContain("Best 30 days");
    const dots = screen.getAllByRole("listitem");
    expect(dots.length).toBe(7);
    expect(dots[2].getAttribute("aria-label")).toBe("Wed: missed");
    expect(dots[0].getAttribute("aria-label")).toBe("Mon: learned");
  });

  it("ModuleAccordion locks, unlocks and selects lessons", () => {
    const onOpenChange = vi.fn();
    const onLessonSelect = vi.fn();
    const lessons = [
      { id: "l1", title: "Setup", meta: "4 min", complete: true },
      { id: "l2", title: "First component", meta: "9 min" },
    ];
    const { rerender } = render(<ModuleAccordion aria-label="Module 3" eyebrow="Module 3" title="State" lessons={lessons} locked />);
    const lockedBtn = screen.getByRole("button", { name: /state/i });
    expect(lockedBtn.getAttribute("aria-disabled")).toBe("true");
    expect(screen.getByText(/complete the previous module/i)).toBeTruthy();
    rerender(<ModuleAccordion aria-label="Module 3" eyebrow="Module 3" title="State" lessons={lessons} onOpenChange={onOpenChange} onLessonSelect={onLessonSelect} />);
    const btn = screen.getByRole("button", { name: /state/i });
    fireEvent.click(btn);
    expect(onOpenChange).toHaveBeenCalledWith(true);
    fireEvent.click(screen.getByRole("button", { name: /first component/i }));
    expect(onLessonSelect).toHaveBeenCalledWith("l2");
    expect(screen.getByText("1 of 2 lessons done")).toBeTruthy();
  });

  it("NotesStrip lists timestamped notes and adds new ones", () => {
    const onAdd = vi.fn();
    const onSeek = vi.fn();
    render(
      <NotesStrip aria-label="Lesson notes" notes={[{ id: "n1", at: "04:12", text: "Tokens cascade from the theme" }]} onAdd={onAdd} onSeek={onSeek} />
    );
    fireEvent.click(screen.getByRole("button", { name: /tokens cascade/i }));
    expect(onSeek).toHaveBeenCalledWith({ id: "n1", at: "04:12", text: "Tokens cascade from the theme" });
    fireEvent.change(screen.getByLabelText("New note"), { target: { value: "Check the ring example" } });
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(onAdd).toHaveBeenCalledWith("Check the ring example");
    expect((screen.getByLabelText("New note") as HTMLInputElement).value).toBe("");
  });

  it("InstructorCard shows initials, headline and the stat grid", () => {
    render(<InstructorCard aria-label="Instructor Asha Rao" name="Asha Rao" headline="Staff engineer" rating={4.8} learners="12,400" coursesCount={6} bio="Builds design systems." />);
    const region = screen.getByRole("region", { name: "Instructor Asha Rao" });
    expect(region.textContent).toContain("AR");
    expect(region.textContent).toContain("Staff engineer");
    expect(region.textContent).toContain("4.8");
    expect(region.textContent).toContain("12,400");
    expect(region.textContent).toContain("Builds design systems.");
  });
});
