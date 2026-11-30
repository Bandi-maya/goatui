"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { BellIcon, GlobeIcon } from "../lib/icons";
import { Button } from "./button";

export interface PushPermissionPromptPreviewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  siteLabel?: string;
  prePromptTitle?: string;
  prePromptBody?: string;
  onEnable?: () => void;
  onNativeChoice?: (choice: "allow" | "block") => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const PushPermissionPromptPreview = React.forwardRef<HTMLDivElement, PushPermissionPromptPreviewProps>(
  ({
    siteLabel = "app.goatui.dev",
    prePromptTitle = "Stay in the loop",
    prePromptBody = "Turn on push notifications for mentions and build results. Your browser will ask next.",
    onEnable,
    onNativeChoice,
    className,
    ...props
  }, ref) => {
    const reduce = useReducedMotion();
    const [stage, setStage] = React.useState<"pre" | "native">("pre");

    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-2xl border border-border bg-card p-5 shadow-sm", className)} {...props}>
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Prompt stage">
          {(["pre", "native"] as const).map((sName) => (
            <button
              key={sName}
              type="button"
              role="tab"
              aria-selected={stage === sName}
              onClick={() => setStage(sName)}
              className={cn("rounded-full px-3 py-1 text-xs font-medium transition-colors", stage === sName ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground")}
            >
              {sName === "pre" ? "App pre-prompt" : "Browser prompt"}
            </button>
          ))}
        </div>

        <motion.div
          key={stage}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduce ? { duration: 0 } : SPRING}
          className="mt-4"
        >
          {stage === "pre" ? (
            <div className="rounded-2xl border border-border bg-popover p-4 text-center shadow-sm">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <BellIcon className="h-5 w-5" />
              </span>
              <p className="mt-2 text-sm font-semibold tracking-tight">{prePromptTitle}</p>
              <p className="mt-1 text-xs text-muted-foreground">{prePromptBody}</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" onClick={() => onNativeChoice?.("block")}>Not now</Button>
                <Button size="sm" onClick={() => { setStage("native"); onEnable?.(); }}>Enable push</Button>
              </div>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
              <div className="flex items-center gap-2 border-b border-border bg-muted/60 px-3 py-2">
                <GlobeIcon className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="truncate text-xs text-muted-foreground">{siteLabel}</span>
              </div>
              <div className="bg-popover p-4">
                <p className="text-sm">
                  <span className="font-medium">{siteLabel}</span>{" "}
                  <span className="text-muted-foreground">wants to</span>
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium">
                  <BellIcon className="h-4 w-4 text-primary" /> Show notifications
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" onClick={() => onNativeChoice?.("block")}>Block</Button>
                  <Button size="sm" onClick={() => onNativeChoice?.("allow")}>Allow</Button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
        <p className="mt-3 text-center text-[11px] text-muted-foreground">Preview - nothing is requested until the user taps through.</p>
      </div>
    );
  }
);
PushPermissionPromptPreview.displayName = "PushPermissionPromptPreview";

export { PushPermissionPromptPreview };
