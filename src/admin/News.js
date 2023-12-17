import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/js/bootstrap.bundle";
import "bootstrap/dist/css/bootstrap.min.css";
import { toast } from "react-toastify";
import SideNavbar from "./SideNavbar";

function News() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [showNextButton, setShowNextButton] = useState(true);
  const [showPreviousButton, setShowPreviousButton] = useState(false);

  const loadData = async () => {
    try {
      const response = await axios.get(
        `https://api.pustakanchhotel.com/api/getnews?page=${page}`
      );
      setData(response.data.item);

      // Check if there is data available for the next page
      if (response.data.length === 0) {
        setShowNextButton(false);

        // Show the previous button only on the second page
        if (page === 2) {
          setShowPreviousButton(true);
        } else {
          setShowPreviousButton(false);
        }
      } else {
        setShowNextButton(true);
        setShowPreviousButton(false);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadData();
  }, [page]);

  const deleteNews = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      axios.delete(`https://api.pustakanchhotel.com/api/deletenews/${id}`);
      toast.error("Deleted Successfully!");
      setTimeout(() => loadData(), 500);
    }
  };

  return (
    <>
      <SideNavbar />
      <h2 className="text-center">Manage News</h2>
      <Link to={`/admin/news/add`}>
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
                Caption
              </th>
              <th scope="col" style={{ textAlign: "center" }}>
                Image
              </th>
              <th scope="col" style={{ textAlign: "center" }}>
                Date
              </th>
              <th scope="col" >Update</th>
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
                  <td style={{ textAlign: "center" }}>{item.description}</td>
                  <td style={{ textAlign: "center" }}>
                    <img
                      src={item.image}
                      width="150px"
                      height="150px"
                      alt="slide"
                    />
                  </td>
                  <td style={{ textAlign: "center" }}>{item.date}</td>
                  <td>
                      <Link className="btn btn-outline-primary mx-2" to={`/admin/news/edit/${item.id}`}>Update</Link>
                  </td>
                  <td>
                    <button
                      className="btn btn-outline-danger"
                      onClick={() => deleteNews(item.id)}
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
            <p>No news available</p>
          ) : (
            <>
              <p>Current page: {page}</p>
              <button
                className="btn btn-outline-primary mx-2"
                onClick={() => setPage(page - 1)}
                disabled={!showPreviousButton}
              >
                Previous
              </button>
              {showNextButton && (
                <button
                  className="btn btn-outline-primary"
                  onClick={() => setPage(page + 1)}
                >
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

export default News;
