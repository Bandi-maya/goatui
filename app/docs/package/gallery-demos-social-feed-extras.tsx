"use client";

import * as React from "react";
import {
  TrendingTopicRow, HashtagChipRow, AudiencePickerRow, FollowRequestCard,
  BioLinkCard, InterestPickerGrid, ContentWarningCover, WhyThisPostRow,
  MilestoneCelebrationCard, VerificationRequestCard, CommunityRulesCard, BlockedAccountsRow,
} from "@goatui/react";

export const GALLERY_DEMOS_SOCIAL_FEED_EXTRAS: Record<string, () => React.ReactElement> = {
  "trending-topic-row": () => <TrendingTopicRow />,
  "hashtag-chip-row": () => <HashtagChipRow />,
  "audience-picker-row": () => <AudiencePickerRow />,
  "follow-request-card": () => <FollowRequestCard />,
  "bio-link-card": () => <BioLinkCard />,
  "interest-picker-grid": () => <InterestPickerGrid />,
  "content-warning-cover": () => <ContentWarningCover />,
  "why-this-post-row": () => <WhyThisPostRow />,
  "milestone-celebration-card": () => <MilestoneCelebrationCard />,
  "verification-request-card": () => <VerificationRequestCard />,
  "community-rules-card": () => <CommunityRulesCard />,
  "blocked-accounts-row": () => <BlockedAccountsRow />,
};
