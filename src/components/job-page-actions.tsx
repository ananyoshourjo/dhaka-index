"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Check, Link2 } from "lucide-react";

const actionClass = "inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4";

export function JobPageActions({ path }: { path: string }) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);

  function goBack() {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(new URL(path, window.location.origin).href);
      setCopied(true);
      setError(false);
    } catch {
      setError(true);
    }
  }

  return (
    <div className="mb-6 sm:mb-8">
      <div className="flex items-center justify-between gap-4">
        <button type="button" className={actionClass} onClick={goBack}>
          <ArrowLeft className="size-4" aria-hidden="true" />Back
        </button>
        <button type="button" className={actionClass} onClick={copyLink}>
          <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
          {copied ? <Check className="size-4" aria-hidden="true" /> : <Link2 className="size-4" aria-hidden="true" />}
        </button>
      </div>
      {error ? <p role="status" className="text-right text-xs text-muted-foreground">Copy the link from your browser’s address bar.</p> : null}
    </div>
  );
}
