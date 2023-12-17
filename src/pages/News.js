import React, { useState, useEffect } from 'react';
import axios from 'axios';
import InfiniteScroll from 'react-infinite-scroll-component';
import { Helmet } from 'react-helmet'
import './News.css';
import FootNavbar from './FootNavbar';
import { Offcanvas } from 'react-bootstrap';

const LOADING_TEXT = 'Loading...';
const READ_MORE_TEXT = 'Read More';

function News() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [showOffcanvas, setShowOffcanvas] = useState(false);

  const loadData = async () => {
    try {
      const response = await axios.get(`https://api.pustakanchhotel.com/api/getnews?page=${page}`);
      const newData = response.data.item;
      const total = response.data.total;
      if (newData.length === 0 || data.length + newData.length === total) {
        setHasMore(false);
      }
      setData((prevData) => [...prevData, ...newData]);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadData();
  }, [page]);

  const handleLoadMore = () => {
    setPage((prevPage) => prevPage + 1);
  };

  const handleReadMore = (index) => {
    const newData = [...data];
    newData[index].expanded = true;
    setData(newData);
  };

  const openOffcanvas = (index) => {
    setSelectedImageIndex(index);
    setShowOffcanvas(true);
  };

  const closeOffcanvas = () => {
    setSelectedImageIndex(null);
    setShowOffcanvas(false);
  };

  return (
    <>
     <Helmet>
      <title>News</title>
      <meta name="description" content="Pustakancha Hotel's News" /> 
     <meta name="keywords" content="Pustakancha Hotel,Nashik,Hotel,Aajinch Hotel,pustkancha" />
     <link rel='canonical' href="https://pustakanchhotel.com/news" />
     </Helmet>
      <div className='main'>
        <h1 className='text-center mt-2'>News</h1>
        <h6 className='big-news'>- पूर्ण बातमी वाचण्यासाठी कृपया फोटो वर क्लिक करा. </h6>
        <InfiniteScroll
          dataLength={data.length}
          next={handleLoadMore}
          hasMore={hasMore}
          loader={<h6 className='text-muted'>{LOADING_TEXT}</h6>}
          endMessage={<h4></h4>}
        >
          <div className='parent-gallery mx-2 px-2 '>
            {data.map((item, index) => (
              <div className='child-gallery' key={item.id}>
                <div className='container-fluid my-2 p-2  '>
                    <img src={item.image} className='newsimg' id={`news-img-${index}`} alt={item.filename} loading='lazy' onClick={() => openOffcanvas(index)} />
                  
                  <span className='text-muted '>{item.date}</span>
                  <p className='description'>
                    {item.expanded || item.description.length <= 50
                      ? item.description
                      : item.description.substr(0, 50) + '... '}
                    {!item.expanded && item.description.length > 50 && (
                      <button
                        className='btn btn-link read-more'
                        style={{ color: 'black' }}
                        onClick={() => handleReadMore(index)}
                      >
                        {READ_MORE_TEXT}
                      </button>
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </InfiniteScroll>
      </div>

      <Offcanvas show={showOffcanvas} onHide={closeOffcanvas}   placement="bottom"
                    className="mx-3 text-center"
                    style={{
                      height:'80%',
                      marginBottom: '100px',
                      borderRadius: '15px',
                      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
                    }}
                    backdropClassName="modal-backdrop fade show">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title></Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="offcanvas-body" id="offcanvas-body">
          {selectedImageIndex !== null && (
            <img src={data[selectedImageIndex].image} className='offcanvas-image' id="offcanvas-image" alt={data[selectedImageIndex].filename} />
          )}
        </Offcanvas.Body>
      </Offcanvas>

      <FootNavbar />
    </>
  );
}

export default News;
