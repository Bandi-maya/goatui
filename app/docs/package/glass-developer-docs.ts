import type { ComponentDoc } from "./components-data";

/** Docs entries for the code and developer content family, spread at the end of COMPONENT_DOCS. */
export const DEVELOPER_DOCS: ComponentDoc[] = [
  {
    "slug": "code-tabs",
    "name": "CodeTabs",
    "description": "Tabbed code samples with arrow key navigation and Copy.",
    "usage": "import { CodeTabs } from \"@goatui/react\";\n\n<CodeTabs tabs={tabs} />",
    "propsTitle": "CodeTabs",
    "props": [
      {
        "name": "tabs",
        "type": "readonly CodeTab[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "value",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultValue",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onValueChange",
        "type": "(id: string) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "diff-viewer",
    "name": "DiffViewer",
    "description": "Unified line diff with counts and sign markers.",
    "usage": "import { DiffViewer } from \"@goatui/react\";\n\n<DiffViewer before={before} />",
    "propsTitle": "DiffViewer",
    "props": [
      {
        "name": "before",
        "type": "string",
        "default": "required",
        "description": "Original text."
      },
      {
        "name": "after",
        "type": "string",
        "default": "required",
        "description": "Changed text."
      },
      {
        "name": "filename",
        "type": "string",
        "default": "undefined",
        "description": "Header label such as a file name."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "file-tree",
    "name": "FileTree",
    "description": "Keyboard-navigable file tree with folder and file icons.",
    "usage": "import { FileTree } from \"@goatui/react\";\n\n<FileTree nodes={nodes} />",
    "propsTitle": "FileTree",
    "props": [
      {
        "name": "nodes",
        "type": "readonly FileTreeNode[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "value",
        "type": "string",
        "default": "undefined",
        "description": "Selected file id."
      },
      {
        "name": "defaultValue",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onSelect",
        "type": "(node: FileTreeNode) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultExpanded",
        "type": "readonly string[]",
        "default": "undefined",
        "description": "Folder ids open at first."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "json-viewer",
    "name": "JsonViewer",
    "description": "Collapsible JSON tree with Copy.",
    "usage": "import { JsonViewer } from \"@goatui/react\";\n\n<JsonViewer data={data} />",
    "propsTitle": "JsonViewer",
    "props": [
      {
        "name": "data",
        "type": "unknown",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "defaultDepth",
        "type": "number",
        "default": "undefined",
        "description": "Levels open at first. Default 1."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "api-key-field",
    "name": "ApiKeyField",
    "description": "Masked API key with Reveal and Copy.",
    "usage": "import { ApiKeyField } from \"@goatui/react\";\n\n<ApiKeyField value={value} />",
    "propsTitle": "ApiKeyField",
    "props": [
      {
        "name": "value",
        "type": "string",
        "default": "required",
        "description": "The secret. Held in memory only; masked until Reveal is pressed."
      },
      {
        "name": "label",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "visibleTail",
        "type": "number",
        "default": "undefined",
        "description": "Characters of the end of the key left visible while masked. Default 4."
      },
      {
        "name": "onRevealChange",
        "type": "(revealed: boolean) => void",
        "default": "undefined",
        "description": "Called when the key is revealed or hidden."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "env-var-table",
    "name": "EnvVarTable",
    "description": "Editable env var table with validation and masked secrets.",
    "usage": "import { EnvVarTable } from \"@goatui/react\";\n\n<EnvVarTable vars={vars} />",
    "propsTitle": "EnvVarTable",
    "props": [
      {
        "name": "vars",
        "type": "readonly EnvVar[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "onChange",
        "type": "(vars: EnvVar[]) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "command-snippet",
    "name": "CommandSnippet",
    "description": "One command with an OS or package manager switch.",
    "usage": "import { CommandSnippet } from \"@goatui/react\";\n\n<CommandSnippet variants={variants} />",
    "propsTitle": "CommandSnippet",
    "props": [
      {
        "name": "variants",
        "type": "readonly CommandVariant[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "value",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "defaultValue",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onValueChange",
        "type": "(id: string) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "label",
        "type": "string",
        "default": "undefined",
        "description": "Group label for the switch. Default \"Platform\"."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "keyboard-shortcut",
    "name": "KeyboardShortcut",
    "description": "Key caps for a shortcut with a spoken label.",
    "usage": "import { KeyboardShortcut } from \"@goatui/react\";\n\n<KeyboardShortcut keys={keys} />",
    "propsTitle": "KeyboardShortcut",
    "props": [
      {
        "name": "keys",
        "type": "readonly string[]",
        "default": "required",
        "description": "Keys in order, for example [\"Ctrl\", \"K\"]."
      },
      {
        "name": "label",
        "type": "string",
        "default": "undefined",
        "description": "Spoken description, for example \"Open the command palette\"."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  }
];
