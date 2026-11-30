"use client";

import {
  ActivityTimeline,
  AgendaCalendar,
  ChangelogTimeline,
  Countdown,
  EventTimer,
  GanttChart,
  HorizontalTimeline,
  TimelineKanbanBoard,
  RoadmapTimeline,
  SteppedTimeline,
  TimelineWorker as Timeline,
  TimelineItemWorker as TimelineItem,
  WaitQueue,
} from "@goatui/react";

/* Live demos for the timeline and process UI set (worker C). Separate file so
   parallel workers never collide on demos.tsx. */
export function TimelineDemosTp() {
  return (
    <div className="grid grid-cols-1 gap-8">
      <Timeline className="w-full max-w-md">
        <TimelineItem title="Order placed" time="9:02 AM" description="Payment confirmed." variant="success" />
        <TimelineItem title="Packed" time="11:40 AM" description="Ready for pickup by the courier." variant="info" />
        <TimelineItem title="Out for delivery" time="Tomorrow" description="Arrives between 10 and 12." />
      </Timeline>
      <HorizontalTimeline />
      <SteppedTimeline />
      <RoadmapTimeline />
      <GanttChart />
      <ActivityTimeline />
      <AgendaCalendar />
      <Countdown />
      <EventTimer />
      <ChangelogTimeline />
      <TimelineKanbanBoard />
      <WaitQueue />
    </div>
  );
}
