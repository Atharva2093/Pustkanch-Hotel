import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import './FootNavbar.css';
import { BiHomeSmile } from 'react-icons/bi';
import { ImSpoonKnife } from 'react-icons/im';
import { RxUpdate } from 'react-icons/rx';
import { IoNotificationsOutline } from 'react-icons/io5';
import { AiOutlineMenu } from 'react-icons/ai';
import { Offcanvas } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function FootNavbar() {
  const location = useLocation();
  const [showOffcanvas, setShowOffcanvas] = React.useState(false);

  const handleToggleOffcanvas = () => {
    setShowOffcanvas((prevShowOffcanvas) => !prevShowOffcanvas);
  };

  return (
    <>
      <div className="foot-nav ">
        <Navbar expand="sm" variant="light" fixed="bottom">
          <div className="container-fluid text-dark shadow mx-1" id="cf">
            <Link className={`navlink ${location.pathname === '/' ? 'active' : ''}`} to="/">
              <span className="icon text-muted ">
                <BiHomeSmile className={`ic ${location.pathname === '/' ? 'active' : ''}`}/>
              </span>
              <h6 className={`ic ${location.pathname === '/' ? 'active' : ''}`}>Home</h6>
            </Link>
            <Link className={`navlink ${location.pathname === '/update' ? 'active' : ''}`} to="/update">
              <span className="icon text-muted" >
                <RxUpdate className={`ic ${location.pathname === '/update' ? 'active' : ''}`} />
              </span>
              <h6 className={`ic ${location.pathname === '/update' ? 'active' : ''}`}>Updates</h6>
            </Link>
            <Link className={`navlink ${location.pathname === '/menu' ? 'active' : ''}`} to="/menu">
              <div className="menu">
                <div className="menu-icon">
                  <ImSpoonKnife className={`ic ${location.pathname === '/menu' ? 'active' : ''}`}/>
                </div>
                <h6 className={`mt-2 ic ${location.pathname === '/menu' ? 'active' : ''}`}>Menu</h6>
              </div>
            </Link>
            <Link className={`navlink ${location.pathname === '/events' ? 'active' : ''}`} to="/events">
              <span className="icon text-muted">
                <IoNotificationsOutline className={`ic ${location.pathname === '/events' ? 'active' : ''}`}/>
              </span>
              <h6  className={`ic ${location.pathname === '/events' ? 'active' : ''}`}> Events</h6>
            </Link>
            <Link className="navlink" onClick={handleToggleOffcanvas}>
              <span className="icon text-muted">
                <AiOutlineMenu  />
              </span>
              <h6>More</h6>
            </Link>
          </div>
        </Navbar>
      </div>
      <Offcanvas
  show={showOffcanvas}
  onHide={() => setShowOffcanvas(false)}
  placement="end text-center" 
  className="side-nav" 
  
>
  <Offcanvas.Header closeButton>
    &nbsp;
  </Offcanvas.Header>
<Offcanvas.Body className="offbody fw-bold ">
    <Link id="offlink" className={`offnav ${location.pathname === '/aajinbadal' ? 'active' : ''}`} to="/aajinbadal">
      आजी विषयी
    </Link>
    <Link id="offlink" className={`offnav ${location.pathname === '/gallery' ? 'active' : ''}`} to="/gallery">
      Gallery
    </Link>
    <Link id="offlink" className={`offnav ${location.pathname === '/videos' ? 'active' : ''}`} to="/videos">
      Videos
    </Link>
    <Link id="offlink" className={`offnav ${location.pathname === '/news' ? 'active' : ''}`} to="/news">
      News
    </Link>  
    <Link id="offlink" className={`offnav ${location.pathname === '/aboutus' ? 'active' : ''}`} to="/aboutus">
      About Us
    </Link>
    <Link id="offlink" className={`offnav ${location.pathname === '/feedback' ? 'active' : ''}`} to="/feedback">
      Feedback
    </Link>
    <Link id="offlink" className={`offnav ${location.pathname === '/groupbooking' ? 'active' : ''}`} to="/groupbooking">
      Group Booking
    </Link>
  </Offcanvas.Body>
</Offcanvas>

    </>
  );
}

export default FootNavbar;
