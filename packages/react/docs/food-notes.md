# Food and recipe UI: wiring notes

New files only. `src/food.ts` is a local barrel for tests; per the parent, append exports at the END of `src/index.ts` instead (or `export * from "./food";`).

## 1. src/index.ts (append at END)
```ts
export * from "./food";
```
Names: RecipeCard, RecipeMeta, IngredientScaler, ServingsStepper, CookTimer, CookingSteps, NutritionFactsLabel, DietaryTags, MenuSectionList, FoodOrderTracker, TableReservationCard, DishRating, scaleQuantity, formatQuantity, formatDuration, formatMinutes, plus types (ScalableIngredient, CookingStep, NutrientRow, DietaryTag, FoodMenuSection, FoodMenuItem, FoodOrderStage, ReservationStatus).
Collision check was against my own tree only. Names were chosen with Planner, Commerce, Cards and Health in mind (Food/Table prefixes on order, menu and reservation names, NutritionFacts instead of Nutrition). Generic helpers `scaleQuantity`, `formatQuantity`, `formatDuration`, `formatMinutes` and type `DietaryTag` are the likeliest clashes.

## 2. app/docs/package/components-data.ts
`import { GALLERY_DOCS_F } from "./gallery-docs-f";` and before the marker `  ...GALLERY_DOCS_F,`

## 3. app/docs/package/component-demo.tsx
`import { GALLERY_DEMOS_F } from "./gallery-demos-f";` and `  ...GALLERY_DEMOS_F,`

## 4. app/docs/package/component-families.ts
Add `"Food",` to FAMILY_ORDER (after "Social" if present, else after "Feedback"). Add to SLUG_FAMILY:
```ts
  // Food
  "recipe-card": "Food", "recipe-meta": "Food", "ingredient-scaler": "Food", "servings-stepper": "Food", "cook-timer": "Food", "cooking-steps": "Food",
  "nutrition-facts-label": "Food", "dietary-tags": "Food", "menu-section-list": "Food", "food-order-tracker": "Food", "table-reservation-card": "Food", "dish-rating": "Food",
```

## 5. README.md
Add the line (and bump the count by 12):
`- **Food**: CookTimer, CookingSteps, DietaryTags, DishRating, FoodOrderTracker, IngredientScaler, MenuSectionList, NutritionFactsLabel, RecipeCard, RecipeMeta, ServingsStepper, TableReservationCard`

## 6. Reuses
Button, StatusBadge (reservation card). Everything else is new. No new packages.

## 7. Behaviour notes
CookTimer counts from timestamps, so a throttled tab does not drift. It does not play a sound or notify: wire `onDone`. NutritionFactsLabel is not a regulatory label.
