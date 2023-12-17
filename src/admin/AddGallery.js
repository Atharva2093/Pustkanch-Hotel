import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import SideNavbar from './SideNavbar';
import 'bootstrap/dist/js/bootstrap.bundle';
import 'bootstrap/dist/css/bootstrap.min.css';
import { toast } from "react-toastify";

const initialState = {
  description: "",
  image: null,
};

const AddGallery = () => {
  const [state, setState] = useState(initialState);
  const { description, image } = state;
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    axios.get(`https://api.pustakanchhotel.com/api/getgallery/${id}`)
      .then((resp) => setState({ ...resp.data[id - 1] }))
      .catch((err) => console.error(err));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const userData = { description, image };

    if (!id) {
      axios.post("https://api.pustakanchhotel.com/api/uploadgallery", userData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
        .then(() => {
          setState(initialState);
          toast.success("Added Successfully");
        })
        .catch((err) => toast.error(err.response.data));
    } else {
      axios.put(`${id}`, { description })
        .then(() => {
          setState(initialState);
          toast.success("Update Successfully");
        })
        .catch((err) => toast.error(err.response.data));
    }

    setTimeout(() => navigate("/admin/gallery"), 500);
  };

  const handleInputChange = (e) => {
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
        <form className="form-control" onSubmit={handleSubmit}>
          <div class="form-group mb-2">
            <label className="form-label" htmlFor="caption">Caption:</label>
            <textarea type="text" class="form-control" id="description" name="description" placeholder="Enter the Caption" value={description || ""} onChange={handleInputChange} />
          </div>
          <div class="form-group mb-2">
            <label className="form-label" htmlFor="Image">Image:</label>
            <input className='form-control' type="file" name="image" id="image" onChange={handleInputChange} />
          </div>
          <input type="submit" className="btn btn-success my-1 mx-1 " value={id ? "Update" : "Add"} />
          <button className='btn btn-outline-primary mx-2' onClick={() => navigate(-1)}>Go Back</button>
        </form>
      </div>
    </>
  )
}

export default AddGallery;
