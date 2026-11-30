"use client";

import type { ReactNode } from "react";
import { CandidateCard } from "../../../packages/react/src/components/candidate-card";
import { PipelineColumnHeader } from "../../../packages/react/src/components/pipeline-column-header";
import { InterviewSlotRow } from "../../../packages/react/src/components/interview-slot-row";
import { ScorecardRatingRow } from "../../../packages/react/src/components/scorecard-rating-row";
import { JobPostingCard } from "../../../packages/react/src/components/job-posting-card";
import { OfferStatusCard } from "../../../packages/react/src/components/offer-status-card";
import { ResumePreviewFrame } from "../../../packages/react/src/components/resume-preview-frame";
import { CandidateCompareRow } from "../../../packages/react/src/components/candidate-compare-row";
import { ReferralSourceTile } from "../../../packages/react/src/components/referral-source-tile";
import { HiringFunnelStep } from "../../../packages/react/src/components/hiring-funnel-step";
import { InterviewerAvailabilityGrid } from "../../../packages/react/src/components/interviewer-availability-grid";
import { RejectionReasonPicker } from "../../../packages/react/src/components/rejection-reason-picker";

const box = (node: ReactNode) => <div className="mx-auto w-full max-w-xl">{node}</div>;

/** Live examples for the recruiting docs pages. */
export const HIRING_DEMOS: Record<string, () => ReactNode> = {
  "candidate-card": () => box(<div className="space-y-2"><CandidateCard name="Ana Ruiz" role="Product designer" stage="interview" source="Referral" daysInStage={3} onSelect={() => {}} /><CandidateCard name="Bo Chen" role="Product designer" stage="offer" /></div>),
  "pipeline-column-header": () => box(<PipelineColumnHeader title="Interview" count={4} limit={5} onToggle={() => {}} onAdd={() => {}} />),
  "interview-slot-row": () => box(<div className="space-y-2"><InterviewSlotRow time="Tue 10:00 to 10:45" interviewer="Bo Chen" kind="Portfolio review" /><InterviewSlotRow time="Tue 14:00 to 14:45" interviewer="Cy Lee" state="booked" /></div>),
  "scorecard-rating-row": () => box(<ScorecardRatingRow label="Communication" defaultValue={4} />),
  "job-posting-card": () => box(<JobPostingCard title="Senior product designer" team="Design" location="Remote, EU" applicants={86} inReview={12} status="open" />),
  "offer-status-card": () => box(<OfferStatusCard candidate="Ana Ruiz" role="Senior product designer" salary="$128k" state="sent" expires="Fri 12 Dec" />),
  "resume-preview-frame": () => box(<ResumePreviewFrame title="Ana Ruiz, CV" pages={2} downloadHref="#"><h4 className="font-semibold">Ana Ruiz</h4><p className="text-sm">Product designer, 7 years. Led design systems at two scale-ups.</p></ResumePreviewFrame>),
  "candidate-compare-row": () => <CandidateCompareRow criteria={["Experience", "Location", "Expected pay"]} candidates={[{ id: "a", name: "Ana Ruiz", values: ["7 years", "Berlin", "$125k"], score: 4.6 }, { id: "b", name: "Bo Chen", values: ["4 years", "Lisbon", "$98k"], score: 3.8 }]} />,
  "referral-source-tile": () => box(<div className="grid grid-cols-2 gap-2"><ReferralSourceTile source="Employee referral" candidates={42} hires={9} /><ReferralSourceTile source="Job board" candidates={310} hires={6} /></div>),
  "hiring-funnel-step": () => box(<div className="space-y-3"><HiringFunnelStep stage="Applied" count={320} top={320} /><HiringFunnelStep stage="Screen" count={120} top={320} previous={320} /><HiringFunnelStep stage="Interview" count={36} top={320} previous={120} /><HiringFunnelStep stage="Offer" count={8} top={320} previous={36} /></div>),
  "interviewer-availability-grid": () => <InterviewerAvailabilityGrid interviewers={[{ id: "a", name: "Ana", free: ["m10", "t14"] }, { id: "b", name: "Bo", free: ["m10", "m14", "t10"] }]} slots={[{ id: "m10", label: "Mon 10:00" }, { id: "m14", label: "Mon 14:00" }, { id: "t10", label: "Tue 10:00" }, { id: "t14", label: "Tue 14:00" }]} />,
  "rejection-reason-picker": () => box(<RejectionReasonPicker reasons={["Skills gap", "Salary expectations", "Role filled", "Withdrew"]} />),
};
