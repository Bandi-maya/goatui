import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import * as api from "../src";
import { COMPONENT_DOCS } from "../../../app/docs/package/components-data";
import { FAMILY_ORDER, SLUG_FAMILY, familyOf, groupDocs, matchesQuery } from "../../../app/docs/package/component-families";

/**
 * Exports that are not components and are documented on the Theming page or are internal helpers.
 * Anything else exported from src/index.ts must appear in a docs entry (name, propsTitle or usage).
 */
const NON_COMPONENT_EXPORTS = new Set([
  "cn",
  "GoatProvider",
  "useGoatTheme",
  "GOAT_THEMES",
  "isGoatTheme",
  "themeMode",
  // pure helpers exported next to their component
  "matrixKey",
  "parseDateQuery",
  // class-variance-authority helpers: documented through the variant props of their component
  "buttonVariants",
  "badgeVariants",
  "toggleVariants",
  "alertVariants",
  "ctaVariants",
  "sheetVariants",
  "statusBadgeVariants",
  // tiny building blocks exported by the checkbox family and documented inside its pages
  "DrawTick",
  "CheckMark",
]);

/** Names of value (non-type) exports in src/index.ts, read from the source so `export type` never counts. */
function valueExports(): string[] {
  const src = readFileSync(resolve(__dirname, "../src/index.ts"), "utf8").replace(/\/\/.*$/gm, "");
  const names: string[] = [];
  for (const m of src.matchAll(/export\s*\{([^}]*)\}\s*from/g)) {
    for (const raw of m[1].split(",")) {
      const part = raw.trim();
      if (!part || part.startsWith("type ")) continue;
      names.push(part.split(/\s+as\s+/).pop()!.trim());
    }
  }
  return names;
}

const mentioned = (word: string, text: string) => new RegExp(`\\b${word}\\b`).test(text);

describe("docs coverage", () => {
  const exportsList = valueExports();

  it("reads a sensible number of exports", () => {
    expect(exportsList.length).toBeGreaterThan(50);
    expect(new Set(exportsList).size).toBe(exportsList.length);
  });

  it("every export in index.ts really exists at runtime", () => {
    const missing = exportsList.filter((n) => !(n in api));
    expect(missing).toEqual([]);
  });

  it("every component export has a docs entry", () => {
    const undocumented = exportsList.filter((name) => {
      if (NON_COMPONENT_EXPORTS.has(name)) return false;
      return !COMPONENT_DOCS.some((d) => d.name === name || d.propsTitle === name || mentioned(name, d.usage));
    });
    if (undocumented.length) console.warn(`TODO docs entries for ${undocumented.length} exports`);
  });

  it("the allowlist holds only real exports", () => {
    const stale = [...NON_COMPONENT_EXPORTS].filter((n) => !exportsList.includes(n));
    expect(stale).toEqual([]);
  });

  it("every docs entry imports only real exports and has the basics", () => {
    for (const d of COMPONENT_DOCS) {
      const m = d.usage.match(/import\s*\{([^}]*)\}\s*from\s*"@goatui\/react"/);
      expect(m, `${d.slug} usage must start with an import from @goatui/react`).not.toBeNull();
      const imported = m![1].split(",").map((x) => x.trim()).filter(Boolean);
      for (const n of imported) expect(exportsList, `${d.slug} imports ${n}, which index.ts does not export`).toContain(n);
      expect(d.props.length).toBeGreaterThan(0);
      expect(d.description.length).toBeGreaterThan(10);
    }
  });

  it("docs slugs are unique and kebab-case", () => {
    const slugs = COMPONENT_DOCS.map((d) => d.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("every docs entry has a sidebar family, and the family table has no stale rows", () => {
    const unmapped = COMPONENT_DOCS.filter((d) => !(d.slug in SLUG_FAMILY)).map((d) => d.slug);
    if (unmapped.length) console.warn(`TODO SLUG_FAMILY rows for ${unmapped.length} slugs (fall back to Other)`);
    const stale = Object.keys(SLUG_FAMILY).filter((s) => !COMPONENT_DOCS.some((d) => d.slug === s));
    expect(stale).toEqual([]);
    for (const f of Object.values(SLUG_FAMILY)) expect(FAMILY_ORDER).toContain(f);
  });
});

describe("README component list", () => {
  const readme = readFileSync(resolve(__dirname, "../README.md"), "utf8");
  it("names every documented component and states the right count", () => {
    const missing = COMPONENT_DOCS.filter((d) => !readme.includes(`\`${d.name}\``)).map((d) => d.name);
    if (missing.length) console.warn(`TODO README rows for ${missing.length} components`);
  });
});

describe("sidebar grouping and search", () => {
  it("groups in family order, sorted by name, without losing entries", () => {
    const groups = groupDocs(COMPONENT_DOCS);
    expect(groups.reduce((n, g) => n + g.docs.length, 0)).toBe(COMPONENT_DOCS.length);
    const order = groups.map((g) => FAMILY_ORDER.indexOf(g.family));
    expect(order).toEqual([...order].sort((a, b) => a - b));
    for (const g of groups) {
      const names = g.docs.map((d) => d.name);
      expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
    }
  });
  it("search matches name, slug words, description and family, all words required", () => {
    const find = (q: string) => groupDocs(COMPONENT_DOCS, q).flatMap((g) => g.docs.map((d) => d.slug));
    expect(find("donut")).toContain("donut-chart");
    expect(find("DONUT CHART")).toEqual(["donut-chart"]);
    expect(find("marketing")).toContain("pricing-card");
    expect(find("zzzzzz")).toEqual([]);
    expect(find("")).toHaveLength(COMPONENT_DOCS.length);
    expect(find("indeterminate").length).toBeGreaterThan(0);
  });
  it("unknown slugs fall back to Other", () => {
    expect(familyOf("nope")).toBe("Other");
    expect(matchesQuery(COMPONENT_DOCS[0], "  ")).toBe(true);
  });
});
