"use client";

import * as React from "react";

export default function CtaInlineRename() {
  const [name, setName] = React.useState("My workspace");
  const [edit, setEdit] = React.useState(false);
  const [draft, setDraft] = React.useState(name);
  const b = "min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          {edit ? (
            <>
              <label htmlFor="rename" className="block text-xs text-muted-foreground">Name</label>
              <input id="rename" autoFocus value={draft} onChange={(e) => setDraft(e.target.value)} className="mt-1 w-full min-w-0 rounded-lg border border-border bg-background px-2 py-1.5 text-xs" />
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" onClick={() => { setName(draft.trim() || name); setEdit(false); }} className={`${b} border-transparent bg-primary text-primary-foreground`}>Save</button>
                <button type="button" onClick={() => { setDraft(name); setEdit(false); }} className={b}>Cancel</button>
              </div>
            </>
          ) : (
            <>
              <p className="text-sm font-medium break-words">{name}</p>
              <button type="button" onClick={() => { setDraft(name); setEdit(true); }} className={`mt-2 ${b}`}>Rename</button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
