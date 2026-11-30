"use client";

import * as React from "react";
import {
  OrbitLoader, BlobMorphLoader, SonarLoader, CubeFlipLoader, EqualizerLoader, ChaseDotsLoader,
  SlideBarLoader, CountUpLoader, CradleLoader, GridWaveLoader, TypingLoader, StackLoader,
  LiquidFillLoader, InfinityLoader, SunburstLoader, HeartbeatLoader, CoinLoader, HourglassLoader,
  ConveyorLoader, SignalLoader, BounceBallLoader, SpiralLoader,
  SkeletonCard, SkeletonList, SkeletonArticle, SkeletonProfile, SkeletonChart, SkeletonMediaPlayer,
  SkeletonDashboard, LoadingButton,
  StepRailProgress, DialProgress, WaveMeter, MilestoneRail, TransferList,
  FlipTag, RemovableTags, ReorderableTags, TagInputHx as TagInput, FilterChips, SegmentedTags, HashTagCloud, PriorityTag,
  OdometerBadge, BellCountBadge, LiquidFillBadge, HoloBadge, PeelCornerBadge, TearOffTicket, CountdownRingBadge, DeltaTrendBadge, StreakFlameBadge, VerifiedSealBadge,
  RadialProgress, NeedleGauge, ProgressList,
  ClassRosterRow, AttendanceGrid, GradebookCell, AssignmentCard, TimetableBlock, ReportCardSummary, MeetingSlotPicker, StudentProgressTimeline, CurriculumUnitCard, BoardAnnouncementItem, ExamScheduleRow, LeaveRequestCard, type AttendanceMark,
  ContentCalendarCell, DraftStatusPipeline, PostComposer, ScheduledPostRow, AudienceInsightTile, ThumbnailPicker, PostRevenueRow, FollowerGrowthCard, CommentModerationRow, SponsorshipDealCard, IdeaBacklogCard, PublishingChecklist,
  MetricPickerChips, DateCompareToggle, ReportSectionCard, SavedReportRow, ScheduledReportCard, FunnelDropoffRow, RetentionCellGrid, GoalProgressTile, TimelineAnnotationMarker, SegmentRuleRow, ExportFormatMenu, ShareReportLinkCard, type CompareMode, type ShareAccess,
  PresenceAvatarStack, ViewerStrip, LiveCursorTag, FieldTypingIndicator, EditLockBanner, ConflictDiffCard, GroupedEditFeedRow, ResolveCommentRow, VersionRestoreCard, SharePermissionRow, FollowUserButton, SyncStatusPill, type ConflictChoice, type SharePermission,
  ReturnReasonPicker, ReturnMethodChooser, RefundTimelineStepper, ExchangeSizeRow, ReturnLabelCard, DropoffLocationRow, ReturnStatusBanner, RefundMethodChooser, ItemConditionChecklist, PickupSlotChips, TrackingMiniCard, ReturnWindowChip, type RefundMethod,
  CampaignSummaryCard, FunnelStepBar, UtmSourceRow, AbTestResultCard, AudienceChipList, EmailPerformanceStrip, AdSpendPacingMeter, ConversionGoalCard, HeatScaleLegend, CohortRetentionGrid, AttributionPathRow, ReportScheduleCard,
  ContactCard, DealPipelineCard, LeadScoreBadge, ActivityFeedRow, CallLogRow, QuoteLineRow, EmailSequenceStep, TerritoryList, AccountHealthMeter,
  SwipeMailRow, EmailThreadStack, AttachmentComposeBox, TypingBubble, ReadReceiptRow, VoiceMessageBubble, MailFilterTabs, SnoozeTimeMenu,
  SmallMultiplesGrid, BulletChart, WaterfallChart, SankeyLite, RadarChart, TreemapChart, CandlestickChart, CalendarHeatStrip,
  StatusCallout, AlertBanner, CountdownUndoSnackbar, AnnouncementBar, NotificationDigestList, ConnectionBanner, AlertSummaryStrip, type AlertTone,
  RichTextToolbarHx as RichTextToolbar, MarkdownToolbar, CommentComposer, UserSuggestionList, SlashCommandInput, EmojiReactionBar, LinkPreviewInput, EditorStatusBar, ReplyContextBar,
  RangeCompareStat, StatusList, NotificationIconRow, TiltMedal,
} from "@goatui/react";
import { Bell, Mail, MessageSquare } from "lucide-react";

const stage = "flex w-full min-h-24 items-center justify-center";

function LoadingButtonDemo() {
  const [loading, setLoading] = React.useState(false);
  React.useEffect(() => {
    if (!loading) return;
    const id = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(id);
  }, [loading]);
  return (
    <div className={stage}>
      <LoadingButton loading={loading} onClick={() => setLoading(true)}>
        Save changes
      </LoadingButton>
    </div>
  );
}

export const LOADER_DEMOS: Record<string, () => React.ReactElement> = {
  "orbit-loader": () => <div className={stage}><OrbitLoader /></div>,
  "blob-morph-loader": () => <div className={stage}><BlobMorphLoader /></div>,
  "sonar-loader": () => <div className={stage}><SonarLoader /></div>,
  "cube-flip-loader": () => <div className={stage}><CubeFlipLoader /></div>,
  "equalizer-loader": () => <div className={stage}><EqualizerLoader /></div>,
  "chase-dots-loader": () => <div className={stage}><ChaseDotsLoader /></div>,
  "skeleton-card": () => <div className={stage}><SkeletonCard /></div>,
  "skeleton-list": () => <div className={stage}><SkeletonList /></div>,
  "skeleton-article": () => <div className={stage}><SkeletonArticle /></div>,
  "skeleton-profile": () => <div className={stage}><SkeletonProfile /></div>,
  "skeleton-chart": () => <div className={stage}><SkeletonChart /></div>,
  "skeleton-media-player": () => <div className={stage}><SkeletonMediaPlayer /></div>,
  "slide-bar-loader": () => <div className={stage}><SlideBarLoader /></div>,
  "count-up-loader": () => <div className={stage}><CountUpLoader /></div>,
  "loading-button": () => <LoadingButtonDemo />,
  "cradle-loader": () => <div className={stage}><CradleLoader /></div>,
  "grid-wave-loader": () => <div className={stage}><GridWaveLoader /></div>,
  "typing-loader": () => <div className={stage}><TypingLoader /></div>,
  "stack-loader": () => <div className={stage}><StackLoader /></div>,
  "liquid-fill-loader": () => <div className={stage}><LiquidFillLoader /></div>,
  "infinity-loader": () => <div className={stage}><InfinityLoader /></div>,
  "sunburst-loader": () => <div className={stage}><SunburstLoader /></div>,
  "heartbeat-loader": () => <div className={stage}><HeartbeatLoader /></div>,
  "coin-loader": () => <div className={stage}><CoinLoader /></div>,
  "hourglass-loader": () => <div className={stage}><HourglassLoader /></div>,
  "conveyor-loader": () => <div className={stage}><ConveyorLoader /></div>,
  "signal-loader": () => <div className={stage}><SignalLoader /></div>,
  "bounce-ball-loader": () => <div className={stage}><BounceBallLoader /></div>,
  "skeleton-dashboard": () => <div className={stage}><SkeletonDashboard /></div>,
  "spiral-loader": () => <div className={stage}><SpiralLoader /></div>,
};

export const PROGRESS_DEMOS: Record<string, () => React.ReactElement> = {
  "step-rail-progress": () => <StepRailDemo />,
  "dial-progress": () => <DialDemo />,
  "wave-meter": () => <WaveMeter value={64} caption="Rainwater cistern" unit="tank level" />,
  "milestone-rail": () => <MilestoneDemo />,
  "transfer-list": () => <TransferDemo />,
};

function StepRailDemo() {
  const [step, setStep] = React.useState(2);
  return <div className={stage}><StepRailProgress steps={["Details", "Shipping", "Payment", "Review", "Done"]} step={step} onStepChange={setStep} title="Order ORD-2291" caption="Click any step to jump the rail" /></div>;
}
function DialDemo() {
  const [v, setV] = React.useState(72);
  return <div className={stage}><DialProgress value={v} caption="of 100 uploads" presets={[25, 50, 75, 100]} onValueChange={setV} /></div>;
}
function MilestoneDemo() {
  const [r, setR] = React.useState(2);
  return <div className={stage}><MilestoneRail milestones={[{ label: "Ordered", date: "Nov 18" }, { label: "Packed", date: "Nov 20" }, { label: "Shipped", date: "Nov 22" }, { label: "Delivered", date: "Nov 25" }]} reached={r} onAdvance={setR} title="Package 8842-11" doneLabel="Delivered" caption="Arriving Tuesday" /></div>;
}
const DEMO_LANES = [
  { file: "goat-icons-v2.zip", size: "18.2 MB", pct: 100, state: "done" as const },
  { file: "brand-film-4k.mp4", size: "812 MB", pct: 61, state: "run" as const },
  { file: "invoice-batch.pdf", size: "2.4 MB", pct: 34, state: "pause" as const },
];
function TransferDemo() {
  const [lanes, setLanes] = React.useState(DEMO_LANES);
  return (
    <div className={stage}>
      <TransferList
        items={lanes}
        onStateChange={(file, next) => setLanes((ls) => ls.map((l) => (l.file === file ? { ...l, state: next } : l)))}
      />
    </div>
  );
}

const DEMO_STACK = ["React", "TypeScript", "Motion", "Accessibility", "Design tokens", "Next.js", "CSS"];
function RemovableDemo() {
  const [tags, setTags] = React.useState(DEMO_STACK.slice(0, 5));
  return <div className={stage}><RemovableTags tags={tags} pool={DEMO_STACK} onTagsChange={setTags} label="Skills" /></div>;
}
function ReorderDemo() {
  const [items, setItems] = React.useState(["Discovery", "Prototype", "Review", "Handoff", "Launch"]);
  return <div className={stage}><ReorderableTags items={items} onReorder={setItems} label="Pipeline stages. Drag, or press Alt with arrow keys, to reorder." /></div>;
}
function TagInputDemo() {
  const [tags, setTags] = React.useState(["Figma"]);
  return <div className={stage}><TagInput options={["Figma", "Framer", "Storybook", "Tailwind", "Vitest", "Playwright", "Radix", "Zod"]} tags={tags} onTagsChange={setTags} placeholder="Add a tool" /></div>;
}
function ChipsDemo() {
  const [sel, setSel] = React.useState(["Design", "Motion"]);
  return <div className={stage}><FilterChips options={["Design", "Code", "Motion", "Research", "Writing", "Ops"]} selected={sel} onSelectedChange={setSel} label="Topics" /></div>;
}
function SegmentedDemo() {
  const [v, setV] = React.useState(1);
  return <div className={stage}><SegmentedTags options={[{ label: "Day", value: 128 }, { label: "Week", value: 904 }, { label: "Month", value: 3812 }, { label: "Year", value: 41270 }]} value={v} onValueChange={setV} label="Range" unit="visits" /></div>;
}
function PriorityDemo() {
  const [p, setP] = React.useState(1);
  return <div className={stage}><PriorityTag value={p} onValueChange={setP} /></div>;
}

export const TAGS_DEMOS: Record<string, () => React.ReactElement> = {
  "flip-tag": () => <div className={stage}><FlipTag front="v2.4.0" frontMeta="stable" back="Shipped 3d ago" backMeta="+41 −9" /></div>,
  "removable-tags": () => <RemovableDemo />,
  "reorderable-tags": () => <ReorderDemo />,
  "tag-input": () => <TagInputDemo />,
  "filter-chips": () => <ChipsDemo />,
  "segmented-tags": () => <SegmentedDemo />,
  "hash-tag-cloud": () => <div className={stage}><HashTagCloud tags={[["design", 1240], ["motion", 862], ["react", 3410], ["a11y", 428], ["css", 1975], ["type", 301], ["systems", 659], ["tokens", 187]].map(([label, count]) => ({ label: label as string, count: count as number }))} /></div>,
  "priority-tag": () => <PriorityDemo />,
};

const btn = "h-8 appearance-none rounded-md border border-border bg-card px-3 text-xs font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function OdometerDemo() {
  const [n, setN] = React.useState(128);
  return (
    <div className={stage + " flex-col gap-3"}>
      <OdometerBadge value={n} caption="Unread" />
      <div className="flex gap-2">
        <button type="button" className={btn} onClick={() => setN((v) => Math.max(0, v - 7))}>Read 7</button>
        <button type="button" className={btn} onClick={() => setN((v) => v + 19)}>Receive 19</button>
      </div>
    </div>
  );
}

function BellDemo() {
  const [n, setN] = React.useState(2);
  return (
    <div className={stage + " flex-col gap-3"}>
      <BellCountBadge count={n} />
      <div className="flex gap-2">
        <button type="button" className={btn} onClick={() => setN((v) => v + 1)}>Simulate alert</button>
        <button type="button" className={btn} disabled={n === 0} onClick={() => setN(0)}>Mark read</button>
      </div>
    </div>
  );
}

function LiquidBadgeDemo() {
  const [v, setV] = React.useState(64);
  return <div className={stage + " flex-col gap-2"}><LiquidFillBadge value={v} onValueChange={setV} label="Storage used" /><p className="text-xs text-muted-foreground">Click or use arrow keys</p></div>;
}

function TicketDemo() {
  const [t, setT] = React.useState(false);
  return <div className={stage}><TearOffTicket title="Opening night" detail="Row C, Seat 14" stubNumber="0482" torn={t} onTornChange={setT} /></div>;
}

function CountdownDemo() {
  const [left, setLeft] = React.useState(45);
  const [run, setRun] = React.useState(false);
  React.useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setLeft((l) => { if (l <= 1) { setRun(false); return 0; } return l - 1; }), 1000);
    return () => clearInterval(id);
  }, [run]);
  return (
    <div className={stage + " flex-col gap-3"}>
      <CountdownRingBadge total={45} remaining={left} />
      <div className="flex gap-2">
        <button type="button" className={btn} onClick={() => { if (left === 0) setLeft(45); setRun((r) => !r); }}>{run ? "Pause" : left === 0 ? "Restart" : "Start"}</button>
        <button type="button" className={btn} onClick={() => { setRun(false); setLeft(45); }}>Reset</button>
      </div>
    </div>
  );
}

const DELTAS = [12.4, -3.8, 28.1, -0.6, 7.9];
function DeltaDemo() {
  const [i, setI] = React.useState(0);
  return (
    <div className={stage + " flex-col gap-3"}>
      <DeltaTrendBadge value={DELTAS[i]} />
      <button type="button" className={btn} onClick={() => setI((v) => (v + 1) % DELTAS.length)}>Next period</button>
    </div>
  );
}

function StreakDemo() {
  const [n, setN] = React.useState(6);
  return (
    <div className={stage + " flex-col gap-3"}>
      <StreakFlameBadge count={n} />
      <button type="button" className={btn} onClick={() => setN((v) => v + 1)}>Check in</button>
    </div>
  );
}

export const BADGES_DEMOS: Record<string, () => React.ReactElement> = {
  "odometer-badge": () => <OdometerDemo />,
  "bell-count-badge": () => <BellDemo />,
  "liquid-fill-badge": () => <LiquidBadgeDemo />,
  "holo-badge": () => <div className={stage}><HoloBadge>Founding member</HoloBadge></div>,
  "peel-corner-badge": () => <div className={stage}><PeelCornerBadge eyebrow="STUDIO" price="$24" period="/mo" note="Unlimited projects" reveal="-40%" /></div>,
  "tear-off-ticket": () => <TicketDemo />,
  "countdown-ring-badge": () => <CountdownDemo />,
  "delta-trend-badge": () => <DeltaDemo />,
  "streak-flame-badge": () => <StreakDemo />,
  "verified-seal-badge": () => <div className={stage}><VerifiedSealBadge /></div>,
};

function GaugeDemo() {
  const seq = [68, 24, 88, 47];
  const [i, setI] = React.useState(0);
  return (
    <div className={stage + " flex-col gap-3"}>
      <NeedleGauge value={seq[i]} label="Performance score" />
      <button type="button" className={btn} onClick={() => setI((v) => (v + 1) % seq.length)}>Re-run audit</button>
    </div>
  );
}

function RadialDemo() {
  const seq = [76, 32, 100, 54];
  const [i, setI] = React.useState(0);
  return (
    <div className={stage + " flex-col gap-3"}>
      <RadialProgress value={seq[i]} label="Storage used" />
      <button type="button" className={btn} onClick={() => setI((v) => (v + 1) % seq.length)}>Change usage</button>
    </div>
  );
}

export const CHARTS_DEMOS: Record<string, () => React.ReactElement> = {
  "radial-progress": () => <RadialDemo />,
  "needle-gauge": () => <GaugeDemo />,
  "progress-list": () => <div className={stage}><ProgressList items={[{ label: "Design system", value: 92, tone: "success" }, { label: "Docs site", value: 74 }, { label: "Charts family", value: 55, tone: "warning" }, { label: "Templates", value: 31, tone: "destructive" }]} /></div>,
};

const RANGES = [
  { key: "7d", label: "7d", now: 18420, then: 15960 },
  { key: "30d", label: "30d", now: 71890, then: 79240 },
  { key: "90d", label: "90d", now: 214300, then: 188700 },
];

function CompareDemo() {
  const [r, setR] = React.useState("7d");
  return <div className={stage}><RangeCompareStat label="Sessions" ranges={RANGES} range={r} onRangeChange={setR} /></div>;
}

function IconRowDemo() {
  const [c, setC] = React.useState({ bell: 3, mail: 12, chat: 1 });
  const items = [
    { key: "bell", label: "Notifications", icon: <Bell size={20} strokeWidth={1.75} />, count: c.bell },
    { key: "mail", label: "Mail", icon: <Mail size={20} strokeWidth={1.75} />, count: c.mail },
    { key: "chat", label: "Chat", icon: <MessageSquare size={20} strokeWidth={1.75} />, count: c.chat },
  ];
  return <div className={stage}><NotificationIconRow items={items} onItemClick={(k) => setC((v) => ({ ...v, [k]: (v as Record<string, number>)[k] > 0 ? 0 : 5 }))} /></div>;
}

export const DATA_DEMOS: Record<string, () => React.ReactElement> = {
  "range-compare-stat": () => <CompareDemo />,
  "status-list": () => <div className={stage}><StatusList title="System status" note="checked just now" items={[{ name: "API", status: "operational", detail: "99.99%" }, { name: "Dashboard", status: "operational", detail: "99.97%" }, { name: "Webhooks", status: "degraded", detail: "delays ~4m" }, { name: "Exports", status: "outage", detail: "investigating" }]} /></div>,
  "notification-icon-row": () => <IconRowDemo />,
  "tilt-medal": () => <div className={stage}><TiltMedal title="Top contributor" subtitle="Q4 2026" /></div>,
};

const PEOPLE = [
  { id: "1", name: "Sara Lindqvist", handle: "sara.l", role: "Research" },
  { id: "2", name: "Marcus Webb", handle: "mwebb", role: "Design" },
  { id: "3", name: "Priya Nair", handle: "priya", role: "Engineering" },
  { id: "4", name: "Sam Okafor", handle: "samo", role: "Product" },
];

function RichDemo() {
  const [a, setA] = React.useState<string[]>(["bold"]);
  return <div className={stage}><RichTextToolbar active={a} onToggle={(k) => setA((v) => (v.includes(k) ? v.filter((x) => x !== k) : [...v, k]))} /></div>;
}
function MdDemo() {
  const [v, setV] = React.useState("Ship the **editor** family.\nSelect text, then press a button.");
  return <div className={stage}><MarkdownToolbar value={v} onValueChange={setV} rows={4} /></div>;
}
function ComposerDemo() {
  const [v, setV] = React.useState("");
  const [posted, setPosted] = React.useState<string | null>(null);
  return (
    <div className={stage + " flex-col gap-2"}>
      <CommentComposer value={v} onValueChange={setV} onSubmit={(t) => { setPosted(t); setV(""); }} />
      {posted && <p className="text-xs text-muted-foreground">Posted: {posted}</p>}
    </div>
  );
}
function SuggestDemo() {
  const [q, setQ] = React.useState("sa");
  return (
    <div className={stage + " flex-col gap-2"}>
      <input aria-label="Filter people" value={q} onChange={(e) => setQ(e.target.value)} className="h-9 w-64 rounded-lg border border-border bg-card px-3 text-sm" />
      <UserSuggestionList users={PEOPLE} query={q} />
    </div>
  );
}
function SlashDemo() {
  const [v, setV] = React.useState("/");
  const [last, setLast] = React.useState<string | null>(null);
  return (
    <div className={stage + " min-h-48 flex-col items-center justify-start gap-2"}>
      <SlashCommandInput value={v} onValueChange={setV} onCommand={(c) => setLast(c.label)} commands={[{ id: "h1", label: "Heading 1", hint: "Big section title" }, { id: "todo", label: "To-do list", hint: "Track tasks" }, { id: "quote", label: "Quote", hint: "Pull quote" }, { id: "code", label: "Code block", hint: "Monospace" }]} />
      {last && <p className="text-xs text-muted-foreground">Ran: {last}</p>}
    </div>
  );
}
function ReactDemo() {
  const [r, setR] = React.useState([{ emoji: "\uD83D\uDC4D", count: 12, reacted: true }, { emoji: "\uD83C\uDF89", count: 4 }, { emoji: "\u2764\uFE0F", count: 7 }]);
  const toggle = (e: string) => setR((rs) => {
    const f = rs.find((x) => x.emoji === e);
    if (!f) return [...rs, { emoji: e, count: 1, reacted: true }];
    return rs.map((x) => (x.emoji === e ? { ...x, reacted: !x.reacted, count: x.count + (x.reacted ? -1 : 1) } : x)).filter((x) => x.count > 0);
  });
  return <div className={stage}><EmojiReactionBar reactions={r} onToggle={toggle} /></div>;
}
function LinkDemo() {
  const [v, setV] = React.useState("https://goatui.dev/docs");
  const [p, setP] = React.useState<"loading" | { title: string; description?: string; domain: string } | null>({ title: "GOAT UI documentation", description: "Prop-driven, token-styled React components.", domain: "goatui.dev" });
  return <div className={stage}><LinkPreviewInput value={v} onValueChange={(n) => { setV(n); setP(n ? "loading" : null); }} preview={p} onDismiss={() => setP(null)} /></div>;
}
function ReplyDemo() {
  const [a, setA] = React.useState<string | null>("Sara Lindqvist");
  return <div className={stage + " flex-col gap-2"}><ReplyContextBar author={a} excerpt="Can we ship the editor family on Friday?" onDismiss={() => setA(null)} />{!a && <button type="button" className={btn} onClick={() => setA("Sara Lindqvist")}>Reply again</button>}</div>;
}

export const EDITOR_DEMOS: Record<string, () => React.ReactElement> = {
  "rich-text-toolbar": () => <RichDemo />,
  "markdown-toolbar": () => <MdDemo />,
  "comment-composer": () => <ComposerDemo />,
  "user-suggestion-list": () => <SuggestDemo />,
  "slash-command-input": () => <SlashDemo />,
  "emoji-reaction-bar": () => <ReactDemo />,
  "link-preview-input": () => <LinkDemo />,
  "editor-status-bar": () => <div className={stage}><EditorStatusBar words={412} chars={2480} save="saving" /></div>,
  "reply-context-bar": () => <ReplyDemo />,
};

function BannerDemo() {
  const [open, setOpen] = React.useState(true);
  return (
    <div className={stage + " flex-col gap-2"}>
      <AlertBanner open={open} tone="warning" message="Your trial ends in 3 days." action={{ label: "Upgrade", onClick: () => {} }} onDismiss={() => setOpen(false)} />
      {!open && <button type="button" className={btn} onClick={() => setOpen(true)}>Show again</button>}
    </div>
  );
}
function UndoDemo() {
  const [open, setOpen] = React.useState(true);
  return (
    <div className={stage + " flex-col gap-2"}>
      <CountdownUndoSnackbar open={open} message="Conversation archived" duration={8000} onUndo={() => setOpen(false)} onTimeout={() => setOpen(false)} />
      {!open && <button type="button" className={btn} onClick={() => setOpen(true)}>Archive again</button>}
    </div>
  );
}
function DigestDemo() {
  const [groups, setGroups] = React.useState([
    { heading: "Today", items: [{ id: "1", title: "Marcus approved your request", body: "Design review", time: "2m", unread: true }, { id: "2", title: "Build 482 failed", body: "main, 3 tests", time: "1h", unread: true }] },
    { heading: "Yesterday", items: [{ id: "3", title: "Priya commented on Q4 plan", time: "Mon" }] },
  ]);
  return <div className={stage}><NotificationDigestList groups={groups} onMarkAllRead={() => setGroups((g) => g.map((x) => ({ ...x, items: x.items.map((i) => ({ ...i, unread: false })) })))} /></div>;
}
function SummaryDemo() {
  const [t, setT] = React.useState<AlertTone | null>("warning");
  return <div className={stage}><AlertSummaryStrip counts={{ danger: 2, warning: 5, info: 11, success: 0 }} selected={t} onSelect={setT} /></div>;
}

export const ALERT_DEMOS: Record<string, () => React.ReactElement> = {
  "status-callout": () => <div className={stage}><StatusCallout tone="warning" title="Storage almost full" description="You have used 92% of your space." action={{ label: "Manage storage", onClick: () => {} }} /></div>,
  "alert-banner": () => <BannerDemo />,
  "countdown-undo-snackbar": () => <UndoDemo />,
  "announcement-bar": () => <div className={stage}><AnnouncementBar tag="New" message="Dark mode is here." link={{ label: "Read more", href: "#" }} onDismiss={() => {}} /></div>,
  "notification-digest-list": () => <DigestDemo />,
  "connection-banner": () => <div className={stage + " flex-col gap-2"}><ConnectionBanner state="offline" onRetry={() => {}} /></div>,
  "alert-summary-strip": () => <SummaryDemo />,
};

const wrap = stage + " items-start";
const SERIES5 = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((t, i) => ({ id: t, title: t, values: [3, 5, 4, 8, 6, 9, 7 + i, 10 - i, 12 + (i % 3) * 2] }));
const HEAT = Array.from({ length: 140 }, (_, i) => (i * 7 + (i % 5) * 3) % 11 > 6 ? (i * 3) % 9 : (i % 4 === 0 ? 1 : 0));

function TreeDemo() {
  const [s, setS] = React.useState<string | null>("b");
  return <div className={wrap}><TreemapChart selectedId={s} onSelect={setS} items={[{ id: "a", label: "Compute", value: 42 }, { id: "b", label: "Storage", value: 24 }, { id: "c", label: "Network", value: 15 }, { id: "d", label: "Support", value: 10 }, { id: "e", label: "Other", value: 6 }]} /></div>;
}

export const CHART5_DEMOS: Record<string, () => React.ReactElement> = {
  "small-multiples-grid": () => <div className={wrap}><SmallMultiplesGrid series={SERIES5} /></div>,
  "bullet-chart": () => <div className={wrap}><BulletChart rows={[{ label: "Revenue", value: 270, target: 300, ranges: [150, 225, 350] }, { label: "Profit", value: 22, target: 26, ranges: [15, 20, 30] }, { label: "NPS", value: 61, target: 55, ranges: [30, 50, 80] }]} /></div>,
  "waterfall-chart": () => <div className={wrap}><WaterfallChart steps={[{ label: "Start", value: 120, total: true }, { label: "New", value: 45 }, { label: "Upsell", value: 20 }, { label: "Churn", value: -30 }, { label: "Refund", value: -12 }, { label: "End", value: 0, total: true }]} /></div>,
  "sankey-lite": () => <div className={wrap}><SankeyLite links={[{ from: "Search", to: "Signup", value: 40 }, { from: "Search", to: "Bounce", value: 25 }, { from: "Social", to: "Signup", value: 15 }, { from: "Social", to: "Bounce", value: 30 }, { from: "Email", to: "Signup", value: 22 }, { from: "Email", to: "Bounce", value: 6 }]} /></div>,
  "radar-chart": () => <div className={wrap}><RadarChart axes={["Speed", "Power", "Range", "Comfort", "Safety", "Cost"]} series={[{ name: "Model A", values: [8, 6, 7, 9, 8, 5] }, { name: "Model B", values: [6, 9, 5, 6, 7, 8] }]} max={10} /></div>,
  "treemap-chart": () => <TreeDemo />,
  "candlestick-chart": () => <div className={wrap}><CandlestickChart candles={[[100,108,97,105],[105,112,103,110],[110,111,101,103],[103,107,99,106],[106,115,105,113],[113,114,106,108],[108,109,100,101],[101,106,98,105],[105,118,104,116],[116,120,112,114]].map(([open, high, low, close], i) => ({ label: "D" + (i + 1), open, high, low, close }))} /></div>,
  "calendar-heat-strip": () => <div className={wrap}><CalendarHeatStrip values={HEAT} startDate="2026-01-04" /></div>,
};

function ComposeDemo() {
  const [v, setV] = React.useState("Sending the revised deck.");
  const [f, setF] = React.useState([{ id: "1", name: "Q4-deck.pdf", size: "2.4 MB" }, { id: "2", name: "budget.xlsx", size: "180 KB" }]);
  return <div className={wrap}><AttachmentComposeBox value={v} onValueChange={setV} attachments={f} onRemoveAttachment={(id) => setF((x) => x.filter((a) => a.id !== id))} onAddFiles={() => {}} onSend={() => { setV(""); setF([]); }} /></div>;
}
function VoiceDemo() {
  const [p, setP] = React.useState(false);
  const [t, setT] = React.useState(14);
  React.useEffect(() => { if (!p) return; const id = setInterval(() => setT((x) => (x >= 42 ? 0 : x + 1)), 1000); return () => clearInterval(id); }, [p]);
  const bars = Array.from({ length: 28 }, (_, i) => 0.25 + 0.7 * Math.abs(Math.sin(i * 1.3)));
  return <div className={wrap + " flex-col gap-3"}><VoiceMessageBubble waveform={bars} duration={42} position={t} playing={p} onPlayingChange={setP} onSeek={setT} /><VoiceMessageBubble own waveform={bars} duration={42} position={0} playing={false} onPlayingChange={() => {}} /></div>;
}
function TabsDemo() {
  const [v, setV] = React.useState("all");
  return <div className={wrap}><MailFilterTabs value={v} onValueChange={setV} tabs={[{ id: "all", label: "All" }, { id: "unread", label: "Unread", count: 12 }, { id: "starred", label: "Starred" }, { id: "snoozed", label: "Snoozed", count: 3 }]} /></div>;
}

export const MAIL_DEMOS: Record<string, () => React.ReactElement> = {
  "swipe-mail-row": () => <div className={wrap}><SwipeMailRow sender="Sara Lindqvist" subject="Q4 plan, final review" preview="Can you look at the budget tab before Friday?" time="9:41" unread onArchive={() => {}} onSnooze={() => {}} /></div>,
  "email-thread-stack": () => <div className={wrap}><EmailThreadStack messages={[{ id: "1", from: "Marcus", time: "Mon", body: "Kicking off the Q4 plan thread." }, { id: "2", from: "Priya", time: "Tue", body: "Added the infra costs. Two open questions on headcount." }, { id: "3", from: "Sara", time: "9:41", body: "Thanks both. I will fold this into the final doc and share by Friday." }]} /></div>,
  "attachment-compose-box": () => <ComposeDemo />,
  "typing-bubble": () => <div className={wrap}><TypingBubble names={["Sara", "Marcus"]} /></div>,
  "read-receipt-row": () => <div className={wrap + " flex-col gap-2"}><ReadReceiptRow state="sending" /><ReadReceiptRow state="delivered" time="9:41" /><ReadReceiptRow state="read" time="9:42" readers={["SL", "MW"]} /></div>,
  "voice-message-bubble": () => <VoiceDemo />,
  "mail-filter-tabs": () => <TabsDemo />,
  "snooze-time-menu": () => <div className={wrap}><SnoozeTimeMenu onSelect={() => {}} onPickCustom={() => {}} options={[{ id: "later", label: "Later today", detail: "6:00 PM" }, { id: "tom", label: "Tomorrow", detail: "8:00 AM" }, { id: "wk", label: "This weekend", detail: "Sat, 9:00 AM" }, { id: "next", label: "Next week", detail: "Mon, 8:00 AM" }]} /></div>,
};

function DealDemo() {
  const [i, setI] = React.useState(2);
  return <div className={wrap}><DealPipelineCard name="Renewal, 120 seats" account="Northwind Traders" value={48000} stages={["Lead", "Qualified", "Proposal", "Negotiation", "Won"]} stageIndex={i} owner="Marcus" closeDate="Dec 18" probability={60} onStageChange={setI} /></div>;
}
function QuoteDemo() {
  const [q, setQ] = React.useState([3, 1]);
  return <div className={wrap + " flex-col gap-2"} role="list"><QuoteLineRow description="Seat license" quantity={q[0]} unitPrice={120} discount={10} onQuantityChange={(n) => setQ([n, q[1]])} onRemove={() => {}} /><QuoteLineRow description="Onboarding package" quantity={q[1]} unitPrice={1500} onQuantityChange={(n) => setQ([q[0], n])} /></div>;
}
function TerrDemo() {
  const [id, setId] = React.useState<string | null>("w");
  return <div className={wrap}><TerritoryList selectedId={id} onSelect={setId} territories={[{ id: "w", name: "West", owner: "Marcus Webb", accounts: 42, attainment: 108 }, { id: "e", name: "East", owner: "Priya Nair", accounts: 37, attainment: 74 }, { id: "c", name: "Central", owner: "Sam Okafor", accounts: 29, attainment: 41 }]} /></div>;
}

export const CRM_DEMOS: Record<string, () => React.ReactElement> = {
  "contact-card": () => <div className={wrap}><ContactCard name="Sara Lindqvist" title="VP Operations" company="Northwind" email="sara@northwind.com" phone="+1 555 0142" tags={["Decision maker", "Warm"]} onEmail={() => {}} onCall={() => {}} /></div>,
  "deal-pipeline-card": () => <DealDemo />,
  "lead-score-badge": () => <div className={wrap + " gap-2"}><LeadScoreBadge score={86} /><LeadScoreBadge score={52} /><LeadScoreBadge score={18} /></div>,
  "activity-feed-row": () => <div className={wrap + " flex-col"} role="list"><ActivityFeedRow kind="call" title="Intro call" detail="Interested in the Pro plan" actor="Marcus" time="9:41" /><ActivityFeedRow kind="email" title="Sent proposal" actor="Marcus" time="Yesterday" /><ActivityFeedRow kind="note" title="Budget approved by CFO" time="Mon" last /></div>,
  "call-log-row": () => <div className={wrap + " flex-col gap-2"} role="list"><CallLogRow name="Marcus Webb" direction="outbound" outcome="connected" duration={312} time="Tue" onCallBack={() => {}} /><CallLogRow name="Priya Nair" direction="inbound" outcome="missed" time="Mon" onCallBack={() => {}} /></div>,
  "quote-line-row": () => <QuoteDemo />,
  "email-sequence-step": () => <div className={wrap + " flex-col gap-1"} role="list"><EmailSequenceStep step={1} subject="Quick intro" status="sent" openRate={62} replies={2} onEdit={() => {}} /><EmailSequenceStep step={2} subject="Following up on pricing" delay="Wait 2 days" status="scheduled" onEdit={() => {}} /></div>,
  "territory-list": () => <TerrDemo />,
  "account-health-meter": () => <div className={wrap}><AccountHealthMeter score={72} trend={4} signals={[{ name: "Product usage", value: 84 }, { name: "Support tickets", value: 55 }, { name: "Payment", value: 91 }, { name: "Engagement", value: 33 }]} /></div>,
};

function AudDemo() {
  const [ids, setIds] = React.useState(["a", "c"]);
  return <div className={wrap}><AudienceChipList selected={ids} onSelectedChange={setIds} segments={[{ id: "a", name: "New users", size: 18400 }, { id: "b", name: "Lapsed 90d", size: 9200 }, { id: "c", name: "High intent", size: 3100 }, { id: "d", name: "Newsletter", size: 52000 }]} /></div>;
}
function SchedDemo() {
  const [on, setOn] = React.useState(true);
  return <div className={wrap}><ReportScheduleCard name="Weekly performance summary" cadence="Every Monday, 8:00 AM" recipients={["sara@northwind.com", "marcus@northwind.com", "priya@northwind.com"]} nextRun="Mon, Dec 7" enabled={on} onEnabledChange={setOn} onEdit={() => {}} /></div>;
}

export const MARKETING_DEMOS: Record<string, () => React.ReactElement> = {
  "campaign-summary-card": () => <div className={wrap}><CampaignSummaryCard name="Spring launch" channel="Email + Paid" dateRange="Mar 1 to Mar 31" status="live" metrics={[{ label: "Spend", value: "$12.4k", delta: 8 }, { label: "Leads", value: "1,284", delta: 14 }, { label: "CPL", value: "$9.66", delta: -5 }]} /></div>,
  "funnel-step-bar": () => <div className={wrap}><FunnelStepBar steps={[{ label: "Visited", value: 24000 }, { label: "Signed up", value: 6100 }, { label: "Activated", value: 3200 }, { label: "Paid", value: 780 }]} /></div>,
  "utm-source-row": () => <div className={wrap + " flex-col gap-2"} role="list"><UtmSourceRow source="google" medium="cpc" campaign="spring_launch" visits={4200} conversions={126} maxVisits={4200} /><UtmSourceRow source="newsletter" medium="email" visits={1800} conversions={108} maxVisits={4200} /></div>,
  "ab-test-result-card": () => <div className={wrap}><AbTestResultCard title="Hero headline" control={{ name: "Control", visitors: 5120, conversions: 215 }} variant={{ name: "Variant B", visitors: 5080, conversions: 262 }} confidence={97} /></div>,
  "audience-chip-list": () => <AudDemo />,
  "email-performance-strip": () => <div className={wrap}><EmailPerformanceStrip sent={10000} delivered={9810} opened={4120} clicked={612} unsubscribed={14} /></div>,
  "ad-spend-pacing-meter": () => <div className={wrap + " flex-col gap-4"}><AdSpendPacingMeter spent={6200} budget={10000} elapsed={0.5} /><AdSpendPacingMeter spent={3000} budget={10000} elapsed={0.6} /></div>,
  "conversion-goal-card": () => <div className={wrap}><ConversionGoalCard title="Trial signups" current={640} goal={1000} unit="signups" daysLeft={12} /></div>,
  "heat-scale-legend": () => <div className={wrap}><HeatScaleLegend min={0} max={100} unit="%" /></div>,
  "cohort-retention-grid": () => <div className={wrap}><CohortRetentionGrid cohorts={[{ label: "Jan", size: 1240, retention: [100, 62, 48, 41, 37] }, { label: "Feb", size: 1410, retention: [100, 66, 51, 44] }, { label: "Mar", size: 1580, retention: [100, 70, 54] }, { label: "Apr", size: 1720, retention: [100, 73] }]} /></div>,
  "attribution-path-row": () => <div className={wrap + " flex-col gap-2"} role="list"><AttributionPathRow path={["Paid search", "Email", "Direct"]} conversions={142} revenue={28400} /><AttributionPathRow path={["Organic"]} conversions={96} revenue={14200} /></div>,
  "report-schedule-card": () => <SchedDemo />,
};

function AttDemo() {
  const [st, setSt] = React.useState<{ id: string; name: string; marks: AttendanceMark[] }[]>([
    { id: "1", name: "Maya Rao", marks: ["present", "present", "late", "present", "absent"] },
    { id: "2", name: "Arjun Mehta", marks: ["present", "absent", "absent", "excused", "present"] },
    { id: "3", name: "Zoya Khan", marks: ["present", "present", "present", null, null] },
  ]);
  return <div className={wrap}><AttendanceGrid days={["Mon", "Tue", "Wed", "Thu", "Fri"]} students={st} onMark={(id, i, next) => setSt((rows) => rows.map((r) => (r.id === id ? { ...r, marks: r.marks.map((m, j) => (j === i ? next : m)) } : r)))} /></div>;
}
function GradeDemo() {
  const [a, setA] = React.useState<number | null>(17);
  const [b, setB] = React.useState<number | null>(null);
  return <div className={wrap + " flex-col gap-2"}><GradebookCell label="Maya, Quiz 2" score={a} max={20} onScoreChange={setA} /><GradebookCell label="Arjun, Quiz 2" score={b} max={20} onScoreChange={setB} /></div>;
}
function SlotDemo() {
  const [v, setV] = React.useState<string | null>("3");
  return <div className={wrap}><MeetingSlotPicker teacher="Ms. Iyer, Grade 6" date="Fri, Dec 4" value={v} onValueChange={setV} slots={[{ id: "1", time: "4:00 PM" }, { id: "2", time: "4:10 PM", booked: true }, { id: "3", time: "4:20 PM" }, { id: "4", time: "4:30 PM" }, { id: "5", time: "4:40 PM", booked: true }, { id: "6", time: "4:50 PM" }]} /></div>;
}
function UnitDemo() {
  const [ls, setLs] = React.useState([{ id: "1", title: "Equivalent fractions", done: true }, { id: "2", title: "Adding unlike fractions", done: true }, { id: "3", title: "Mixed numbers", done: false }, { id: "4", title: "Unit test", done: false }]);
  return <div className={wrap}><CurriculumUnitCard title="Fractions" span="Weeks 3 to 5" lessons={ls} onToggleLesson={(id) => setLs((x) => x.map((l) => (l.id === id ? { ...l, done: !l.done } : l)))} /></div>;
}
function LeaveDemo() {
  const [s, setS] = React.useState<"pending" | "approved" | "declined">("pending");
  return <div className={wrap}><LeaveRequestCard student="Maya Rao" dates="Dec 9 to Dec 10" days={2} reason="Family wedding out of town." requestedBy="Anil Rao (father)" status={s} onApprove={() => setS("approved")} onDecline={() => setS("declined")} /></div>;
}

export const SCHOOL_DEMOS: Record<string, () => React.ReactElement> = {
  "class-roster-row": () => <div className={wrap + " flex-col gap-2"} role="list"><ClassRosterRow name="Maya Rao" rollNumber="12" guardian="Anil Rao" attendance={92} selected /><ClassRosterRow name="Arjun Mehta" rollNumber="13" attendance={68} flagged /></div>,
  "attendance-grid": () => <AttDemo />,
  "gradebook-cell": () => <GradeDemo />,
  "assignment-card": () => <div className={wrap + " flex-col gap-2"} role="list"><AssignmentCard title="Essay draft" subject="English" due="2026-11-27" today="2026-11-29" state="todo" /><AssignmentCard title="Lab report" subject="Physics" due="2026-12-01" today="2026-11-29" state="todo" /><AssignmentCard title="Map quiz" subject="Geography" due="2026-11-25" today="2026-11-29" state="graded" grade="A-" /></div>,
  "timetable-block": () => <div className={wrap + " flex-col gap-0.5 self-start"} role="list" style={{ width: 220 }}><TimetableBlock subject="Physics" teacher="Mr. Das" start="09:00" end="10:30" room="B204" tone={0} current /><TimetableBlock subject="Break" start="10:30" end="10:45" tone={4} /><TimetableBlock subject="Mathematics" teacher="Ms. Iyer" start="10:45" end="12:00" room="A101" tone={1} /></div>,
  "report-card-summary": () => <div className={wrap}><ReportCardSummary student="Maya Rao" term="Term 2, 2026" teacherNote="Maya has grown in confidence this term. Keep practicing fractions." results={[{ subject: "Mathematics", score: 88, classAverage: 72 }, { subject: "English", score: 93, classAverage: 78 }, { subject: "Science", score: 76, classAverage: 70 }, { subject: "Geography", score: 54, classAverage: 66 }]} /></div>,
  "meeting-slot-picker": () => <SlotDemo />,
  "student-progress-timeline": () => <div className={wrap}><StudentProgressTimeline events={[{ id: "1", kind: "award", title: "Science fair, second place", date: "Nov 20" }, { id: "2", kind: "concern", title: "Three late arrivals", detail: "Spoke with parents", date: "Nov 12" }, { id: "3", kind: "milestone", title: "Moved to reading level N", date: "Oct 30" }, { id: "4", kind: "note", title: "Joined chess club", date: "Oct 2" }]} /></div>,
  "curriculum-unit-card": () => <UnitDemo />,
  "board-announcement-item": () => <div className={wrap}><BoardAnnouncementItem pinned title="Annual sports day" audience="All parents" author="Principal Verma" date="Nov 28" body="Sports day will be held on Saturday, December 12 at the main ground. Students should arrive by 8:00 AM in house colors. Parents are welcome from 9:30 AM. Refreshments will be available." /></div>,
  "exam-schedule-row": () => <div className={wrap + " flex-col gap-2"} role="list"><ExamScheduleRow subject="Mathematics" date="2026-12-01" time="09:00" duration={120} room="Hall 2" today="2026-11-29" /><ExamScheduleRow subject="Science" date="2026-12-08" time="09:00" duration={90} room="Hall 1" today="2026-11-29" /></div>,
  "leave-request-card": () => <LeaveDemo />,
};

const CR_THUMBS = ["#7c8a6e", "#8a7a64", "#6e7f8a"].map((c, i) => ({ id: String(i + 1), alt: `Frame ${i + 1}`, src: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="90"><rect width="160" height="90" fill="${c}"/><circle cx="${50 + i * 30}" cy="45" r="18" fill="rgba(255,255,255,.35)"/></svg>`)}` }));
function CrPipeDemo() {
  const [v, setV] = React.useState<string | null>("draft");
  return <div className={wrap}><DraftStatusPipeline value={v} onValueChange={setV} stages={[{ id: "idea", label: "Ideas", count: 14 }, { id: "draft", label: "Drafting", count: 6 }, { id: "sched", label: "Scheduled", count: 4 }, { id: "live", label: "Published", count: 22 }]} /></div>;
}
function CrComposerDemo() {
  const [t, setT] = React.useState("Studio tour is live. Link in bio.");
  return <div className={wrap}><PostComposer value={t} onValueChange={setT} maxLength={60} warnAt={20} /></div>;
}
function CrThumbDemo() {
  const [v, setV] = React.useState<string | null>("2");
  return <div className={wrap} style={{ width: 360 }}><ThumbnailPicker options={CR_THUMBS} value={v} onValueChange={setV} /></div>;
}
function CrIdeaDemo() {
  const [n, setN] = React.useState({ v: 12, on: false });
  return <div className={wrap}><IdeaBacklogCard title="A day in the studio" format="Video" notes="Behind the scenes cut with a time-lapse of the build." votes={n.v} voted={n.on} onVote={() => setN((x) => ({ v: x.on ? x.v - 1 : x.v + 1, on: !x.on }))} onPromote={() => {}} /></div>;
}
function CrCheckDemo() {
  const [it, setIt] = React.useState([{ id: "1", label: "Title and description", done: true, required: true }, { id: "2", label: "Thumbnail chosen", done: false, required: true }, { id: "3", label: "Captions added", done: false }, { id: "4", label: "Sponsor disclosure", done: true, required: true }]);
  return <div className={wrap}><PublishingChecklist items={it} onToggle={(id) => setIt((x) => x.map((i) => (i.id === id ? { ...i, done: !i.done } : i)))} /></div>;
}

export const CREATOR_DEMOS: Record<string, () => React.ReactElement> = {
  "content-calendar-cell": () => <div className={wrap} style={{ width: 340 }}><div className="grid w-full grid-cols-3 gap-1.5"><ContentCalendarCell day={2} items={[{ id: "a", title: "Studio tour", status: "published" }]} /><ContentCalendarCell day={3} today selected items={[{ id: "b", title: "Launch teaser", status: "scheduled" }, { id: "c", title: "Q and A", status: "draft" }, { id: "d", title: "Poll", status: "idea" }]} /><ContentCalendarCell day={4} outsideMonth /></div></div>,
  "draft-status-pipeline": () => <CrPipeDemo />,
  "post-composer": () => <CrComposerDemo />,
  "scheduled-post-row": () => <div className={wrap + " flex-col gap-2"} role="list"><ScheduledPostRow title="Launch teaser" channel="Instagram" when="Thu, Dec 3, 9:30 AM" onReschedule={() => {}} onCancel={() => {}} /><ScheduledPostRow title="Studio tour" channel="YouTube" when="Fri, Dec 4, 6:00 PM" status="failed" onReschedule={() => {}} /></div>,
  "audience-insight-tile": () => <div className={wrap}><AudienceInsightTile title="Top age group" value="25 to 34" caption="Based on the last 28 days." segments={[{ label: "18 to 24", share: 24 }, { label: "25 to 34", share: 46 }, { label: "35 to 44", share: 21 }, { label: "45+", share: 9 }]} /></div>,
  "thumbnail-picker": () => <CrThumbDemo />,
  "post-revenue-row": () => <div className={wrap + " flex-col gap-2"} role="list"><PostRevenueRow title="Studio tour" published="Nov 20" revenue={1240.5} views={82000} /><PostRevenueRow title="Desk setup" published="Nov 11" revenue={310} views={0} /></div>,
  "follower-growth-card": () => <div className={wrap + " gap-3"}><FollowerGrowthCard followers={48210} delta={1320} period="last 30 days" series={[46900, 47100, 47000, 47400, 47800, 48000, 48210]} /><FollowerGrowthCard title="Newsletter" followers={9120} delta={-85} period="last 30 days" series={[9250, 9220, 9200, 9180, 9150, 9120]} /></div>,
  "comment-moderation-row": () => <div className={wrap + " flex-col gap-2"} role="list"><CommentModerationRow author="sam_k" post="Studio tour" time="2h ago" comment="Great walkthrough, what lens was that?" onAction={() => {}} /><CommentModerationRow author="promo_9921" post="Desk setup" time="5h ago" comment="Win free gifts, click my profile now." spamScore={0.92} onAction={() => {}} /></div>,
  "sponsorship-deal-card": () => <div className={wrap}><SponsorshipDealCard brand="Northwind" campaign="Spring launch" fee={4500} stage="signed" deliverables="2 videos, 1 story" due="Dec 18" onOpen={() => {}} /></div>,
  "idea-backlog-card": () => <CrIdeaDemo />,
  "publishing-checklist": () => <CrCheckDemo />,
};

function AnMetricDemo() {
  const [v, setV] = React.useState(["sessions", "revenue"]);
  return <div className={wrap}><MetricPickerChips max={3} value={v} onValueChange={setV} options={[{ id: "sessions", label: "Sessions" }, { id: "revenue", label: "Revenue" }, { id: "conv", label: "Conversion" }, { id: "aov", label: "Order value" }, { id: "bounce", label: "Bounce rate" }]} /></div>;
}
function AnCompareDemo() {
  const [m, setM] = React.useState<CompareMode>("previous-period");
  return <div className={wrap}><DateCompareToggle range="Nov 1 to Nov 28" compareRange="Oct 4 to Oct 31" value={m} onValueChange={setM} /></div>;
}
function AnSchedDemo() {
  const [on, setOn] = React.useState(true);
  return <div className={wrap}><ScheduledReportCard title="Weekly growth" cadence="Every Monday, 9:00 AM" format="PDF" recipients={["maya@example.com", "dev@example.com", "ops@example.com"]} enabled={on} onEnabledChange={setOn} onEdit={() => {}} /></div>;
}
function AnRetDemo() {
  const [sel, setSel] = React.useState<string | null>("oct:1");
  return <div className={wrap}><RetentionCellGrid periods={["W0", "W1", "W2", "W3"]} selected={sel} onSelectCell={(r, i) => setSel(`${r}:${i}`)} rows={[{ id: "oct", label: "Oct 5", size: 1240, values: [100, 48, 31, 22] }, { id: "oct2", label: "Oct 12", size: 1105, values: [100, 52, 35, null] }, { id: "oct3", label: "Oct 19", size: 980, values: [100, 44, null, null] }]} /></div>;
}
function AnMarkDemo() {
  const [o, setO] = React.useState(true);
  return <div className={wrap} style={{ paddingTop: 56 }}><div className="flex items-center gap-10"><TimelineAnnotationMarker kind="release" text="Pricing change" date="Nov 12" open={o} onOpenChange={setO} /><TimelineAnnotationMarker kind="incident" text="Checkout outage" date="Nov 18" /><TimelineAnnotationMarker kind="campaign" text="Black Friday email" date="Nov 24" /></div></div>;
}
function AnRuleDemo() {
  const [r, setR] = React.useState({ field: "country", operator: "is", value: "India" });
  return <div className={wrap + " flex-col gap-2"}><SegmentRuleRow rule={r} onRuleChange={setR} fields={[{ id: "country", label: "Country" }, { id: "plan", label: "Plan" }]} operators={[{ id: "is", label: "is" }, { id: "not", label: "is not" }]} onRemove={() => {}} /><SegmentRuleRow joiner="And" rule={{ field: "plan", operator: "is", value: "Pro" }} onRuleChange={() => {}} fields={[{ id: "country", label: "Country" }, { id: "plan", label: "Plan" }]} operators={[{ id: "is", label: "is" }, { id: "not", label: "is not" }]} onRemove={() => {}} /></div>;
}
function AnShareDemo() {
  const [a, setA] = React.useState<ShareAccess>("workspace");
  return <div className={wrap}><ShareReportLinkCard url="https://app.example.com/r/8f3k2" access={a} onAccessChange={setA} expires="Expires Dec 31" /></div>;
}

export const ANALYTICS_BUILDER_DEMOS: Record<string, () => React.ReactElement> = {
  "metric-picker-chips": () => <AnMetricDemo />,
  "date-compare-toggle": () => <AnCompareDemo />,
  "report-section-card": () => <div className={wrap}><ReportSectionCard title="Traffic by channel" description="Last 28 days" onMoveUp={() => {}} onMoveDown={() => {}} onRemove={() => {}}><div className="h-12 rounded-md bg-muted" /></ReportSectionCard></div>,
  "saved-report-row": () => <div className={wrap + " flex-col gap-2"} role="list"><SavedReportRow title="Weekly growth" owner="Maya" updated="Edited 2h ago" starred shared onOpen={() => {}} onToggleStar={() => {}} /><SavedReportRow title="Checkout funnel" owner="Dev" updated="Edited Nov 20" onOpen={() => {}} onToggleStar={() => {}} /></div>,
  "scheduled-report-card": () => <AnSchedDemo />,
  "funnel-dropoff-row": () => <div className={wrap + " flex-col gap-3"} role="list"><FunnelDropoffRow step="Visited" count={12000} total={12000} /><FunnelDropoffRow step="Added to cart" count={3200} previous={12000} total={12000} /><FunnelDropoffRow step="Purchased" count={2900} previous={3200} total={12000} /></div>,
  "retention-cell-grid": () => <AnRetDemo />,
  "goal-progress-tile": () => <div className={wrap + " gap-3"}><GoalProgressTile title="Signups" unit="signups" current={640} target={1000} daysLeft={9} daysTotal={30} /><GoalProgressTile title="Revenue" current={52000} target={50000} /></div>,
  "timeline-annotation-marker": () => <AnMarkDemo />,
  "segment-rule-row": () => <AnRuleDemo />,
  "export-format-menu": () => <div className={wrap} style={{ minHeight: 130 }}><ExportFormatMenu formats={[{ id: "csv", label: "CSV", hint: "Raw rows" }, { id: "pdf", label: "PDF", hint: "Formatted report" }, { id: "xlsx", label: "Excel" }]} onExport={() => {}} /></div>,
  "share-report-link-card": () => <AnShareDemo />,
};

function CoConflictDemo() {
  const [v, setV] = React.useState<ConflictChoice | null>(null);
  return <div className={wrap}><ConflictDiffCard field="Title" mine="Q4 plan" theirs="Q4 roadmap" theirAuthor="Sam" value={v} onResolve={setV} /></div>;
}
function CoCommentDemo() {
  const [r, setR] = React.useState(false);
  return <div className={wrap + " flex-col gap-2"} role="list"><ResolveCommentRow author="Sam Lee" time="1h ago" replies={2} text="Can we cut this paragraph?" resolved={r} onResolvedChange={setR} /><ResolveCommentRow author="Ana Ruiz" time="3h ago" text="Typo in the heading." resolved onResolvedChange={() => {}} /></div>;
}
function CoShareDemo() {
  const [r, setR] = React.useState<SharePermission>("editor");
  return <div className={wrap + " flex-col gap-3"} role="list"><SharePermissionRow name="Maya Bandi" email="maya@example.com" role="editor" owner onRoleChange={() => {}} /><SharePermissionRow name="Sam Lee" email="sam@example.com" role={r} onRoleChange={setR} /></div>;
}
function CoFollowDemo() {
  const [f, setF] = React.useState(true);
  return <div className={wrap + " gap-3"}><FollowUserButton name="Sam" following={f} onFollowingChange={setF} /><FollowUserButton name="Ana" following={false} onFollowingChange={() => {}} /></div>;
}

export const COLLAB_DEMOS: Record<string, () => React.ReactElement> = {
  "presence-avatar-stack": () => <div className={wrap}><PresenceAvatarStack users={[{ id: "1", name: "Maya Bandi" }, { id: "2", name: "Sam Lee" }, { id: "3", name: "Ana Ruiz" }, { id: "4", name: "Dev Rao", online: false }, { id: "5", name: "Li Wei" }, { id: "6", name: "Kai Moore" }]} max={4} /></div>,
  "viewer-strip": () => <div className={wrap + " flex-col gap-2 items-start"}><ViewerStrip viewers={["Maya", "Sam", "Ana", "Dev"]} self="Maya" /><ViewerStrip viewers={["Maya"]} self="Maya" /></div>,
  "live-cursor-tag": () => <div className={wrap} style={{ position: "relative", height: 90, width: 220 }}><LiveCursorTag name="Sam" tone={1} x={20} y={10} /><LiveCursorTag name="Ana Ruiz" tone={3} x={110} y={40} idle /></div>,
  "field-typing-indicator": () => <div className={wrap + " flex-col gap-2 items-start"}><FieldTypingIndicator names={["Sam"]} /><FieldTypingIndicator names={["Sam", "Ana", "Dev"]} /></div>,
  "edit-lock-banner": () => <div className={wrap + " flex-col gap-2"}><EditLockBanner lockedBy="Sam Lee" since="since 2:14 PM" onRequestAccess={() => {}} /><EditLockBanner lockedBy="Maya" mine onRelease={() => {}} /></div>,
  "conflict-diff-card": () => <CoConflictDemo />,
  "grouped-edit-feed-row": () => <div className={wrap + " flex-col gap-3"} role="list"><GroupedEditFeedRow author="Sam Lee" action="edited" target="Budget 2027" count={3} time="2m ago" edits={["Changed Q1 total", "Added travel row", "Removed note"]} /><GroupedEditFeedRow author="Ana Ruiz" action="commented on" target="Launch plan" count={1} time="9m ago" /></div>,
  "resolve-comment-row": () => <CoCommentDemo />,
  "version-restore-card": () => <div className={wrap}><VersionRestoreCard version="Draft 4" savedAt="Nov 28, 4:10 PM" savedBy="Maya" editsSince={12} onRestore={() => {}} onCancel={() => {}} /></div>,
  "share-permission-row": () => <CoShareDemo />,
  "follow-user-button": () => <CoFollowDemo />,
  "sync-status-pill": () => <div className={wrap + " flex-col gap-2 items-start"}><SyncStatusPill state="synced" lastSaved="Saved 2m ago" /><SyncStatusPill state="syncing" /><SyncStatusPill state="offline" pending={3} /><SyncStatusPill state="error" onRetry={() => {}} /></div>,
};

const RT_QR = `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 7 7" shape-rendering="crispEdges"><rect width="7" height="7" fill="#fff"/><path fill="#111" d="M0 0h3v3H0zM4 0h3v3H4zM0 4h3v3H0zM1 1h1v1H1zM5 1h1v1H5zM1 5h1v1H1zM4 4h1v1H4zM6 4h1v1H6zM5 5h1v1H5zM4 6h1v1H4zM6 6h1v1H6z"/></svg>`)}`;
function RtReasonDemo() {
  const [v, setV] = React.useState<string | null>("damaged");
  return <div className={wrap}><ReturnReasonPicker value={v} onValueChange={setV} reasons={[{ id: "size", label: "Wrong size" }, { id: "damaged", label: "Arrived damaged", needsPhoto: true }, { id: "changed", label: "Changed my mind" }]} /></div>;
}
function RtMethodDemo() {
  const [v, setV] = React.useState<string | null>("drop");
  return <div className={wrap}><ReturnMethodChooser value={v} onValueChange={setV} feeNote="Pickup is free on orders over $50." methods={[{ id: "drop", label: "Drop off", description: "At any partner point", fee: 0 }, { id: "pick", label: "Home pickup", description: "Pick a time window", fee: 4.99 }]} /></div>;
}
function RtSizeDemo() {
  const [v, setV] = React.useState<string | null>("L");
  return <div className={wrap}><ExchangeSizeRow title="Linen shirt, sand" currentSize="M" value={v} onValueChange={setV} sizes={[{ id: "S", label: "S", inStock: true }, { id: "L", label: "L", inStock: true }, { id: "XL", label: "XL", inStock: false }]} /></div>;
}
function RtRefundDemo() {
  const [v, setV] = React.useState<RefundMethod | null>("store-credit");
  return <div className={wrap}><RefundMethodChooser amount={80} bonusPercent={10} originalDetail="to Visa ending 4242" originalEta="3 to 5 days" value={v} onValueChange={setV} /></div>;
}
function RtCheckDemo() {
  const [it, setIt] = React.useState([{ id: "1", label: "Tags still attached", checked: true, required: true }, { id: "2", label: "Not washed or worn", checked: false, required: true }, { id: "3", label: "Original packaging", checked: false }]);
  return <div className={wrap}><ItemConditionChecklist items={it} onToggle={(id) => setIt((x) => x.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i)))} onContinue={() => {}} /></div>;
}
function RtSlotDemo() {
  const [v, setV] = React.useState<string | null>("2");
  return <div className={wrap}><PickupSlotChips day="Tue, Dec 8" value={v} onValueChange={setV} slots={[{ id: "1", time: "9 AM to 12 PM", full: true }, { id: "2", time: "12 to 3 PM" }, { id: "3", time: "3 to 6 PM" }]} /></div>;
}

export const RETURNS_DEMOS: Record<string, () => React.ReactElement> = {
  "return-reason-picker": () => <RtReasonDemo />,
  "return-method-chooser": () => <RtMethodDemo />,
  "refund-timeline-stepper": () => <div className={wrap}><RefundTimelineStepper current={2} steps={[{ id: "1", label: "Return approved", when: "Nov 24" }, { id: "2", label: "Package received", when: "Nov 28" }, { id: "3", label: "Refund issued", amount: 80, when: "Expected Dec 1" }, { id: "4", label: "Bank posts refund", when: "3 to 5 days" }]} /></div>,
  "exchange-size-row": () => <RtSizeDemo />,
  "return-label-card": () => <div className={wrap}><ReturnLabelCard qrSrc={RT_QR} code="RT-48213" carrier="UPS" validUntil="Valid until Dec 20" onDownload={() => {}} onCopyCode={() => {}} /></div>,
  "dropoff-location-row": () => <div className={wrap + " flex-col gap-2"} role="list"><DropoffLocationRow name="Corner Post" address="12 Main St" distance="0.8 mi" todayHours="Open until 8 PM" selected onSelectLocation={() => {}} hours={[{ day: "Mon to Fri", hours: "8 AM to 8 PM" }, { day: "Sat", hours: "9 AM to 5 PM" }, { day: "Sun", hours: "Closed" }]} /><DropoffLocationRow name="Locker 24" address="Station Rd" distance="1.2 mi" todayHours="Closed now" open={false} onSelectLocation={() => {}} /></div>,
  "return-status-banner": () => <div className={wrap + " flex-col gap-2"}><ReturnStatusBanner stage="in-transit" detail="Estimated arrival Dec 1" onAction={() => {}} /><ReturnStatusBanner stage="refunded" detail="$80.00 to Visa ending 4242" onAction={() => {}} /><ReturnStatusBanner stage="rejected" detail="Item shows signs of wear." onAction={() => {}} /></div>,
  "refund-method-chooser": () => <RtRefundDemo />,
  "item-condition-checklist": () => <RtCheckDemo />,
  "pickup-slot-chips": () => <RtSlotDemo />,
  "tracking-mini-card": () => <div className={wrap}><TrackingMiniCard carrier="UPS" trackingNumber="1Z999AA10123" status="In transit" lastEvent="Hub, Newark NJ, 6:10 AM" progress={0.6} eta="Arrives Dec 4" onTrack={() => {}} /></div>,
  "return-window-chip": () => <div className={wrap + " flex-col gap-2 items-start"}><ReturnWindowChip deadline="2026-12-20" today="2026-11-29" /><ReturnWindowChip deadline="2026-12-01" today="2026-11-29" /><ReturnWindowChip deadline="2026-11-25" today="2026-11-29" /></div>,
};
