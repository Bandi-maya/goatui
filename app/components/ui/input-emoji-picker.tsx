"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon } from "@hugeicons/core-free-icons";

const CATS: { name: string; items: [string, string][] }[] = [
  { name: "Smileys", items: [["😀","grinning face"],["😄","grin"],["😁","beaming"],["😂","joy laugh"],["🤣","rolling laughing"],["🙂","slightly smiling"],["😉","winking"],["😊","smiling eyes happy"],["😍","heart eyes love"],["😘","kissing"],["😜","winking tongue"],["🤪","zany"],["🤔","thinking"],["🤨","raised eyebrow"],["😴","sleeping"],["🥳","partying celebrate"],["😎","cool sunglasses"],["🤯","exploding mind"],["😢","crying sad"],["😡","angry mad"]] },
  { name: "Animals", items: [["🐶","dog"],["🐱","cat"],["🐭","mouse"],["🐹","hamster"],["🐰","rabbit bunny"],["🦊","fox"],["🐻","bear"],["🐼","panda"],["🐨","koala"],["🐯","tiger"],["🦁","lion"],["🐮","cow"],["🐷","pig"],["🐸","frog"],["🐵","monkey"],["🐔","chicken"],["🐧","penguin"],["🐦","bird"],["🦄","unicorn"],["🐝","bee"]] },
  { name: "Food", items: [["🍎","apple"],["🍊","tangerine orange"],["🍋","lemon"],["🍉","watermelon"],["🍇","grapes"],["🍓","strawberry"],["🍑","peach"],["🥭","mango"],["🍍","pineapple"],["🥑","avocado"],["🍕","pizza"],["🍔","burger"],["🍟","fries"],["🌮","taco"],["🍜","ramen noodles"],["🍣","sushi"],["🍩","doughnut donut"],["🍪","cookie"],["☕","coffee tea"],["🧋","boba bubble tea"]] },
  { name: "Travel", items: [["🚗","car"],["🚕","taxi"],["🚌","bus"],["🚲","bike bicycle"],["✈️","airplane flight"],["🚀","rocket launch"],["⛵","sailboat"],["🚂","train"],["🏝️","island beach"],["🏔️","mountain snow"],["🏕️","camping tent"],["🗺️","map world"],["🧭","compass"],["🎡","ferris wheel"],["🏰","castle"],["🌋","volcano"]] },
  { name: "Objects", items: [["💡","light bulb idea"],["📚","books"],["🖊️","pen"],["📌","pin"],["🔒","locked lock"],["🔑","key"],["🎁","gift present"],["🎈","balloon"],["🪄","magic wand"],["🧲","magnet"],["🔭","telescope"],["💻","laptop computer"],["📱","phone mobile"],["⌚","watch"],["📷","camera photo"],["🎧","headphones music"]] },
  { name: "Symbols", items: [["❤️","red heart love"],["💙","blue heart"],["💚","green heart"],["⭐","star favorite"],["✨","sparkles new"],["🔥","fire hot"],["⚡","lightning fast"],["🌈","rainbow"],["☀️","sun sunny"],["🌙","moon night"],["❄️","snowflake cold"],["💧","droplet water"],["🎵","music note"],["✅","check mark done"],["🚫","prohibited no"],["♾️","infinity"]] },
];

export default function InputEmojiPicker() {
  const [q, setQ] = React.useState("");
  const [cat, setCat] = React.useState("Smileys");
  const [picked, setPicked] = React.useState<[string, string]>(["😀", "grinning face"]);
  const [recent, setRecent] = React.useState<[string, string][]>([["😀", "grinning face"]]);

  const searching = q.trim().length > 0;
  const shown = searching
    ? CATS.flatMap((c) => c.items).filter(([, n]) => n.toLowerCase().includes(q.trim().toLowerCase()))
    : CATS.find((c) => c.name === cat)!.items;

  const choose = (e: string, n: string) => {
    setPicked([e, n]);
    setRecent((r) => [[e, n] as [string, string], ...r.filter(([x]) => x !== e)].slice(0, 8));
  };

  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-[10px] border border-border bg-card p-4 @xl:p-6">
          <p className="text-sm font-medium break-words">Pick a project icon</p>
          <div className="mt-3 flex items-center gap-3 rounded-lg border border-border bg-background px-3 py-2.5">
            <span aria-hidden className="text-2xl leading-none">{picked[0]}</span>
            <span className="min-w-0 flex-1 truncate text-sm font-medium">{picked[1]}</span>
            <span className="shrink-0 rounded-full bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">Selected</span>
          </div>
          <div className="relative mt-3">
            <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={2} aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search emoji"
              placeholder="Search emoji…"
              autoComplete="off"
              className="min-h-11 w-full rounded-lg border border-input bg-background pr-3 pl-10 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          {!searching && (
            <div role="tablist" aria-label="Emoji categories" className="mt-3 flex flex-wrap gap-1.5">
              {CATS.map((c) => (
                <button
                  key={c.name}
                  role="tab"
                  aria-selected={cat === c.name}
                  onClick={() => setCat(c.name)}
                  className={`flex min-h-11 shrink-0 items-center rounded-full border px-3.5 text-xs font-semibold whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring ${cat === c.name ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-secondary"}`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          )}
          <div role="listbox" aria-label="Emoji" className="mt-3 grid grid-cols-5 gap-1 @xl:grid-cols-6">
            {shown.map(([e, n]) => (
              <button
                key={e}
                type="button"
                role="option"
                aria-selected={picked[0] === e}
                aria-label={n}
                title={n}
                onClick={() => choose(e, n)}
                className={`flex min-h-11 min-w-11 items-center justify-center rounded-lg text-xl outline-none transition-all duration-150 focus-visible:ring-2 focus-visible:ring-ring active:scale-90 motion-reduce:transition-none ${picked[0] === e ? "bg-primary/15 ring-1 ring-primary" : "hover:bg-secondary"}`}
              >
                {e}
              </button>
            ))}
            {shown.length === 0 && (
              <p className="col-span-full py-4 text-center text-xs text-muted-foreground">No emoji match “{q}”.</p>
            )}
          </div>
          {recent.length > 1 && !searching && (
            <div className="mt-3 border-t border-border pt-3">
              <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">Recent</p>
              <div className="mt-1.5 flex gap-1">
                {recent.map(([e, n]) => (
                  <button key={e} type="button" aria-label={`Recent ${n}`} title={n} onClick={() => choose(e, n)} className="flex min-h-11 min-w-11 items-center justify-center rounded-lg text-xl outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring active:scale-90">
                    {e}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
