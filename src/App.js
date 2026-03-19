import React, { useEffect } from 'react';
import Header from './components/Header/Header';
import Home from './components/Home/Home';
import Service from './components/Service/Service';
import Products from './components/Products/Products';
import Featured from './components/Featured/Featured';
import Review from './components/Review/Review';
import Newsletter from './components/Newsletter/Newsletter';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  useEffect(() => {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    const checkVisibility = () => {
      animatedElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight - 60 && rect.bottom > 20;
        if (isVisible) {
          el.classList.add('animate');
        }
      });
    };

    window.addEventListener('scroll', checkVisibility);
    window.addEventListener('resize', checkVisibility);
    window.addEventListener('load', checkVisibility);

    return () => {
      window.removeEventListener('scroll', checkVisibility);
      window.removeEventListener('resize', checkVisibility);
      window.removeEventListener('load', checkVisibility);
    };
  }, []);

  return (
    <div className="App">
      <Header />
      <Home />
      <Service />
      <Products />
      <Featured />
      <Review />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;