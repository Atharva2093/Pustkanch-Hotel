import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import SideNavbar from './SideNavbar';
import 'bootstrap/dist/js/bootstrap.bundle';
import 'bootstrap/dist/css/bootstrap.min.css';
import { toast } from "react-toastify";

const initialState = { 
    item: "",
    price: "",
    image: null,
    description: "",
    category:"lunch_dinner",
};

const AddMenu = () => {
    const [state, setState] = useState(initialState);
    const { item, price, image, description,category } = state;
    
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            axios.get(`https://api.pustakanchhotel.com/getmenu/${id}`)
                .then((resp) => setState({ ...resp.data }))
                .catch((err) => console.error(err));
        }
    }, [id]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!item || !price || !image) {
            toast.error("Please fill in all fields");
        } else {
            const formData = new FormData();
            formData.append("item", item);
            formData.append("price", price);
            formData.append("image", image);
            formData.append("category", category);
            formData.append("description", description);

            if (!id) {
                axios.post("https://api.pustakanchhotel.com/api/uploadmenu", formData)
                    .then(() => {
                        setState(initialState);
                        toast.success("Added Successfully");
                    })
                    .catch((err) => toast.error(err.response.data));
            } else {
                axios.put(`https://api.pustakanchhotel.com/api/updatemenu/${id}`, formData)
                    .then(() => {
                        setState(initialState);
                        toast.success("Updated Successfully");
                    })
                    .catch((err) => toast.error(err.response.data));
            }

            setTimeout(() => navigate("/admin/menu"), 500);
        }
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
                    <div className="form-group mb-2">
                        <label className="form-label" htmlFor="item">Name:</label>
                        <input type="text" className="form-control" id="item" name="item" placeholder="Enter the product name" value={item} onChange={handleInputChange} />
                    </div>
                    <div className="form-group mb-2">
                        <label className="form-label" htmlFor="price">Price Range:</label>
                        <input type="number" className="form-control" id="price" name="price" placeholder="Enter the price" value={price} onChange={handleInputChange} />
                    </div>
                    <div className="form-group mb-2">
                        <label className="form-label" htmlFor="price">Select category:</label>
                        <select className="form-control" id="category" name="category" value={category} onChange={handleInputChange} >
                            <option value="lunch_dinner">Lunch/dinner</option>
                            <option value="breakfast">Breakfast</option>
                            <option value="drinks">Drinks</option>
                        </select>
                    </div>
                    <div className="form-group mb-2">
                        <label className="form-label" htmlFor="description">Description:</label>
                        <textarea className="form-control" id="description" name="description" placeholder="Enter the description" value={description} onChange={handleInputChange} />
                    </div>
                    <div className="form-group mb-2">
                        <label className="form-label" htmlFor="image">Image:</label>
                        <input className="form-control" type="file" name="image" id="image" onChange={handleInputChange} />
                    </div>
                    <input type="submit" className="btn btn-success my-1 mx-1" value={id ? "Update" : "Add"} />
                    <button className="btn btn-outline-primary mx-2" onClick={() => navigate(-1)}>Go Back</button>
                </form>
            </div>
        </>
    );
}

export default AddMenu;