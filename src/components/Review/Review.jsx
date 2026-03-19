import React from 'react';
import { FaStar, FaStarHalfAlt } from 'react-icons/fa';
import './Review.css';

const reviews = [
  {
    id: 1,
    name: 'maya chen',
    text: 'The flyknit fits like a second skin. I\'ve never run faster. Absolutely worth every penny.',
    img: 'images/pic1.png',
    rating: 5
  },
  {
    id: 2,
    name: 'jordan rivera',
    text: 'Bought the limited blue pair. The glow in the dark is insane. Delivery took 1 day. unreal.',
    img: 'images/pic2.png',
    rating: 4.5
  },
  {
    id: 3,
    name: 'samira khan',
    text: 'Best cushion setup for long hours on feet. My go-to store for exclusive drops.',
    img: 'images/pic3.png',
    rating: 5
  }
];

const renderStars = (rating) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 !== 0;

  for (let i = 0; i < fullStars; i++) {
    stars.push(<FaStar key={`full-${i}`} />);
  }

  if (hasHalf) {
    stars.push(<FaStarHalfAlt key="half" />);
  }

  return stars;
};

const Review = () => {
  return (
    <section className="review" id="review">
      <h1 className="heading">sneakerheads <span>love us</span></h1>
      <div className="box-container">
        {reviews.map((review) => (
          <div key={review.id} className="box animate-on-scroll">
            <img src={review.img} alt={review.name} />
            <h3>{review.name}</h3>
            <p>"{review.text}"</p>
            <div className="stars">
              {renderStars(review.rating)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Review;