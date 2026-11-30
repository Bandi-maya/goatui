"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { HalfStarInput } from "./half-star-input";

export interface PhotoReviewValue { rating: number; text: string; photos: File[] }
export interface PhotoReviewFormProps extends Omit<React.HTMLAttributes<HTMLFormElement>, "onSubmit"> {
  /** Most photos allowed. */
  maxPhotos?: number;
  /** Smallest review length. */
  minLength?: number;
  onSubmitReview?: (value: PhotoReviewValue) => void;
}

interface Pick { id: number; file: File; url: string }
let seq = 0;

/** A review form with a half star rating, text and up to a few photos. Previews are made in the browser, each has a remove button, and the form checks the rating and length before sending. */
const PhotoReviewForm = React.forwardRef<HTMLFormElement, PhotoReviewFormProps>(({ maxPhotos = 4, minLength = 10, onSubmitReview, className, ...props }, ref) => {
  const [rating, setRating] = React.useState(0);
  const [text, setText] = React.useState("");
  const [picks, setPicks] = React.useState<Pick[]>([]);
  const [error, setError] = React.useState("");
  const id = React.useId();
  const fileRef = React.useRef<HTMLInputElement>(null);
  const make = (f: File) => ({ id: ++seq, file: f, url: typeof URL.createObjectURL === "function" ? URL.createObjectURL(f) : "" });
  const kill = (p: Pick) => { if (p.url && typeof URL.revokeObjectURL === "function") URL.revokeObjectURL(p.url); };
  const live = React.useRef<Pick[]>([]);
  live.current = picks;
  React.useEffect(() => () => live.current.forEach(kill), []);
  const add = (list: FileList | null) => {
    if (!list) return;
    const room = maxPhotos - picks.length;
    const fresh = Array.from(list).filter((f) => f.type.startsWith("image/")).slice(0, Math.max(room, 0)).map(make);
    setPicks([...picks, ...fresh]);
    if (fileRef.current) fileRef.current.value = "";
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating) return setError("Choose a rating.");
    if (text.trim().length < minLength) return setError("Write at least " + minLength + " characters.");
    setError("");
    onSubmitReview?.({ rating, text: text.trim(), photos: picks.map((p) => p.file) });
  };
  return (
    <form ref={ref} noValidate onSubmit={submit} className={cn("flex w-[30rem] max-w-full flex-col gap-4 rounded-2xl border border-border bg-card p-4", className)} {...props}>
      <div><p className="m-0 mb-1 text-sm font-medium text-foreground">Your rating</p><HalfStarInput value={rating} onValueChange={setRating} /></div>
      <div><label htmlFor={id} className="text-sm font-medium text-foreground">Your review</label>
        <textarea id={id} value={text} onChange={(e) => setText(e.target.value)} rows={4} aria-invalid={!!error || undefined} className="mt-1 block w-full min-w-0 resize-y rounded-2xl border border-border bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" placeholder="What did you like or dislike?" /></div>
      <div>
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {picks.map((p) => (
            <li key={p.id} className="relative h-16 w-16 overflow-hidden rounded-2xl border border-border bg-muted">
              {p.url ? <img src={p.url} alt={p.file.name} className="h-full w-full object-cover" /> : <span className="flex h-full items-center justify-center break-all p-1 text-[10px] text-muted-foreground">{p.file.name}</span>}
              <button type="button" aria-label={"Remove " + p.file.name} onClick={() => { kill(p); setPicks(picks.filter((x) => x.id !== p.id)); }} className="absolute right-0.5 top-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden><path d="M2 2l6 6M8 2l-6 6" /></svg></button>
            </li>
          ))}
          {picks.length < maxPhotos && <li className="list-none"><button type="button" onClick={() => fileRef.current?.click()} className="inline-flex h-16 min-w-20 items-center justify-center rounded-2xl border border-dashed px-2 border-border text-xs text-muted-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted">Add photo</button></li>}
        </ul>
        <input ref={fileRef} type="file" accept="image/*" multiple className="sr-only" tabIndex={-1} aria-label="Add photos" onChange={(e) => add(e.target.files)} />
        <p className="m-0 mt-1 text-xs text-muted-foreground">{picks.length} of {maxPhotos} photos</p>
      </div>
      {error && <p role="alert" className="m-0 text-sm text-red-500">{error}</p>}
      <button type="submit" className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Post review</button>
    </form>
  );
});
PhotoReviewForm.displayName = "PhotoReviewForm";
export { PhotoReviewForm };
