"use client";

import { useEffect } from "react";

/** Starts the PDF download once, after the page (and its page view) has loaded. */
export default function StartDownload({ href }: { href: string }) {
  useEffect(() => {
    const t = window.setTimeout(() => {
      const a = document.createElement("a");
      a.href = href;
      a.download = "";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }, 600);
    return () => window.clearTimeout(t);
  }, [href]);
  return null;
}
