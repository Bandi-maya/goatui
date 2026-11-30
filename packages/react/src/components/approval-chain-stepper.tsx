"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ApprovalState = "done" | "current" | "waiting" | "rejected";
export interface ApprovalStep { id: string; approver: string; role?: string; state: ApprovalState; at?: string }
export interface ApprovalChainStepperProps {
  steps: readonly ApprovalStep[];
  orientation?: "vertical" | "horizontal";
  className?: string;
}

const words: Record<ApprovalState, string> = { done: "Approved", current: "Awaiting decision", waiting: "Not started", rejected: "Rejected" };
const dot: Record<ApprovalState, string> = { done: "bg-success text-background", current: "bg-primary text-primary-foreground", waiting: "bg-muted text-muted-foreground", rejected: "bg-destructive text-destructive-foreground" };
const mark: Record<ApprovalState, string> = { done: "\u2713", current: "\u2022", waiting: "", rejected: "\u00d7" };

/** Who has to sign off, in order. The current step has aria-current and every state is written next to the name. */
function ApprovalChainStepper({ steps, orientation = "vertical", className }: ApprovalChainStepperProps) {
  return (
    <ol aria-label="Approval chain" className={cn("flex gap-3", orientation === "vertical" ? "flex-col" : "flex-row flex-wrap", className)}>
      {steps.map((s, i) => (
        <li key={s.id} aria-current={s.state === "current" ? "step" : undefined} className="flex items-start gap-3">
          <span aria-hidden className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold", dot[s.state])}>{mark[s.state] || i + 1}</span>
          <span className="text-sm"><span className="block font-medium text-foreground">{s.approver}{s.role && <span className="font-normal text-muted-foreground">, {s.role}</span>}</span><span className="block text-xs text-muted-foreground">{words[s.state]}{s.at ? `, ${s.at}` : ""}</span></span>
        </li>
      ))}
    </ol>
  );
}

export { ApprovalChainStepper };
