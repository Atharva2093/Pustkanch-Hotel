import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/js/bootstrap.bundle";
import "bootstrap/dist/css/bootstrap.min.css";
import { toast } from "react-toastify";
import SideNavbar from "./SideNavbar";

function Awards() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [showNextButton, setShowNextButton] = useState(true);

  const loadData = async () => {
    try {
      const response = await axios.get(
        `https://api.pustakanchhotel.com/api/getawards?page=${page}`
      );
      setData(response.data.item);

      // Check if there is data available for the next page
      if (response.data.length === 0) {
        setShowNextButton(false);

      } else {
        setShowNextButton(true);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadData();
  }, [page]);

  const deleteaward= (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      axios.delete(`https://api.pustakanchhotel.com/api/deleteawards/${id}`);
      toast.error("Deleted Successfully!");
      setTimeout(() => loadData(), 500);
    }
  };

  

  const nextPage = () => {
    setPage(page + 1);
  };

  const previousPage = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  return (
    <>
      <SideNavbar />
      <h2 className="text-center">Manage Awards</h2>
      <Link to={`/admin/awards/add`}>
        <button className="btn btn-outline-success mx-2 float-start">Add New</button>
      </Link>
      <br /><br/>
      <div className="table-responsive">
        <table className="table table-hover">
          <thead>
            <tr>
              <th scope="col" style={{ textAlign: "center" }}>
                No.
              </th>
              <th scope="col" style={{ textAlign: "center" }}>
                Award
              </th>
              <th scope="col" style={{ textAlign: "center" }}>
                Year
              </th>
              <th scope="col">Delete</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => {
              return (
                <tr key={index}>
                  <th scope="row" style={{ textAlign: "center" }}>
                    {index + 1}
                  </th>
                  <td style={{ textAlign: "center" }}>{item.award}</td>
                  <td style={{ textAlign: "center" }}>{item.year}</td>
                  <td>
                    <button
                      className="btn btn-outline-danger"
                      onClick={() => deleteaward(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="text-center mb-4">
          {data.length === 0 ? (
            <p>No Awards available</p>
          ) : (
            <>
              <p>Current page: {page}</p>
              <button
                className="btn btn-outline-primary mx-2"
                onClick={previousPage}
              >
                Previous
              </button>
              {showNextButton && (
                <button className="btn btn-outline-primary" onClick={nextPage}>
                  Next
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default Awards;
