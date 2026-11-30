import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import * as React from "react";
import { getTabbable } from "../src/lib/focus";
import { contrastRatio, parseHex, wcagLevel } from "../src/lib/contrast";
import { SkipLinks } from "../src/components/skip-links";
import { FocusTrapRegion } from "../src/components/focus-trap-region";
import { RovingFocusGroup, RovingItem } from "../src/components/roving-focus-group";
import { LiveRegionAnnouncer, useAnnounce } from "../src/components/live-region-announcer";
import { FocusRingWrapper } from "../src/components/focus-ring-wrapper";
import { MotionPreferenceProvider, MotionPreferenceSwitch, useMotionPreference } from "../src/components/motion-preference";
import { HighContrastPreviewRow } from "../src/components/high-contrast-preview-row";
import { KeyboardShortcutsBody } from "../src/components/keyboard-shortcuts-body";
import { TabOrderOutline } from "../src/components/tab-order-outline";
import { LabeledIconButton } from "../src/components/labeled-icon-button";
import { ContrastRatioBadge } from "../src/components/contrast-ratio-badge";
import { HeadingOutline } from "../src/components/heading-outline";

afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); document.documentElement.removeAttribute("data-motion"); localStorage.clear(); });

describe("focus lib", () => {
  it("orders positive tabindex first and skips disabled and negative", () => {
    const { container } = render(<div><button>a</button><button tabIndex={2}>b</button><button tabIndex={1}>c</button><button disabled>d</button><button tabIndex={-1}>e</button><div hidden><button>f</button></div></div>);
    expect(getTabbable(container).map((e) => e.textContent)).toEqual(["c", "b", "a"]);
  });
});

describe("contrast lib", () => {
  it("computes known ratios", () => {
    expect(contrastRatio("#000", "#fff")).toBeCloseTo(21, 5);
    expect(contrastRatio("#777777", "#ffffff")!).toBeCloseTo(4.48, 1);
    expect(contrastRatio("nope", "#fff")).toBeNull();
    expect(parseHex("#abc")).toEqual([170, 187, 204]);
  });
  it("levels", () => { expect(wcagLevel(7)).toBe("AAA"); expect(wcagLevel(4.5)).toBe("AA"); expect(wcagLevel(4.49)).toBe("fail"); expect(wcagLevel(3, true)).toBe("AA"); });
});

describe("SkipLinks", () => {
  it("focuses the target on click", () => {
    render(<><SkipLinks /><main id="main">x</main></>);
    fireEvent.click(screen.getByRole("link", { name: "Skip to main content" }));
    expect(document.activeElement).toBe(document.getElementById("main"));
    expect(document.getElementById("main")!.getAttribute("tabindex")).toBe("-1");
    expect(screen.getByRole("navigation", { name: "Skip links" })).toBeTruthy();
  });
});

describe("FocusTrapRegion", () => {
  it("moves focus in, wraps Tab, escapes and returns focus", () => {
    const esc = vi.fn();
    function T() { const [on, set] = React.useState(false); return <><button onClick={() => set(!on)}>open</button><FocusTrapRegion active={on} onEscape={esc}><button>one</button><button>two</button></FocusTrapRegion></>; }
    render(<T />);
    const open = screen.getByText("open"); open.focus(); fireEvent.click(open);
    const one = screen.getByText("one"), two = screen.getByText("two");
    expect(document.activeElement).toBe(one);
    two.focus(); fireEvent.keyDown(two, { key: "Tab" });
    expect(document.activeElement).toBe(one);
    fireEvent.keyDown(one, { key: "Tab", shiftKey: true });
    expect(document.activeElement).toBe(two);
    fireEvent.keyDown(two, { key: "Escape" }); expect(esc).toHaveBeenCalled();
    fireEvent.click(open);
    expect(document.activeElement).toBe(open);
  });
  it("pulls focus back from outside", () => {
    render(<><button>out</button><FocusTrapRegion><button>in</button></FocusTrapRegion></>);
    const out = screen.getByText("out"); out.focus();
    fireEvent.keyDown(screen.getByText("in").parentElement!, { key: "Tab" });
    expect(document.activeElement).toBe(screen.getByText("in"));
  });
});

describe("RovingFocusGroup", () => {
  it("manages tabindex and arrows", () => {
    render(<RovingFocusGroup role="toolbar" aria-label="t"><RovingItem>a</RovingItem><RovingItem disabled>b</RovingItem><RovingItem>c</RovingItem></RovingFocusGroup>);
    const [a, , c] = [screen.getByText("a"), screen.getByText("b"), screen.getByText("c")];
    expect(a.tabIndex).toBe(0); expect(c.tabIndex).toBe(-1);
    a.focus(); fireEvent.keyDown(a, { key: "ArrowRight" });
    expect(document.activeElement).toBe(c); expect(c.tabIndex).toBe(0); expect(a.tabIndex).toBe(-1);
    fireEvent.keyDown(c, { key: "ArrowRight" }); expect(document.activeElement).toBe(a);
    fireEvent.keyDown(a, { key: "End" }); expect(document.activeElement).toBe(c);
    fireEvent.keyDown(c, { key: "Home" }); expect(document.activeElement).toBe(a);
  });
  it("no loop and vertical", () => {
    render(<RovingFocusGroup orientation="vertical" loop={false}><RovingItem>a</RovingItem><RovingItem>b</RovingItem></RovingFocusGroup>);
    const a = screen.getByText("a"), b = screen.getByText("b");
    a.focus(); fireEvent.keyDown(a, { key: "ArrowRight" }); expect(document.activeElement).toBe(a);
    fireEvent.keyDown(a, { key: "ArrowDown" }); fireEvent.keyDown(b, { key: "ArrowDown" });
    expect(document.activeElement).toBe(b);
  });
});

describe("LiveRegionAnnouncer", () => {
  function Btn({ p }: { p?: "polite" | "assertive" }) { const a = useAnnounce(); return <button onClick={() => a("Saved", p)}>go</button>; }
  it("announces, repeats and clears", () => {
    vi.useFakeTimers();
    render(<LiveRegionAnnouncer clearAfter={1000}><Btn /><Btn p="assertive" /></LiveRegionAnnouncer>);
    const [b1, b2] = screen.getAllByText("go");
    fireEvent.click(b1);
    expect(screen.getByRole("status").textContent).toBe("Saved");
    fireEvent.click(b1);
    expect(screen.getByRole("status").textContent).toBe("Saved\u00A0");
    fireEvent.click(b2);
    expect(screen.getByRole("alert").textContent).toBe("Saved");
    act(() => { vi.advanceTimersByTime(1100); });
    expect(screen.getByRole("status").textContent).toBe("");
  });
  it("is a no-op outside provider", () => { render(<Btn />); expect(() => fireEvent.click(screen.getByText("go"))).not.toThrow(); });
});

describe("FocusRingWrapper", () => {
  it("uses focus-visible ring classes", () => {
    const { container } = render(<FocusRingWrapper radius="full"><input aria-label="x" /></FocusRingWrapper>);
    const c = (container.firstChild as HTMLElement).className;
    expect(c).toContain("has-[:focus-visible]:ring-2"); expect(c).toContain("rounded-full");
  });
});

function mm(matches: boolean) {
  vi.stubGlobal("matchMedia", (q: string) => ({ matches, media: q, addEventListener: () => {}, removeEventListener: () => {} }));
}
describe("MotionPreference", () => {
  it("system mode follows matchMedia", () => {
    mm(true);
    function Show() { const m = useMotionPreference(); return <p>{String(m.reduced)}-{m.mode}</p>; }
    render(<MotionPreferenceProvider><Show /></MotionPreferenceProvider>);
    expect(screen.getByText("true-system")).toBeTruthy();
    expect(document.documentElement.dataset.motion).toBe("reduce");
  });
  it("explicit choice wins and is stored", () => {
    mm(true);
    const on = vi.fn();
    render(<MotionPreferenceProvider storageKey="m" onModeChange={on}><MotionPreferenceSwitch /></MotionPreferenceProvider>);
    const sw = screen.getByRole("switch");
    expect(sw.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(sw);
    expect(sw.getAttribute("aria-checked")).toBe("false");
    expect(on).toHaveBeenCalledWith("allow"); expect(localStorage.getItem("m")).toBe("allow");
    expect(document.documentElement.dataset.motion).toBe("allow");
    expect(screen.getByText("Always full motion")).toBeTruthy();
  });
  it("reads stored mode", () => {
    mm(false); localStorage.setItem("m", "reduce");
    render(<MotionPreferenceProvider storageKey="m"><MotionPreferenceSwitch /></MotionPreferenceProvider>);
    expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe("true");
  });
});

describe("HighContrastPreviewRow", () => {
  it("applies token overrides only when on", () => {
    mm(true);
    render(<HighContrastPreviewRow><span>preview</span></HighContrastPreviewRow>);
    const box = screen.getByText("preview").parentElement as HTMLElement;
    expect(box.style.getPropertyValue("--goat-background")).toBe("");
    fireEvent.click(screen.getByRole("switch", { name: "Preview high contrast" }));
    expect(box.style.getPropertyValue("--goat-background")).toBe("0 0% 0%");
    expect(screen.getByText(/already asks for more contrast/)).toBeTruthy();
  });
});

describe("KeyboardShortcutsBody", () => {
  const groups = [{ title: "General", shortcuts: [{ keys: ["Mod", "K"], label: "Open search" }, { keys: ["Esc"], label: "Close" }] }, { title: "Nav", shortcuts: [{ keys: ["Shift", "Down"], label: "Next item" }] }];
  it("maps Mod per platform and speaks names", () => {
    const { container, rerender } = render(<KeyboardShortcutsBody groups={groups} isMac={false} />);
    expect(screen.getByText("Control plus K")).toBeTruthy();
    expect(container.querySelectorAll("kbd")[0].textContent).toBe("Ctrl");
    rerender(<KeyboardShortcutsBody groups={groups} isMac />);
    expect(screen.getByText("Command plus K")).toBeTruthy();
    expect(container.querySelectorAll("kbd")[0].textContent).toBe("\u2318");
    expect(screen.getByRole("heading", { name: "General" })).toBeTruthy();
  });
  it("filters", () => {
    render(<KeyboardShortcutsBody groups={groups} isMac={false} searchable />);
    fireEvent.change(screen.getByLabelText("Filter shortcuts"), { target: { value: "next" } });
    expect(screen.queryByText("Open search")).toBeNull(); expect(screen.getByText("Next item")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Filter shortcuts"), { target: { value: "zzz" } });
    expect(screen.getByText("No shortcuts match.")).toBeTruthy();
  });
});

describe("TabOrderOutline", () => {
  it("numbers tabbable items and flags positive tabindex", () => {
    vi.stubGlobal("requestAnimationFrame", (f: () => void) => setTimeout(f, 0));
    const spy = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({ top: 1, left: 2, width: 30, height: 10, right: 32, bottom: 11, x: 2, y: 1, toJSON() {} } as DOMRect);
    const m = vi.fn();
    render(<div><button>a</button><button tabIndex={3}>b</button><TabOrderOutline onMeasure={m} /></div>);
    const marks = document.querySelectorAll("[data-tab-index]");
    expect(marks.length).toBe(2);
    expect(marks[0].textContent).toBe("1!");
    expect(m.mock.calls[0][0][0].positiveTabindex).toBe(true);
    spy.mockRestore();
  });
  it("renders nothing in production unless forced", () => {
    vi.stubEnv("NODE_ENV", "production");
    render(<><button>a</button><TabOrderOutline /></>);
    expect(document.querySelector("[data-tab-order-overlay]")).toBeNull();
    vi.unstubAllEnvs();
  });
});

describe("LabeledIconButton", () => {
  it("names the button and shows tooltip on hover, hides on Escape", () => {
    vi.useFakeTimers();
    render(<LabeledIconButton label="Delete" icon={<svg />} />);
    const b = screen.getByRole("button", { name: "Delete" });
    fireEvent.mouseEnter(b);
    expect(document.querySelector("[data-tooltip]")).toBeNull();
    act(() => { vi.advanceTimersByTime(450); });
    expect(document.querySelector("[data-tooltip]")?.textContent).toBe("Delete");
    fireEvent.keyDown(b, { key: "Escape" });
    expect(document.querySelector("[data-tooltip]")).toBeNull();
  });
  it("pressed sets aria-pressed", () => { render(<LabeledIconButton label="Bold" icon={<svg />} pressed />); expect(screen.getByRole("button", { name: "Bold" }).getAttribute("aria-pressed")).toBe("true"); });
});

describe("ContrastRatioBadge", () => {
  it("passes and fails", () => {
    const { rerender } = render(<ContrastRatioBadge foreground="#000000" background="#ffffff" />);
    expect(screen.getByText("21.00:1")).toBeTruthy(); expect(screen.getByText(/Pass AAA/)).toBeTruthy();
    rerender(<ContrastRatioBadge foreground="#999999" background="#ffffff" />);
    expect(screen.getByText(/Fail/)).toBeTruthy();
    rerender(<ContrastRatioBadge foreground="x" background="#ffffff" />);
    expect(screen.getByText("Invalid color")).toBeTruthy();
  });
});

describe("HeadingOutline", () => {
  it("lists headings and warns on skips and missing h1", () => {
    const { container } = render(<div><div id="r"><h2>Intro</h2><h4>Deep</h4></div><HeadingOutline root={null} /></div>);
    expect(screen.getByText("Skipped from h2 to h4")).toBeTruthy();
    expect(screen.getByText("No h1 on the page")).toBeTruthy();
    expect(screen.queryAllByText("Intro").length).toBe(2);
    expect(container).toBeTruthy();
  });
  it("warns on multiple h1", () => {
    render(<div><h1>A</h1><h1>B</h1><HeadingOutline /></div>);
    expect(screen.getByText("2 h1 headings: use one")).toBeTruthy();
  });
});
