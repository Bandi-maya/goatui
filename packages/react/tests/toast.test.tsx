import { afterEach, describe, expect, it, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Toaster, toast } from "../src/components/toast";

afterEach(() => {
  act(() => toast.dismiss());
});

describe("toast + Toaster", () => {
  it("shows a success toast with a description", async () => {
    render(<Toaster />);
    act(() => {
      toast.success("Saved", { description: "Your changes are live." });
    });
    expect(await screen.findByText("Saved")).toBeInTheDocument();
    expect(screen.getByText("Your changes are live.")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveAttribute("data-toast-type", "success");
  });

  it("dismisses on the close button", async () => {
    render(<Toaster />);
    act(() => {
      toast("Note");
    });
    expect(await screen.findByText("Note")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByText("Note")).not.toBeInTheDocument();
  });

  it("auto-dismisses after the duration", () => {
    vi.useFakeTimers();
    try {
      render(<Toaster duration={1000} />);
      act(() => {
        toast.error("Failed");
      });
      expect(screen.getByText("Failed")).toBeInTheDocument();
      act(() => {
        vi.advanceTimersByTime(1100);
      });
      expect(screen.queryByText("Failed")).not.toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it("runs the action and dismisses", async () => {
    const onClick = vi.fn();
    render(<Toaster />);
    act(() => {
      toast("Deleted", { action: { label: "Undo", onClick }, duration: 0 });
    });
    await userEvent.click(await screen.findByRole("button", { name: "Undo" }));
    expect(onClick).toHaveBeenCalled();
    expect(screen.queryByText("Deleted")).not.toBeInTheDocument();
  });

  it("swaps a promise toast from loading to success", async () => {
    render(<Toaster />);
    let resolveIt: (v: string) => void = () => {};
    const promise = new Promise<string>((resolve) => {
      resolveIt = resolve;
    });
    let settled: Promise<string>;
    act(() => {
      settled = toast.promise(promise, {
        loading: "Uploading",
        success: (v) => `Done: ${v}`,
        error: "Failed",
      });
    });
    expect(await screen.findByText("Uploading")).toBeInTheDocument();
    await act(async () => {
      resolveIt("file.png");
      await settled!;
    });
    expect(await screen.findByText("Done: file.png")).toBeInTheDocument();
    expect(screen.queryByText("Uploading")).not.toBeInTheDocument();
  });

  it("swaps a promise toast from loading to error and rethrows", async () => {
    render(<Toaster />);
    let settled: Promise<string>;
    act(() => {
      settled = toast.promise(Promise.reject(new Error("boom")), {
        loading: "Working",
        success: "Ok",
        error: (e) => (e as Error).message,
      });
    });
    await act(async () => {
      await expect(settled!).rejects.toThrow("boom");
    });
    expect(await screen.findByText("boom")).toBeInTheDocument();
  });
});
