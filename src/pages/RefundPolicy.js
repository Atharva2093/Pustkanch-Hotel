import React from 'react';
import FootNavbar from './FootNavbar';
import { useNavigate } from 'react-router-dom';

function RefundPolicy() {
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };

  return (
    <div>
      <h1 className='mt-2'>Refund Policy</h1>
      <div className="container-fluid text-dark my-3 py-4 shadow justify-content-start text-start" style={{ borderRadius: '15px', padding: '20px' }}>
        <p>Pustakanch Hotel is committed to providing high-quality products and services to our users. If you are not satisfied with a purchase, we offer a refund policy as outlined below.</p>
        <p><strong>Eligibility for Refund</strong></p>
        <p>Refunds are only available for products purchased directly from Pustakanch Hotel. If you purchased a product through one of our affiliates, you will need to contact the affiliate directly for a refund.</p>
        <p><strong>Timeframe for Refund</strong></p>
        <p>Refunds must be requested within 30 minutes of the original purchase date. Requests made after this timeframe will not be eligible for a refund.</p>
        <p><strong>Process for Refund</strong></p>
        <p>To request a refund, please contact us at pustakanchhotel@gmail.com with your order number and a description of the issue. Our customer support team will review your request and provide instructions on how to proceed.</p>
        <p><strong>Refund Amount</strong></p>
        <p>The amount refunded will be the full purchase price of the product, minus any applicable fees, such as shipping and handling.</p>
        <p><strong>Exceptions</strong></p>
        <p>In some cases, refunds may not be available. This includes, but is not limited to, products that have been damaged, misused, or modified.</p>
        <p><strong>Contact Us</strong></p>
        <p>If you have any questions about our refund policy, please contact us at pustakanchhotel@gmail.com</p>
        <p>Effective Date: 20-06-2023</p>
      </div>
      <button className='btn btn-outline-warning' onClick={goBack}>Back</button>
      <FootNavbar />
    </div>
  );
}

export default RefundPolicy;
