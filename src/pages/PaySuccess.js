import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './PaySuccess.css';


function PaySuccess() {
    const navigate = useNavigate();
  // Use the useEffect hook to add the redirect after 5 seconds
  useEffect(() => {
    const redirectTimeout = setTimeout(() => {
      // Redirect to /event after 5 seconds
      navigate('/events');
    }, 5000);

    // Clear the timeout if the component unmounts
    return () => clearTimeout(redirectTimeout);
  });

  return (
    <div>
      <div className='container'>
        <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
          <circle className="checkmark__circle" cx="26" cy="26" r="25" fill="none" />
          <path className="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
        </svg>
      </div>
      <h3 className='text-muted' style={{ marginTop: '-230px' }}>Payment Success</h3>
    </div>
  );
}

export default PaySuccess;
