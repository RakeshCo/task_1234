import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import "./Testimonials.css";

// Memoized testimonial card component
const TestimonialCard = memo(({ testimonial, isActive }) => {
  return (
    <div 
      className={`testimonial-card ${isActive ? 'active' : ''}`}
      itemScope
      itemType="https://schema.org/Review"
      aria-hidden={!isActive}
    >
      <div className="quote-icon" aria-hidden="true">“</div>
      <div className="testimonial-content">
        <div className="rating" aria-label={`Rating: ${testimonial.rating} out of 5 stars`}>
          {[...Array(5)].map((_, i) => (
            <span 
              key={i} 
              className={`star ${i < testimonial.rating ? 'filled' : ''}`}
              aria-hidden="true"
            >
              ★
            </span>
          ))}
        </div>
        <p className="testimonial-text" itemProp="reviewBody">
          {testimonial.text}
        </p>
        <div className="testimonial-author" itemProp="author" itemScope itemType="https://schema.org/Person">
          <img 
            src={testimonial.image} 
            alt={testimonial.name}
            loading="lazy"
            width="60"
            height="60"
          />
          <div className="author-info">
            <h4 itemProp="name">{testimonial.name}</h4>
            <p itemProp="jobTitle">{testimonial.position}</p>
            <p itemProp="worksFor" itemScope itemType="https://schema.org/Organization">
              <span itemProp="name">{testimonial.company}</span>
            </p>
            <span className="testimonial-date" itemProp="datePublished">
              {testimonial.date}
            </span>
          </div>
        </div>
        <meta itemProp="reviewRating" content={testimonial.rating} />
        <meta itemProp="bestRating" content="5" />
      </div>
    </div>
  );
});

TestimonialCard.displayName = 'TestimonialCard';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const autoPlayRef = useRef(null);
  const containerRef = useRef(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const testimonials = useMemo(() => [
    {
      id: 1,
      name: "Rahul Sharma",
      position: "CEO",
      company: "TechStart India",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      rating: 5,
      text: "Absolutely outstanding service! The digital marketing team transformed our online presence completely. Within 3 months, our website traffic increased by 200% and sales doubled. Highly recommended!",
      date: "February 2026",
      seoDescription: "5-star review from Rahul Sharma, CEO of TechStart India, praising our digital marketing services"
    },
    {
      id: 2,
      name: "Priya Patel",
      position: "Marketing Director",
      company: "FashionHub",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      rating: 5,
      text: "Best decision we made for our business. The SEO strategies implemented were game-changing. We're now ranking on the first page for our key keywords. The team is professional and responsive.",
      date: "January 2026",
      seoDescription: "5-star SEO review from Priya Patel, Marketing Director at FashionHub"
    },
    {
      id: 3,
      name: "Amit Kumar",
      position: "Founder",
      company: "Digital Cafe",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      rating: 4,
      text: "Excellent work on our social media campaigns. The engagement rate has never been higher. The team understands our brand voice perfectly and delivers consistent results.",
      date: "December 2025",
      seoDescription: "4-star social media marketing review from Amit Kumar, Founder of Digital Cafe"
    },
    {
      id: 4,
      name: "Neha Gupta",
      position: "Business Owner",
      company: "Style Studio",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      rating: 5,
      text: "The PPC campaigns managed by this team are exceptional. Our ROI has improved by 150% and we're getting quality leads every day. Truly professional and dedicated team!",
      date: "November 2025",
      seoDescription: "5-star PPC advertising review from Neha Gupta, Business Owner at Style Studio"
    },
    {
      id: 5,
      name: "Vikram Singh",
      position: "CTO",
      company: "Innovate Labs",
      image: "https://randomuser.me/api/portraits/men/52.jpg",
      rating: 5,
      text: "Their content marketing strategy helped us establish thought leadership in our industry. The blog posts and articles are top-notch and our audience loves them. Great experience!",
      date: "October 2025",
      seoDescription: "5-star content marketing review from Vikram Singh, CTO at Innovate Labs"
    },
    {
      id: 6,
      name: "Anjali Mehta",
      position: "Brand Manager",
      company: "Wellness Co.",
      image: "https://randomuser.me/api/portraits/women/89.jpg",
      rating: 4,
      text: "Amazing results with email marketing automation. Our open rates have doubled and conversions increased significantly. The team is very supportive and knowledgeable.",
      date: "September 2025",
      seoDescription: "4-star email marketing review from Anjali Mehta, Brand Manager at Wellness Co."
    }
  ], []);

  // Navigation functions with useCallback
  const nextTestimonial = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    // Track navigation event
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'view_item', {
        items: [{ item_name: `Testimonial ${currentIndex + 2}` }]
      });
    }
  }, [testimonials.length, currentIndex]);

  const prevTestimonial = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  const goToTestimonial = useCallback((index) => {
    setCurrentIndex(index);
    // Reset auto-play timer when manually navigating
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
      if (isAutoPlaying && !isPaused) {
        autoPlayRef.current = setInterval(nextTestimonial, 5000);
      }
    }
  }, [isAutoPlaying, isPaused, nextTestimonial]);

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying && !isPaused) {
      autoPlayRef.current = setInterval(nextTestimonial, 5000);
    }
    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlaying, isPaused, nextTestimonial]);

  // Pause auto-play on hover
  const handleMouseEnter = useCallback(() => {
    setIsPaused(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsPaused(false);
  }, []);

  // Touch events for mobile swipe
  const handleTouchStart = useCallback((e) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const handleTouchMove = useCallback((e) => {
    touchEndX.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback(() => {
    const swipeDistance = touchEndX.current - touchStartX.current;
    if (Math.abs(swipeDistance) > 50) {
      if (swipeDistance > 0) {
        prevTestimonial();
      } else {
        nextTestimonial();
      }
    }
    touchStartX.current = 0;
    touchEndX.current = 0;
  }, [prevTestimonial, nextTestimonial]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        prevTestimonial();
      } else if (e.key === 'ArrowRight') {
        nextTestimonial();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prevTestimonial, nextTestimonial]);

  // Generate JSON-LD structured data for testimonials
  const jsonLd = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Client Testimonials",
    "description": "Real reviews from our satisfied clients",
    "itemListElement": testimonials.map((testimonial, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": testimonial.name
        },
        "reviewBody": testimonial.text,
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": testimonial.rating,
          "bestRating": "5"
        },
        "datePublished": testimonial.date,
        "itemReviewed": {
          "@type": "Service",
          "name": "Digital Marketing Services"
        }
      }
    }))
  }), [testimonials]);

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <section 
        id="testimonials" 
        className="testimonials-section"
        aria-label="Client Testimonials"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        ref={containerRef}
      >
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Client Testimonials</span>
            <h1>What Our Clients Say</h1>
            <p>Don't just take our word for it - hear from our satisfied clients</p>
          </div>

          <div className="testimonials-slider">
            <button 
              className="slider-btn prev-btn" 
              onClick={prevTestimonial}
              aria-label="Previous testimonial"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <div 
              className="testimonials-container"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div 
                className="testimonials-wrapper" 
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                aria-live="polite"
              >
                {testimonials.map((testimonial, index) => (
                  <TestimonialCard 
                    key={testimonial.id} 
                    testimonial={testimonial} 
                    isActive={index === currentIndex}
                  />
                ))}
              </div>
            </div>

            <button 
              className="slider-btn next-btn" 
              onClick={nextTestimonial}
              aria-label="Next testimonial"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          <div className="dots-container" role="tablist" aria-label="Testimonial navigation">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`dot ${currentIndex === index ? 'active' : ''}`}
                onClick={() => goToTestimonial(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                aria-selected={currentIndex === index}
                role="tab"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}