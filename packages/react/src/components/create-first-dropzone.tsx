"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { EmptyStateWorker as EmptyState, type EmptyStatePropsWorker as EmptyStateProps } from "./empty-state-worker";
import { PlusIcon } from "../lib/select-shared";

export interface CreateFirstDropzoneProps extends EmptyStateProps {
  /** Called with files dropped onto the dropzone. */
  onFiles?: (files: FileList) => void;
}

/** Migration of gallery EmptyV15 (Alerts): create-first / upload dropzone empty state. */
export const CreateFirstDropzone = React.forwardRef<HTMLDivElement, CreateFirstDropzoneProps>(function CreateFirstDropzone(
  { title = "Drop files here", message = "or click to upload your first file", actionLabel = "Browse files", onFiles, className, ...props }, ref
) {
  const [dragOver, setDragOver] = React.useState(false);
  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragOver(false);
        if (e.dataTransfer.files.length) onFiles?.(e.dataTransfer.files);
      }}
      className={cn(dragOver && "[&>div]:border-primary [&>div]:bg-primary/5")}
    >
      <EmptyState
        ref={ref}
        icon={<PlusIcon className="size-8" />}
        title={title}
        message={message}
        actionLabel={actionLabel}
        className={className}
        {...props}
      />
    </div>
  );
});
