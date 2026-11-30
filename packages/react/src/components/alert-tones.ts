export type AlertTone = "info" | "success" | "warning" | "danger";

/** Token classes per tone: container, accent text, solid dot. */
export const ALERT_TONES: Record<AlertTone, { box: string; text: string; dot: string }> = {
  info: { box: "border-primary/30 bg-primary/10", text: "text-primary", dot: "bg-primary" },
  success: { box: "border-success/30 bg-success/10", text: "text-foreground", dot: "bg-success" },
  warning: { box: "border-warning/30 bg-warning/10", text: "text-foreground", dot: "bg-warning" },
  danger: { box: "border-destructive/30 bg-destructive/10", text: "text-destructive", dot: "bg-destructive" },
};
