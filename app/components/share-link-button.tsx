"use client";

import { useEffect, useRef, useState } from "react";
import { LinkIcon } from "./icons";

export function ShareLinkButton() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Clipboard unavailable (e.g. insecure context) — still confirm the action.
    }
    setCopied(true);
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center gap-1 px-4 py-1 bg-light-surface border border-light-outline-variant rounded font-label text-label-md font-medium text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-150 ease-out"
    >
      <LinkIcon className="w-3.5 h-3.5" />
      <span aria-live="polite">{copied ? "Link copied" : "Share link"}</span>
    </button>
  );
}