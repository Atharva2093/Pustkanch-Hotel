import React from 'react'
import "./Home.css";
import ImageSlider from './ImageSlider';
import logo from "../assets/iconlogo.svg";
import Fullname from "../assets/fullname.svg";
import relax from "../assets/relax.svg";
import aajipost from "../assets/aajipost.webp"
import { FaPhoneAlt, FaMapMarkerAlt, FaStar, FaClock } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { AiFillHeart } from "react-icons/ai"
import { Link } from 'react-router-dom';
import Abhinav from './Abhinav';
import Samajik from './Samajik';
import FootNavbar from './FootNavbar';
import TestimonialSection from './TestimonialSection';
import { FcGoogle } from "react-icons/fc";
import ContactUs from './ContactUs';
import OurServices from './OurServices';
import { BsFacebook,BsYoutube,BsInstagram } from "react-icons/bs";
import { Helmet } from 'react-helmet';


export default function Home() {
  return (
    <>
     <Helmet>
      <title>Pustakanch Hotel</title>
      <meta name="description" content="खाद्यसंस्कृतीत वाचनसंस्कृती रुजवणारं जगातलं पहिलं हॉटेल" /> 
     <meta name="keywords" content="Pustakancha Hotel,Nashik,Hotel,Aajinch Hotel,pustkancha" />
     <link rel='canonical' href="https://pustakanchhotel.com/" />
     <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="पुस्तकांचं हॉटेल" />
        <meta name="twitter:description" content="खाद्यसंस्कृतीत वाचनसंस्कृती रुजवणारं जगातलं पहिलं हॉटेल" />
        <meta name="twitter:image" content={logo} />
        <link rel="icon" href={logo} />

  <meta name="googlebot" content="index"/>
  <meta name="robots" content="index" />
  <meta name="googlebot" content="follow" />
  <meta name="robots" content="follow" />
  <meta property="og:title" content="पुस्तकांचं हॉटेल"/>
  <meta property="og:description" content="खाद्यसंस्कृतीत वाचनसंस्कृती रुजवणारं जगातलं पहिलं हॉटेल." />
  <meta property="og:image" content={logo} />
   <meta property="og:url" content="https://pustakanchhotel.com/" />
 
  <meta property="og:type" content="website" />
  <meta http-equiv="content-language" content="en-US" />
    <meta http-equiv="content-language" content="mr-IN" />
     </Helmet>
      <div className='main'>
        <ImageSlider />
        <div className='logo'>
          <img className="logoimg" src={logo} alt="logo" />
        </div>
        <div className='container-fluid text-center '>
          <img className='fullnamelogo ' src={Fullname} alt="namelogo" />
          <br />
          <img src={relax} class="relax" alt="relax" />
          <h4 className='fw-bold text-center mx-1 lh-lg'>खाद्यसंस्कृतीत वाचनसंस्कृती रुजवणारं जगातलं पहिलं हॉटेल </h4>

          <div className='parent text-center  '>
            <Link to='tel:+919922946622' style={{ textDecoration: 'none' }}>
              <div className='child text-center '>
                <div className='icon-bg text-center'>
                  <FaPhoneAlt />
                </div>
                <h6 className='mt-1 text-muted' >Call</h6>
              </div>
            </Link>
            <Link to='https://wa.link/vex741' style={{ textDecoration: 'none' }}>
              <div className='child'>
                <div className='icon-bg text-center '>
                  <IoLogoWhatsapp />
                </div>
                <h6 className='mt-1 text-muted' >Whatsapp</h6>
              </div>
            </Link>
            <Link to='https://goo.gl/maps/YbTxMxL55Mg4Pk3h8' style={{ textDecoration: 'none' }}>
              <div className='child'>
                <div className='icon-bg text-center '>
                  <FaMapMarkerAlt />
                </div>
                <h6 className='mt-1 text-muted' >Direction</h6>
              </div>
            </Link>

            {/* <Link to='#' style={{ textDecoration: 'none' }} >
              <div className='child'>
                <div className='icon-bg text-center '>
                  <AiFillHeart />
                </div>
                <h6 className='mt-1 text-muted' >Donation</h6>
              </div>
            </Link> */}
          </div>
        </div>
        <section className='snkalpana mt-2'>
          <h1 className='text-center fw-bold ' style={{ color: '#8F2A34' }}>
           -&nbsp;संकल्पना&nbsp;-
          </h1>
          <br/>
          <div className='tex-center px-2'>
            <p >
            हॉटेलमध्ये आल्यावर जेवणाची ऑर्डर येइपर्यंत पुस्तकाशी मैत्री व्हावी अन् त्यातून वाचनाची गोडी लागावी, या संकल्पनेतून उभे राहिलेले ‘पुस्तकांचे हॉटेल’ वाचन चळवळीला एक नवी दिशा देत आहे. मोबाइलचा मर्यादित वापर करून प्रत्येकाने वाचनाकडे वळावे ही आजीची आग्रही भूमिका आहे
            </p>
          </div>
        </section>
        <section className='px-2'>
          <Abhinav />
          <br />
          <OurServices />
          <br />
          <Samajik />
        </section>
        {/* <section>
<div className="custom-container   mt-2 px-2">
  <img src={aajipost} className="aajipost" alt="Aaji Post" style={{ height:'auto', maxWidth:'80%' }}/>
</div>
</section> */}

        {/* <section >
<div className='container-fluid text-dark my-4 shadow text-white text-center'> 
<TestimonialSection/>
</div>
</section> */}

        <section className="mt-1">

          <div className="container-fluid text-dark my-3 py-3 shadow text-white text-center" >
            <h1 className='text-center fw-bold' style={{ color: '#8F2A34' }}>
            Our Rating
            </h1>
            <div className='parent-rating mb-2 px-2'>
              <div className='child-rating'>

                <div style={{ fontSize: '40px' }}><FcGoogle /></div>
                <h6 className='text-center text-muted'>Google</h6>
                <span className='text-muted'>4.3</span>
                <span style={{ color: '#FFD700' }}><FaStar /></span>
                <span style={{ color: '#FFD700' }}><FaStar /></span>
                <span style={{ color: '#FFD700' }}><FaStar /></span>
                <span style={{ color: '#FFD700' }}><FaStar /></span>
                <span className='text-muted'><FaStar /></span>

              </div>
              <div className='child-rating'>

                <div style={{ fontSize: '40px' }}><span className='fw-bold' style={{ color: '#1174C0' }}>J</span><span className='fw-bold' style={{ color: '#FE6C02' }}>d</span></div>
                <h6 className='text-center text-muted'>JustDial</h6>

                <span className='text-muted'>4.2</span>
                <span style={{ color: '#FFD700' }}><FaStar /></span>
                <span style={{ color: '#FFD700' }}><FaStar /></span>
                <span style={{ color: '#FFD700' }}><FaStar /></span>
                <span style={{ color: '#FFD700' }}><FaStar /></span>
                <span className='text-muted' ><FaStar /></span>

              </div>
            </div>
          </div>
        </section>
        <section>
          <div className="container-fluid text-dark my-1 py-3 shadow text-white text-center" >
            <h1 className='text-center fw-bold py-2' style={{ color: '#8F2A34' }}>
            We're Here For You 
            </h1>
            <div className='parent-address mb-2 px-2'>
              <div className='child'>
                <span style={{ fontSize: '30px', color: '#8F2A34' }}>
                  <FaMapMarkerAlt />
                </span>
                <h3 className='' style={{ color: '#1d1d1f' }}>
                  Address
                </h3>
                <p className='text-muted text-center'>
                  Pustakanch Hotel Relax Corner,
                  10th Mile, Mumbai-Agra Highway, Ozer(Mig),Nashik,Maharashtra,
                  India-422206
                </p>
              </div>
              <div className='child'>
                <span style={{ fontSize: '30px', color: '#8F2A34' }}>
                  <FaClock />
                </span>
                <h3 className='' style={{ color: '#1d1d1f' }}>
                  Opening hours
                </h3>
                <p className='text-muted text-center'>
                  Every Day
                  <br />
                  8:00 AM - 10:00 PM
                </p>
              </div>
            </div>

          </div>
        </section>
        <section>
        <div className="container-fluid text-dark my-1 py-3 shadow text-white text-center" >
            <h1 className='text-center fw-bold py-2' style={{ color: '#8F2A34' }}>
            Connect Us 
            </h1>
            <div className='parent-social mb-2'>
              <div className='child-social'>
              <Link className='text-decoration-none' to="https://www.facebook.com/pustakanchhotel?mibextid=ZbWKwL" target="_blank" rel="noopener noreferrer">
                <div style={{ fontSize: '40px',color:'#1876F2 ' }} ><BsFacebook   /></div>
                <h6 className='text-center text-muted'>Facebook</h6>
                </Link>
                </div>
                

                <div className='child-social'>
                <Link className='text-decoration-none' to="https://youtube.com/@pustakanchhotel" target="_blank" rel="noopener noreferrer">
                <div style={{ fontSize: '40px',color:'#FE0001 ' }}><BsYoutube   /></div>
                <h6 className='text-center text-muted'>Youtube</h6>
                </Link>
                </div>
                

                <div className='child-social'>
                <Link className='text-decoration-none'  to="https://instagram.com/pustakanchhotel?igshid=MzRlODBiNWFlZA==" target="_blank" rel="noopener noreferrer">
                <div  style={{ fontSize: '40px' , color:'#ffff'}} ><BsInstagram  id="insta"/></div>
                <h6 className='text-center text-muted'>Instagram</h6>
                </Link>
                </div>
            </div>
          </div>
        </section>
        <section >
          <ContactUs />
          
        </section>
        <section className='mb-4'>
         
          <div className='row mb-2'>
            <div className='col-12  col-md-6 text-center  '>
              <div className="d-flex text-center justify-content-center  my-2 ">
                <Link className="text-muted mx-2 text-decoration-none" to={`/termsandcondition`}>Terms & Condition</Link>

                <Link className="text-muted mx-2  text-decoration-none" to={`/refundpolicy`}>Refund Policy</Link>

                <Link className="text-muted mx-2  text-decoration-none" to={`/privacypolicy`}>Privacy Policy</Link>

              </div>
            </div>
            <div className='col-12  col-md-6 text-center '>
              <Link className="text-muted mx-2  mb-2 text-decoration-none" to={`mailto:shivkalp.itservices@gmail.com`}>Developed By:&nbsp;Shivkalp IT Services</Link><Link className='text-decoration-none text-muted' to='tel:+919922338265'>(+919922338265)</Link>
              <br />
            </div>
          </div>
          
        </section>
      </div>
      <FootNavbar />
    </>
  )
}
