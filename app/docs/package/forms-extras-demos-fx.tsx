"use client";

import * as React from "react";
import {
  AddressBlock,
  CouponCodeRow,
  DateRangeFilterBar,
  FileAttachRow,
  FormSectionCard,
  FormValidationSummary,
  MultiStepFormHeader,
  RatingForm,
  SignaturePad,
  TagFilterDropdown,
  TermsConsentRow,
  TimeSlotPicker,
} from "@goatui/react";

/* Live demos for the forms extras set (worker C). Separate file so parallel
   workers never collide on demos.tsx. */
export function FormsExtrasDemosFx() {
  const [step, setStep] = React.useState(1);
  return (
    <div className="grid grid-cols-1 gap-8">
      <DateRangeFilterBar />
      <TagFilterDropdown />
      <MultiStepFormHeader title="Create your account" current={step} onBack={() => setStep((s) => Math.max(0, s - 1))} onStepClick={setStep} />
      <FormSectionCard title="Delivery" description="Where the order goes" footer={<button className="text-xs font-semibold text-primary">Save section</button>}>
        <AddressBlock title="" />
      </FormSectionCard>
      <SignaturePad />
      <RatingForm />
      <FileAttachRow />
      <TimeSlotPicker />
      <CouponCodeRow />
      <TermsConsentRow />
      <FormValidationSummary errors={[{ id: "demo-field", label: "Email", message: "Enter a valid address" }]} />
    </div>
  );
}
