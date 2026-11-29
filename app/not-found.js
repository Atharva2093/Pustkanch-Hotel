import Link from "next/link";
import { PageHead } from "@/components/ui";
export const metadata = { title: "Page not found", robots: { index: false }, alternates: {} };
export default function NotFound() {
  return (
    <div className="wrap">
      <PageHead kicker="404" title="पान सापडले नाही" lead="The page you're looking for doesn't exist or has moved." />
      <div className="row">
        <Link className="btn btn--primary" href="/">Go home</Link>
        <Link className="btn btn--ghost" href="/menu/">See the menu</Link>
      </div>
    </div>
  );
}
