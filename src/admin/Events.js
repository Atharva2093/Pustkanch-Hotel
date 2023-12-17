import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/js/bootstrap.bundle";
import "bootstrap/dist/css/bootstrap.min.css";
import { toast } from "react-toastify";
import SideNavbar from "./SideNavbar";

function Events() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [showNextButton, setShowNextButton] = useState(true);

  const loadData = async () => {
    try {
      const response = await axios.get(
        `https://api.pustakanchhotel.com/api/getevents?page=${page}`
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

  const deleteEvent = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      axios.delete(`https://api.pustakanchhotel.com/api/deleteevent/${id}`);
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
      <h2 className="text-center">Manage Events</h2>
      <Link to={`/admin/events/add`}>
        <button className="btn btn-outline-success mx-2 float-start">Add New</button>
      </Link>
      <br /><br/>
      <div className="table-responsive">
        {data.length === 0 ? (
          <p className="text-center">No events available</p>
        ) : (
          <table className="table table-hover">
            <thead>
              <tr>
                <th scope="col" style={{ textAlign: "center" }}>
                  No.
                </th>
                <th scope="col" style={{ textAlign: "center" }}>
                  Image
                </th>
                <th scope="col" style={{ textAlign: "center" }}>
                  Title
                </th>
                <th scope="col" style={{ textAlign: "center" }}>
                  Description
                </th>
                <th scope="col" style={{ textAlign: "center" }}>
                  Amount
                </th>
                <th scope="col" style={{ textAlign: "center" }}>
                  Status
                </th>
               
                <th scope="col" style={{ textAlign: "center" }}>
                  Date
                </th>
                <th scope="col">Update</th>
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
                    <td style={{ textAlign: "center" }}>
                      <img
                        src={item.image}
                        width="150px"
                        height="150px"
                        alt=""
                      ></img>
                    </td>
                    <td style={{ textAlign: "center" }}>{item.title}</td>

                    <td style={{ textAlign: "center" }}>
                      {item.description}
                    </td>
                    <td style={{ textAlign: "center" }}>
                      {item.amount} Rs.
                    </td>
                    <td style={{ textAlign: "center" }}>
                      {item.status}
                    </td>
                    
                    <td style={{ textAlign: "center" }}>{item.date}{item.time}</td>
                    <td>
                      <Link className="btn btn-outline-primary mx-2" to={`/admin/event/edit/${item.id}`}>Update</Link>
                  </td>
                    <td>
                      <button
                        className="btn btn-outline-danger"
                        onClick={() => deleteEvent(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}

        <div className="text-center mb-4">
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
        </div>
      </div>
    </>
  );
}

export default Events;
