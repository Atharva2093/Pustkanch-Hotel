import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/js/bootstrap.bundle";
import "bootstrap/dist/css/bootstrap.min.css";
import { toast } from "react-toastify";
import FootNavbar from "./FootNavbar";
import { Helmet } from 'react-helmet';
import { BsArrowLeft } from "react-icons/bs";

const initialState = {
  name: "",
  phone: "",
  email: "",
  member: "",
};

const Booking = () => {
  const [state, setState] = useState(initialState);
  const { name, phone, email, member } = state;
  const { eventid, amount, title } = useParams();
  const totalAmount = parseInt(amount) * parseInt(member);
  const [url, setUrl] = useState(""); // State to store the URL after making the API call

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !phone || !member) {
      toast.error("Please fill in all fields");
    } else {
      const userData = {
        eventid,
        title,
        name,
        phone,
        email,
        member,
        totalAmount,
      };

      axios
        .post('https://api.pustakanchhotel.com/api/createorder', userData)
        .then((response) => {
          const url = response.data.url;
           window.location.href=url;
        })
        .catch((error) => {
          toast.error("Failed to make a booking");
        });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setState((prevState) => ({ ...prevState, [name]: value }));
  };

  const navigate = useNavigate();
  const handleBack = () => {
    navigate(-1); // Navigate back to the previous page
  };

  return (
    <>
      <div className="main">
        <Helmet>
          {/* ... */}
        </Helmet>
        <div className="d-flex align-items-center justify-content-between">
          <button className="btn btn-link" style={{ color: '#1d1d1f' }} onClick={handleBack}>
            <BsArrowLeft size={25} />
          </button>
          <h1 className="text-center mt-2">Booking</h1>
          <div></div>
        </div>
        <div className="container-fluid mt-3 px-2">
          <div className="custom-card my-3">
            <form className="form-control py-3" onSubmit={handleSubmit}>
              <h3>{title}</h3>
              <div className="form-group mb-2">
                <label className="form-label float-start" htmlFor="fullname">
                  Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  value={name}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group mb-2">
                <label className="form-label float-start" htmlFor="fullname">
                  Phone
                </label>
                <input
                  type="tel"
                  className="form-control"
                  id="phone"
                  name="phone"
                  placeholder="+91 123-456-7890"
                  value={phone}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group mb-2">
                <label className="form-label float-start" htmlFor="fullname">
                  Email
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  name="email"
                  placeholder="example@gmail.com"
                  value={email}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group mb-2">
                <label className="form-label float-start" htmlFor="fullname">
                  Total Members
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="member"
                  name="member"
                  placeholder="e.g. 10"
                  min={1}
                  value={member}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group mb-2">
                <label className="form-label float-start" htmlFor="totalamount">
                  Total Amount &#8377;
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="totalAmount"
                  name="totalAmount"
                  disabled
                  value={totalAmount}
                  onChange={handleInputChange}
                />
              </div>
              <input
                type="submit"
                className="btn btn-outline-warning mt-2 mb-2 w-50"
                value="Submit & Pay"
              />
            </form>
          </div>
        </div>
        {/* Display the URL if available */}
        {url && (
          <div>
            <p>Response URL:</p>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {url}
            </a>
          </div>
        )}
      </div>
      <FootNavbar />
    </>
  );
};

export default Booking;
