import * as React from "react";

export interface FormattedNumberProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  value: number;
  format?: "decimal" | "currency" | "percent" | "compact" | "unit";
  /** ISO code, for format="currency". Default "USD". */
  currency?: string;
  /** Unit such as "kilometer", for format="unit". */
  unit?: string;
  locale?: string;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
  /** Shown when value is not a finite number. Default an em-free dash. */
  fallback?: string;
}

/** Number text through Intl.NumberFormat. Percent takes a fraction (0.25 is 25%). */
export const FormattedNumber = React.forwardRef<HTMLSpanElement, FormattedNumberProps>(({ value, format = "decimal", currency = "USD", unit, locale, minimumFractionDigits, maximumFractionDigits, fallback = "-", ...props }, ref) => {
  let text = fallback;
  if (Number.isFinite(value)) {
    const o: Intl.NumberFormatOptions = { minimumFractionDigits, maximumFractionDigits };
    if (format === "currency") { o.style = "currency"; o.currency = currency; }
    else if (format === "percent") o.style = "percent";
    else if (format === "compact") o.notation = "compact";
    else if (format === "unit" && unit) { o.style = "unit"; o.unit = unit; }
    try {
      text = new Intl.NumberFormat(locale, o).format(value);
    } catch {
      text = fallback;
    }
  }
  return <span ref={ref} {...props}>{text}</span>;
});
FormattedNumber.displayName = "FormattedNumber";
