"use client";

import * as React from "react";
import { cn } from "../lib/utils";

function TickIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 12, height: 12 }}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}
function UploadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 26, height: 26 }}>
      <path d="M12 16V5M6.5 10.5L12 5l5.5 5.5" />
      <path d="M4.5 19.5h15" />
    </svg>
  );
}
function FileIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
      <path d="M6 3.5h8L19 8.5v12H6Z" />
      <path d="M14 3.5V9h5" />
    </svg>
  );
}

export interface ValidationRule {
  id: string;
  label: string;
  test: (v: string) => boolean;
}

export interface PrecisionValidatedInputProps extends React.ComponentPropsWithoutRef<"div"> {
  label?: string;
  placeholder?: string;
  rules?: ValidationRule[];
  onValidate?: (ok: boolean) => void;
}

const DEFAULT_RULES: ValidationRule[] = [
  { id: "len", label: "At least 8 characters", test: (v) => v.length >= 8 },
  { id: "num", label: "One number", test: (v) => /\d/.test(v) },
  { id: "sym", label: "One symbol", test: (v) => /[^A-Za-z0-9]/.test(v) },
];

/** Input with a live rule checklist, shake on failed validation and a success state. */
const PrecisionValidatedInput = React.forwardRef<HTMLDivElement, PrecisionValidatedInputProps>(
  ({ label = "Workspace key", placeholder = "e.g. north-2026-ops", rules = DEFAULT_RULES, onValidate, className, ...props }, ref) => {
    const [value, setValue] = React.useState("");
    const [touched, setTouched] = React.useState(false);
    const [shake, setShake] = React.useState(0);
    const passed = rules.map((r) => r.test(value));
    const ok = passed.every(Boolean);
    const submit = () => {
      setTouched(true);
      onValidate?.(ok);
      if (!ok) setShake((s) => s + 1);
    };
    return (
      <div ref={ref} className={cn("mx-auto w-full max-w-[340px] min-w-0 text-left", className)} {...props}>
        <label className="mb-1.5 block text-[12.5px] font-semibold tracking-[0.01em] text-foreground" htmlFor="hin-pvi">
          {label}
        </label>
        <div
          key={shake}
          className={cn(
            "flex items-center gap-1 rounded-[10px] border bg-card p-1 transition-[border-color,box-shadow] duration-200 focus-within:border-primary focus-within:shadow-[0_0_0_3px_hsl(var(--primary)/0.14)]",
            touched ? (ok ? "border-success" : "border-destructive") : "border-border",
            shake > 0 && "animate-[goat-hin-shake_0.45s_cubic-bezier(0.23,1,0.32,1)] motion-reduce:animate-none"
          )}
        >
          <input
            id="hin-pvi"
            className="min-w-0 flex-1 border-0 bg-transparent px-2.5 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground"
            value={value}
            placeholder={placeholder}
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => setValue(e.target.value)}
            onBlur={() => {
              if (value) setTouched(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") submit();
            }}
            aria-invalid={touched && !ok}
            aria-describedby="hin-pvi-rules"
          />
          <button
            type="button"
            onClick={submit}
            aria-label="Validate"
            className={cn(
              "grid min-h-9 min-w-9 place-items-center rounded-md transition-all duration-200 active:scale-[0.94] focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2",
              touched && ok ? "bg-success text-white" : "bg-secondary text-foreground"
            )}
          >
            {touched && ok ? (
              <TickIcon />
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            )}
          </button>
        </div>
        <ul id="hin-pvi-rules" className="m-0 mt-2 grid list-none gap-1 p-0">
          {rules.map((r, i) => (
            <li
              key={r.id}
              className={cn(
                "flex items-center gap-[7px] text-xs transition-colors duration-200",
                passed[i] ? "text-success" : touched ? "text-destructive" : "text-muted-foreground"
              )}
            >
              <span
                className={cn(
                  "grid h-[15px] w-[15px] flex-none place-items-center rounded-full border border-current transition-all duration-200",
                  passed[i] && "border-success bg-success text-white"
                )}
                aria-hidden="true"
              >
                {passed[i] ? <TickIcon /> : null}
              </span>
              {r.label}
            </li>
          ))}
        </ul>
        {touched && !ok && (
          <p className="m-0 mt-2 text-[12.5px] text-destructive" role="alert">
            Keep going - the remaining rules above still need a pass.
          </p>
        )}
        {touched && ok && (
          <p className="m-0 mt-2 text-[12.5px] text-success" role="status">
            Valid. This key is ready to use.
          </p>
        )}
      </div>
    );
  }
);
PrecisionValidatedInput.displayName = "PrecisionValidatedInput";

export interface SegmentedOtpMatrixProps extends Omit<React.ComponentPropsWithoutRef<"div">, "onComplete"> {
  length?: number;
  onComplete?: (code: string) => void;
}

/** Segmented one-time-code matrix with paste-fill, backspace travel and a verified state. */
const SegmentedOtpMatrix = React.forwardRef<HTMLDivElement, SegmentedOtpMatrixProps>(
  ({ length = 6, onComplete, className, ...props }, ref) => {
    const [digits, setDigits] = React.useState<string[]>(() => Array.from({ length }, () => ""));
    const [state, setState] = React.useState<"idle" | "done">("idle");
    const refs = React.useRef<(HTMLInputElement | null)[]>([]);
    const setAt = (i: number, d: string) => {
      setDigits((prev) => {
        const next = [...prev];
        next[i] = d;
        return next;
      });
    };
    const commit = (next: string[]) => {
      if (next.every((d) => d !== "")) {
        setState("done");
        onComplete?.(next.join(""));
        setTimeout(() => {
          setDigits(Array.from({ length }, () => ""));
          setState("idle");
          refs.current[0]?.focus();
        }, 1800);
      }
    };
    const change = (i: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value.replace(/\D/g, "");
      if (!raw) {
        setAt(i, "");
        return;
      }
      setDigits((prev) => {
        const next = [...prev];
        const chars = raw.split("").slice(0, length - i);
        chars.forEach((ch, k) => {
          next[i + k] = ch;
        });
        queueMicrotask(() => {
          refs.current[Math.min(i + chars.length, length - 1)]?.focus();
          commit(next);
        });
        return next;
      });
    };
    const key = (i: number) => (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Backspace" && !digits[i] && i > 0) {
        refs.current[i - 1]?.focus();
        setAt(i - 1, "");
        e.preventDefault();
      }
      if (e.key === "ArrowLeft" && i > 0) {
        refs.current[i - 1]?.focus();
        e.preventDefault();
      }
      if (e.key === "ArrowRight" && i < length - 1) {
        refs.current[i + 1]?.focus();
        e.preventDefault();
      }
    };
    return (
      <div ref={ref} role="group" aria-label="One-time passcode" className={cn("mx-auto w-full max-w-[340px] min-w-0 text-center", className)} {...props}>
        <div className="flex justify-center gap-2">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className={cn(
                "h-[52px] w-11 rounded-[10px] border bg-card text-center text-xl font-semibold caret-primary transition-all duration-300 focus:border-primary focus:shadow-[0_0_0_3px_hsl(var(--primary)/0.14)] focus:outline-none",
                state === "done" ? "-translate-y-1 border-success bg-success text-white" : "border-border text-foreground"
              )}
              value={d}
              inputMode="numeric"
              autoComplete={i === 0 ? "one-time-code" : "off"}
              aria-label={`Digit ${i + 1} of ${length}`}
              maxLength={length}
              onChange={change(i)}
              onKeyDown={key(i)}
              onFocus={(e) => e.target.select()}
              style={{ transitionDelay: state === "done" ? `${i * 45}ms` : "0ms" }}
            />
          ))}
        </div>
        <p className={cn("m-0 mt-2.5 text-xs", state === "done" ? "font-semibold text-success" : "text-muted-foreground")} aria-live="polite">
          {state === "done" ? "Code verified" : `Enter the ${length}-digit code from your authenticator`}
        </p>
      </div>
    );
  }
);
SegmentedOtpMatrix.displayName = "SegmentedOtpMatrix";

export interface KineticFileDropzoneProps extends Omit<React.ComponentPropsWithoutRef<"div">, "onDrop"> {
  hint?: string;
  onFiles?: (names: string[]) => void;
}

interface DFile {
  name: string;
  size: number;
  progress: number;
  done: boolean;
}

/** Dropzone with a marching-ants frame, lift-on-dragover icon and simulated per-file progress. */
const KineticFileDropzone = React.forwardRef<HTMLDivElement, KineticFileDropzoneProps>(
  ({ hint = "Drop images or video", onFiles, className, ...props }, ref) => {
    const [over, setOver] = React.useState(false);
    const [files, setFiles] = React.useState<DFile[]>([]);
    const input = React.useRef<HTMLInputElement | null>(null);
    const rafs = React.useRef<number[]>([]);
    const add = React.useCallback(
      (list: FileList | null) => {
        const incoming: DFile[] =
          list && list.length
            ? Array.from(list)
                .slice(0, 3)
                .map((f) => ({ name: f.name, size: f.size, progress: 0, done: false }))
            : [
                { name: "lakeside-hero.mp4", size: 18_400_000, progress: 0, done: false },
                { name: "cover-still.png", size: 2_100_000, progress: 0, done: false },
              ];
        onFiles?.(incoming.map((f) => f.name));
        setFiles((prev) => [...incoming, ...prev].slice(0, 4));
        incoming.forEach((f) => {
          const step = () => {
            setFiles((prev) =>
              prev.map((p) =>
                p.name === f.name && !p.done ? { ...p, progress: Math.min(1, p.progress + 0.028 + Math.random() * 0.02), done: p.progress + 0.028 >= 1 } : p
              )
            );
            rafs.current.push(requestAnimationFrame(step));
          };
          rafs.current.push(requestAnimationFrame(step));
        });
      },
      [onFiles]
    );
    React.useEffect(
      () => () => {
        rafs.current.forEach(cancelAnimationFrame);
      },
      []
    );
    const drop = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setOver(false);
      add(e.dataTransfer?.files ?? null);
    };
    const fmt = (n: number) => (n > 1_000_000 ? `${(n / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1000))} KB`);
    return (
      <div ref={ref} className={cn("mx-auto w-full max-w-[340px] min-w-0 text-left", className)} {...props}>
        <div
          role="button"
          tabIndex={0}
          aria-label="Upload files"
          className={cn(
            "relative grid min-h-[132px] cursor-pointer place-items-center rounded-[10px] bg-card transition-all duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2",
            over && "scale-[1.01] bg-secondary"
          )}
          onClick={() => input.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              input.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={drop}
        >
          <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            <rect
              x="1.5"
              y="1.5"
              rx="9"
              width="calc(100% - 3px)"
              height="calc(100% - 3px)"
              fill="none"
              stroke={over ? "hsl(var(--primary))" : "hsl(var(--border))"}
              strokeWidth="1.5"
              strokeDasharray="7 6"
              className={cn("animate-[goat-hin-march_22s_linear_infinite] motion-reduce:animate-none", over && "[animation-duration:7s]")}
            />
          </svg>
          <span className="relative grid justify-items-center gap-1 px-4 py-[18px] text-center">
            <span
              className={cn(
                "mb-1 grid h-11 w-11 place-items-center rounded-full transition-all duration-300",
                over ? "-translate-y-[3px] scale-[1.08] bg-primary text-white" : "bg-secondary text-muted-foreground"
              )}
            >
              <UploadIcon />
            </span>
            <b className="text-[13.5px] text-foreground">{over ? "Release to upload" : hint}</b>
            <small className="text-[11.5px] text-muted-foreground">or browse from this device - up to 200 MB each</small>
          </span>
          <input
            ref={input}
            type="file"
            multiple
            hidden
            onChange={(e) => {
              add(e.target.files);
              e.target.value = "";
            }}
          />
        </div>
        {files.length > 0 && (
          <ul className="m-0 mt-2.5 grid list-none gap-1.5 p-0">
            {files.map((f) => (
              <li
                key={f.name}
                className="grid animate-[goat-hin-file-in_0.4s_cubic-bezier(0.23,1,0.32,1)_both] grid-cols-[18px_minmax(0,1fr)_64px_auto] items-center gap-2 rounded-[10px] border border-border bg-card px-2.5 py-2 text-xs text-muted-foreground motion-reduce:animate-none"
              >
                <span className={f.done ? "text-success" : "text-muted-foreground"}>
                  <FileIcon />
                </span>
                <span className="overflow-hidden text-ellipsis whitespace-nowrap font-medium text-foreground">{f.name}</span>
                <span className="h-1 overflow-hidden rounded-sm bg-secondary" aria-hidden="true">
                  <i
                    className={cn("block h-full w-full origin-left rounded-sm", f.done ? "bg-success" : "bg-primary")}
                    style={{ transform: `scaleX(${f.done ? 1 : f.progress})` }}
                  />
                </span>
                <span className={cn("text-right font-mono text-[11px]", f.done && "font-semibold text-success")}>{f.done ? "Done" : fmt(f.size)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
);
KineticFileDropzone.displayName = "KineticFileDropzone";

export { PrecisionValidatedInput, SegmentedOtpMatrix, KineticFileDropzone };
