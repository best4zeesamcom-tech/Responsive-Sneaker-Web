import React from 'react';
import './Newsletter.css';

const Newsletter = () => {
  return (
    <section className="newsletter">
      <div className="content animate-on-scroll">
        <h3>early access</h3>
        <p>Be the first to cop limited editions and members‑only collabs.</p>
        <form action="">
          <input type="email" placeholder="your best email" className="box" />
          <input type="submit" value="subscribe" className="btn" />
        </form>
      </div>
    </section>
  );
};

export default Newsletter;