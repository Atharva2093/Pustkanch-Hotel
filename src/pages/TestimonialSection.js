import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const TestimonialSection = () => {
  const testimonials = [
    { quote: 'Lorem ipsum dolor sit amet.', name: 'John Doe' },
    { quote: 'Consectetur adipiscing elit.', name: 'Jane Smith' },
    { quote: 'Sed do eiusmod tempor incididunt.', name: 'Michael Johnson' },
    // Add more testimonials here
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 7000,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
        },
      },
    ],
  };

  return (
    <>
     <h1 className="text-center fw-bold my-5 py-2" style={{ color: '#880C22' }}>
        Feedbacks
      </h1>
   
    <div className="container-fluid text-dark py-5 text-center" >
      <Slider {...settings}>
        {testimonials.map((testimonial, index) => (
          <div key={index}>
            <blockquote>
              <p>{testimonial.quote}</p>
              <cite>{testimonial.name}</cite>
            </blockquote>
          </div>
        ))}
      </Slider>
    </div>
    </>
  );
};

export default TestimonialSection;
