"use client";

import * as React from "react";
import * as DM from "@radix-ui/react-dropdown-menu";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";
import { Chevron } from "../lib/use-dismiss";
import { menuItemClass, menuSurfaceClass } from "../lib/menu-core";

export interface ChoiceOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  hint?: string;
  disabled?: boolean;
}

interface Base {
  options: readonly ChoiceOption[];
  /** Text on the trigger when nothing is chosen. */
  placeholder?: string;
  /** Accessible name of the trigger. */
  label?: string;
  align?: "start" | "center" | "end";
  className?: string;
  contentClassName?: string;
}
export interface ChoiceMenuSingleProps extends Base {
  multiple?: false;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}
export interface ChoiceMenuMultiProps extends Base {
  multiple: true;
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: string[]) => void;
}
export type ChoiceMenuProps = ChoiceMenuSingleProps | ChoiceMenuMultiProps;

/**
 * A dropdown that picks one option (radio) or several (checkboxes). Covers language, sort order,
 * visibility, status and filter lists.
 */
function ChoiceMenu(props: ChoiceMenuProps) {
  const { options, placeholder = "Select", label, align = "start", className, contentClassName } = props;
  const [inner, setInner] = React.useState<string | readonly string[]>((props.defaultValue as string | readonly string[] | undefined) ?? (props.multiple ? [] : ""));
  const current = (props.value ?? inner) as string | readonly string[];
  const set = (v: string | string[]) => {
    if (props.value === undefined) setInner(v);
    (props.onValueChange as ((v: string | string[]) => void) | undefined)?.(v);
  };
  const chosen = props.multiple ? options.filter((o) => (current as readonly string[]).includes(o.value)) : options.filter((o) => o.value === current);
  const text = chosen.length === 0 ? placeholder : props.multiple && chosen.length > 1 ? `${chosen.length} selected` : chosen[0].label;
  const focus = "data-[highlighted]:bg-muted data-[highlighted]:outline-none";
  return (
    <DM.Root>
      <DM.Trigger
        aria-label={label ? `${label}: ${text}` : undefined}
        className={cn("inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-input bg-background px-3 text-sm text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
      >
        <span className={cn(chosen.length === 0 && "text-muted-foreground")}>{text}</span>
        <Chevron size={14} />
      </DM.Trigger>
      <DM.Portal>
        <DM.Content align={align} sideOffset={6} className={cn(menuSurfaceClass, "z-50 min-w-48", contentClassName)}>
          {props.multiple ? (
            options.map((o) => (
              <DM.CheckboxItem
                key={o.value}
                disabled={o.disabled}
                checked={(current as readonly string[]).includes(o.value)}
                onSelect={(e) => e.preventDefault()}
                onCheckedChange={(on) => set(on ? [...(current as readonly string[]), o.value] : (current as readonly string[]).filter((x) => x !== o.value))}
                className={cn(menuItemClass({}), focus)}
              >
                <Body o={o} checked={(current as readonly string[]).includes(o.value)} />
              </DM.CheckboxItem>
            ))
          ) : (
            <DM.RadioGroup value={current as string} onValueChange={set}>
              {options.map((o) => (
                <DM.RadioItem key={o.value} value={o.value} disabled={o.disabled} className={cn(menuItemClass({}), focus)}>
                  <Body o={o} checked={o.value === current} />
                </DM.RadioItem>
              ))}
            </DM.RadioGroup>
          )}
        </DM.Content>
      </DM.Portal>
    </DM.Root>
  );
}
ChoiceMenu.displayName = "ChoiceMenu";

function Body({ o, checked }: { o: ChoiceOption; checked: boolean }) {
  return (
    <>
      <span className="grid size-4 shrink-0 place-items-center" aria-hidden>{checked ? <CheckIcon className="size-4" /> : o.icon}</span>
      <span className="flex-1">{o.label}</span>
      {o.hint && <span className="text-xs text-muted-foreground">{o.hint}</span>}
    </>
  );
}

export { ChoiceMenu };
