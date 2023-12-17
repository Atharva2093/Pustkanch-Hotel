import React from 'react';
// import Spinner from 'react-bootstrap/Spinner';
import Logo from '../assets/iconlogo.svg';
import Fullname from "../assets/fullname.svg";
import './Loader.css';

function Loader() {
  return (
    // <Spinner animation="border" role="status">
    //   <span className="visually-hidden">Loading...</span>
    // </Spinner>
    <div className='container text-center'>
      <div className="centered-container" >
      <img src={Logo} alt="Logo"  className="centered-image mb-2" />
      <br/>
      <img src={Fullname} alt="NameLogo mt-2"  className="namelogo"  width="150px" height="150px"/>
    </div>
    
    </div>
  );
}

export default Loader;
