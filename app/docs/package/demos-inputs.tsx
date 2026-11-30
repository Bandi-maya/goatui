"use client";

import type { ReactElement } from "react";
import {
  CardNumberInput,
  CharCountTextarea,
  ChoiceChips,
  ClearableSearchInput,
  ColorPicker,
  CopyCodeField,
  CurrencyInput,
  DateRangeInput,
  ExpiryCvcInput,
  FileDropzone,
  FloatingLabelInput,
  FormattedInput,
  ImagePicker,
  InlineEdit,
  OtpInput,
  PasswordInput,
  PhoneInput,
  PinKeypad,
  RadioCardGroup,
  RangeSlider,
  ReplyComposer,
  SignaturePad,
  StarRating,
  TimeInput,
  TimeRangeInput,
  UrlInput,
} from "@goatui/react";

export const INPUT_DEMOS: Record<string, () => ReactElement> = {
  "otp-input": () => <OtpInput length={6} />,
  "range-slider": () => <RangeSlider min={0} max={500} step={10} defaultValue={[120, 340]} format={(n) => `$${n}`} />,
  "choice-chips": () => (
    <div className="flex flex-col gap-4">
      <ChoiceChips options={[{ value: "s", label: "S" }, { value: "m", label: "M" }, { value: "l", label: "L" }, { value: "xl", label: "XL", disabled: true }]} defaultValue="m" />
      <ChoiceChips multiple options={[{ value: "a", label: "Weddings" }, { value: "b", label: "Portraits" }, { value: "c", label: "Events" }]} defaultValue={["a"]} />
    </div>
  ),
  "file-dropzone": () => <FileDropzone multiple accept="image/*" hint="PNG or JPG, up to 5 MB" />,
  "star-rating": () => (
    <div className="flex flex-col gap-3">
      <StarRating defaultValue={3} />
      <StarRating readOnly defaultValue={4} />
    </div>
  ),
  "color-picker": () => <ColorPicker />,
  "password-input": () => <PasswordInput aria-label="Password" defaultValue="Goat2026!" />,
  "currency-input": () => <CurrencyInput aria-label="Amount" defaultValue={1250} />,
  "phone-input": () => <PhoneInput />,
  "url-input": () => <UrlInput aria-label="Website" defaultValue="goatui.dev" />,
  "time-input": () => <TimeInput defaultValue="09:30" minuteStep={15} />,
  "time-range-input": () => <TimeRangeInput defaultValue={{ start: "09:00", end: "17:30" }} />,
  "card-number-input": () => <CardNumberInput aria-label="Card number" defaultValue="4242424242424242" />,
  "expiry-cvc-input": () => <ExpiryCvcInput />,
  "radio-card-group": () => (
    <RadioCardGroup
      className="max-w-sm"
      defaultValue="studio"
      options={[
        { value: "solo", title: "Solo", description: "1 gallery", meta: "$9" },
        { value: "studio", title: "Studio", description: "10 galleries", meta: "$29" },
      ]}
    />
  ),
  "inline-edit": () => <InlineEdit label="Title" defaultValue="Wedding gallery" />,
  "date-range-input": () => <DateRangeInput defaultValue={{ start: "2026-12-01", end: "2026-12-04" }} />,
  "signature-pad": () => <SignaturePad />,
  "floating-label-input": () => <FloatingLabelInput label="Email" type="email" message="We never share it" />,
  "image-picker": () => <ImagePicker className="max-w-sm" />,
  "pin-keypad": () => <PinKeypad />,
  "formatted-input": () => <FormattedInput mask="###-##-####" aria-label="ID" />,
  "copy-code-field": () => <CopyCodeField label="Invite code" value="GOAT-4821" />,
  "clearable-search-input": () => <ClearableSearchInput aria-label="Search" defaultValue="liquid glass" />,
  "char-count-textarea": () => <CharCountTextarea aria-label="Bio" limit={120} />,
  "reply-composer": () => <ReplyComposer suggestions={["Thanks!", "On it"]} />,
};
