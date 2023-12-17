import React, { useState, useEffect } from 'react';
import axios from 'axios';
import InfiniteScroll from 'react-infinite-scroll-component';
import './Gallery.css';
import FootNavbar from './FootNavbar';
import { Helmet } from 'react-helmet';

function Gallery() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  const loadData = async () => {
    try {
      const response = await axios.get(`https://api.pustakanchhotel.com/api/getgallery?page=${page}`);
      const newData = response.data.item;
      const total = response.data.total;
      if (newData.length === 0 || data.length + newData.length === total) {
        setHasMore(false);
      }
      setData(prevData => [...prevData, ...newData]);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadData();
  }, [page]);

  const handleLoadMore = () => {
    setPage(prevPage => prevPage + 1);
  };

  const handleReadMore = (index) => {
    const newData = [...data];
    newData[index].expanded = !newData[index].expanded;
    setData(newData);
  };

  return (
    <>
      <Helmet>
      <title>Gallery</title>
      <meta name="description" content="Pustakanch Hotel Gallery" /> 
     <meta name="keywords" content="Pustakancha Hotel Menu,Nashik,Hotel,Aajinch Hotel,pustkancha,gallery" />
     <link rel='canonical' href="https://pustakanchhotel.com/gallery" />
     </Helmet>
      <div className='main'>
        <h1 className='text-center mt-2'>Gallery</h1>
        <InfiniteScroll
          dataLength={data.length}
          next={handleLoadMore}
          hasMore={hasMore}
          loader={<h6 className='text-muted'>Loading...</h6>}
          endMessage={<h4></h4>}
        >
          <div className='parent-gallery px-2 mx-2'>
            {data.map((item, index) => (
              <div className='child-gallery' key={item.id}>
                <div className='container-fluid my-2 p-2  text-center'>
                  <img src={item.image} className='img' alt={item.filename} />
                  <h6 className='text-muted text-center mt-2'>
                    {item.expanded ? item.description : `${item.description.slice(0, 50)}...`}
                    <span
                      onClick={() => handleReadMore(index)}
                      style={{ cursor: 'pointer'}}
                    >
                      {item.expanded ? ' Read Less' : ' Read More'}
                    </span>
                  </h6>
                </div>
              </div>
            ))}
          </div>
        </InfiniteScroll>
      </div>
      <FootNavbar />
    </>
  );
}

export default Gallery;
