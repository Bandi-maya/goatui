"use client";

import * as React from "react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import {
  Badge,
  Button,
  Field,
  Input,
  Label,
  Progress,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
} from "@goatui/react";

const BUTTON_VARIANTS = ["default", "secondary", "outline", "ghost", "link", "destructive", "gradient", "glass"] as const;
const BUTTON_SIZES = ["default", "sm", "lg", "icon"] as const;
const BADGE_VARIANTS = ["default", "secondary", "destructive", "outline"] as const;

type ComponentKey = "button" | "badge" | "input" | "progress";

export default function PackagePlaygroundPage() {
  const [component, setComponent] = React.useState<ComponentKey>("button");
  const [buttonVariant, setButtonVariant] = React.useState<(typeof BUTTON_VARIANTS)[number]>("default");
  const [buttonSize, setButtonSize] = React.useState<(typeof BUTTON_SIZES)[number]>("default");
  const [loading, setLoading] = React.useState(false);
  const [badgeVariant, setBadgeVariant] = React.useState<(typeof BADGE_VARIANTS)[number]>("default");
  const [hasError, setHasError] = React.useState(false);
  const [progress, setProgress] = React.useState(64);

  return (
    <Layout>
      <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 sm:py-16">
        <PageHero
          eyebrow="Package"
          title="Playground"
          lead="Flip the props and watch the package component update. Everything here renders from @goatui/react."
        />
        <div className="mt-10 grid gap-6 text-left lg:grid-cols-[16rem_1fr]">
          <div className="space-y-4">
            <Field label="Component" htmlFor="pg-component">
              <Select value={component} onValueChange={(v) => setComponent(v as ComponentKey)}>
                <SelectTrigger id="pg-component">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="button">Button</SelectItem>
                  <SelectItem value="badge">Badge</SelectItem>
                  <SelectItem value="input">Input</SelectItem>
                  <SelectItem value="progress">Progress</SelectItem>
                </SelectContent>
              </Select>
            </Field>

            {component === "button" && (
              <>
                <Field label="Variant" htmlFor="pg-variant">
                  <Select value={buttonVariant} onValueChange={(v) => setButtonVariant(v as (typeof BUTTON_VARIANTS)[number])}>
                    <SelectTrigger id="pg-variant">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {BUTTON_VARIANTS.map((v) => (
                        <SelectItem key={v} value={v}>
                          {v}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Size" htmlFor="pg-size">
                  <Select value={buttonSize} onValueChange={(v) => setButtonSize(v as (typeof BUTTON_SIZES)[number])}>
                    <SelectTrigger id="pg-size">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {BUTTON_SIZES.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <div className="flex items-center justify-between">
                  <Label htmlFor="pg-loading">loading</Label>
                  <Switch id="pg-loading" checked={loading} onCheckedChange={setLoading} />
                </div>
              </>
            )}

            {component === "badge" && (
              <Field label="Variant" htmlFor="pg-badge-variant">
                <Select value={badgeVariant} onValueChange={(v) => setBadgeVariant(v as (typeof BADGE_VARIANTS)[number])}>
                  <SelectTrigger id="pg-badge-variant">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {BADGE_VARIANTS.map((v) => (
                      <SelectItem key={v} value={v}>
                        {v}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            )}

            {component === "input" && (
              <div className="flex items-center justify-between">
                <Label htmlFor="pg-error">hasError</Label>
                <Switch id="pg-error" checked={hasError} onCheckedChange={setHasError} />
              </div>
            )}

            {component === "progress" && (
              <Field label={`value: ${progress}`} htmlFor="pg-progress">
                <input
                  id="pg-progress"
                  type="range"
                  min={0}
                  max={100}
                  value={progress}
                  onChange={(e) => setProgress(Number(e.target.value))}
                  className="w-full accent-[hsl(var(--goat-primary))]"
                />
              </Field>
            )}
          </div>

          <div className="grid min-h-64 place-items-center rounded-xl border border-border bg-secondary/40 p-8">
            {component === "button" && (
              <Button variant={buttonVariant} size={buttonSize} loading={loading}>
                {buttonSize === "icon" ? "+" : "Deploy"}
              </Button>
            )}
            {component === "badge" && <Badge variant={badgeVariant}>Status</Badge>}
            {component === "input" && <Input className="max-w-xs" hasError={hasError} placeholder="Type here" />}
            {component === "progress" && <Progress className="w-full max-w-md" value={progress} aria-label="Progress" />}
          </div>
        </div>
      </div>
    </Layout>
  );
}
