// Generates lib/component-docs.ts from lib/component-registry.ts.
// Data-driven: parses each component's inlined source for exported *Props
// interfaces (names, optionality, types, comments), destructured defaults,
// keyboard and accessibility signals, then derives plain-English descriptions
// and usage examples, so docs scale to the whole registry without
// hand-writing. Run after scripts/generate-registry.js: node scripts/generate-docs.js
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const registryPath = path.join(root, "lib", "component-registry.ts");
const outPath = path.join(root, "lib", "component-docs.ts");

const text = fs.readFileSync(registryPath, "utf8");

const entryRe = /name: "((?:[^"\\]|\\.)*)",\s*\n\s*category: "((?:[^"\\]|\\.)*)",[\s\S]*?source: ("(?:[^"\\]|\\.)*")/g;

const CATEGORY_WORD = {
  "Layout": "layout", "Utilities": "utility", "Data Display": "data display",
  "Forms": "form", "Overlay": "overlay", "Feedback": "feedback", "Navigation": "navigation",
};

const WHEN_TO_USE = {
  "Layout": (n) => [`Use ${n} to structure a section of a page without writing layout CSS by hand.`, "Drop it into any React or Next.js page and adapt the copy."],
  "Utilities": (n) => [`Use ${n} when you need this behaviour as a small, focused utility.`, "Compose it with other components; it carries no page-level layout of its own."],
  "Data Display": (n) => [`Use ${n} to present data to the reader in a compact, scannable form.`],
  "Forms": (n) => [`Use ${n} inside a form to collect or confirm user input.`, "Pair it with a label and validation state for production forms."],
  "Overlay": (n) => [`Use ${n} for content that appears above the page and needs the user's attention.`],
  "Feedback": (n) => [`Use ${n} to tell the user the result of an action or the state of the system.`],
  "Navigation": (n) => [`Use ${n} to move the user between pages or sections.`],
};

const DESCRIPTIONS = {
  showIcon: "Shows an icon before the text.",
  showDot: "Shows a status dot before the label.",
  showThumb: "Shows the draggable thumb.",
  showLabel: "Shows the current value as a label.",
  max: "Highest value allowed.",
  min: "Lowest value allowed.",
  maxLength: "Maximum number of characters allowed.",
  maxHeight: "Maximum rendered height.",
  maxSize: "Maximum size allowed.",
  maxSelected: "Maximum number of items that can be selected.",
  src: "Image source URL.",
  alt: "Alt text describing the image.",
  variant: "Visual style variant of the control.",
  size: "Size of the control.",
  disabled: "Prevents interaction and dims the control.",
  readonly: "Shows the value without allowing edits.",
  readOnly: "Shows the value without allowing edits.",
  loading: "Shows a busy state and blocks repeat actions.",
  state: "Switches between default, success, warning and error styling.",
  fullWidth: "Makes the control fill the width of its container.",
  className: "Extra CSS classes merged onto the root element.",
  children: "Content rendered inside the component.",
  defaultValue: "Initial value when the component is uncontrolled.",
  validate: "Validation function run before the action completes.",
  onSubmit: "Called when the control submits.",
  loadingText: "Text shown while the action is busy.",
  successText: "Text shown after the action succeeds.",
  errorText: "Text shown after the action fails.",
  autoSuccess: "Switches to the success state automatically after the action.",
  onValueChange: "Called when the value changes.",
  onChange: "Called when the value changes.",
  onClose: "Called when the component requests to close.",
  onOpenChange: "Called when the open state changes.",
  onClick: "Called when the control is clicked.",
  open: "Controls whether the component is open.",
  placeholder: "Hint text shown when the field is empty.",
  label: "Text label shown with the control.",
  name: "Field name used when submitting a form.",
  id: "Id of the root element, used to associate labels.",
  title: "Title text shown by the component.",
  description: "Supporting text shown under the title.",
  icon: "Icon rendered inside the control.",
  asChild: "Renders the child element in place of the default tag.",
  minDate: "Earliest selectable date.",
  maxDate: "Latest selectable date.",
  disabledDates: "Dates that cannot be selected.",
  action: "Function that performs the row action.",
  shortcut: "Keyboard shortcut hint shown on the row.",
  groups: "Sections, each with its own label and items.",
  items: "The entries to render.",
  subtitle: "Subtitle text shown under the title.",
  rows: "Number of rows to render.",
  columns: "Number of columns to render.",
  initialStep: "Step shown first.",
  onFinish: "Called when the flow is completed.",
  type: "Selects the behaviour variant.",
};

function words(camel) {
  return camel.replace(/([A-Z])/g, " $1").toLowerCase().trim();
}

function describe(prop, ifaceName, compName) {
  const known = DESCRIPTIONS[prop.name];
  if (known) return known;
  if (prop.name === "value") {
    return ifaceName !== compName + "Props" && /Item|Trigger|Content|Tab|Panel|Option|Step/i.test(ifaceName)
      ? "Value that identifies this part."
      : "The controlled value.";
  }
  if (/^is[A-Z]/.test(prop.name)) return "Controls whether it is " + words(prop.name.slice(2)) + ".";
  const showM = prop.name.match(/^show(.+)$/);
  if (showM && showM[1]) return "Shows " + words(showM[1]) + ".";
  const hideM = prop.name.match(/^hide(.+)$/);
  if (hideM && hideM[1]) return "Hides " + words(hideM[1]) + ".";
  if (/^on[A-Z]/.test(prop.name)) return "Called when the " + words(prop.name.slice(2)) + " happens.";
  if (prop.type === "boolean") return "Turns " + words(prop.name) + " on.";
  if (prop.type === "string" || prop.type === "number") return "Sets the " + words(prop.name) + ".";
  if (/\(\s*\)|=>|\(\.\.\./.test(prop.type)) return "Callback invoked by the component.";
  if (/\[\]|Array</.test(prop.type)) return "The " + words(prop.name) + " to render.";
  return "Sets the " + words(prop.name) + ".";
}

const PROP_LINE = /^([A-Za-z_]\w*)(\?)?\s*:\s*([^;]+?);?\s*(?:\/\/\s*(.+))?$/;

function parseFields(body) {
  // Depth-aware: lines inside a nested object type belong to that prop's item
  // type, returned as a synthetic "<prop> item" interface instead of being
  // flattened into the parent table.
  const props = [];
  const nested = [];
  let pendingComment = null;
  let nestProp = null, nestLines = [], depth = 0;
  for (const raw of body.split("\n")) {
    const line = raw.trim();
    if (nestProp) {
      depth += (line.match(/\{/g) || []).length - (line.match(/\}/g) || []).length;
      if (depth <= 0) {
        nested.push({ prop: nestProp, body: nestLines.join("\n") });
        nestProp = null; nestLines = [];
      } else {
        nestLines.push(line);
      }
      continue;
    }
    const cm = line.match(/^\/\/\s*(.+)$/);
    if (cm) {
      if (UNION_RE.test(cm[1]) && props.length) {
        const prev = props[props.length - 1];
        if (prev.type === "string" || prev.type === "any") { prev.type = cm[1]; prev.description = ""; }
      } else {
        pendingComment = cm[1];
      }
      continue;
    }
    const fm = line.match(PROP_LINE);
    if (fm && !line.startsWith("[")) {
      const type = fm[3].trim().replace(/;$/, "");
      props.push({ name: fm[1], required: !fm[2], type, description: (fm[4] || pendingComment || "").trim() });
      if (/\{\s*$/.test(type) || /Array<\{\s*$/.test(type)) {
        nestProp = fm[1];
        depth = (type.match(/\{/g) || []).length - (type.match(/\}/g) || []).length;
        props[props.length - 1].type = /Array</.test(type) ? fm[1] + "[]" : "object";
      }
    }
    pendingComment = null;
  }
  return { props, nested };
}

function parseInterfaces(src) {
  const ifaces = [];
  const re = /export interface (\w+Props)\s*(?:extends\s+([^\{]+))?\{([\s\S]*?)\n\}/g;
  let m;
  while ((m = re.exec(src))) {
    const [, name, ext, body] = m;
    const { props, nested } = parseFields(body);
    // Dedupe props by name within one table (keep the first).
    const seen = new Set();
    const deduped = props.filter((p) => !seen.has(p.name) && seen.add(p.name));
    if (deduped.length) ifaces.push({ name, extends: (ext || "").trim(), props: deduped });
    for (const n of nested) {
      const sub = parseFields(n.body);
      if (sub.props.length) {
        const itemType = n.prop;
        const parent = deduped.find((p) => p.name === n.prop);
        if (parent) parent.type = itemType + "[]";
        ifaces.push({ name: n.prop + " item", extends: "", props: sub.props });
      }
    }
  }
  // Dedupe interfaces by name within one component (keep the first).
  const seenI = new Set();
  return ifaces.filter((i) => !seenI.has(i.name) && seenI.add(i.name));
}

const UNION_RE = /^"[^"]+"(\s*\|\s*"[^"]+")+$/;

function refineTypesAndDescriptions(src, ifaces, compName) {
  for (const iface of ifaces) {
    for (const p of iface.props) {
      // A quoted-union comment on a loose type is the real type.
      if (UNION_RE.test(p.description) && (p.type === "string" || p.type === "any")) {
        p.type = p.description;
        p.description = "";
      }
      if (!p.description) p.description = describe(p, iface.name, compName);
      else if (p.description.length < 14 || /^[\d+\-]/.test(p.description)) {
        // Range/format notes ("0-100", "0-based") augment a generated sentence.
        p.description = describe(p, iface.name, compName).replace(/\.$/, "") + " (" + p.description + ").";
      }
    }
  }
}

function findDefaults(src, ifaces) {
  // Only the code before the demo default export, and only spaced assignments
  // (`type = "single"` in destructuring), never glued JSX (`defaultValue="x"`).
  const cut = src.lastIndexOf("export default");
  const region = cut > 0 ? src.slice(0, cut) : src;
  for (const iface of ifaces) {
    for (const p of iface.props) {
      const re = new RegExp("\\b" + p.name + "\\s+=\\s+(\"(?:[^\"\\\\]|\\\\.)*\"|'[^']*'|-?\\d+(?:\\.\\d+)?|true|false|\\[\\]|\\{\\})");
      const m = region.match(re);
      if (m) {
        let v = m[1];
        if (v.length > 2 && (v.startsWith('"') || v.startsWith("'"))) v = v.slice(1, -1);
        p.default = v;
        if (p.type === "any" && /^-?\d/.test(v)) p.type = "number";
        else if (p.type === "any" && (v === "true" || v === "false")) p.type = "boolean";
        else if (p.type === "any") p.type = "string";
      }
    }
  }
}

function keyboardRows(src) {
  const rows = [];
  const quoted = (k) => new RegExp("['\\`\"]" + k + "['\\`\"]").test(src);
  const cal = /\bweek|\bmonth|\bday\b|calendar|date/i.test(src);
  if (quoted("Escape")) rows.push(["Escape", "Closes or dismisses the component"]);
  if (quoted("ArrowLeft") || quoted("ArrowRight")) rows.push(["Left / Right arrow", cal ? "Moves by one day" : "Moves to the previous or next item"]);
  if (quoted("ArrowUp") || quoted("ArrowDown")) rows.push(["Up / Down arrow", cal ? "Moves by one week" : "Moves to the previous or next item"]);
  if (quoted("Home") || quoted("End")) rows.push(["Home / End", cal ? "Jumps to the first or last day of the week" : "Jumps to the first or last item"]);
  if (quoted("Enter")) rows.push(["Enter", "Activates the focused control"]);
  if (/tabIndex|tabindex/.test(src)) rows.push(["Tab", "Moves focus into and out of the component"]);
  return rows;
}

const A11Y_SIGNALS = [
  [/aria-expanded/, "Expanded state is announced to assistive technology (aria-expanded)."],
  [/aria-/, "ARIA attributes label the interactive elements."],
  [/\brole="/, "Semantic roles are declared in markup."],
  [/autoFocus|\.focus\(\)|focus-trap|FocusTrap/, "Focus is moved programmatically where needed."],
];

function a11yNotes(src) {
  const notes = [];
  for (const [re, label] of A11Y_SIGNALS) {
    if (re.test(src) && !notes.includes(label)) notes.push(label);
  }
  if (!notes.length) notes.push("Static content: no special keyboard or ARIA handling in source.");
  return notes;
}

function usageExamples(name, ifaces) {
  const main = ifaces.find((i) => i.name === name + "Props") || ifaces[0];
  const hasChildren = main && main.props.some((p) => p.name === "children");
  const examples = [];
  examples.push({ caption: "Basic usage", code: hasChildren ? `<${name}>Content</${name}>` : `<${name} />` });
  if (main) {
    const unionProp = main.props.find((p) => p.type.includes("|") && UNION_RE.test(p.type));
    if (unionProp) {
      const lits = unionProp.type.split("|").map((s) => s.trim().replace(/^"|"$/g, ""));
      const pick = lits.find((l) => l !== unionProp.default) || lits[0];
      examples.push({ caption: `With ${unionProp.name} set`, code: `<${name} ${unionProp.name}="${pick}" />` });
    }
    const boolProp = main.props.find((p) => p.type === "boolean" && !p.required && p.name !== "fullWidth");
    if (boolProp) examples.push({ caption: `With ${boolProp.name}`, code: `<${name} ${boolProp.name} />` });
  }
  return examples.slice(0, 3);
}

const docs = {};
let count = 0;
let em;
while ((em = entryRe.exec(text))) {
  const name = JSON.parse('"' + em[1] + '"');
  const category = JSON.parse('"' + em[2] + '"');
  let src;
  try { src = JSON.parse(em[3]); } catch (e) { continue; }
  const ifaces = parseInterfaces(src);
  refineTypesAndDescriptions(src, ifaces, name);
  findDefaults(src, ifaces);
  const when = (WHEN_TO_USE[category] || WHEN_TO_USE["Utilities"])(name);
  const catWord = CATEGORY_WORD[category] || "utility";
  docs[name] = {
    category,
    intro: `${name} is a ${catWord} component in the GOAT UI registry.`,
    whenToUse: when,
    examples: usageExamples(name, ifaces),
    api: ifaces,
    keyboard: keyboardRows(src),
    accessibility: a11yNotes(src),
  };
  count++;
}

const header = "// This file is auto-generated by scripts/generate-docs.js. Do not edit directly.\n";
const body = header +
  "import type { ComponentDocs } from \"@/lib/component-docs-types\";\n\n" +
  "export const componentDocs: Record<string, ComponentDocs> = " +
  JSON.stringify(docs, null, 2) + ";\n";

fs.writeFileSync(outPath, body);
console.log("docs entries:", count, "->", path.relative(root, outPath));
