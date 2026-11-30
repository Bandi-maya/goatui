"use client";

import * as React from "react";
import {
  BasketEstimateTile, CookModeStepCard, CookTimerStack, LeftoverRow, MealGridCell, MealSwapRow, PerServingMiniBars, ScaledIngredientRow, ServingsSegments,
  ShelfLifeRow, ShoppingRouteStrip, TimeBreakdownBar,
} from "@goatui/react";

export const COOKING_DEMOS: Record<string, () => React.ReactElement> = {
  "meal-grid-cell": () => <div className="flex flex-wrap gap-2"><MealGridCell day="Mon" date="2" meals={[{ slot: "B", name: "Oats" }, { slot: "L", name: "Dal rice" }, { slot: "D", name: "Paneer wrap" }]} today /><MealGridCell day="Tue" date="3" meals={[{ slot: "B", name: "Poha" }, { slot: "L" }, { slot: "D" }]} /></div>,
  "cook-timer-stack": () => <CookTimerStack timers={[{ id: "r", label: "Rice", seconds: 600 }, { id: "d", label: "Dal", seconds: 1200 }, { id: "t", label: "Tadka", seconds: 90 }]} />,
  "scaled-ingredient-row": () => { const [n, setN] = React.useState(4); return <div className="flex w-full max-w-md flex-col gap-2"><button type="button" onClick={() => setN(n === 4 ? 6 : 4)} className="min-h-10 self-start rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground">Serves {n}, tap to change</button><ul className="flex flex-col gap-2"><ScaledIngredientRow name="Basmati rice" amount={1.5} unit="cups" baseServings={4} servings={n} /><ScaledIngredientRow name="Onions, sliced" amount={2} baseServings={4} servings={n} defaultChecked /><ScaledIngredientRow name="Ghee" amount={0.25} unit="cup" baseServings={4} servings={n} /></ul></div>; },
  "shopping-route-strip": () => <ShoppingRouteStrip stops={[{ id: "p", aisle: "Produce", items: 8, done: true }, { id: "d", aisle: "Dairy", items: 3 }, { id: "g", aisle: "Grains", items: 4 }, { id: "b", aisle: "Bakery", items: 1 }]} />,
  "shelf-life-row": () => <ul className="flex w-full max-w-md flex-col gap-2"><ShelfLifeRow item="Spinach" qty="200 g" daysLeft={1} totalDays={6} onUseFirst={() => {}} /><ShelfLifeRow item="Yoghurt" qty="500 g" daysLeft={6} totalDays={10} onUseFirst={() => {}} /><ShelfLifeRow item="Milk" daysLeft={-1} totalDays={5} /></ul>,
  "servings-segments": () => <ServingsSegments original={4} defaultValue={4} />,
  "cook-mode-step-card": () => <CookModeStepCard steps={["Heat the ghee in a wide pan on medium.", "Add cumin and wait until it crackles.", "Stir in the onions and cook until golden."]} />,
  "per-serving-mini-bars": () => <PerServingMiniBars kcal={420} nutrients={[{ id: "p", label: "Protein", grams: 28, percent: 56 }, { id: "c", label: "Carbs", grams: 46, percent: 17 }, { id: "f", label: "Fat", grams: 14, percent: 21 }, { id: "fi", label: "Fibre", grams: 9, percent: 32 }]} />,
  "time-breakdown-bar": () => <div className="flex flex-col gap-3"><TimeBreakdownBar prep={15} cook={40} rest={20} handsOn={25} /><TimeBreakdownBar prep={10} cook={20} /></div>,
  "leftover-row": () => <ul className="flex w-full max-w-md flex-col gap-2"><LeftoverRow dish="Rajma" portions={3} daysOld={1} onEat={() => {}} onFreeze={() => {}} /><LeftoverRow dish="Fried rice" portions={1} daysOld={3} onEat={() => {}} onFreeze={() => {}} /><LeftoverRow dish="Pasta bake" portions={2} daysOld={5} onBin={() => {}} /></ul>,
  "meal-swap-row": () => <MealSwapRow slot="Thursday dinner" current="Creamy pasta" suggestion="Pepper stir fry" reason="Uses the peppers that expire Friday and saves 15 minutes." />,
  "basket-estimate-tile": () => <BasketEstimateTile budget={120} unpriced={2} parts={[{ id: "p", label: "Produce", cost: 34.5 }, { id: "d", label: "Dairy", cost: 21.2 }, { id: "g", label: "Grains and tins", cost: 28 }, { id: "o", label: "Other", cost: 18.3 }]} />,
};
