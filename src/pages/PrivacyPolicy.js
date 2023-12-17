import React from 'react';
import FootNavbar from './FootNavbar';
import { useNavigate } from 'react-router-dom';

function PrivacyPolicy() {
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };

  return (
    <>
     <h1 className="title text-center mt-2">Privacy Policy</h1>
    
    <div className="container-fluid text-dark my-3 py-4 shadow justify-content-start text-start" style={{ borderRadius: '15px', padding: '20px' }}>
     
      <p>This privacy policy outlines how Pustakanch Hotel collects, uses, and protects personal information of its users.</p>
      <p><strong>Collection of Personal Information</strong></p>
      <p>We collect personal information when users sign up for our affiliate program, place an order, subscribe to our newsletter, or fill out a form on our website. The information we collect may include names, email addresses, mailing addresses, phone numbers, and payment information.</p>
      <p><strong>Use of Personal Information</strong></p>
      <p>The personal information we collect is used to provide our services, communicate with users, and improve the user experience. We may also use the information to send promotional material or updates on our services.</p>
      <p><strong>Protection of Personal Information</strong></p>
      <p>Pustakanch Hotel takes the protection of personal information very seriously. We use industry-standard security measures to protect the personal information we collect from unauthorized access, misuse, or disclosure.</p>
      <p><strong>Sharing of Personal Information</strong></p>
      <p>Pustakanch Hotel does not sell or rent personal information to third parties. We may share personal information with third-party service providers who assist us in providing our services. These third parties are required to maintain the confidentiality of the information and use it only for the purpose of providing the requested services.</p>
      <p><strong>Cookies</strong></p>
      <p>We use cookies to track user behavior on our website and to personalize the user experience. Cookies are small text files that are stored on the user's device. Users can control the use of cookies through their browser settings.</p>
      <p><strong>Changes to the Privacy Policy</strong></p>
      <p>Pustakanch Hotel reserves the right to make changes to this privacy policy at any time. We will notify users of any changes by posting the updated policy on our website.</p>
      <p><strong>Contact Us</strong></p>
      <p>If you have any questions about this privacy policy or the personal information we collect, please contact us at pustakanchhotel@gmail.com</p>
      <p>Effective Date: 20-06-2023</p>
     
      </div>
      <button className='btn btn-outline-warning' onClick={goBack}>Back</button>
      <FootNavbar />
    
    </>
  );
}

export default PrivacyPolicy;
