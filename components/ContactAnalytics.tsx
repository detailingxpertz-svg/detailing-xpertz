"use client";

import { useEffect } from "react";
import { contactEventForHref, sendContactEvent } from "@/lib/contact-analytics";

export default function ContactAnalytics() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      const name = contactEventForHref(anchor.href, window.location.origin);
      if (name) sendContactEvent(name, { source: "link" });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
