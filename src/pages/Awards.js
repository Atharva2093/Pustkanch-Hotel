import React, { useState, useEffect } from "react";
import axios from "axios";
import InfiniteScroll from "react-infinite-scroll-component";
import "bootstrap/dist/js/bootstrap.bundle";
import "bootstrap/dist/css/bootstrap.min.css";

function Awards() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  const loadData = async () => {
    try {
      const response = await axios.get(
        `https://api.pustakanchhotel.com/api/getawards?page=${page}`
      );

      const newData = response.data.item;
      const total = response.data.total;

      // Check if there is data available for the next page
      if (newData.length === 0 || data.length + newData.length === total) {
        setHasMore(false);
      }

      setData((prevData) => [...prevData, ...newData]);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadData();
  }, [page]);

  const handleLoadMore = () => {
    setPage((prevPage) => prevPage + 1);
  };

  return (
    <>
      <h1 className="text-center">वाचन चळवळीचा सन्मान/सत्कार/ पुरस्कार (राष्ट्रीय व राज्यस्तरीय)</h1>
      <p className="text-center">आजींच्या वाचन चळवळीच्या कार्याची दखल घेऊन महाराष्ट्रातील अनेक नामवंत संस्थांनी त्यांचा सन्मान केला आहे.</p>
      <div className="table-responsive">
        <InfiniteScroll
          dataLength={data.length}
          next={handleLoadMore}
          hasMore={hasMore}
          loader={<h4></h4>}
          endMessage={<h4></h4>}
        >
          <table className="table table-hover">
            <thead>
              {/* Table header */}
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
                  </tr>
                );
              })}
            </tbody>
          </table>
        </InfiniteScroll>
      </div>
      {hasMore && data.length < totalCount && <button className="btn btn-primary" onClick={handleLoadMore}>Load More</button>}
    </>
  );
}

export default Awards;
