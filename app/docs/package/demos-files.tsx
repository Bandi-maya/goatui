"use client";

import * as React from "react";
import {
  CropCornerTile, FileTypeRow, FolderCountRow, LinkAccessRow, OcrTextCard, RecentFileCard, RenameFileRow, ScanPageEdgeFrame, SelectionActionBar,
  SortViewBar, StorageSourceChips, UploadProgressRow,
} from "@goatui/react";

export const FILES_DEMOS: Record<string, () => React.ReactElement> = {
  "scan-page-edge-frame": () => <div className="flex flex-wrap gap-3"><ScanPageEdgeFrame label="Page 1" defaultValue={{ top: 6, right: 4, bottom: 10, left: 4 }} /><ScanPageEdgeFrame label="Page 2" /></div>,
  "crop-corner-tile": () => <div className="flex flex-col gap-3"><CropCornerTile corner="top-left" defaultX={24} defaultY={18} /><CropCornerTile corner="bottom-right" defaultX={12} defaultY={30} /></div>,
  "file-type-row": () => { const [s, setS] = React.useState<Record<string, boolean>>({ b: true }); const F = [["a", "Lease agreement.pdf", "pdf", "2.4 MB", "Today"], ["b", "Receipt 0412.jpg", "image", "860 KB", "Yesterday"], ["c", "Budget 2026.xlsx", "sheet", "310 KB", "Mon"], ["d", "Site photos.zip", "zip", "48 MB", "Last week"]] as const; return <div className="flex w-full max-w-md flex-col">{F.map((f) => <FileTypeRow key={f[0]} name={f[1]} kind={f[2]} size={f[3]} modified={f[4]} selected={!!s[f[0]]} onSelectedChange={(v) => setS({ ...s, [f[0]]: v })} onOpen={() => {}} />)}</div>; },
  "folder-count-row": () => <div className="flex w-full max-w-md flex-col"><FolderCountRow name="Taxes 2026" items={14} folders={2} modified="Today" /><FolderCountRow name="Receipts" items={1} shared /><FolderCountRow name="Archive" items={0} /></div>,
  "sort-view-bar": () => <div className="flex flex-col gap-3"><SortViewBar /><SortViewBar defaultSort="date" defaultAscending={false} defaultView="grid" /></div>,
  "selection-action-bar": () => { const [n, setN] = React.useState(2); return <div className="flex flex-col gap-3"><SelectionActionBar count={n} total={6} onSelectAll={() => setN(6)} onClear={() => setN(0)} /><SelectionActionBar count={0} total={6} onSelectAll={() => setN(6)} /></div>; },
  "recent-file-card": () => <div className="flex gap-2 overflow-x-auto pb-1"><RecentFileCard name="Lease agreement" tag="PDF" opened="2 h ago" location="Downloads" /><RecentFileCard name="Receipt 0412" tag="IMG" opened="Yesterday" location="Camera" /><RecentFileCard name="Budget 2026 draft" tag="XLS" opened="Mon" location="Cloud" /><RecentFileCard name="Notes" tag="TXT" opened="Last week" /></div>,
  "upload-progress-row": () => <div className="flex w-full max-w-md flex-col gap-2"><UploadProgressRow name="Site photos.zip" state="uploading" progress={42} detail="20 of 48 MB" onPause={() => {}} onCancel={() => {}} /><UploadProgressRow name="Lease.pdf" state="paused" progress={70} onResume={() => {}} onCancel={() => {}} /><UploadProgressRow name="Scan 12.jpg" state="failed" progress={15} detail="No signal" onRetry={() => {}} /><UploadProgressRow name="Receipt.jpg" state="done" progress={100} /><UploadProgressRow name="Notes.txt" state="queued" progress={0} onCancel={() => {}} /></div>,
  "storage-source-chips": () => <StorageSourceChips sources={[{ id: "phone", label: "This phone", free: "12 GB free" }, { id: "sd", label: "SD card", free: "4 GB free" }, { id: "cloud", label: "Cloud drive", offline: true }]} />,
  "ocr-text-card": () => <div className="flex flex-col gap-3"><OcrTextCard language="English" confidence={96} text={"Rental agreement between Harbor Estates and the tenant of 14 Elm Road. The term is twelve months from 1 March, with rent due on the first of each month. A deposit of one month is held until the end of the term."} /><OcrTextCard language="English" confidence={58} text="Rcpt 0412. Total 18.50. Thank y0u." /></div>,
  "rename-file-row": () => <div className="flex w-full max-w-md flex-col gap-3"><RenameFileRow name="scan 0412" extension=".pdf" taken={["lease.pdf"]} /><RenameFileRow name="lease" extension=".pdf" taken={["lease 2.pdf"]} /></div>,
  "link-access-row": () => <div className="flex w-full max-w-md flex-col gap-3"><LinkAccessRow link="goat.files/s/k3j9x2" /><LinkAccessRow link="goat.files/s/p81mwq" defaultAccess="off" /></div>,
};
