import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import SideNavbar from './SideNavbar';
import 'bootstrap/dist/js/bootstrap.bundle';
import 'bootstrap/dist/css/bootstrap.min.css';
import { toast } from "react-toastify";

const initialState = {
  title: "",
  description: "",
  image: null,
  date: "",
};

const AddUpdate = () => {
  const [state, setState] = useState(initialState);
  const { title, description, image, date } = state;

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      axios.get(`https://api.pustakanchhotel.com/api/getupdatedata/${id}`)
        .then((resp) => setState({ ...resp.data[id - 1] }))
        .catch((err) => console.error(err));
    }
  }, [id]);

  const handlesubmit = (e) => {
    e.preventDefault();
    const userData = { title, description, image, date };

    if (!title || !description || !date || !image) {
      toast.error("Please fill in all input fields");
    } else {
      if (!id) {
        const formData = new FormData();
        formData.append("title", title);
        formData.append("description", description);
        formData.append("date", date);
        formData.append("image", image);

        axios.post("https://api.pustakanchhotel.com/api/uploadupdatedata", formData)
          .then(() => {
            setState(initialState);
            toast.success("Added Successfully");
          })
          .catch((err) => toast.error(err.response.data));
      } else {
        axios.put(`https://api.pustakanchhotel.com/api/update/${id}`, { title, description, date })
          .then(() => {
            setState(initialState);
            toast.success("Update Successfully");
          })
          .catch((err) => toast.error(err.response.data));
      }

      setTimeout(() => navigate("/admin/updates"), 500);
    }
  };

  const handleInputchange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setState({ ...state, image: files[0] });
    } else {
      setState({ ...state, [name]: value });
    }
  };

  return (
    <>
      <SideNavbar />
      <h1 className="text-center">{id ? "Update" : "Add"} Data</h1>
      <div className="container" style={{ marginTop: '-60px' }}>
        <form className="form-control" onSubmit={handlesubmit}>
          <div className="form-group mb-2">
            <label className="form-label" htmlFor="Title">Title:</label>
            <input type="text" className="form-control" id="title" name="title" placeholder="Enter the title" value={title || ""} onChange={handleInputchange} />
          </div>
          <div className="form-group mb-2">
            <label className="form-label" htmlFor="Description">Description:</label>
            <textarea type="text" className="form-control" id="description" name="description" placeholder="Enter the description" value={description || ""} onChange={handleInputchange} />
          </div>
          <div className="form-group mb-2">
            <label className="form-label" htmlFor="Date">Date:</label>
            <input type="date" className="form-control" id="date" name="date" value={date || ""} onChange={handleInputchange} />
          </div>
          <div className="form-group mb-2">
            <label className="form-label" htmlFor="Image">Image:</label>
            <input className='form-control ' type="file" name="image" id="image" onChange={handleInputchange} />
          </div>
          <input type="submit" className="btn btn-success my-1 mx-1 " value={id ? "Update" : "Add"} />
          <button className='btn btn-outline-primary mx-2' onClick={() => navigate(-1)}>Go Back</button>
        </form>
      </div>
    </>
  );
};

export default AddUpdate;
