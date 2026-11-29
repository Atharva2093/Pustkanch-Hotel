"use client";
import { useState } from "react";
import Icon from "./Icon";
import { site } from "@/data/site";

export default function ShareButton({ path, title }) {
  const [copied, setCopied] = useState(false);
  const url = site.url + path;

  async function share() {
    if (navigator.share) {
      try { await navigator.share({ title, url }); } catch {} // user cancelled the share sheet
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.open(`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`, "_blank", "noopener");
    }
  }

  return (
    <button type="button" className="btn btn--ghost" onClick={share}>
      <Icon name="share" size={18} /> {copied ? "Link copied" : "Share"}
    </button>
  );
}
