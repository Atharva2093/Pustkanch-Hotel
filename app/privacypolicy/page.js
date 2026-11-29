import { PageHead } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({ title: "Privacy Policy", description: "How Pustakanch Hotel collects, uses and protects personal information.", path: "/privacypolicy/" });

export default function Privacy() {
  return (
    <div className="wrap prose">
      <PageHead title="Privacy Policy" lead="Effective Date: 20-06-2023" />
      <p>This privacy policy outlines how Pustakanch Hotel collects, uses, and protects personal information of its users.</p>
      <h2>Collection of Personal Information</h2>
      <p>We collect personal information when users sign up for our affiliate program, place an order, subscribe to our newsletter, or fill out a form on our website. The information we collect may include names, email addresses, mailing addresses, phone numbers, and payment information.</p>
      <h2>Use of Personal Information</h2>
      <p>The personal information we collect is used to provide our services, communicate with users, and improve the user experience. We may also use the information to send promotional material or updates on our services.</p>
      <h2>Protection of Personal Information</h2>
      <p>Pustakanch Hotel takes the protection of personal information very seriously. We use industry-standard security measures to protect the personal information we collect from unauthorized access, misuse, or disclosure.</p>
      <h2>Sharing of Personal Information</h2>
      <p>Pustakanch Hotel does not sell or rent personal information to third parties. We may share personal information with third-party service providers who assist us in providing our services. These third parties are required to maintain the confidentiality of the information and use it only for the purpose of providing the requested services.</p>
      <h2>Cookies</h2>
      <p>We use cookies to track user behavior on our website and to personalize the user experience. Cookies are small text files that are stored on the user&apos;s device. Users can control the use of cookies through their browser settings.</p>
      <h2>Changes to the Privacy Policy</h2>
      <p>Pustakanch Hotel reserves the right to make changes to this privacy policy at any time. We will notify users of any changes by posting the updated policy on our website.</p>
      <h2>Contact Us</h2>
      <p>If you have any questions about this privacy policy or the personal information we collect, please contact us at <a href="mailto:pustakanchhotel@gmail.com">pustakanchhotel@gmail.com</a></p>
    </div>
  );
}
