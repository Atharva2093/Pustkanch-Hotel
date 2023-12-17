import React, { useState, useEffect } from 'react';
import axios from 'axios';
import InfiniteScroll from 'react-infinite-scroll-component';
import { IoMdShareAlt } from 'react-icons/io';
import { FacebookShareButton, WhatsappShareButton, InstapaperShareButton } from 'react-share';
import { FaFacebook, FaWhatsapp, FaInstagram, FaDownload } from 'react-icons/fa';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import './Update.css';
import FootNavbar from './FootNavbar';
import { Offcanvas } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';

function Update() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const { id } = useParams();
  const loadData = async () => {
    try {
      const response = await axios.get(`https://api.pustakanchhotel.com/api/getupdatedata?page=${page}`);
      const newData = response.data.item;
      const total = response.data.total;
      if (newData.length === 0 || data.length + newData.length === total) {
        setHasMore(false);
      }
      setData(prevData => [ ...prevData, ...newData ]);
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
  const handleCopy = () => {
    toast.success('Link copied!');
  };
  const handleDownload = (imageUrl, filename) => {
    axios
      .get(`https://api.pustakanchhotel.com/api/updateimg/${filename}`, {
        responseType: 'blob',
      })
      .then((response) => {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', filename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <>
     <Helmet>
        <title>Updates</title>
        <meta name="description" content="Pustkancha Hotel's Daily Updates" />
        <meta name="keywords" content="Pustakancha Hotel ,Nashik,Hotel,Aajinch Hotel,pustkancha,updates,daily" />
        <link rel='canonical' href="https://pustakanchhotel.com/update" />
      </Helmet>
    <div className='main'>
      <h1 className='text-center mt-2'>Updates</h1>
      <InfiniteScroll
        dataLength={data.length}
        next={handleLoadMore}
        hasMore={hasMore}
        loader={<h6 className='text-muted'>Loading...</h6>}
        endMessage={<h4></h4>}
      >
        <div className='parent-update mx-2 px-2'>
          {data.map((item, index) => (
            <div className='child-update' key={item.id}>
              <div className='container-fluid  my-2 p-2 shadow text-center'>
                <img src={item.image} className='updateimg top-view-image' alt={item.filename} />
                <div className='content'>
                
                  
                  <Offcanvas
                    show={item.showOffcanvas}
                    onHide={() => handleToggleOffcanvas(index)}
                    placement="bottom"
                    className="mx-3 text-center"
                    style={{
                      marginBottom: '100px',
                      borderRadius: '15px',
                      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
                    }}
                    backdropClassName="modal-backdrop fade show"
                  >
                    <Offcanvas.Body className="offbody fw-bold">
                      <Offcanvas.Header className='justify-content-end' closeButton></Offcanvas.Header>
                      <FacebookShareButton className='facebook' url={`https://pustakanchhotel.com/update/${item.id}`}>
                        <h2><FaFacebook /></h2>
                      </FacebookShareButton>
                      <WhatsappShareButton className='whatsapp' url={`https://pustakanchhotel.com/update/${item.id}`}>
                        <h2><FaWhatsapp /></h2>
                      </WhatsappShareButton>
                      {/* <InstapaperShareButton className='instagram' url={`https://pustakanchhotel.com/update/${item.id}`}>
                        <h2><FaInstagram /></h2>
                      </InstapaperShareButton> */}
                      <br />
                      <div className='d-flex text-center mx-2  justify-content-center'>
                        <input value={`https://pustakanchhotel.com/update/${item.id}`} style={{ width: '80%' }} readOnly />
                        <CopyToClipboard text={`https:/pustakanchhotel.com/update/${item.id}`}>
                          <button className='btn btn-outline-dark btn-sm' onClick={handleCopy}>
                            Copy
                          </button>
                        </CopyToClipboard>
                      </div>
                    </Offcanvas.Body>
                  </Offcanvas>
                  <h4 className='fw-bold mt-1 text-start'>{item.title}</h4> 
              
                  <span className='text-muted text-start' style={{ fontSize: '15px' }}>{item.date}</span>
                  
                  <p className='text-muted text-start'>
                    <span style={{ display: 'inline' }}>
                    {item.expanded || item.description.length <= 30
                      ? item.description
                      : item.description.substr(0, 30) + '... '}
                    {item.description.length > 30 && (
                      <span className='text-muted' style={{ cursor: 'pointer'}}  onClick={() => handleReadMore(index)}>
                        {item.expanded ? 'Show Less' : 'Read More'}
                      </span>
                    )}
                    </span>
                  </p>
                  <div className='d-flex'>
                
                  <button className='btn btn-outline-dark w-50 mx-2'  id="sharebtn" onClick={() => handleDownload(item.image, item.filename)}>
                   Download <FaDownload />
                  </button>
                  <button className='btn btn-outline-dark w-50 mx-2 ' id="sharebtn" onClick={() => handleToggleOffcanvas(index)}>
                   Share <IoMdShareAlt />
                  </button>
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

export default Update;
