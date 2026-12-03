"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

// One delegated listener records every WhatsApp, phone and email click on the
// site, including links rendered by server components. Mark the GA4 events
// "click_whatsapp", "click_call" and "click_email" as key events in GA4.
export default function ClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") || "";
      const label = (link.textContent || link.getAttribute("aria-label") || "").trim().slice(0, 80);
      if (href.includes("wa.me/") || href.includes("api.whatsapp.com")) {
        trackEvent("click_whatsapp", { link_text: label });
      } else if (href.startsWith("tel:")) {
        trackEvent("click_call", { phone_number: href.slice(4), link_text: label });
      } else if (href.startsWith("mailto:")) {
        trackEvent("click_email", { link_text: label });
      }
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
