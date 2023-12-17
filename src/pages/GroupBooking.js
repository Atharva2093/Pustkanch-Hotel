import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";
import FootNavbar from "./FootNavbar";
import "./Groupbooking.css";
import { Helmet } from "react-helmet";

const initialState = {
  fullname: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  folks: "",
  menu: "",
  selectedOption: [],
};

const Groupbooking = () => {
  const [state, setState] = useState(initialState);
  const { fullname, phone, email, date, time, folks, menu, selectedOption, } = state;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullname || !email || !phone || !folks || !date) {
      toast.error("Please fill in all fields");
    } else {
      const userData = {
        fullname,
        phone,
        email,
        date,
        time,
        folks,
        menu,
        
      };
      axios
        .post("https://api.pustakanchhotel.com/api/postgrpbooking", userData)
        .then(() => {
          setState(initialState);
          toast.success("Booking Successful");
        })
        .catch((err) => toast.error(err.response.data));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setState((prevState) => ({ ...prevState, [name]: value }));
  };
  
  const [options, setOptions] = useState([]);


  useEffect(() => {
    axios
      .get("https://api.pustakanchhotel.com/api/getmenuitem")
      .then((response) => {
        setOptions(response.data.item);
      })
      .catch((error) => {
        console.error("Error fetching options:", error);
      });
  }, []);

  const handleOptionChange = (event) => {
    const selectedValues = Array.from(
      event.target.selectedOptions,
      (option) => option.value
    );
  
    // Combine the selected menu items into a single string
    const selectedMenuString = selectedValues.join(', ');
  
    setState((prevState) => ({
      ...prevState,
      selectedOption: selectedValues,
      menu: selectedMenuString,
    }));
  };
  
  
  
  const today = new Date().toISOString().split("T")[0];

  return (
    <>
     <Helmet>
      <title>Group Booking</title>
      <meta name="description" content="Pustakanch Hotel Group Booking for School/College and Corporate visit" /> 
     <meta name="keywords" content="Pustakancha Hotel Menu,Nashik,Hotel,Aajinch Hotel,pustkancha,Groupbooking" />
     </Helmet>
    <div className="main">
      <h1 className="text-center mt-2">Group Booking</h1>
      <div className="container-fluid px-2 mt-2">
      <div className="custom-card" style={{ marginTop: "10px" }}>
        <form className="form-control py-5" onSubmit={handleSubmit}>
          <div className="form-group mb-2">
            <label className="form-label float-start" htmlFor="fullname">
              Full Name / Organization Name:
            </label>
            <input
              type="text"
              className="form-control"
              id="fullname"
              name="fullname"
              placeholder="Name"
              value={fullname}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-group mb-2">
            <label className="form-label float-start" htmlFor="email">
              Email-Id:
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
            <label className="form-label float-start" htmlFor="phone">
              Phone:
            </label>
            <input
              type="number"
              className="form-control"
              id="phone"
              name="phone"
              placeholder="+91 123-456-7890"
              value={phone}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-group mb-2">
            <label className="form-label float-start" htmlFor="folks">
              Total Members:
            </label>
            <input
              type="number"
              className="form-control"
              id="folks"
              name="folks"
              min="10"
              placeholder="e.g 10"
              value={folks}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-group mb-2">
            <label className="form-label float-start" htmlFor="date">
              Date:
            </label>
            <input
              type="date"
              className="form-control"
              id="date"
              name="date"
              min={today}
              value={date}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-group mb-2">
            <label className="form-label float-start" htmlFor="time">
              Time:
            </label>
            <input
              type="time"
              className="form-control"
              id="time"
              name="time"
              value={time}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-group mb-2">
            <label className="form-label float-start" htmlFor="menu">
              Select Menu:&nbsp;{menu}
            </label>
            <select
  className="form-control"
  id="menu"
  name="menu"
  value={selectedOption} // This sets the selected options
  onChange={handleOptionChange}
  multiple
>
  {options.map((option) => (
    <option
      key={option.id}
      value={option.item}
      selected={selectedOption.includes(option.item)} // Mark selected options
    >
      {option.item}&nbsp;&nbsp;{option.price}&#8377;
    </option>
  ))}
</select>

          </div>
          <input
            type="submit"
            className="btn btn-outline-warning mt-2 w-50"
            value="Book Now"
          />
        </form>
      </div>
      </div>
      </div>
      <FootNavbar />
    </>
  );
};

export default Groupbooking;
