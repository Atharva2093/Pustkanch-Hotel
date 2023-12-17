import React from 'react';
import FootNavbar from './FootNavbar';
import { useNavigate } from 'react-router-dom';

function TermsAndCondition() {
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };

  return (
    <div>
       <h1 className="title text-center mt-2 ">Terms and Conditions</h1>
      <div className="container-fluid text-dark my-3 py-4 shadow justify-content-start text-start" style={{ borderRadius: '15px', padding: '20px' }}>
      

<p>Welcome to pustakanchhotel.com!</p>

<p>These terms and conditions outline the rules and regulations for the use of Pustakanch Hotel Relax Corner's Website, located at pustakanchhotel.com.</p>

<p>By accessing this website, we assume you accept these terms and conditions. Do not continue to use pustakanchhotel.com if you do not agree to take all of the terms and conditions stated on this page.</p>

<p><strong>1. Intellectual Property Rights</strong></p>

<p>All intellectual property rights for the materials on pustakanchhotel.com are owned by Pustakanch Hotel Relax Corner and/or its licensors. All rights are reserved. You may access this website for your own personal use, subject to the restrictions set in these terms and conditions. You must not reproduce, duplicate, copy, sell, rent, or sub-license any material from pustakanchhotel.com. Republishing or redistributing content from this website is prohibited without prior written approval from Pustakanch Hotel Relax Corner.</p>

<p><strong>2. Use of Cookies</strong></p>

<p>We use cookies on pustakanchhotel.com to enhance the user experience. By accessing the website, you agree to the use of cookies in accordance with our Privacy Policy. Cookies are used to retrieve user details and enable the functionality of certain areas of the website. Some of our affiliate/advertising partners may also use cookies.</p>

<p><strong>3. User-Generated Content</strong></p>

<p>Pustakanch Hotel Relax Corner provides certain areas on the website where users can post and exchange opinions and information. Comments and user-generated content do not reflect the views and opinions of Pustakanch Hotel Relax Corner. We do not filter, edit, publish, or review Comments prior to their presence on the website. However, we reserve the right to monitor and remove any Comments that are considered inappropriate, offensive, or in violation of these terms and conditions.</p>

<p>By posting Comments on our website, you warrant and represent that you have the necessary licenses and consents to do so, and that the Comments do not infringe upon any intellectual property rights or contain defamatory, libelous, offensive, or unlawful material.</p>

<p><strong>4. Hyperlinking to Our Content</strong></p>

<p>We allow certain organizations to hyperlink to our website, provided they comply with the following guidelines:</p>

<ul>
    <li>Government agencies, search engines, news organizations, and online directory distributors may link to our website in a manner that is not deceptive and does not falsely imply sponsorship, endorsement, or approval of the linking party and its products/services.</li>
    <li>We may consider and approve link requests from commonly-known consumer and/or business information sources, dot.com community sites, charities, online directory distributors, internet portals, accounting/law/consulting firms, educational institutions, and trade associations.</li>
    <li>Organizations must inform us by sending an e-mail and wait for a response before linking to our website.</li>
    <li>Approved organizations may hyperlink to our website using our corporate name, the URL being linked to, or any other description that makes sense within the context of their site.</li>
    <li>No use of Pustakanch Hotel Relax Corner's logo or artwork is allowed for linking without a trademark license agreement.</li>
</ul>

<p><strong>5. Content Liability</strong></p>

<p>We shall not be held responsible for any content that appears on your website. By linking to our website, you agree to protect and defend us against any claims arising

 from your website. Links should not be interpreted as libelous, obscene, criminal, or in violation of any third party rights.</p>

<p><strong>6. Reservation of Rights</strong></p>

<p>We reserve the right to request the removal of any links or specific link to our website. We may amend these terms and conditions and our linking policy at any time. By continuing to link to our website, you agree to be bound by and comply with the updated terms and conditions.</p>

<p><strong>7. Removal of Links</strong></p>

<p>If you find any offensive links on our website, please contact us, and we will consider your request. While we are not obligated to remove the links, we will assess the situation and respond accordingly.</p>

<p><strong>8. Disclaimer</strong></p>

<p>We make every effort to ensure the information on pustakanchhotel.com is correct and up to date. However, we do not warrant the completeness, accuracy, or availability of the website and its content. We exclude all representations, warranties, and conditions related to the website's use. We do not limit or exclude liability for death or personal injury, fraud or fraudulent misrepresentation, or any liabilities that cannot be excluded under applicable law.</p>

<p>By using pustakanchhotel.com, you agree that Pustakanch Hotel Relax Corner will not be liable for any loss or damage of any nature.</p>

<p>These terms and conditions constitute the entire agreement between you and Pustakanch Hotel Relax Corner regarding the use of pustakanchhotel.com and supersede any prior agreements or understandings.</p>

<p>If you have any questions or concerns about these terms and conditions, please contact us.</p>
<p>Effective Date: 20-06-2023</p>
        
      </div>
      <button className='btn btn-outline-warning' onClick={goBack}>Back</button>
      <FootNavbar />
    </div>
  );
}

export default TermsAndCondition;
