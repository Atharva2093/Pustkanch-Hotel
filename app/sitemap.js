import { site, nav } from "@/data/site";
import { updates } from "@/data/collections";
export const dynamic = "force-static";
export default function sitemap() {
  const paths = [
    ...nav.map((n) => n.href),
    "/privacypolicy/", "/termsandcondition/", "/refundpolicy/", "/qr/",
    ...updates.map((u) => `/update/${u.id}/`),
  ];
  return paths.map((p) => ({ url: site.url + p }));
}
