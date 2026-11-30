"use client";

import * as React from "react";
import {
  AbsenteeBidRow, AuctionClockTile, BidIncrementPanel, BidTraceRow, BuyerPremiumBreakdown, ConditionReportRow, LotPhotoStrip, LotSummaryCard, OutbidNotice,
  ProxyBidRow, ReserveStatusChip, WonLotCard,
} from "@goatui/react";

export const AUCTION_DEMOS: Record<string, () => React.ReactElement> = {
  "auction-clock-tile": () => <div className="flex flex-col gap-3"><AuctionClockTile lot="Lot 14" secondsLeft={93784} /><AuctionClockTile lot="Lot 22" secondsLeft={184} /></div>,
  "bid-increment-panel": () => { const [c, setC] = React.useState(1200); return <BidIncrementPanel current={c} increments={[50, 100, 250]} leader="other" bidderCount={5} onPlaceBid={setC} />; },
  "bid-trace-row": () => <ul className="flex w-full max-w-md flex-col"><BidTraceRow bidder="Paddle 41" amount={1500} when="2 min ago" channel="phone" leading /><BidTraceRow bidder="Paddle 7" amount={1400} when="3 min ago" mine channel="online" /><BidTraceRow bidder="Paddle 12" amount={1300} when="6 min ago" channel="room" /><BidTraceRow bidder="Proxy" amount={1200} when="9 min ago" channel="proxy" /></ul>,
  "proxy-bid-row": () => <ProxyBidRow minimum={1550} />,
  "reserve-status-chip": () => <div className="flex flex-wrap gap-2"><ReserveStatusChip state="not-met" gap={300} /><ReserveStatusChip state="met" /><ReserveStatusChip state="none" /></div>,
  "lot-summary-card": () => <div className="flex flex-wrap gap-3"><LotSummaryCard lotNumber="14" title="Oak writing desk, 1930s" detail="Three drawers, original brass" currentBid={1500} bids={9} watchers={23} closes="Closes Sat 14:00" /><LotSummaryCard lotNumber="15" title="Brass ship clock" currentBid={320} bids={2} watchers={6} closes="Closes Sat 14:10" defaultWatching /></div>,
  "outbid-notice": () => <OutbidNotice lot="Lot 14" newBid={1500} yourBid={1400} nextMin={1550} />,
  "lot-photo-strip": () => <LotPhotoStrip photos={[{ id: "1", alt: "Front view" }, { id: "2", alt: "Drawer detail" }, { id: "3", alt: "Maker mark" }, { id: "4", alt: "Back panel" }, { id: "5", alt: "Top surface" }, { id: "6", alt: "Side" }]} />,
  "buyer-premium-breakdown": () => <BuyerPremiumBreakdown hammer={1500} premiumPercent={22} taxPercent={8} flatFee={15} />,
  "won-lot-card": () => <WonLotCard lotNumber="14" title="Oak writing desk, 1930s" hammer={1500} total={1992.6} payBy="Pay by Fri 6 Dec" collection="Collect from the saleroom, Mon to Wed, 10:00 to 16:00." />,
  "condition-report-row": () => <div className="flex w-full max-w-md flex-col"><ConditionReportRow area="Frame" grade="good" note="Light surface scratches on the top." defaultOpen /><ConditionReportRow area="Drawers" grade="fair" note="Second drawer sticks in humid weather." /><ConditionReportRow area="Hardware" grade="excellent" /><ConditionReportRow area="Finish" grade="poor" note="Old repair to the left edge." /></div>,
  "absentee-bid-row": () => <ul className="flex w-full max-w-md flex-col gap-2"><AbsenteeBidRow lot="14" title="Oak writing desk" amount={1600} status="placed" onEdit={() => {}} onCancel={() => {}} /><AbsenteeBidRow lot="22" title="Brass ship clock" amount={400} status="leading" /><AbsenteeBidRow lot="31" title="Map chest" amount={900} status="outbid" /></ul>,
};
