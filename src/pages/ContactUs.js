import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { toast } from 'react-toastify';


const ContactUs = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      toast.error('Please fill in all fields.');
      return;
    }

    try {
      const response = await axios.post('https://api.pustakanchhotel.com/api/addcontactus', { name, email, message });
      setName('');
      setEmail('');
      setMessage('');
      toast.success('Message sent successfully!');
    } catch (error) {
    //   console.error(error);
      toast.error('An error occurred. Please try again later.');
    }
  };

  return (
    <>

  <div className='row '>
   
    <div className='col-12  col-md-6 text-center'>
    <div className="container-fluid text-dark my-4 py-5 shadow ">
    <h1 className='text-center fw-bold' style={{ color: '#8F2A34' }}>
Contact Us
</h1>
<br/>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className='form-label fw-bold' htmlFor="name">Name</label>
          <input
            type="text"
            className="form-control"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder='John Doe'
            required
          />
        </div>
        <div className="form-group">
          <label className='form-label fw-bold' htmlFor="email">Email</label>
          <input
            type="email"
            className="form-control"
            id="email"
            value={email}
            placeholder='example@gmail.com'
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label className='form-label fw-bold' htmlFor="message">Message</label>
          <textarea
            className="form-control"
            id="message"
            placeholder='Type a message'
            rows="5"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>
        </div>
        <button type="submit" className="btn btn-outline-warning mt-2 w-50">
          Submit
        </button>
      </form>
    </div>
    </div>
    <div className='col-12 col-md-6 text-center'>
    <div className="my-3 py-2 text-center">
    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3747.5048434282003!2d73.90036927490124!3d20.07117258134929!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddc3c5182e90dd%3A0xb7f6d566d21e2204!2sAajicha%20Pusatakanacha%20Hotel%20Relax%20Corner!5e0!3m2!1sen!2sin!4v1687088888936!5m2!1sen!2sin" 
    width="80%" height="520" style={{border:0}} allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      
      </div>
    </div>
    </div>
    </>
  );
};

export default ContactUs;
