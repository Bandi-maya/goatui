"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { MoonIcon, SparklesIcon, SunIcon, ZapIcon } from "../lib/icons";

export interface Scene {
  id: string;
  label: string;
  detail?: string;
}

export interface SceneButtonGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onActivate" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  scenes?: Scene[];
  activeId?: string;
  onActivate?: (id: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };
const DEFAULT_SCENES: Scene[] = [
  { id: "morning", label: "Morning", detail: "Blinds up, 22°" },
  { id: "movie", label: "Movie", detail: "Lights 20%" },
  { id: "party", label: "Party", detail: "Colour loop" },
  { id: "away", label: "Away", detail: "All off + alarm" },
];

function SceneIcon({ id, className }: { id: string; className?: string }) {
  if (id === "morning") return <SunIcon className={className} />;
  if (id === "movie") return <MoonIcon className={className} />;
  if (id === "party") return <SparklesIcon className={className} />;
  return <ZapIcon className={className} />;
}

const SceneButtonGrid = React.forwardRef<HTMLDivElement, SceneButtonGridProps>(
  ({ scenes = DEFAULT_SCENES, activeId, onActivate, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [active, setActive] = React.useState(activeId ?? scenes[0]?.id);

    return (
      <div
        ref={ref}
        role="radiogroup"
        aria-label="Scenes"
        className={cn("grid w-full max-w-[300px] grid-cols-2 gap-2", className)}
        {...props}
      >
        {scenes.map((scene) => {
          const isActive = scene.id === active;
          return (
            <motion.button
              key={scene.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              whileTap={reduce ? undefined : { scale: 0.95 }}
              onClick={() => {
                setActive(scene.id);
                onActivate?.(scene.id);
              }}
              className={cn(
                "flex flex-col items-start rounded-2xl border p-3 text-left shadow-sm transition-colors",
                isActive ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary/40"
              )}
            >
              <SceneIcon id={scene.id} className={cn("h-4 w-4", isActive ? "text-primary-foreground" : "text-primary")} />
              <span className="mt-2 text-sm font-semibold">{scene.label}</span>
              <span className={cn("text-[10px]", isActive ? "text-primary-foreground/80" : "text-muted-foreground")}>
                {scene.detail}
              </span>
            </motion.button>
          );
        })}
      </div>
    );
  }
);
SceneButtonGrid.displayName = "SceneButtonGrid";

export { SceneButtonGrid };
