"use client";

import * as React from "react";
import { LabGrid } from "@/components/catalog/lab-grid";
import { GALLERY_FAMILY } from "@/components/catalog/GalleryFamily";

export default function Page() {
  return (
    <React.Suspense fallback={null}>
      <LabGrid title="Image galleries" note="Nine galleries, masonry to lightbox." items={GALLERY_FAMILY as any} />
    </React.Suspense>
  );
}
