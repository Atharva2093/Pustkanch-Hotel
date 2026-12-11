import Link from "next/link";
import { PageHead } from "@/components/ui";
export const metadata = { title: "Page not found", robots: { index: false }, alternates: {} };
export default function NotFound() {
  return (
    <div className="wrap">
      <PageHead kicker="404" title="पान सापडले नाही" lead="तुम्ही शोधत असलेलं पान अस्तित्वात नाही किंवा हलवलं गेलं आहे." />
      <div className="row">
        <Link className="btn btn--primary" href="/">मुख्यपृष्ठावर जा</Link>
        <Link className="btn btn--ghost" href="/menu/">मेनू पहा</Link>
      </div>
    </div>
  );
}
