import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Samajik.css';


function Samajik() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [showPreviousDataButton, setShowPreviousDataButton] = useState(false);

  useEffect(() => {
    loadData();
  }, [page]);

  const loadData = async () => {
    try {
      const response = await axios.get(`https://api.pustakanchhotel.com/api/getsocialwork?page=${page}`);
      const newData = response.data.item;
      if (newData.length === 0) {
        setHasMore(false);
        setShowPreviousDataButton();
      } else {
        setData(prevData => [...newData]);
      }
    } catch (error) {
      console.log(error);
    }
  };



  const handleReadMore = (index) => {
    const newData = [...data];
    newData[index].expanded = !newData[index].expanded;
    setData(newData);

  };

  const handleLoadMore = () => {
    setPage(prevPage => prevPage + 1);
  };

  const handleViewPreviousData = () => {
    setPage(prevPage => prevPage = 0);
    setShowPreviousDataButton(false);
    setHasMore(true);
  };

  const loadMoreButton = (
    <div className="text-center my-3">
      <button className="btn btn-outline-warning" onClick={handleLoadMore}>
        Load More
      </button>
    </div>
  );

  const previousDataButton = (
    <div className="text-center my-3">
      <button className="btn btn-outline-warning" onClick={handleViewPreviousData}>
        Back
      </button>
    </div>
  );

  return (
    <div>
       <h1 className='text-center fw-bold mb-2'  style={{ color: '#8F2A34' }}>
       -&nbsp; सामाजिक दायित्व &nbsp;-
      </h1>
      <br/>

      <div className="samajik-parent text-center">
        {data.map((item, index) => (
          <div className="samajik-child text-center" key={item.id}>
            <div className="custom-card ">
              <img className="abhinavimg" src={item.image} alt={item.title} />
              <div className="card-body text-center">
                <h6 className="fw-bold mt-2">{item.title}</h6>
                <p className="my-2">
                <span style={{ display: 'inline' }}>
                  {item.expanded || item.description.length <= 100
                    ? item.description
                    : item.description.substr(0, 100)+ '...'}
                  {item.description.length > 100 && (
                    <span className="text-muted mx-1" onClick={() => handleReadMore(index)}>
                      {item.expanded ? 'Show Less' : 'Read More'}
                    </span>
                  )}
                  </span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showPreviousDataButton && previousDataButton}
      {hasMore && loadMoreButton}
    </div>
  );
}

export default Samajik;
