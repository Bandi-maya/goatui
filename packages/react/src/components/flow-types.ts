import type * as React from "react";

/** One step of a stepper. */
export interface FlowStep {
  id: string;
  label: string;
  description?: React.ReactNode;
  /** Body shown for the active step by components that render content. */
  content?: React.ReactNode;
}

/** One event of a timeline. */
export interface TimelineEvent {
  id: string;
  title: string;
  /** Date or time label. */
  date?: string;
  description?: React.ReactNode;
}
