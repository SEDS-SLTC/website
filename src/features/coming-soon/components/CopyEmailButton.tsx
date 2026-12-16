"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

export interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Email address copied" : `Copy ${email}`}
      className="inline-flex h-8 items-center gap-1.5 rounded-md border border-white/12 bg-white/[0.04] px-2.5 font-mono text-[11px] tracking-[0.12em] text-[#CBD5E1] uppercase transition-colors hover:border-[#7DD3FC]/50 hover:bg-[#4F9CF9]/12 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DD3FC]"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Copy</span>
        </>
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? "Email copied to clipboard" : ""}
      </span>
    </button>
  );
}

