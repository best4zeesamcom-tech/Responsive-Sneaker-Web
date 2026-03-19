import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <section className="footer">
      <div className="box-container animate-on-scroll">
        <div className="box">
          <h3>flagship stores</h3>
          <a href="#">new york</a>
          <a href="#">tokyo</a>
          <a href="#">london</a>
          <a href="#">paris</a>
        </div>
        <div className="box">
          <h3>quick links</h3>
          <a href="#home">home</a>
          <a href="#products">products</a>
          <a href="#featured">featured</a>
          <a href="#review">review</a>
        </div>
        <div className="box">
          <h3>your account</h3>
          <a href="#">my profile</a>
          <a href="#">order history</a>
          <a href="#">wishlist</a>
          <a href="#">newsletter</a>
        </div>
        <div className="box">
          <h3>connect</h3>
          <a href="#">facebook</a>
          <a href="#">instagram</a>
          <a href="#">twitter</a>
          <a href="#">youtube</a>
        </div>
        <div className="credit">created by <span>MUHAMMAD SAMIULLAH</span> | all rights reserved</div>
      </div>
    </section>
  );
};

export default Footer;