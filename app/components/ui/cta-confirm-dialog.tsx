"use client";

import * as React from "react";

export default function CtaConfirmDialog() {
  const ref = React.useRef<HTMLDialogElement>(null);
  const [done, setDone] = React.useState(false);
  const b = "min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <button type="button" onClick={() => ref.current?.showModal()} className={b}>{done ? "Cancelled" : "Cancel plan"}</button>
          <dialog ref={ref} className="m-auto w-max max-w-[calc(100vw-2rem)] rounded-md border border-border bg-background p-4 text-foreground backdrop:bg-foreground/30">
            <p className="text-sm font-medium break-words">Cancel your plan?</p>
            <p className="mt-1 text-xs text-muted-foreground break-words">You keep access until Dec 12.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={() => { setDone(true); ref.current?.close(); }} className={`${b} border-transparent bg-primary text-primary-foreground`}>Yes, cancel</button>
              <button type="button" onClick={() => ref.current?.close()} className={b}>Keep plan</button>
            </div>
          </dialog>
        </div>
      </div>
    </section>
  );
}
