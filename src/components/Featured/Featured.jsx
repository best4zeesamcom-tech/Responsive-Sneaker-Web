import React, { useState } from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import './Featured.css';

const featuredProducts = [
  {
    id: 1,
    name: 'air max 270 react',
    description: 'Maximum air unit, seamless upper. The lifestyle icon reborn with modern comfort.',
    price: 159,
    oldPrice: 199,
    rating: 5,
    images: [
      '/images/f-img-1.1.png',
      '/images/f-img-1.2.png',
      '/images/f-img-1.3.png',
      'images/f-img-1.4.png'
    ]
  },
  {
    id: 2,
    name: 'jordan retro 4',
    description: 'Legendary silhouette. Premium leather and original color blocking. Heritage lives here.',
    price: 229,
    oldPrice: 279,
    rating: 4.5,
    images: [
      '/images/f-img-2.1.png',
      '/images/f-img-2.2.png',
      '/images/f-img-2.3.png',
      '/images/f-img-2.4.png'
    ]
  },
  {
    id: 3,
    name: 'nike dunk low retro',
    description: 'Skateboarding DNA meets streetwear. Clean leather, padded collar, timeless grip.',
    price: 119,
    oldPrice: 149,
    rating: 5,
    images: [
      '/images/f-img-3.1.png',
      '/images/f-img-3.2.png',
      '/images/f-img-3.3.png',
      '/images/f-img-3.4.png'
    ]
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

const Featured = () => {
  const [selectedImages, setSelectedImages] = useState(
    featuredProducts.map(p => p.images[0])
  );

  const handleImageClick = (productIndex, imageSrc) => {
    const newSelectedImages = [...selectedImages];
    newSelectedImages[productIndex] = imageSrc;
    setSelectedImages(newSelectedImages);
  };

  return (
    <section className="featured" id="featured">
      <h1 className="heading">iconic <span>series</span></h1>
      {featuredProducts.map((product, index) => (
        <div key={product.id} className="row animate-on-scroll">
          <div className="image-container">
            <div className="small-image">
              {product.images.map((img, imgIndex) => (
                <img
                  key={imgIndex}
                  src={img}
                  alt={`${product.name} ${imgIndex + 1}`}
                  onClick={() => handleImageClick(index, img)}
                  className={selectedImages[index] === img ? 'active' : ''}
                />
              ))}
            </div>
            <div className="big-image">
              <img src={selectedImages[index]} alt={product.name} />
            </div>
          </div>
          <div className="content">
            <h3>{product.name}</h3>
            <div className="stars">
              {renderStars(product.rating)}
            </div>
            <p>{product.description}</p>
            <div className="price">
              ${product.price} <span>${product.oldPrice}</span>
            </div>
            <a href="/" className="btn">add to cart</a>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Featured;
