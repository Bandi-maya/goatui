"use client";

import * as React from "react";
import { LabGrid } from "@/components/catalog/lab-grid";
import { MARQUEE_FAMILY } from "@/components/catalog/MarqueeFamily";

export default function Page() {
  return (
    <React.Suspense fallback={null}>
      <LabGrid title="Marquees" note="Eight infinite tracks." items={MARQUEE_FAMILY as any} />
    </React.Suspense>
  );
}
