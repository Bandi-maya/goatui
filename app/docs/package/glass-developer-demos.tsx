"use client";

import { type ReactNode } from "react";
import { CodeBlock, CodeTabs, DiffViewer, TerminalWindow, FileTree, JsonViewer, ApiKeyField, EnvVarTable, CommandSnippet, KeyboardShortcut } from "../../../packages/react/src";

const box = (node: ReactNode) => <div className="mx-auto w-full max-w-xl">{node}</div>;

/** Live examples for the code and developer content docs pages. */
export const DEVELOPER_DEMOS: Record<string, () => ReactNode> = {
  "code-block": () => box(<CodeBlock filename="button.tsx" language="tsx" highlight={[2]} code={'import { Button } from "@goatui/react";\nexport const Save = () => <Button>Save</Button>;\n'} />),
  "code-tabs": () => box(<CodeTabs tabs={[{ id: "npm", label: "npm", code: "npm install @goatui/react" }, { id: "pnpm", label: "pnpm", code: "pnpm add @goatui/react" }, { id: "yarn", label: "yarn", code: "yarn add @goatui/react" }]} />),
  "diff-viewer": () => box(<DiffViewer filename="theme.css" before={"--goat-radius: 0.5rem;\n--goat-primary: 217 91% 60%;\n--goat-ring: 217 91% 60%;"} after={"--goat-radius: 1rem;\n--goat-primary: 217 91% 60%;\n--goat-ring: 217 91% 60%;\n--goat-border: 0 0% 17%;"} />),
  "terminal-window": () => box(<TerminalWindow title="zsh" lines={[{ kind: "cmd", text: "npm install @goatui/react" }, { kind: "out", text: "added 14 packages in 3s" }, { kind: "cmd", text: "npm run build" }, { kind: "err", text: "error: missing token --goat-primary" }]} />),
  "file-tree": () => box(<FileTree defaultExpanded={["src"]} nodes={[{ id: "src", name: "src", children: [{ id: "c", name: "components", children: [{ id: "b", name: "button.tsx" }] }, { id: "i", name: "index.ts" }] }, { id: "p", name: "package.json" }, { id: "r", name: "README.md" }]} />),
  "json-viewer": () => box(<JsonViewer defaultDepth={2} data={{ name: "goatui", version: "1.0.0", private: false, tags: ["react", "tokens"], theme: { radius: "1rem", dark: true } }} />),
  "api-key-field": () => box(<ApiKeyField value="sk_live_51Hx0demoKEY9f3a2c1d" />),
  "env-var-table": () => box(<EnvVarTable vars={[{ name: "PORT", value: "3000" }, { name: "API_KEY", value: "demo-secret-value", secret: true }]} />),
  "command-snippet": () => box(<CommandSnippet variants={[{ id: "mac", label: "macOS", command: "brew install goatui" }, { id: "linux", label: "Linux", command: "curl -fsSL https://example.com/install.sh | sh" }, { id: "win", label: "Windows", command: "winget install goatui" }]} />),
  "keyboard-shortcut": () => box(<div className="flex gap-4"><KeyboardShortcut keys={["Ctrl", "K"]} label="Open command palette" /><KeyboardShortcut keys={["Shift", "F10"]} label="Open context menu" /></div>),
};
