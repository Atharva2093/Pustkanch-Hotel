import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import SideNavbar from './SideNavbar';
import 'bootstrap/dist/js/bootstrap.bundle';
import 'bootstrap/dist/css/bootstrap.min.css';
import { toast } from "react-toastify";


const EditEvent = () => {
  const [title, setItem] = useState('');
  const [date, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const { id } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    // Fetch menu item details using the provided API link
    axios.get(`https://api.pustakanchhotel.com/api/geteventdata/${id}`)
      .then((response) => {
        const { title, date,description } = response.data.item[0];
        setItem(title);
        setPrice(date);
        setDescription(description);
      })
      .catch((error) => {
        console.error('Error fetching updatedata', error);
      });
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    switch (name) {
      case 'title':
        setItem(value);
        break;
      case 'date':
        setPrice(value);
        break;
      case 'description':
        setDescription(value);
        break;
      default:
        break;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedData = {
      title,
      date,
      description,
    };

    // Make the update request using axios.put
    axios.put(`https://api.pustakanchhotel.com/api/editevent/${id}`, updatedData)
      .then((response) => {
        // Handle success if needed
        console.log('Update successful!');
         toast.success("Updated Successfully");
         navigate("/admin/events");
      })
      .catch((err) => toast.error(err.response.data));
  };

  return (
    <>
    <SideNavbar />
    <h1>Update Data</h1>
    <div className="container" style={{ marginTop: '-100px' }}>
    <form className="form-control" onSubmit={handleSubmit}>
      <div className="form-group mb-2">
        <label className="form-label" htmlFor="item">Title:</label>
        <input type="text" className="form-control" id="title" name="title" placeholder="Enter the title" value={title} onChange={handleInputChange} />
      </div>
      <div className="form-group mb-2">
        <label className="form-label" htmlFor="price">Date:</label>
        <input type="date" className="form-control" id="date" name="date"  value={date} onChange={handleInputChange} />
      </div>
      <div className="form-group mb-2">
        <label className="form-label" htmlFor="description">Description:</label>
        <textarea className="form-control" id="description" name="description" placeholder="Enter the description" value={description} onChange={handleInputChange} />
      </div>
      <button className="btn btn-success my-1 mx-1" type="submit">Update</button>
      <a className="btn btn-outline-primary mx-2" onClick={() => navigate(-1)}>Go Back</a>
    </form>
    </div>
    </>
  );
};

export default EditEvent;
