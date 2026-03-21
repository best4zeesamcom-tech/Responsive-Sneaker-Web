import React, { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './Home.css';

const slides = [
  {
    id: 1,
    span: 'just in • 2026',
    title: 'nike metcon hyperdrive',
    description: 'Engineered for speed. Breathable flyknit, responsive air unit, and carbon-infused plate.',
    shoeImg: '/images/home-shoe-1.png',
    textImg: 'images/home-text-1.png',
    bgClass: 'bg-orange'
  },
  {
    id: 2,
    span: 'limited edition',
    title: 'nike air frozen blue',
    description: 'Icy outsole, reflective accents. The coldest look for your fastest miles.',
    shoeImg: '/images/home-shoe-2.png',
    textImg: 'images/home-text-2.png',
    bgClass: 'bg-blue'
  },
  {
    id: 3,
    span: 'energy return',
    title: 'nike react photon',
    description: 'Maximum cushion. Zero drag. The future of soft-landing performance.',
    shoeImg: '/images/home-shoe-3.png',
    textImg: 'images/home-text-3.png',
    bgClass: 'bg-yellow'
  }
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="home" id="home">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`slide-container ${index === currentSlide ? 'active' : ''}`}
        >
          <div className={`slide ${slide.bgClass}`}>
            <div className="content">
              <span>{slide.span}</span>
              <h3>{slide.title}</h3>
              <p>{slide.description}</p>
              <a href="/" className="btn">shop now</a>
            </div>
            <div className="image">
              <img src={slide.shoeImg} className="shoe" alt={slide.title} />
              <img src={slide.textImg} className="text" alt="" />
            </div>
          </div>
        </div>
      ))}
      <button id="prev" onClick={prevSlide}>
        <FaChevronLeft />
      </button>
      <button id="next" onClick={nextSlide}>
        <FaChevronRight />
      </button>
    </section>
  );
};

export default Home;
