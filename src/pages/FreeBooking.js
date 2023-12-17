import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/js/bootstrap.bundle";
import "bootstrap/dist/css/bootstrap.min.css";
import { toast } from "react-toastify";
import { BsArrowLeft } from "react-icons/bs";
import FootNavbar from "./FootNavbar";

const initialState = {
  name: "",
  phone: "",
  email:"",
  member:"",
};

const FreeBooking= () => {
  const [state, setState] = useState(initialState);
  const { name,phone,email,member } = state;
  const {eventid,title} = useParams();
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !phone ||!member) {
      toast.error("Please fill in all fields");
    } else {
      const userData = {eventid,name,phone,email,member };
      axios
        .post("https://api.pustakanchhotel.com/api/addfreebooking", userData)
        .then(() => {
          setState(initialState); // Clear the input field values
          toast.success("Submit Successfully");
        })
        .catch((err) => toast.error(err.response.data));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };
  const navigate = useNavigate();
  const handleBack = () => {
    navigate(-1); // Navigate back to the previous page
  };
  return (
    <>
    <div className="main">
      <div className="d-flex align-items-center justify-content-between">
        <button className="btn btn-link  " style={{color:'#1d1d1f'}} onClick={handleBack}>
          <BsArrowLeft size={25} /> 
        </button>
        <h1 className="text-center mt-2">Register</h1>
        <div></div>
      </div>
      <div className="container-fluid mt-3 px-2">
        <div className="custom-card my-3 " >
        <form className="form-control py-3 "  onSubmit={handleSubmit}>
          <h3>{title}</h3>
          <div class="form-group mb-2">
            <label className="form-label float-start" htmlFor="fullname">
            Name
            </label>
            <input
              type="text"
              class="form-control"
              id="name"
              name="name"
              placeholder="Jhon Deo"
              value={name}
              onChange={handleInputChange}
            />
          </div>
          <div class="form-group mb-2">
            <label className="form-label float-start" htmlFor="fullname">
            Phone
            </label>
            <input
              type="number"
              class="form-control"
              id="phone"
              name="phone"
              placeholder="+91 123-456-7890"
              value={phone}
              onChange={handleInputChange}
            />
          </div>
          <div class="form-group mb-2">
            <label className="form-label float-start" htmlFor="fullname">
              Email
            </label>
            <input
              type="email"
              class="form-control"
              id="email"
              name="email"
              placeholder="example@gmail.com"
              value={email}
              onChange={handleInputChange}
            />
          </div>
          <div class="form-group mb-2">
            <label className="form-label float-start" htmlFor="fullname">
              Total Members
            </label>
            <input
              type="number"
              class="form-control"
              id="member"
              name="member"
              placeholder="e.g 10"
              min={1}
              value={member}
              onChange={handleInputChange}
            />
          </div>
       
          
          <input
            type="submit"
            className="btn btn-outline-warning mt-2 w-50 "
            value="Submit"
          />
        </form>
    
        </div>
        </div>
        </div>
      <FootNavbar />
    </>
  );
};

export default FreeBooking;
