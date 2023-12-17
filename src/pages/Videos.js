import React, { useState, useEffect } from 'react';
import axios from 'axios';
import InfiniteScroll from 'react-infinite-scroll-component';
import './Videos.css';
import FootNavbar from './FootNavbar';
import { Helmet } from 'react-helmet';

function Videos() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadData = async () => {
    try {
      const response = await axios.get(`https://api.pustakanchhotel.com/api/getvideo?page=${page}`);
      const newData = response.data.item;
      const total = response.data.total;
      if (newData.length === 0 || data.length + newData.length === total) {
        setHasMore(false);
      } 
        setData(prevData => [...prevData,...newData]);
      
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

  const createMarkup = (video) => {
    return { __html: video };
  };

  return (
    <>
       <Helmet>
        <title>Videos</title>
        <meta name="description" content="videos" />
        <meta name="keywords" content="Pustakancha Hotel ,Nashik,Hotel,Aajinch Hotel,pustkancha,updates,daily" />
        <link rel='canonical' href="https://pustakanchhotel.com/videos" />
      </Helmet>
    <div className='main'>
      <h1 className='text-center mt-2'>Videos</h1>
      
      <InfiniteScroll
        dataLength={data.length}
        next={handleLoadMore}
        hasMore={hasMore}
        loader={<h6 className='text-muted'>Loading...</h6>}
        endMessage={<h4></h4>}
      >
        <div className='parent-video'>
          {data.map((item, index) => (
            <div className='child-video px-2' key={item.id}>
              <div className='container-fluid my-2 px-2 shadow text-center'>
                <div  dangerouslySetInnerHTML={createMarkup(item.video)} />
                <h5 className='text-muted my-3 pb-2 text-center'>{item.title}</h5>
              </div>
            </div>
          ))}
        </div>
      </InfiniteScroll>
      </div>
      <FootNavbar />
    </>
  )
}

export default Videos;
