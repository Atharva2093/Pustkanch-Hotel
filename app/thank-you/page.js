import Link from "next/link";
import { PageHead } from "@/components/ui";

// FormSubmit redirects here (`_next`) after a Contact or Feedback message is sent.
export const metadata = { title: "धन्यवाद", robots: { index: false }, alternates: {} };

export default function ThankYou() {
  return (
    <div className="wrap">
      <PageHead kicker="Thank you" title="धन्यवाद" lead="तुमचा संदेश मिळाला. आम्ही लवकरच तुमच्याशी संपर्क साधू. Your message has been sent — we'll get back to you soon." />
      <div className="row">
        <Link className="btn btn--primary" href="/">Home</Link>
        <Link className="btn btn--ghost" href="/menu/">मेनू पहा</Link>
      </div>
    </div>
  );
}
