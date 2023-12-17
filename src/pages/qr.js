import React from 'react'
import { BsFacebook,BsYoutube,BsInstagram ,BsBrowserChrome,BsWhatsapp} from "react-icons/bs";
import {Link} from 'react-router-dom';
import logo from "../assets/iconlogo.svg";
import Fullname from "../assets/fullname.svg";
import relax from "../assets/relax.svg";
function qr() {
  return (
    <>
    
        <div className='container-fluid text-center mt-4 '>
        <img  style={{height:'100px',width:'150px'}} src={logo} alt="logo" /><br />
          <img className='fullnamelogo ' src={Fullname} alt="namelogo" />
          <br />
          <img src={relax} class="relax" alt="relax" />
          <h4 className='fw-bold text-center mx-1 '>खाद्यसंस्कृतीत वाचनसंस्कृती रुजवणारं जगातलं पहिलं हॉटेल </h4>
</div>
    <div className='shadow mx-3'>
      <br/>
      <Link className='text-decoration-none '  to="https://pustakanchhotel.com/" target="_blank" rel="noopener noreferrer">
              <h3 className='text-center text-muted '><BsBrowserChrome />&nbsp;Pustakanchhotel.com</h3>
     </Link><br/>
    <Link className='text-decoration-none '  to="https://instagram.com/pustakanchhotel?igshid=MzRlODBiNWFlZA==" target="_blank" rel="noopener noreferrer">
              
                <h3 className='text-center text-muted '><BsInstagram />&nbsp;Instagram</h3>
                </Link><br/>

                
                <Link className='text-decoration-none ' to="https://www.facebook.com/pustakanchhotel?mibextid=ZbWKwL" target="_blank" rel="noopener noreferrer">
              
                <h3 className='text-center text-muted '><BsFacebook   /> &nbsp;Facebook</h3>
                </Link><br/>
                <Link className='text-decoration-none' to="https://youtube.com/@pustakanchhotel" target="_blank" rel="noopener noreferrer">
           
                <h3 className='text-center text-muted'> <BsYoutube   />&nbsp;Youtube</h3></Link><br />
                <Link className='text-decoration-none' to="https://whatsapp.com/channel/0029Va6XxU1Ae5VxoB0RW41I" target="_blank" rel="noopener noreferrer">
           
           <h3 className='text-center text-muted'> <BsWhatsapp/>&nbsp;WhatsApp</h3></Link><br />
                </div>
      
    </>
  )
}

export default qr
