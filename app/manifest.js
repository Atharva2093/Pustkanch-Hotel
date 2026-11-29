import { site } from "@/data/site";
export const dynamic = "force-static";
export default function manifest() {
  return {
    name: site.nameMr,
    short_name: site.nameMr,
    description: site.tagline,
    start_url: "/",
    display: "standalone",
    theme_color: "#8E2232",
    background_color: "#F7F4EE",
    icons: [
      { src: "/logo192.png", sizes: "192x192", type: "image/png" },
      { src: "/logo512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
