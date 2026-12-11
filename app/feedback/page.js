import MailForm from "@/components/MailForm";
import { PageHead } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({ title: "Feedback", description: "Ate at Pustakanch Hotel, Ozar, Nashik? Tell us about the food, the books and your visit. Your feedback goes straight to the hotel.", path: "/feedback/" });

export default function Feedback() {
  return (
    <div className="wrap">
      <PageHead kicker="Feedback" title="अभिप्राय" lead="जेवण आणि पुस्तक कसं वाटलं? आम्ही प्रत्येक संदेश वाचतो." />
      <MailForm
        subject="Feedback for Pustakanch Hotel"
        submitLabel="अभिप्राय पाठवा"
        fields={[
          { name: "name", label: "पूर्ण नाव", required: true, autoComplete: "name" },
          { name: "phone", label: "फोन", type: "tel", autoComplete: "tel", inputMode: "tel", maxLength: 15 },
          { name: "email", label: "ईमेल", type: "email", autoComplete: "email", inputMode: "email" },
          { name: "feedback", label: "अभिप्राय", type: "textarea", required: true, placeholder: "इथे लिहा…" },
        ]}
      />
    </div>
  );
}
