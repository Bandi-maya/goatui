"use client";

import * as React from "react";
import { Alert, Button, CallToAction, CountBadge, FaqList, NewsletterForm, StatusBadge, UserAvatar } from "@goatui/react";

/** Demos keyed by docs slug: Alerts, Badges & Avatars, Calls to action, FAQs. */
export const GALLERY_DEMOS_B: Record<string, () => React.ReactElement> = {
  alert: () => (
    <div className="grid max-w-md gap-3">
      <Alert variant="info" title="Update available">Version 0.2 adds new components.</Alert>
      <Alert variant="success" title="Saved" dismissible>Your changes are live.</Alert>
      <Alert variant="warning" title="Storage almost full" action={<Button size="sm" variant="outline">Upgrade</Button>}>92% of your plan used.</Alert>
      <Alert variant="destructive" title="Payment failed">Update your card to continue.</Alert>
    </div>
  ),
  "status-badge": () => (
    <div className="flex flex-wrap gap-2">
      <StatusBadge status="success" pulse>Live</StatusBadge>
      <StatusBadge status="warning">Paused</StatusBadge>
      <StatusBadge status="danger">Failed</StatusBadge>
      <StatusBadge status="info">Queued</StatusBadge>
      <StatusBadge>Draft</StatusBadge>
    </div>
  ),
  "count-badge": () => (
    <div className="flex items-center gap-5">
      <CountBadge count={3} tone="primary" />
      <CountBadge count={120} />
      <CountBadge count={1} dot />
    </div>
  ),
  "user-avatar": () => (
    <div className="flex items-center gap-4">
      <UserAvatar name="Asha Rao" status="online" size="lg" />
      <UserAvatar name="Sam Lee" status="away" />
      <UserAvatar name="Kim Park" status="busy" size="sm" />
      <UserAvatar name="Zed" status="offline" />
    </div>
  ),
  "call-to-action": () => (
    <div className="grid gap-4">
      <CallToAction tone="primary" align="split" eyebrow="Open source" title="Ship faster with GoatUI" description="Copy, theme and go." actions={<Button variant="secondary">Get started</Button>} />
      <CallToAction title="Questions?" description="Talk to us." actions={<Button variant="outline">Contact</Button>} />
    </div>
  ),
  "newsletter-form": () => <NewsletterForm onSubmit={() => new Promise((r) => setTimeout(r, 600))} />,
  "faq-list": () => (
    <div className="max-w-md">
      <FaqList searchable defaultOpen={["refund"]} items={[
        { id: "refund", question: "How do refunds work?", answer: "Within 30 days, no questions asked." },
        { id: "free", question: "Is there a free plan?", answer: "Yes, forever, for personal projects." },
        { id: "team", question: "Can I invite my team?", answer: "Yes, unlimited seats on Pro." },
      ]} />
    </div>
  ),
};
