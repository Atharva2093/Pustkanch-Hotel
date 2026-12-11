import { site, nav } from "@/data/site";
import { updates } from "@/data/collections";
export const dynamic = "force-static";
export default function sitemap() {
  const paths = [
    ...nav.map((n) => n.href),
    "/privacypolicy/", "/termsandcondition/", "/qr/",
    ...updates.map((u) => `/update/${u.id}/`),
  ];
  const lastModified = new Date();
  return paths.map((p) => ({ url: site.url + p, lastModified, changeFrequency: p === "/" ? "weekly" : "monthly", priority: p === "/" ? 1 : p === "/menu/" ? 0.9 : 0.7 }));
}
