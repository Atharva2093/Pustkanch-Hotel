import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import SideNavbar from './SideNavbar';
import 'bootstrap/dist/js/bootstrap.bundle';
import 'bootstrap/dist/css/bootstrap.min.css';
import { toast } from "react-toastify";

const formatDate = (inputDate) => {
  const dateParts = inputDate.split("-");
  const [year, month, day] = dateParts;
  return `${day}-${month}-${year}`;
};

const EditUpdate = () => {
  const [state, setState] = useState({
    title: "",
    description: "",
    date: "",
  });

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      axios.get(`https://api.pustakanchhotel.com/api/getupdatedata/${id}`)
        .then((response) => {
          setState({ ...response.data.item[0] }); // Set retrieved data directly
        })
        .catch((error) => {
          console.error('Error fetching updatedata', error);
        });
    }
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formattedDate = formatDate(state.date); // Format the date here

    const updatedData = {
      title: state.title,
      description: state.description,
      date: formattedDate,
    };

    axios.put(`https://api.pustakanchhotel.com/api/editupdate/${id}`, updatedData)
      .then(() => {
        toast.success("Updated Successfully");
        navigate("/admin/updates");
      })
      .catch((err) => toast.error(err.response.data));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setState((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  return (
    <>
      <SideNavbar />
      <h1>Update Data</h1>
      <div className="container" style={{ marginTop: '-100px' }}>
        <form className="form-control" onSubmit={handleSubmit}>
          <div className="form-group mb-2">
            <label className="form-label" htmlFor="title">Title:</label>
            <input type="text" className="form-control" id="title" name="title" placeholder="Enter the title" value={state.title} onChange={handleInputChange} />
          </div>
          <div className="form-group mb-2">
            <label className="form-label" htmlFor="description">Description:</label>
            <textarea className="form-control" id="description" name="description" placeholder="Enter the description" value={state.description} onChange={handleInputChange} />
          </div>
          <div className="form-group mb-2">
            <label className="form-label" htmlFor="date">Date:</label>
            <input type="date" className="form-control" id="date" name="date" value={state.date} onChange={handleInputChange} />
          </div>
          <button className="btn btn-success my-1 mx-1" type="submit">Update</button>
          <button className="btn btn-outline-primary mx-2" onClick={() => navigate(-1)}>Go Back</button>
        </form>
      </div>
    </>
  );
};

export default EditUpdate;
