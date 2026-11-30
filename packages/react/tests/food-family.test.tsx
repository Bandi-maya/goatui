import { createRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RecipeCard, RecipeMeta, IngredientScaler, ServingsStepper, CookTimer, CookingSteps, NutritionFactsLabel, DietaryTags, MenuSectionList, FoodOrderTracker, TableReservationCard, DishRating, scaleQuantity, formatQuantity, formatDuration, formatMinutes } from "../src/food";

describe("food utils", () => {
  it("scales and formats", () => {
    expect(scaleQuantity(2, 4, 6)).toBe(3);
    expect(scaleQuantity(2, 0, 6)).toBe(0);
    expect(formatQuantity(1.5)).toBe("1½");
    expect(formatQuantity(0.33)).toBe("⅓");
    expect(formatQuantity(2)).toBe("2");
    expect(formatQuantity(12.46)).toBe("12.5");
    expect(formatQuantity(0)).toBe("0");
    expect(formatDuration(90)).toBe("1:30");
    expect(formatDuration(3725)).toBe("1:02:05");
    expect(formatMinutes(75)).toBe("1 hr 15 min");
    expect(formatMinutes(45)).toBe("45 min");
  });
});

describe("RecipeMeta and DietaryTags", () => {
  it("shows total and skips missing values", () => {
    render(<RecipeMeta prepMinutes={15} cookMinutes={30} servings={4} difficulty="easy" />);
    expect(screen.getByText("45 min")).toBeInTheDocument();
    expect(screen.getByText("Easy")).toBeInTheDocument();
  });
  it("renders nothing when empty", () => {
    const { container } = render(<DietaryTags tags={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
  it("caps with +N and labels known tags", () => {
    render(<DietaryTags tags={["vegan", "gluten-free", "halal"]} max={2} />);
    expect(screen.getByText("Gluten free")).toBeInTheDocument();
    expect(screen.getByLabelText("1 more")).toBeInTheDocument();
  });
});

describe("ServingsStepper and IngredientScaler", () => {
  it("clamps at limits", async () => {
    const fn = vi.fn();
    render(<ServingsStepper defaultValue={2} min={1} max={3} onValueChange={fn} />);
    await userEvent.click(screen.getByRole("button", { name: "More servings" }));
    expect(fn).toHaveBeenCalledWith(3);
    expect(screen.getByRole("button", { name: "More servings" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Fewer servings" }));
    await userEvent.click(screen.getByRole("button", { name: "Fewer servings" }));
    expect(screen.getByRole("button", { name: "Fewer servings" })).toBeDisabled();
  });
  it("rescales quantities and ticks off", async () => {
    render(<IngredientScaler checkable baseServings={2} ingredients={[{ id: "f", name: "Flour", quantity: 1, unit: "cup" }, { id: "s", name: "Salt" }]} />);
    expect(screen.getByText("1 cup")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "More servings" }));
    expect(screen.getByText("1½ cup")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("checkbox", { name: /Flour/ }));
    expect(screen.getByText("Flour")).toHaveClass("line-through");
  });
  it("shows empty text and forwards ref", () => {
    const ref = createRef<HTMLDivElement>();
    render(<IngredientScaler ref={ref} baseServings={2} ingredients={[]} />);
    expect(screen.getByText("No ingredients.")).toBeInTheDocument();
    expect(ref.current).not.toBeNull();
  });
});

describe("CookTimer", () => {
  afterEach(() => vi.useRealTimers());
  it("counts down, pauses, resets and fires onDone", () => {
    vi.useFakeTimers();
    const done = vi.fn();
    render(<CookTimer seconds={3} onDone={done} />);
    expect(screen.getByRole("timer")).toHaveTextContent("0:03");
    act(() => { screen.getByRole("button", { name: "Start" }).click(); });
    act(() => { vi.advanceTimersByTime(1100); });
    expect(screen.getByRole("timer")).toHaveTextContent("0:02");
    act(() => { screen.getByRole("button", { name: "Pause" }).click(); });
    act(() => { vi.advanceTimersByTime(5000); });
    expect(screen.getByRole("timer")).toHaveTextContent("0:02");
    act(() => { screen.getByRole("button", { name: "Resume" }).click(); });
    act(() => { vi.advanceTimersByTime(2500); });
    expect(done).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("status")).toHaveTextContent("Done");
    act(() => { screen.getByRole("button", { name: "Reset" }).click(); });
    expect(screen.getByRole("timer")).toHaveTextContent("0:03");
  });
});

describe("CookingSteps", () => {
  it("marks current step, completes steps, shows timers", async () => {
    const fn = vi.fn();
    render(<CookingSteps onCompletedChange={fn} steps={[{ id: "a", text: "Chop" }, { id: "b", text: "Simmer", timerSeconds: 600 }]} />);
    const items = screen.getAllByRole("listitem");
    expect(items[0]).toHaveAttribute("aria-current", "step");
    expect(screen.getByRole("timer", { name: "Step 2 timer" })).toHaveTextContent("10:00");
    await userEvent.click(screen.getByRole("checkbox", { name: "Step 1 done" }));
    expect(fn).toHaveBeenCalledWith(["a"]);
    expect(items[1]).toHaveAttribute("aria-current", "step");
    expect(items[0]).not.toHaveAttribute("aria-current");
  });
});

describe("NutritionFactsLabel", () => {
  it("renders calories and rows with daily values", () => {
    render(<NutritionFactsLabel calories={230} servingSize="2/3 cup" servingsPerContainer={8} nutrients={[{ label: "Total fat", amount: 8, dailyValue: 10 }, { label: "Sodium", amount: 160, unit: "mg", indent: true }]} />);
    expect(screen.getByRole("region", { name: "Nutrition facts" })).toBeInTheDocument();
    expect(screen.getByText("230")).toBeInTheDocument();
    expect(screen.getByText("10%")).toBeInTheDocument();
    expect(screen.getByText("160mg")).toBeInTheDocument();
  });
});

describe("MenuSectionList", () => {
  const sections = [{ id: "m", title: "Mains", items: [{ id: "1", name: "Dosa", price: 8.5, tags: ["vegan" as const] }, { id: "2", name: "Biryani", price: 12, soldOut: true }] }, { id: "e", title: "Empty", items: [] }];
  it("renders prices, skips empty sections, handles select and sold out", async () => {
    const fn = vi.fn();
    render(<MenuSectionList sections={sections} onSelect={fn} />);
    expect(screen.getByText("$8.50")).toBeInTheDocument();
    expect(screen.queryByText("Empty")).toBeNull();
    expect(screen.getByRole("button", { name: /Biryani/ })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: /Dosa/ }));
    expect(fn).toHaveBeenCalledWith(sections[0].items[0]);
  });
  it("shows empty text", () => {
    render(<MenuSectionList sections={[]} />);
    expect(screen.getByText("Menu coming soon.")).toBeInTheDocument();
  });
});

describe("FoodOrderTracker", () => {
  it("marks done, current and todo stages", () => {
    render(<FoodOrderTracker stage="preparing" detail="Ready in 10 min" />);
    const items = screen.getAllByRole("listitem");
    expect(items.map((i) => i.dataset.state)).toEqual(["done", "done", "current", "todo", "todo"]);
    expect(items[2]).toHaveAttribute("aria-current", "step");
    expect(screen.getByText("Ready in 10 min")).toBeInTheDocument();
  });
  it("pickup skips on-the-way and cancelled replaces progress", () => {
    const { rerender } = render(<FoodOrderTracker pickup stage="delivered" />);
    expect(screen.queryByText(/On the way/)).toBeNull();
    expect(screen.getByText(/Ready for pickup/)).toBeInTheDocument();
    rerender(<FoodOrderTracker stage="placed" cancelled />);
    expect(screen.getByRole("status")).toHaveTextContent("Order cancelled");
  });
});

describe("TableReservationCard", () => {
  it("shows actions, hides them when cancelled", async () => {
    const mod = vi.fn(), can = vi.fn();
    const { rerender } = render(<TableReservationCard restaurant="Nobu" startsAt="2026-12-05T19:00:00Z" timeZone="UTC" partySize={4} onModify={mod} onCancel={can} />);
    expect(screen.getByText("Confirmed")).toBeInTheDocument();
    expect(screen.getByText(/Table for 4/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Change" }));
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(mod).toHaveBeenCalled();
    expect(can).toHaveBeenCalled();
    rerender(<TableReservationCard restaurant="Nobu" startsAt="2026-12-05T19:00:00Z" partySize={4} status="cancelled" onModify={mod} onCancel={can} />);
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("DishRating", () => {
  it("rates by click, clears on repeat, supports arrow keys", async () => {
    const fn = vi.fn();
    render(<DishRating onValueChange={fn} />);
    await userEvent.click(screen.getByRole("radio", { name: "4 stars" }));
    expect(fn).toHaveBeenLastCalledWith(4);
    await userEvent.click(screen.getByRole("radio", { name: "4 stars" }));
    expect(fn).toHaveBeenLastCalledWith(0);
    await userEvent.click(screen.getByRole("radio", { name: "2 stars" }));
    await userEvent.keyboard("{ArrowRight}");
    expect(fn).toHaveBeenLastCalledWith(3);
    await userEvent.keyboard("{ArrowLeft}{ArrowLeft}{ArrowLeft}{ArrowLeft}");
    expect(fn).toHaveBeenLastCalledWith(0);
  });
  it("read-only is an image with a label and count", () => {
    render(<DishRating readOnly value={4} count={120} />);
    expect(screen.getByRole("img", { name: "Rated 4 out of 5" })).toBeInTheDocument();
    expect(screen.queryByRole("radio")).toBeNull();
    expect(screen.getByText("(120)")).toBeInTheDocument();
  });
});

describe("RecipeCard", () => {
  it("renders title link, rating, meta, tags, action and ref", () => {
    const ref = createRef<HTMLElement>();
    render(<RecipeCard ref={ref} title="Dal tadka" href="/r/dal" description="Comfort" rating={4} ratingCount={10} meta={{ prepMinutes: 10, cookMinutes: 20 }} tags={["vegan"]} action={<button>Save</button>} imageSrc="/x.jpg" imageAlt="Bowl of dal" />);
    expect(screen.getByRole("link", { name: "Dal tadka" })).toHaveAttribute("href", "/r/dal");
    expect(screen.getByRole("img", { name: "Rated 4 out of 5" })).toBeInTheDocument();
    expect(screen.getByAltText("Bowl of dal")).toBeInTheDocument();
    expect(screen.getByText("30 min")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();
    expect(ref.current).not.toBeNull();
  });
  it("works with no image or link", () => {
    render(<RecipeCard title="Plain" />);
    expect(screen.getByRole("heading", { name: "Plain" })).toBeInTheDocument();
    expect(screen.queryByRole("link")).toBeNull();
  });
});
