import { describe, expect, it } from "vitest";
import { cn } from "../src/lib/utils";

describe("cn", () => {
  it("joins class names", () => {
    expect(cn("p-2", "text-xs")).toBe("p-2 text-xs");
  });

  it("lets later Tailwind classes win over earlier ones", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
  });

  it("drops falsy values", () => {
    expect(cn("p-2", false && "m-2", undefined, null)).toBe("p-2");
  });
});
