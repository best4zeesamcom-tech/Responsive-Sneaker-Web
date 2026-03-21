import React from 'react';
import { FaHeart, FaShare, FaEye, FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import './Products.css';

const products = [
  {
    id: 1,
    name: 'air max pulse',
    price: 139,
    oldPrice: 179,
    img: '/images/product-1.png',
    rating: 4.5
  },
  {
    id: 2,
    name: 'revolution 6',
    price: 99,
    oldPrice: 129,
    img: '/images/product-2.png',
    rating: 4
  },
  {
    id: 3,
    name: 'zoom fly 5',
    price: 159,
    oldPrice: 199,
    img: '/images/product-3.png',
    rating: 5
  },
  {
    id: 4,
    name: 'dowshifter 12',
    price: 79,
    oldPrice: 109,
    img: '/images/product-4.png',
    rating: 4.5
  },
  {
    id: 5,
    name: 'pegasus turbo',
    price: 149,
    oldPrice: 189,
    img: '/images/product-5.png',
    rating: 5
  },
  {
    id: 6,
    name: 'wildhorse 8',
    price: 119,
    oldPrice: 149,
    img: '/images/product-6.png',
    rating: 4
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

  const remainingStars = 5 - Math.ceil(rating);
  for (let i = 0; i < remainingStars; i++) {
    stars.push(<FaRegStar key={`empty-${i}`} />);
  }

  return stars;
};

const Products = () => {
  return (
    <section className="products" id="products">
      <h1 className="heading">fresh <span>drops</span></h1>
      <div className="box-container">
        {products.map((product) => (
          <div key={product.id} className="box animate-on-scroll">
            <div className="icons">
              <a href="/"><FaHeart /></a>
              <a href="/"><FaShare /></a>
              <a href="/"><FaEye /></a>
            </div>
            <img src={product.img} alt={product.name} />
            <div className="content">
              <h3>{product.name}</h3>
              <div className="price">
                ${product.price} <span>${product.oldPrice}</span>
              </div>
              <div className="stars">
                {renderStars(product.rating)}
              </div>
              <a href="/" className="btn">add to cart</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
