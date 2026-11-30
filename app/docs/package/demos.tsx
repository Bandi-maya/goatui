"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Field,
  Input,
  Label,
  Progress,
  Separator,
  Skeleton,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Toaster,
  toast,
} from "@goatui/react";

export function PackageDemos() {
  return (
    <div className="space-y-6">
      <Toaster />
      <div className="flex flex-wrap items-center gap-2">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="gradient">Gradient</Button>
        <Button loading>Saving</Button>
        <Badge>Beta</Badge>
        <Badge variant="secondary">Stable</Badge>
        <Badge variant="outline">v0.1</Badge>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>Form controls from the package.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Field label="Email" htmlFor="pkg-email" description="Used for sign-in only." required>
              <Input id="pkg-email" placeholder="you@example.com" />
            </Field>
            <Field label="Invite code" htmlFor="pkg-code" error="Invalid code">
              <Input id="pkg-code" hasError placeholder="GOAT-0000" />
            </Field>
            <div className="flex items-center justify-between">
              <Label htmlFor="pkg-notify">Notifications</Label>
              <Switch id="pkg-notify" defaultChecked />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="pkg-terms" defaultChecked />
              <Label htmlFor="pkg-terms">Accept the terms</Label>
            </div>
            <Progress value={64} aria-label="Profile completeness" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Feedback</CardTitle>
            <CardDescription>Toasts, tabs, accordion, avatar.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>BM</AvatarFallback>
              </Avatar>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => toast.success("Saved", { description: "Your changes are live." })}
              >
                Show toast
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  toast.promise(new Promise((r) => setTimeout(r, 1200)), {
                    loading: "Uploading",
                    success: "Upload complete",
                    error: "Upload failed",
                  })
                }
              >
                Promise toast
              </Button>
            </div>
            <Separator />
            <Tabs defaultValue="preview">
              <TabsList>
                <TabsTrigger value="preview">Preview</TabsTrigger>
                <TabsTrigger value="code">Code</TabsTrigger>
              </TabsList>
              <TabsContent value="preview" className="text-xs text-muted-foreground">
                Panels switch without a page reload.
              </TabsContent>
              <TabsContent value="code" className="text-xs text-muted-foreground">
                Tabs, TabsList, TabsTrigger, TabsContent.
              </TabsContent>
            </Tabs>
            <Accordion type="single" collapsible>
              <AccordionItem value="tokens">
                <AccordionTrigger>How do themes work?</AccordionTrigger>
                <AccordionContent>
                  Every component reads --goat-* tokens. Switch the site theme and these demos follow.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-12" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
