"use client";
import { useEffect } from "react";

// Marks images/iframes with data-loaded once they finish (or fail) loading, so the CSS shimmer
// placeholder stops. Runs after hydration, so server HTML and React props never disagree.
export default function LoadedMarker() {
  useEffect(() => {
    const mark = (el) => el?.setAttribute?.("data-loaded", "");
    const onDone = (e) => { if (e.target.tagName === "IMG" || e.target.tagName === "IFRAME") mark(e.target); };
    document.querySelectorAll("img").forEach((img) => { if (img.complete) mark(img); });
    document.addEventListener("load", onDone, true);
    document.addEventListener("error", onDone, true);
    return () => {
      document.removeEventListener("load", onDone, true);
      document.removeEventListener("error", onDone, true);
    };
  }, []);
  return null;
}
