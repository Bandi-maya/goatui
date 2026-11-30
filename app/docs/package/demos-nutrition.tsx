"use client";

import * as React from "react";
import {
  AisleGroupHeader, BatchPrepCard, CaffeineLogRow, CalorieBudgetBar, FastingWindowTimer, HandPortionPicker, IngredientPantryRow, MacroSplitStrip,
  MenuDayCard, NutrientGapRow, RecipeMetaChips, RecipeStepRow,
} from "@goatui/react";

const Fast = () => { const [f, setF] = React.useState(true); return <FastingWindowTimer fasting={f} elapsedMinutes={13 * 60 + 20} goalHours={16} note="Window opens 12:00" onToggle={() => setF(!f)} />; };
const Batch = () => { const [n, setN] = React.useState(4); return <div className="flex flex-wrap gap-3"><BatchPrepCard dish="Turkey chili" cooked="Cooked Sunday" portions={6} left={n} storage="Fridge" daysLeft={3} onEat={() => setN((x) => Math.max(0, x - 1))} /><BatchPrepCard dish="Lentil curry" portions={5} left={2} storage="Fridge" daysLeft={1} onEat={() => undefined} /></div>; };
const Aisle = () => <div className="flex w-full max-w-md flex-col gap-1"><AisleGroupHeader name="Produce" aisle="Aisle 2" items={5} inBasket={2} /><AisleGroupHeader name="Dairy and eggs" aisle="Aisle 7" items={3} inBasket={3} /><AisleGroupHeader name="Tins and jars" aisle="Aisle 4" items={4} inBasket={0} defaultExpanded={false} /></div>;

export const NUTRITION_DEMOS: Record<string, () => React.ReactElement> = {
  "menu-day-card": () => <div className="flex flex-wrap gap-3"><MenuDayCard day="Monday" today meals={[{ id: "b", slot: "Breakfast", name: "Oats and berries", kcal: 380, eaten: true }, { id: "l", slot: "Lunch", name: "Lentil soup", kcal: 450 }, { id: "d", slot: "Dinner" }]} onMealSelect={() => undefined} /></div>,
  "macro-split-strip": () => <MacroSplitStrip protein={130} carbs={230} fat={62} target={{ protein: 30, carbs: 45, fat: 25 }} />,
  "recipe-step-row": () => <ol className="flex w-full max-w-md flex-col gap-2"><RecipeStepRow step={1} defaultDone text="Chop the onions and garlic." /><RecipeStepRow step={2} text="Simmer the sauce until it thickens." seconds={300} /><RecipeStepRow step={3} text="Rest the pasta off the heat." seconds={4} /></ol>,
  "ingredient-pantry-row": () => <div className="flex w-full max-w-md flex-col gap-2"><IngredientPantryRow name="Basmati rice" amount="200 g" inPantry defaultChecked /><IngredientPantryRow name="Chickpeas" amount="2 tins" inPantry /><IngredientPantryRow name="Baby spinach" amount="150 g" /></div>,
  "caffeine-log-row": () => <CaffeineLogRow drinks={[{ id: "a", label: "Flat white", mg: 130, time: "08:20" }, { id: "b", label: "Green tea", mg: 35, time: "11:05" }, { id: "c", label: "Espresso", mg: 65, time: "15:40" }]} onRemove={() => undefined} />,
  "calorie-budget-bar": () => <div className="flex w-full max-w-md flex-col gap-3"><CalorieBudgetBar budget={2000} eaten={1420} burned={250} /><CalorieBudgetBar budget={1800} eaten={2050} /></div>,
  "aisle-group-header": () => <Aisle />,
  "recipe-meta-chips": () => <div className="flex flex-col gap-3"><RecipeMetaChips rating={4.6} ratings={248} minutes={45} difficulty="Easy" servings={4} /><RecipeMetaChips rating={3.8} ratings={31} minutes={135} difficulty="Hard" /></div>,
  "batch-prep-card": () => <Batch />,
  "nutrient-gap-row": () => <div className="flex w-full max-w-md flex-col gap-2"><NutrientGapRow nutrient="Fibre" intake={18} target={30} suggestions={["lentils", "oats", "pears"]} /><NutrientGapRow nutrient="Protein" intake={104} target={100} /></div>,
  "fasting-window-timer": () => <Fast />,
  "hand-portion-picker": () => <HandPortionPicker defaultValue="palm" />,
};
