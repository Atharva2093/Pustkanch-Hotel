import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import SideNavbar from './SideNavbar';
import 'bootstrap/dist/js/bootstrap.bundle';
import 'bootstrap/dist/css/bootstrap.min.css';
import { toast } from "react-toastify";



const UpdateMenu = () => {
  const [item, setItem] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch menu item details using the provided API link
    axios.get(`https://api.pustakanchhotel.com/api/getmenu/${id}`)
      .then((response) => {
        const { item, price, category, description } = response.data.item[0];
        setItem(item);
        setPrice(price);
        setCategory(category);
        setDescription(description);
      })
      .catch((error) => {
        console.error('Error fetching menu item:', error);
      });
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
      switch (name) {
        case 'item':
          setItem(value);
          break;
        case 'price':
          setPrice(value);
          break;
          case 'category':
            setCategory(value);
            break;
        case 'description':
          setDescription(value);
          break;
        default:
          break;
      
    }
    console.log('handleInputChange:', e.target.name, e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedMenuData = {
      item,
      price,
      category,
      description,
    };
    console.log('Submitting form with updated data:', {
      item,
      price,
      category,
      description,
    });

    // Make the update request using axios.put
    axios.put(`https://api.pustakanchhotel.com/api/updatemenu/${id}`, updatedMenuData)
      .then((response) => {
        // Handle success if needed
        console.log('Update successful!');
        toast.success("Updated Successfully");
        navigate("/admin/menu");
      })
      .catch((err) => toast.error(err.response.data));
  };

  return (
    <>
      <SideNavbar />
      <h1>Update Menu</h1>
      <div className="container" style={{ marginTop: '-100px' }}>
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
            <select className="form-control" id="category" name="category" value={category} onChange={handleInputChange}>
              <option value="lunch_dinner">Lunch/dinner</option>
              <option value="breakfast">Breakfast</option>
              <option value="drinks">Drinks</option>
            </select>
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

export default UpdateMenu;
