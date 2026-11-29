import { PageHead } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({ title: "Refund Policy", description: "Refund and cancellation policy of Pustakanch Hotel Relax Corner, Ozar, Nashik.", path: "/refundpolicy/" });

export default function Refund() {
  return (
    <div className="wrap prose">
      <PageHead title="Refund Policy" lead="Effective Date: 20-06-2023" />
      <p>Pustakanch Hotel is committed to providing high-quality products and services to our users. If you are not satisfied with a purchase, we offer a refund policy as outlined below.</p>
      <h2>Eligibility for Refund</h2>
      <p>Refunds are only available for products purchased directly from Pustakanch Hotel. If you purchased a product through one of our affiliates, you will need to contact the affiliate directly for a refund.</p>
      <h2>Timeframe for Refund</h2>
      <p>Refunds must be requested within 30 minutes of the original purchase date. Requests made after this timeframe will not be eligible for a refund.</p>
      <h2>Process for Refund</h2>
      <p>To request a refund, please contact us at <a href="mailto:pustakanchhotel@gmail.com">pustakanchhotel@gmail.com</a> with your order number and a description of the issue. Our customer support team will review your request and provide instructions on how to proceed.</p>
      <h2>Refund Amount</h2>
      <p>The amount refunded will be the full purchase price of the product, minus any applicable fees, such as shipping and handling.</p>
      <h2>Exceptions</h2>
      <p>In some cases, refunds may not be available. This includes, but is not limited to, products that have been damaged, misused, or modified.</p>
      <h2>Contact Us</h2>
      <p>If you have any questions about our refund policy, please contact us at <a href="mailto:pustakanchhotel@gmail.com">pustakanchhotel@gmail.com</a></p>
    </div>
  );
}
