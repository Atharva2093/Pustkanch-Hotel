import React, { useState, useEffect } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import "./ImageSlider.css";
import axios from "axios";

const ImageSlider = () => {
  const [data, setData] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  const loadData = async () => {
    try {
      const response = await axios.get("https://api.pustakanchhotel.com/api/slide");
      setData(response.data.item);
    } catch (error) {
      console.error("Error loading data:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOnSlideChange = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="slide">
      {data.length > 0 ? (
        <Carousel
          autoPlay={true}
          interval={3000}
          showThumbs={false}
          statusFormatter={() => null}
          infiniteLoop={true}
          selectedItem={currentSlide}
          onChange={handleOnSlideChange}
        >
          {data.map((item, index) => (
            <div className={`carousel-image-container ${currentSlide === index ? "active" : ""}`} key={index}>
              <img src={item.filepath} alt={`slide-${index}`} />
            </div>
          ))}
        </Carousel>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default ImageSlider;
