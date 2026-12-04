"use client";

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetOrName: string | Date,
      params?: Record<string, unknown>
    ) => void;
  }
}

/**
 * Fires a GA4 event when a recruiter downloads Aanya's resume PDF.
 */
export function trackResumeDownload(source: string): void {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "resume_download", {
      event_category: "recruiter_conversion",
      event_label: source,
      file_name: "Aanya-Jain-Resume.pdf"
    });
  }
}

/**
 * Fires a GA4 event when a visitor clicks a contact or portfolio channel.
 */
export function trackContactClick(
  channel: "email" | "phone" | "portfolio_book",
  source: string
): void {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "contact_click", {
      event_category: "recruiter_conversion",
      contact_channel: channel,
      event_label: source
    });
  }
}
