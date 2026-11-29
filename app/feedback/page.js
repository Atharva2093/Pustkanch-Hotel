import MailForm from "@/components/MailForm";
import { PageHead } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({ title: "Feedback", description: "Ate at Pustakanch Hotel, Ozar, Nashik? Tell us about the food, the books and your visit. Your feedback goes straight to the hotel.", path: "/feedback/" });

export default function Feedback() {
  return (
    <div className="wrap">
      <PageHead kicker="अभिप्राय" title="Feedback" lead="How was your food, and your book? We read every message." />
      <MailForm
        subject="Feedback for Pustakanch Hotel"
        submitLabel="Send feedback"
        fields={[
          { name: "name", label: "Full name", required: true, autoComplete: "name" },
          { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", inputMode: "tel", maxLength: 15 },
          { name: "email", label: "Email", type: "email", autoComplete: "email", inputMode: "email" },
          { name: "feedback", label: "Feedback", type: "textarea", required: true, placeholder: "Write here…" },
        ]}
      />
    </div>
  );
}
