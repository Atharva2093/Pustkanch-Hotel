import React, { useState, useEffect } from 'react';
import axios from 'axios';
import InfiniteScroll from 'react-infinite-scroll-component';
import FootNavbar from './FootNavbar';
import './Menu.css';
import { Helmet } from 'react-helmet';

function Menu() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [currentCategory, setCurrentCategory] = useState('lunch_dinner');

  const loadData = async () => {
    try {
      const response = await axios.get(
        `https://api.pustakanchhotel.com/api/getmenu?page=${page}`
      );
      const newData = response.data.item.filter(
        item => item.category === currentCategory
      );
      const total = newData.length;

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
  }, [page, currentCategory]);

  const handleLoadMore = () => {
    setPage(prevPage => prevPage + 1);
  };

  const handleCategoryChange = category => {
    setPage(1); // Reset page when switching categories to show new category data from the beginning
    setCurrentCategory(category);
    setData([]); // Clear existing data to load new category data
    setHasMore(true); // Reset hasMore flag
  };

  return (
    <>
      <Helmet>
      <title>Menu</title>
      <meta name="description" content="We believe in nourishing both the mind and the body at “Pustkanch Hotel”. Our menu features a wide variety of delectable Indian vegetarian dishes that are lovingly made using fresh, locally sourced ingredients. Every dish is intended to tantalise your taste buds and satisfy your appetite, giving you a wonderfully flavorful experience that nurtures your soul." /> 
     <meta name="keywords" content="Pustakancha Hotel Menu,Nashik,Hotel,Aajinch Hotel,pustkancha,Shevbhaji,pithala bhakri," />
     <link rel='canonical' href="https://pustakanchhotel.com/menu" />
     </Helmet>
      <div className="main">
        <h1 className="text-center mt-2">Menu</h1>
        <div className="category-buttons">
          <button
            onClick={() => handleCategoryChange('lunch_dinner')}
            className={`btn btn-outline-warning mx-2 category-button ${
              currentCategory === 'lunch_dinner' ? 'active' : ''
            }`}
          >
            Lunch/Dinner
          </button>
          <button
            onClick={() => handleCategoryChange('breakfast')}
            className={`btn btn-outline-warning mx-2 category-button ${
              currentCategory === 'breakfast' ? 'active' : ''
            }`}
          >
            Breakfast
          </button>
          <button
            onClick={() => handleCategoryChange('drinks')}
            className={`btn btn-outline-warning mx-2 category-button ${
              currentCategory === 'drinks' ? 'active' : ''
            }`}
          >
            Drinks
          </button>
        </div>

        <InfiniteScroll
          dataLength={data.length}
          next={handleLoadMore}
          hasMore={hasMore}
          loader={<h6 className="text-muted"></h6>}
          endMessage={<h4></h4>}
        >
          <div className="parent-menu">
            {data.map(item => (
              <div className="child-menu" key={item.id}>
                <div className="card bg-light-subtle mt-4" id="menucard">
                  <img src={item.image} className="card-img-top" alt="..." />
                  <div className="card-body">
                    <div className="text-section">
                      <h5 className="card-title fw-bold">{item.item}</h5>
                      <p className="card-text">{item.description}</p>
                    </div>
                    <div className="cta-section">
                      <div>
                        <h4
                          className="fw-bold"
                          style={{ color: "#1D1D1F" }}
                        >
                          {item.price} &#8377;
                        </h4>
                      </div>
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

export default Menu;
