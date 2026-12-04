"use client";

import type { ReactNode } from "react";
import { trackContactClick, trackResumeDownload } from "@/lib/analytics";

type TrackedLinkProps = {
  href: string;
  className?: string;
  download?: string;
  target?: string;
  rel?: string;
  title?: string;
  eventType: "resume_download" | "contact_click";
  channel?: "email" | "phone" | "portfolio_book";
  source: string;
  children: ReactNode;
};

/**
 * Lightweight client anchor wrapper for firing GA4 conversion events from Server Components.
 */
export default function TrackedLink({
  href,
  className,
  download,
  target,
  rel,
  title,
  eventType,
  channel = "email",
  source,
  children
}: TrackedLinkProps) {
  const handleClick = () => {
    if (eventType === "resume_download") {
      trackResumeDownload(source);
    } else {
      trackContactClick(channel, source);
    }
  };

  return (
    <a
      href={href}
      className={className}
      download={download}
      target={target}
      rel={rel}
      title={title}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
