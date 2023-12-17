import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/js/bootstrap.bundle";
import "bootstrap/dist/css/bootstrap.min.css";
import { toast } from "react-toastify";
import FootNavbar from "./FootNavbar";
import { Helmet } from "react-helmet";

const initialState = {
  fullname: "",
  feedback: "",
  email:"",
  phone:"",
};

const Feedback = () => {
  const [state, setState] = useState(initialState);
  const { fullname,email,phone,feedback } = state;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullname || !email || !phone || !feedback) {
      toast.error("Please fill in all fields");
    } else {
      const userData = { fullname,email,phone, feedback };
      axios
        .post("https://api.pustakanchhotel.com/api/addfeedback", userData)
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

  return (
    <>
     <Helmet>
      <title>Feedback</title>
      <meta name="description" content="Pustakanch Hotel Feedback" /> 
     <meta name="keywords" content="Pustakancha Hotel,Nashik,Hotel,Aajinch Hotel,pustkancha,feedbacks" />
     </Helmet>
      <h1 className="text-center mt-2 ">Feedback</h1>
   
        <div className="container-fluid mt-5 px-2 ">
        <div className="custom-card" style={{ marginTop: "10px" }}>
        <form className="form-control py-5 "  onSubmit={handleSubmit}>
          <div class="form-group mb-2">
            <label className="form-label float-start" htmlFor="fullname">
              Full Name:
            </label>
            <input
              type="text"
              class="form-control"
              id="fullname"
              name="fullname"
              placeholder="Jhon Deo"
              value={fullname}
              onChange={handleInputChange}
            />
          </div>
          <div class="form-group mb-2">
            <label className="form-label float-start" htmlFor="fullname">
            Phone:
            </label>
            <input
              type="number"
              class="form-control"
              id="phone"
              name="phone"
              placeholder="+91 7223 347349"
              value={phone}
              onChange={handleInputChange}
            />
          </div>
          <div class="form-group mb-2">
            <label className="form-label float-start" htmlFor="fullname">
              Email:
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
          <div class="form-group mb-2 pt-4">
            <label className="form-label float-start" htmlFor="Description">
              Feedback:
            </label>
            <textarea
              type="text"
              class="form-control"
              id="feedback"
              name="feedback"
              placeholder="Write here..."
              value={feedback}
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
      <FootNavbar />
    </>
  );
};

export default Feedback;
