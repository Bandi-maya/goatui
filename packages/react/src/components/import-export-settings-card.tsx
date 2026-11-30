"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckIcon, DownloadIcon, UploadIcon } from "../lib/icons";
import { Button } from "./button";

export interface ExportScope {
  id: string;
  label: string;
  defaultOn?: boolean;
}

export interface ImportExportSettingsCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  scopes?: ExportScope[];
  onExport?: (scopeIds: string[]) => void;
  onImport?: (fileName: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_SCOPES: ExportScope[] = [
  { id: "appearance", label: "Appearance", defaultOn: true },
  { id: "notifications", label: "Notifications", defaultOn: true },
  { id: "shortcuts", label: "Keyboard shortcuts", defaultOn: true },
  { id: "privacy", label: "Privacy", defaultOn: false },
];

const ImportExportSettingsCard = React.forwardRef<HTMLDivElement, ImportExportSettingsCardProps>(
  ({ scopes = DEFAULT_SCOPES, onExport, onImport, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [checked, setChecked] = React.useState<ReadonlySet<string>>(() => new Set(scopes.filter((s) => s.defaultOn).map((s) => s.id)));
    const [exported, setExported] = React.useState(false);
    const [importedFile, setImportedFile] = React.useState<string | null>(null);
    const [importError, setImportError] = React.useState<string | null>(null);

    const toggle = (id: string) => {
      setChecked((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id); else next.add(id);
        return next;
      });
    };

    const pickFile = () => {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = ".json,application/json";
      input.onchange = () => {
        const f = input.files?.[0];
        if (!f) return;
        if (!f.name.endsWith(".json")) { setImportError("Settings files are .json"); setImportedFile(null); return; }
        setImportError(null);
        setImportedFile(f.name);
        onImport?.(f.name);
      };
      input.click();
    };

    return (
      <div ref={ref} className={cn("grid w-full max-w-2xl gap-3 sm:grid-cols-2", className)} {...props}>
        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <div className="flex items-center gap-2">
            <DownloadIcon className="h-4 w-4 text-primary" />
            <p className="text-sm font-semibold tracking-tight">Export settings</p>
          </div>
          <div className="mt-3 grid gap-1.5">
            {scopes.map((s) => (
              <label key={s.id} className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={checked.has(s.id)}
                  onChange={() => toggle(s.id)}
                  className="h-4 w-4 rounded border-border accent-primary"
                />
                {s.label}
              </label>
            ))}
          </div>
          <Button
            size="sm"
            className="mt-3 w-full"
            disabled={!checked.size}
            onClick={() => {
              onExport?.([...checked]);
              setExported(true);
              setTimeout(() => setExported(false), 1800);
            }}
          >
            {exported ? <><CheckIcon className="mr-1 h-3.5 w-3.5" /> Exported</> : `Export ${checked.size ? `${checked.size} group${checked.size > 1 ? "s" : ""}` : ""}`}
          </Button>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <div className="flex items-center gap-2">
            <UploadIcon className="h-4 w-4 text-primary" />
            <p className="text-sm font-semibold tracking-tight">Import settings</p>
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground">Bring back a .json file you exported before. Current values are replaced.</p>
          <button
            type="button"
            onClick={pickFile}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border px-3 py-6 text-sm text-muted-foreground hover:border-primary/50 hover:text-foreground"
          >
            <UploadIcon className="h-4 w-4" />
            Choose a .json file
          </button>
          {importError ? <p className="mt-2 text-xs text-destructive">{importError}</p> : null}
          {importedFile ? (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduce ? { duration: 0 } : SPRING}
              className="mt-2 flex items-center gap-1.5 text-xs text-success"
            >
              <CheckIcon className="h-3.5 w-3.5" /> Imported {importedFile}
            </motion.p>
          ) : null}
        </div>
      </div>
    );
  }
);
ImportExportSettingsCard.displayName = "ImportExportSettingsCard";

export { ImportExportSettingsCard };
