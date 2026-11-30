import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, cleanup } from "@testing-library/react";
import axe from "axe-core";
import { GALLERY_DEMOS } from "../../../app/docs/package/demos-gallery-menus-modals-tabs";

vi.mock("@goatui/react", async () => await import("../src/index"));

describe("axe over gallery demos", () => {
  for (const [slug, Demo] of Object.entries(GALLERY_DEMOS)) {
    it(slug, async () => {
      render(<Demo />);
      const res = await axe.run(document.body, { rules: { "color-contrast": { enabled: false }, region: { enabled: false } } });
      const msg = res.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html.slice(0, 90)).join(" | ")}`).join("\n");
      cleanup();
      expect(msg).toBe("");
    });
  }
});
