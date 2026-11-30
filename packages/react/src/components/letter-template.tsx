"use client";

import * as React from "react";
import { paper } from "../lib/doc-kit";
import { cn } from "../lib/utils";

export interface LetterTemplateProps {
  sender: { name: string; address?: string };
  recipient: { name: string; address?: string };
  date: string;
  subject?: string;
  /** Salutation. Default "Dear {recipient name},". */
  salutation?: string;
  /** Body paragraphs. */
  paragraphs: readonly string[];
  /** Closing such as "Sincerely,". Default "Sincerely,". */
  closing?: string;
  className?: string;
}

/** Formal letter layout: sender, date, recipient, subject, body and sign-off. */
function LetterTemplate({ sender, recipient, date, subject, salutation, paragraphs, closing = "Sincerely,", className }: LetterTemplateProps) {
  return (
    <article aria-label="Letter" className={cn("mx-auto w-full max-w-xl rounded-lg p-10 text-sm leading-6", paper, className)}>
      <address className="text-right not-italic"><strong>{sender.name}</strong><br />{sender.address}</address>
      <p className="mt-6">{date}</p>
      <address className="mt-6 not-italic">{recipient.name}<br />{recipient.address}</address>
      {subject && <p className="mt-6 font-semibold">Re: {subject}</p>}
      <p className="mt-6">{salutation ?? `Dear ${recipient.name},`}</p>
      {paragraphs.map((p, i) => <p key={i} className="mt-3">{p}</p>)}
      <p className="mt-6">{closing}</p>
      <p className="mt-8 font-semibold">{sender.name}</p>
    </article>
  );
}

export { LetterTemplate };
