import React from 'react';
import { FaShippingFast, FaUndoAlt, FaHeadset } from 'react-icons/fa';
import './Service.css';

const Service = () => {
  return (
    <section className="service">
      <div className="box-container animate-on-scroll">
        <div className="box">
          <FaShippingFast />
          <h3>lightning delivery</h3>
          <p>Free express shipping on all orders above $80.</p>
        </div>
        <div className="box">
          <FaUndoAlt />
          <h3>30-day trials</h3>
          <p>Wear them at home. Not satisfied? Full refund.</p>
        </div>
        <div className="box">
          <FaHeadset />
          <h3>24/7 sneaker concierge</h3>
          <p>Real humans, instant answers. Always here.</p>
        </div>
      </div>
    </section>
  );
};

export default Service;