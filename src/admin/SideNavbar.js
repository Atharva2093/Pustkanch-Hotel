import React from 'react';
import './SideNavbar.css'
import { Link } from 'react-router-dom';


class SideNav extends React.Component {
  openNav() {
    document.getElementById("mySidenav").style.width = "250px";
    document.getElementById("main").style.marginLeft = "250px";
  }

  closeNav() {
    document.getElementById("mySidenav").style.width = "0";
    document.getElementById("main").style.marginLeft = "0";
  }

  render() {
    return (
      <div>
        <div id="mySidenav" className="sidenav">
        <h4 className="closebtn" style={{ cursor: "pointer",}} onClick={this.closeNav}>&times;</h4>
        <Link className='Link' to="/admin/dashboard">Home</Link>
        <Link className='Link' to="/admin/slide">Slide</Link>
        <Link className='Link' to="/admin/socialwork">Social Work</Link>
        <Link className='Link' to="/admin/updates">Updates</Link>
        <Link className='Link' to="/admin/events">Manage Events</Link>
        <Link className='Link' to="/admin/events/freebooking">Free Booking</Link>
        <Link className='Link' to="/admin/events/paidbooking">Paid Booking</Link>
        <Link className='Link' to="/admin/news">News</Link>
        <Link className='Link' to="/admin/gallery">Gallery</Link>
        <Link className='Link' to="/admin/videos">Videos</Link>
        <Link className='Link' to="/admin/menu">Menu</Link>
        <Link className='Link' to="/admin/awards">Awards</Link>
        <Link className='Link' to="/admin/feedbacks">Feedbacks</Link>
          <Link className='Link' to="/admin/groupbooking">GroupBooking</Link>
          <Link className='Link' to="/admin/contactus">Contact Us</Link>
        <Link className='Link' to="/admin/logout">Logout</Link>
        </div>  
        <div id="main">
          <span
            style={{
              fontSize: "30px",
              cursor: "pointer",
              float: "left",
              position: "absolute",
              top: 0,
              left: 0,
            }}
            onClick={this.openNav}
          >
            &nbsp;&#9776;
          </span>
        </div>
      </div>
    );
  }
}

export default SideNav;
