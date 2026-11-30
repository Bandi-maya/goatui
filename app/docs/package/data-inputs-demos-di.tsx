"use client";

import {
  ColorInput,
  CurrencyInput,
  GroupedCombobox,
  InlineEditText,
  PhoneInput,
  RangeSliderInput,
  RatingStarsInput,
  RichTextToolbar,
  TagInput,
  SlidingToggleGroup,
  VerificationCodeInput,
} from "@goatui/react";

/* Live demos for the data input extras set (worker C). Separate file so
   parallel workers never collide on demos.tsx. */
export function DataInputsDemosDi() {
  return (
    <div className="grid grid-cols-1 gap-8">
      <TagInput />
      <RichTextToolbar />
      <ColorInput />
      <RangeSliderInput label="Budget range" format={(v) => `Rs.${v}k`} />
      <VerificationCodeInput />
      <PhoneInput />
      <CurrencyInput />
      <GroupedCombobox />
      <InlineEditText label="Project name" />
      <RatingStarsInput />
      <SlidingToggleGroup />
    </div>
  );
}
