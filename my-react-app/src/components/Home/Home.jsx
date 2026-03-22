import React, { useState, useEffect } from 'react';
import './Home.css';

const Home = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const phrases = [
    'Digital Excellence',
    'Brand Growth',
    'Marketing Success',
    'ROI Optimization'
  ];

  useEffect(() => {
    let timeout;
    const currentPhrase = phrases[currentIndex];
    
    if (isPaused) {
      timeout = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, 2000);
      return () => clearTimeout(timeout);
    }

    if (!isDeleting && displayText === currentPhrase) {
      setIsPaused(true);
      return;
    }

    if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setCurrentIndex((prev) => (prev + 1) % phrases.length);
      return;
    }

    timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentPhrase.slice(0, displayText.length + 1));
      } else {
        setDisplayText(currentPhrase.slice(0, displayText.length - 1));
      }
    }, 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentIndex, isPaused, phrases]);

  const handleButtonClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="banner-container">
      {/* Banner Image */}
      <img
        className="banner-image"
        src="https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        alt="Digital Marketing Banner"
      />
      <div className="banner-overlay"></div>

      <div className="banner-content">
        <h1 className="banner-heading">
          Accelerate Your
          <br className="mobile-break" />
          <span className="typing-wrapper">
            <span className="typing-text">
              {displayText}
              <span className="cursor">|</span>
            </span>
          </span>
        </h1>
        <p className="banner-text">
          Data-driven strategies, creative campaigns, and measurable results.
          Transform your brand with our expert digital marketing solutions.
        </p>
        <button
          className="banner-button"
          onClick={handleButtonClick}
        >
          Start Your Campaign →
        </button>
      </div>
    </div>
  );
};

export default Home;