import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/js/bootstrap.bundle";
import "bootstrap/dist/css/bootstrap.min.css";
import SideNavbar from "./SideNavbar";

function Contactus() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [showNextButton, setShowNextButton] = useState(true);

  const loadData = async () => {
    try {
      const response = await axios.get(
        `https://api.pustakanchhotel.com/api/getcontactus?page=${page}`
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
      <h2 className="text-center">Manage Contact Data</h2>
      <div className="table-responsive">
        <table className="table table-hover">
          <thead>
            <tr>
              <th scope="col" style={{ textAlign: "center" }}>
                No.
              </th>
              <th scope="col" style={{ textAlign: "center" }}>
                Name
              </th>
              <th scope="col" style={{ textAlign: "center" }}>
                Email
              </th>
              <th scope="col" style={{ textAlign: "center" }}>
                Message
              </th>
           
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => {
              return (
                <tr key={index}>
                  <th scope="row" style={{ textAlign: "center" }}>
                    {index + 1}
                  </th>
                  <td style={{ textAlign: "center" }}>{item.name}</td>
                  <td style={{ textAlign: "center" }}>{item.email}</td>
                  <td style={{ textAlign: "center" }}>{item.message}</td>
               
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="text-center mb-4">
          {data.length === 0 ? (
            <p>No Contact data available</p>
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

export default Contactus;
