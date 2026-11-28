"use client";

import * as React from "react";

const TIERS = [["Hobby", 1, "$0"], ["Pro", 10, "$18"], ["Team", 50, "$48"]] as const;

export default function PricingSliderTiers() {
  const [users, setUsers] = React.useState(5);
  const tier = users <= 1 ? TIERS[0] : users <= 10 ? TIERS[1] : TIERS[2];
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-6">
          <label htmlFor="ps-users" className="flex items-baseline justify-between gap-2 text-sm"><span className="text-muted-foreground">Team size</span><span className="text-lg font-semibold tabular-nums">{users}</span></label>
          <input id="ps-users" type="range" min={1} max={50} value={users} onChange={(e) => setUsers(Number(e.target.value))} className="mt-2 h-11 w-full cursor-pointer accent-[hsl(var(--primary))]" />
          <div key={tier[0]} className="mt-3 flex items-baseline justify-between gap-3 border-t border-border pt-3 [animation:gu-t_200ms_cubic-bezier(0.23,1,0.32,1)] motion-reduce:animate-none">
            <span className="text-sm font-medium">{tier[0]} plan</span>
            <span className="text-2xl font-semibold tabular-nums">{tier[2]}<span className="text-xs font-normal text-muted-foreground">/mo</span></span>
          </div>
        </div>
      </div>
      <style>{`@keyframes gu-t{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
