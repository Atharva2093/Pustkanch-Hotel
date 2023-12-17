import React, { useState, useEffect } from 'react';
import axios from 'axios';
import InfiniteScroll from 'react-infinite-scroll-component';
import { IoMdShareAlt } from 'react-icons/io';
import { FacebookShareButton, WhatsappShareButton, InstapaperShareButton } from 'react-share';
import { FaFacebook, FaWhatsapp, FaInstagram } from 'react-icons/fa';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import './Update.css';
import FootNavbar from './FootNavbar';
import { Offcanvas } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';

function Events() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const { id } = useParams();

  const loadData = async () => {
    try {
      const response = await axios.get(`https://api.pustakanchhotel.com/api/getevents/${id}`);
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

  const handleToggleOffcanvas = (index) => {
    const newData = [...data];
    newData[index].showOffcanvas = !newData[index].showOffcanvas;
    setData(newData);
  };

  const handleReadMore = (index) => {
    const newData = [...data];
    newData[index].expanded = !newData[index].expanded;
    setData(newData);
  };

  const handleShowLess = (index) => {
    const newData = [...data];
    newData[index].expanded = false;
    setData(newData);
  };
  const handleCopy = () => {
    toast.success('Link copied successfully!');
  };

  const handleBooking = (item) => {
    const url =
      item.status === 'Free'
        ? `https://pustakanchhotel.com/freebooking/${item.eventid}/${item.title}`
        : `https://pustakanchhotel.com/paid/booking/${item.eventid}/${item.amount}/${item.title}`;
    window.location.href = url;
  };

  return (
    <>
        <Helmet>
      <title>Events</title>
      <meta name="description" content="Pustkanch Hotel Events Booking and Registration" /> 
     <meta name="keywords" content="Pustakancha Hotel Menu,Nashik,Hotel,Aajinch Hotel,pustkancha,Talk show,evnets" />
     <link rel='canonical' href="https://pustakanchhotel.com/events" />

     </Helmet>
      <div className='main'>
        <h1 className='text-center mt-2'>Events</h1>
        <InfiniteScroll
          dataLength={data.length}
          next={handleLoadMore}
          hasMore={hasMore}
          loader={<h6 className='text-muted'>Loading...</h6>}
          endMessage={<h4></h4>}
        >
          <div className='parent-update mx-2 px-2'>
            {data.map((item, index) => (
              <div className='child-update' key={index}>
                <div className='container-fluid my-2 p-2 shadow text-center'>
                  <div>
                    <img src={item.image} className='updateimg' alt={item.filename} />
                  </div>

                  <div className='content'>
                    <div className='d-block align-items-baseline'>
                      <h3 className='fw-bold float-start' style={{ color: '#8F2A34' }}>
                        {item.title}
                      </h3>
                      <h3 className='float-end mx-2' style={{ color: '#1d1d1f' }}>
                        {item.amount === '0' ? 'Free' : `${item.amount} ₹`}
                      </h3>
                    </div>
                 

                    <h6 className='text-start ' style={{ fontSize: '15px', color: '#1d1d1f' }}>
                      Date: {item.date} Time: {item.time}
                    </h6>
                   
                    <p className='text-muted text-start  '>
                      {item.expanded || item.description.length <= 30
                        ? item.description
                        : item.description.substr(0, 30) + '... '}
                      {!item.expanded && item.description.length > 30 && (
                        <button className='btn btn-link read-more' style={{ color: 'black' }} onClick={() => handleReadMore(index)}>
                          Read More
                        </button>
                      )}
                      {item.expanded && (
                        <button className='btn btn-link read-more' style={{ cursor: 'pointer'}} onClick={() => handleShowLess(index)}>
                          Show Less
                        </button>
                      )}
                    </p>
                    <div className='d-flex'>
                      <button className='btn btn-outline-dark mb-2 mx-2 w-50' onClick={() => handleBooking(item)}>
                        {item.status === 'Free' ? 'Register Now' : 'Book Now'}
                      </button>
                      <button className='btn btn-outline-dark mb-2 mx-2 w-50' onClick={() => handleToggleOffcanvas(index)}>
                        Share <IoMdShareAlt />
                      </button>

                      <Offcanvas
                        show={item.showOffcanvas}
                        onHide={() => handleToggleOffcanvas(index)}
                        placement='bottom'
                        className='mx-3 text-center'
                        style={{
                          marginBottom: '100px',
                          borderRadius: '15px',
                          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
                        }}
                        backdropClassName='modal-backdrop fade show'
                      >
                        <Offcanvas.Body className='offbody fw-bold'>
                          <Offcanvas.Header className='justify-content-end' closeButton></Offcanvas.Header>
                          <FacebookShareButton className='facebook' url={`https://pustakanchhotel.com/events/${item.id}`}>
                            <h2>
                              <FaFacebook />
                            </h2>
                          </FacebookShareButton>
                          <WhatsappShareButton className='whatsapp' url={`https://pustakanchhotel.com/events/${item.id}`}>
                            <h2>
                              <FaWhatsapp />
                            </h2>
                          </WhatsappShareButton>
                          {/* <InstapaperShareButton className='instagram' url={`https://pustakanchhotel.com/events/${item.id}`}>
                            <h2>
                              <FaInstagram />
                            </h2>
                          </InstapaperShareButton> */}
                          <br />
                          <div className='d-flex text-center mx-2 justify-content-center'>
                            <input value={`https://pustakanchhotel.com/events/${item.id}`} style={{ width: '50%' }} />
                            <CopyToClipboard text={`https://pustakanchhotel.com/events/${item.id}`}>
                              <button className='btn btn-outline-dark btn-sm' onClick={handleCopy} >Copy</button>
                            </CopyToClipboard>
                          </div>
                        </Offcanvas.Body>
                      </Offcanvas>
                    </div>
                  </div>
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

export default Events;
