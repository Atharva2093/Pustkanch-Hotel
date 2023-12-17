import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import 'bootstrap/dist/js/bootstrap.bundle';
import 'bootstrap/dist/css/bootstrap.min.css';
import { toast } from 'react-toastify';
import SideNavbar from './SideNavbar';

function Slide() {
  const [data, setData] = useState([]);

  const loadData = async () => {
    try {
      const response = await axios.get('https://api.pustakanchhotel.com/api/slide');
      setData(response.data.item);
    } catch (error) {
      console.error('Error fetching slide data:', error);
      toast.error('Error fetching slide data');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const deleteslide = async (id) => {
    if (window.confirm('Are you sure you want to delete?')) {
      try {
        await axios.delete(`https://api.pustakanchhotel.com/api/deleteslide/${id}`);
        toast.error('Image Deleted Successfully!');
        setTimeout(() => loadData(), 500);
      } catch (error) {
        console.error('Error deleting slide:', error);
        toast.error('Error deleting slide');
      }
    }
  };

  const base64ToImage = (base64String) => {
    return `data:image/jpeg;base64,${base64String}`;
  };

  return (
    <>
      <SideNavbar />
      <h2 className="text-center">Manage Slides</h2>
      <Link to={`/admin/slide/add`}>
        <button className="btn btn-outline-success mx-2 float-start">Add Image</button>
      </Link>
      <br />
      <br />
      <div className="table-responsive">
        <table className="table table-hover">
          <thead>
            <tr>
              <th scope="col" style={{ textAlign: 'center' }}>
                No.
              </th>
              <th scope="col" style={{ textAlign: 'center' }}>
                Image
              </th>
              <th scope="col">Delete</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => {
              return (
                <tr key={index}>
                  <th scope="row" style={{ textAlign: 'center' }}>
                    {index + 1}
                  </th>
                  <td style={{ textAlign: 'center' }}>
                    <img
                      src={item.filepath}
                      width="150px"
                      height="150px"
                      alt="slide"
                    />
                  </td>
                  <td>
                    <button
                      className="btn btn-outline-danger"
                      onClick={() => deleteslide(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Slide;
