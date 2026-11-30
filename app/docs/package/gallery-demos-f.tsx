"use client";

import * as React from "react";
import { CookTimer, CookingSteps, DietaryTags, DishRating, FoodOrderTracker, IngredientScaler, MenuSectionList, NutritionFactsLabel, RecipeCard, RecipeMeta, ServingsStepper, TableReservationCard } from "@goatui/react";

const INGREDIENTS = [
  { id: "1", name: "Red lentils", quantity: 1, unit: "cup" },
  { id: "2", name: "Onion", quantity: 1, note: "diced" },
  { id: "3", name: "Ghee", quantity: 2, unit: "tbsp" },
  { id: "4", name: "Cumin seeds", quantity: 0.5, unit: "tsp" },
  { id: "5", name: "Salt", note: "to taste" },
];

/** Demos keyed by docs slug: Food and recipe UI. */
export const GALLERY_DEMOS_F: Record<string, () => React.ReactElement> = {
  "recipe-card": () => <div className="max-w-xs"><RecipeCard title="Dal tadka" href="#" description="Creamy lentils finished with sizzling cumin and ghee." rating={4} ratingCount={120} meta={{ prepMinutes: 10, cookMinutes: 25, servings: 4 }} tags={["vegetarian", "gluten-free"]} /></div>,
  "recipe-meta": () => <RecipeMeta prepMinutes={15} cookMinutes={30} servings={4} difficulty="easy" />,
  "ingredient-scaler": () => <div className="max-w-sm"><IngredientScaler baseServings={2} checkable ingredients={INGREDIENTS} /></div>,
  "servings-stepper": () => <ServingsStepper defaultValue={4} min={1} max={12} />,
  "cook-timer": () => <CookTimer seconds={90} label="Simmer" />,
  "cooking-steps": () => <div className="max-w-md"><CookingSteps steps={[{ id: "1", text: "Rinse the lentils until the water runs clear." }, { id: "2", text: "Simmer with turmeric and salt until soft.", timerSeconds: 90 }, { id: "3", text: "Sizzle cumin in ghee and pour over." }]} /></div>,
  "nutrition-facts-label": () => <NutritionFactsLabel calories={230} servingSize="1 bowl (240 g)" servingsPerContainer={4} nutrients={[{ label: "Total fat", amount: 8, dailyValue: 10 }, { label: "Saturated fat", amount: 4, dailyValue: 20, indent: true }, { label: "Sodium", amount: 160, unit: "mg", dailyValue: 7 }, { label: "Total carbohydrate", amount: 31, dailyValue: 11 }, { label: "Protein", amount: 12 }]} />,
  "dietary-tags": () => <DietaryTags tags={["vegan", "gluten-free", "nut-free", "spicy"]} />,
  "menu-section-list": () => <div className="max-w-md"><MenuSectionList onSelect={() => {}} sections={[{ id: "s", title: "Starters", items: [{ id: "1", name: "Samosa", description: "Spiced potato, mint chutney", price: 5.5, tags: ["vegan"] }, { id: "2", name: "Paneer tikka", price: 9, tags: ["vegetarian", "spicy"] }] }, { id: "m", title: "Mains", items: [{ id: "3", name: "Butter chicken", price: 15 }, { id: "4", name: "Lamb rogan josh", price: 17, soldOut: true }] }]} /></div>,
  "food-order-tracker": () => <div className="grid gap-8 sm:grid-cols-2"><FoodOrderTracker stage="preparing" detail="Ready in about 10 min" /><FoodOrderTracker pickup stage="delivered" /></div>,
  "table-reservation-card": () => <div className="grid max-w-sm gap-3"><TableReservationCard restaurant="Nobu" startsAt={new Date(Date.now() + 3 * 86400_000)} partySize={4} address="1 Main St" note="Window table if possible." onModify={() => {}} onCancel={() => {}} /><TableReservationCard restaurant="Olive" startsAt={new Date(Date.now() + 86400_000)} partySize={2} status="cancelled" /></div>,
  "dish-rating": () => <div className="grid gap-3"><DishRating defaultValue={3} /><DishRating readOnly value={4} count={120} /></div>,
};
