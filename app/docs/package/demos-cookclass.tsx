"use client";

import * as React from "react";
import {
  CookTypeRow, CookLevelRow, CookAllergenRow, CookEquipRow, CookGroupRow, CookChefRow, CookMenuRow, CookTakeRow, CookDietRow, CookApronRow, CookVoucherRow, CookPackRow,
} from "@goatui/react";

export const COOKCLASS_DEMOS: Record<string, () => React.ReactElement> = {
  "cook-type-row": () => <CookTypeRow defaultSelected="pasta" types={[{ id: "knife", name: "Knife skills", length: "2 hours", format: "Hands on", price: 48 }, { id: "pasta", name: "Fresh pasta", length: "3 hours", format: "Hands on", price: 65 }, { id: "demo", name: "Chef table evening", length: "2.5 hours", format: "Demonstration", price: 80 }]} />,
  "cook-level-row": () => <CookLevelRow taughtAt="mid" defaultSelected="beg" levels={[{ id: "beg", name: "Beginner", assumes: "no experience" }, { id: "mid", name: "Confident", assumes: "knows basic knife work" }, { id: "adv", name: "Advanced", assumes: "cooks most days" }]} />,
  "cook-allergen-row": () => <CookAllergenRow told={["milk", "nuts"]} ingredients={[{ id: "a", name: "00 flour", allergens: ["gluten"] }, { id: "b", name: "Parmesan", allergens: ["milk"] }, { id: "c", name: "Pine nuts", allergens: ["nuts"] }, { id: "d", name: "Basil", allergens: [] }]} />,
  "cook-equip-row": () => <CookEquipRow provided={["Apron and cloth", "Knives and boards", "Pasta machine"]} bring={["Closed shoes", "Hair tie"]} defaultNoted />,
  "cook-group-row": () => <CookGroupRow stations={8} taken={3} perStation={2} defaultParty={4} />,
  "cook-chef-row": () => <CookChefRow chef="Marta Rossi" role="Head chef" styles={["Northern Italian", "Fresh pasta", "Bread"]} note="Teaches in English and Italian" defaultFollowing />,
  "cook-menu-row": () => <CookMenuRow date="Sat 12 Oct" note="Menu set by the chef on the day" courses={[{ id: "a", course: "Starter", dish: "Burrata with roast tomatoes", kind: "served" }, { id: "b", course: "Main", dish: "Tagliatelle with ragu", kind: "cook" }, { id: "c", course: "Dessert", dish: "Lemon panna cotta", kind: "demo" }]} />,
  "cook-take-row": () => <CookTakeRow collect="Ready at 13:15 at the front desk" items={[{ id: "a", name: "Tagliatelle for two", container: "Reusable tub", boxed: true }, { id: "b", name: "Ragu, 400 g", container: "Glass jar" }, { id: "c", name: "Panna cotta" }]} />,
  "cook-diet-row": () => <CookDietRow defaultSelected="veg" diets={[{ id: "std", name: "Standard menu", status: "available" }, { id: "veg", name: "Vegetarian", status: "on-request", change: "1 dish changes" }, { id: "vegan", name: "Vegan", status: "on-request", change: "2 dishes change" }, { id: "gf", name: "Gluten free", status: "unavailable" }]} />,
  "cook-apron-row": () => <CookApronRow sizes={["S", "M", "L", "XL"]} keepPrice={12} defaultSize="M" />,
  "cook-voucher-row": () => <CookVoucherRow result="valid" value="$20.00 off" />,
  "cook-pack-row": () => <CookPackRow defaultSelected="print" packs={[{ id: "none", name: "No pack", contents: "Notes on the day only", price: 0 }, { id: "pdf", name: "Digital pack", contents: "6 recipes, PDF link by email", price: 8 }, { id: "print", name: "Printed cards", contents: "6 recipes, 12 cards", price: 15, delivery: "Posted in 3 days" }]} />,
};
