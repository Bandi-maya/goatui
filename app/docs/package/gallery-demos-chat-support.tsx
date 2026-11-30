"use client";

import * as React from "react";
import {
  SupportTicketCard, TicketThread, CannedRepliesPicker, TypingIndicator,
  AgentStatusList, SatisfactionSurvey, HelpCenterResults, AnnouncementPopover,
  LiveChatLauncher, OfflineMessageCard, VisitorInfoCard, ChatTranscriptCard,
} from "@goatui/react";

export const GALLERY_DEMOS_CHAT_SUPPORT: Record<string, () => React.ReactElement> = {
  "support-ticket-card": () => <SupportTicketCard />,
  "ticket-thread": () => <TicketThread />,
  "canned-replies-picker": () => <CannedRepliesPicker />,
  "typing-indicator": () => <TypingIndicator />,
  "agent-status-list": () => <AgentStatusList />,
  "satisfaction-survey": () => <SatisfactionSurvey />,
  "help-center-results": () => <HelpCenterResults />,
  "announcement-popover": () => <AnnouncementPopover />,
  "live-chat-launcher": () => <LiveChatLauncher />,
  "offline-message-card": () => <OfflineMessageCard />,
  "visitor-info-card": () => <VisitorInfoCard />,
  "chat-transcript-card": () => <ChatTranscriptCard />,
};
