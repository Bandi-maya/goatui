"use client";

import * as React from "react";
import {
  BundleUpsellRow, DeliveryEstimateCard, FreeShippingMeter, ProductGalleryZoom, ProductQaThread, ReturnPolicyRow, SizeGuideTable, SpecSheet,
  StickyCartBar, StockStepper, TrustStrip, VariantPicker,
} from "@goatui/react";

const art = (a: string, b: string, t: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="${a}"/><circle cx="100" cy="90" r="46" fill="${b}"/><rect x="60" y="130" width="80" height="26" rx="6" fill="${b}"/><text x="100" y="182" font-size="12" text-anchor="middle" fill="#222" font-family="sans-serif">${t}</text></svg>`)}`;
const IMGS = [{ id: "a", src: art("#e7e0d3", "#6b7a4a", "Front"), alt: "Parka, front" }, { id: "b", src: art("#ddd6c8", "#566338", "Side"), alt: "Parka, side" }, { id: "c", src: art("#e3dccf", "#7b8a5a", "Hood"), alt: "Parka, hood detail" }, { id: "d", src: art("#d8d0c0", "#4d5a31", "Back"), alt: "Parka, back" }];
const Bar = () => { const [added, setAdded] = React.useState(false); return <StickyCartBar className="max-w-xl rounded-md border" name="Trail parka" summary="Olive, size M" price="$89.00" compareAt="$119.00" added={added} onAdd={() => setAdded(true)} />; };
const Ship = () => { const [n, setN] = React.useState(37.5); return <div className="flex w-full max-w-sm flex-col gap-3"><FreeShippingMeter subtotal={n} threshold={50} /><button type="button" className="min-h-10 rounded-md border border-border bg-card px-3 text-sm text-foreground" onClick={() => setN((x) => x + 6.25)}>Add an item ($6.25)</button></div>; };

export const PRODUCT_DEMOS: Record<string, () => React.ReactElement> = {
  "product-gallery-zoom": () => <ProductGalleryZoom images={IMGS} />,
  "variant-picker": () => <VariantPicker options={[{ id: "o", label: "Olive", swatch: "#6b7a4a" }, { id: "s", label: "Sand", swatch: "#d9c7a0" }, { id: "c", label: "Clay", swatch: "#b5654a" }, { id: "k", label: "Black", swatch: "#161616", unavailable: true }]} />,
  "size-guide-table": () => <SizeGuideTable selectedSize="M" columns={["Chest", "Waist", "Length"]} rows={[{ size: "S", values: [92, 78, 68] }, { size: "M", values: [100, 86, 70] }, { size: "L", values: [108, 94, 72] }, { size: "XL", values: [116, 102, 74] }]} />,
  "delivery-estimate-card": () => <DeliveryEstimateCard destination="Leeds LS1" cutoffNote="Order within 2 h 10 min for dispatch today." onChangeDestination={() => undefined} methods={[{ id: "s", label: "Standard", arrives: "Thu 3 to Fri 4 Dec", price: "Free" }, { id: "e", label: "Express", arrives: "Tue 1 Dec", price: "$6.99" }, { id: "n", label: "Next day", arrives: "Mon 30 Nov", price: "$9.99" }]} />,
  "sticky-cart-bar": () => <Bar />,
  "spec-sheet": () => <SpecSheet groups={[{ id: "m", title: "Materials", rows: [{ label: "Outer", value: "100% recycled nylon" }, { label: "Lining", value: "Cotton twill" }, { label: "Fill", value: "Recycled polyester" }] }, { id: "d", title: "Dimensions", rows: [{ label: "Weight", value: "820 g" }, { label: "Back length", value: "70 cm" }] }, { id: "c", title: "Care", rows: [{ label: "Wash", value: "Machine, 30 C" }, { label: "Dry", value: "Line dry" }] }]} />,
  "bundle-upsell-row": () => <BundleUpsellRow items={[{ id: "a", name: "Trail parka", price: 89, locked: true, image: art("#e7e0d3", "#6b7a4a", "") }, { id: "b", name: "Wool beanie", price: 24, image: art("#ddd6c8", "#8a7a5a", "") }, { id: "c", name: "Gloves", price: 32, image: art("#e3dccf", "#5a6a4a", "") }]} />,
  "stock-stepper": () => <StockStepper stock={4} defaultValue={3} />,
  "free-shipping-meter": () => <Ship />,
  "return-policy-row": () => <ReturnPolicyRow policies={[{ id: "a", label: "30 day returns", included: true }, { id: "b", label: "Free exchanges", included: true, detail: "Same size or other" }, { id: "c", label: "Free return label", included: false, detail: "$4 fee" }]} />,
  "product-qa-thread": () => <ProductQaThread items={[{ id: "q1", question: "Is the hood detachable?", author: "Sam K", date: "2 Nov", answers: [{ id: "a1", text: "Yes, it clips off with two snaps.", author: "Trail Co", date: "3 Nov", official: true, helpful: 6 }, { id: "a2", text: "Mine came off easily and stays put when on.", author: "Lee R", date: "5 Nov", helpful: 2 }] }, { id: "q2", question: "Does it run large?", author: "Ana P", date: "10 Nov", answers: [{ id: "a3", text: "True to size for me. I am 178 cm and took M.", author: "Dev T", date: "11 Nov", helpful: 3 }] }]} />,
  "trust-strip": () => <TrustStrip items={[{ id: "a", label: "Secure payment", detail: "Encrypted checkout", icon: "lock" }, { id: "b", label: "Free delivery", detail: "Over $50", icon: "truck" }, { id: "c", label: "30 day returns", detail: "No questions", icon: "return" }, { id: "d", label: "2 year warranty", detail: "Parts and repair", icon: "shield" }]} />,
};
