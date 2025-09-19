"use client"

import React, { useState, useEffect, useRef, useCallback } from "react"
import {
  ShoppingCart,
  Globe,
  CreditCard,
  Clock,
  DollarSign,
  Shield,
  Star,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

const TikTokAds = () => {
  const trustpilotReviews = [
    {
      id: 1,
      name: "Ahmed Hassan",
      rating: 5,
      date: "2 weeks ago",
      review:
        "Excellent service! Got my TikTok ad account within 24 hours. The team was very professional and supportive throughout the process.",
      verified: true,
      location: "Karachi, Pakistan",
      initials: "AH",
    },
    {
      id: 2,
      name: "Sarah Khan",
      rating: 5,
      date: "1 month ago",
      review:
        "Amazing experience with Maxdigi. The TikTok agency account works perfectly and customer support is outstanding. Highly recommended!",
      verified: true,
      location: "Lahore, Pakistan",
      initials: "SK",
    },
    {
      id: 3,
      name: "Muhammad Ali",
      rating: 4,
      date: "3 weeks ago",
      review:
        "Good service and quick delivery. The account setup was smooth and they provided proper guidance for beginners.",
      verified: true,
      location: "Islamabad, Pakistan",
      initials: "MA",
    },
    {
      id: 4,
      name: "Fatima Sheikh",
      rating: 5,
      date: "1 week ago",
      review:
        "Professional team with great customer service. The TikTok ad account is working perfectly for my business campaigns.",
      verified: true,
      location: "Faisalabad, Pakistan",
      initials: "FS",
    },
    {
      id: 5,
      name: "Usman Malik",
      rating: 5,
      date: "2 months ago",
      review:
        "Best investment for my dropshipping business. The account quality is excellent and no issues so far. Thank you Maxdigi!",
      verified: true,
      location: "Rawalpindi, Pakistan",
      initials: "UM",
    },
    {
      id: 6,
      name: "Ayesha Tariq",
      rating: 4,
      date: "3 weeks ago",
      review:
        "Great service and competitive pricing. The team helped me set up everything properly. Satisfied with the purchase.",
      verified: true,
      location: "Multan, Pakistan",
      initials: "AT",
    },
  ]

  // Function to render star icons based on rating
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={14}
        className={index < rating ? "star-filled" : "star-empty"}
        fill={index < rating ? "#00B67A" : "none"} // Fill stars based on rating
      />
    ))
  }

  // --- Carousel Logic using React State and Refs ---
  const [currentSlide, setCurrentSlide] = useState(0)
  const trackRef = useRef(null)
  const carouselViewportRef = useRef(null)
  const autoScrollIntervalRef = useRef(null)
  const isAnimatingRef = useRef(false) // To prevent rapid clicks during animation

  const totalSlides = trustpilotReviews.length

  const getSlideWidth = useCallback(() => {
    if (!carouselViewportRef.current || !trackRef.current) return 0
    
    // Get the width of the first slide element within the track
    const firstSlide = trackRef.current.querySelector('.review-slide')
    if (firstSlide) {
      const computedTrackStyle = window.getComputedStyle(trackRef.current);
      const gapValue = parseFloat(computedTrackStyle.gap) || 30; // Default to 30px if parsing fails

      return firstSlide.offsetWidth + gapValue;
    }
    return carouselViewportRef.current.offsetWidth; // Fallback to viewport width if no slides found
  }, [])

  const updateCarousel = useCallback((smooth = true) => {
    if (!trackRef.current || isAnimatingRef.current) return;
    isAnimatingRef.current = true; // Set animation flag to true

    const slideWidth = getSlideWidth();
    const translateX = -currentSlide * slideWidth;

    trackRef.current.style.transition = smooth ? 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'none';
    trackRef.current.style.transform = `translateX(${translateX}px)`;

    setTimeout(() => {
        isAnimatingRef.current = false; // Reset animation flag after transition
    }, 600); // Match CSS transition duration
  }, [currentSlide, getSlideWidth]);

  const goToSlide = useCallback((index) => {
    if (isAnimatingRef.current || index === currentSlide || index < 0 || index >= totalSlides) return;
    setCurrentSlide(index);
  }, [currentSlide, totalSlides]);

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % totalSlides); // Loop back to start
  }, [currentSlide, goToSlide, totalSlides]);

  const prevSlide = useCallback(() => {
    goToSlide((currentSlide - 1 + totalSlides) % totalSlides); // Loop to end
  }, [currentSlide, goToSlide, totalSlides]);

  const startAutoScroll = useCallback(() => {
    if (autoScrollIntervalRef.current) return; // Prevent multiple intervals
    autoScrollIntervalRef.current = setInterval(() => {
      nextSlide();
    }, 5000); // Auto-scroll every 5 seconds
  }, [nextSlide]);

  const stopAutoScroll = useCallback(() => {
    if (autoScrollIntervalRef.current) {
      clearInterval(autoScrollIntervalRef.current);
      autoScrollIntervalRef.current = null;
    }
  }, []);

  // Effect to update carousel position when currentSlide changes
  useEffect(() => {
    updateCarousel();
  }, [currentSlide, updateCarousel]);

  // Effect for auto-scroll and cleanup
  useEffect(() => {
    startAutoScroll();

    const handleResize = () => updateCarousel(false); // Update without smooth transition on resize
    window.addEventListener('resize', handleResize);

    // Keyboard navigation
    const handleKeyDown = (e) => {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            stopAutoScroll();
            prevSlide();
            setTimeout(startAutoScroll, 10000); // Resume after 10s
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            stopAutoScroll();
            nextSlide();
            setTimeout(startAutoScroll, 10000); // Resume after 10s
        }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      stopAutoScroll();
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [startAutoScroll, stopAutoScroll, updateCarousel, nextSlide, prevSlide]);

  // Touch/Swipe Logic
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const touchStartTime = useRef(0);
  const isDragging = useRef(false);

  const handleTouchStart = useCallback((e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartTime.current = Date.now();
    isDragging.current = true;
    stopAutoScroll();
    if (carouselViewportRef.current) {
      carouselViewportRef.current.style.transform = 'scale(0.98)';
      carouselViewportRef.current.style.transition = 'transform 0.2s ease-out';
    }
  }, [stopAutoScroll]);

  const handleTouchMove = useCallback((e) => {
    if (!isDragging.current) return;
    touchEndX.current = e.touches[0].clientX;
    const diffX = touchStartX.current - touchEndX.current;
    const slideWidth = getSlideWidth();
    const translateX = -currentSlide * slideWidth - diffX;
    if (trackRef.current) {
      trackRef.current.style.transition = 'none'; // Disable transition during drag
      trackRef.current.style.transform = `translateX(${translateX}px)`;
    }
  }, [currentSlide, getSlideWidth]);

  const handleTouchEnd = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;
    
    if (carouselViewportRef.current) {
        carouselViewportRef.current.style.transform = 'scale(1)';
        carouselViewportRef.current.style.transition = 'transform 0.2s ease-out';
    }

    const diffX = touchStartX.current - touchEndX.current;
    const diffTime = Date.now() - touchStartTime.current;
    const velocity = Math.abs(diffX) / diffTime;

    if (Math.abs(diffX) > 50 || velocity > 0.5) { // Swipe threshold
      if (diffX > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    } else {
      // Snap back if not a significant swipe
      updateCarousel();
    }
    setTimeout(startAutoScroll, 10000); // Resume auto-scroll after 10s
  }, [nextSlide, prevSlide, startAutoScroll, updateCarousel]);

  // Ripple effect function
  const createRipple = (event) => {
    const button = event.currentTarget;
    const circle = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - (button.offsetLeft + radius)}px`;
    circle.style.top = `${event.clientY - (button.offsetTop + radius)}px`;
    circle.classList.add("ripple");

    const ripple = button.getElementsByClassName("ripple")[0];

    if (ripple) {
      ripple.remove();
    }

    button.appendChild(circle);
  };
  // --- End Carousel Logic ---

  return (
    <div className="tiktok-ads-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            BUY <span className="highlight-text">TIKTOK</span> AGENCY AD ACCOUNT IN PAKISTAN
          </h1>

          {/* Main Card */}
          <div className="main-card">
            {/* TikTok Icon */}
            <div className="tiktok-icon">
              <div className="icon-circle">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43V7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.43z" />
                </svg>
              </div>
            </div>

            {/* Card Title */}
            <h2 className="card-title">Tiktok Agency Account (Self Topup Card)</h2>

            {/* Features List */}
            <div className="features-list">
              <div className="feature-item">
                <DollarSign size={16} className="feature-icon" />
                <span>Minimum Deposit 10$ 💰</span>
              </div>
              <div className="feature-item">
                <Globe size={16} className="feature-icon" />
                <span>USA Based Ad Accounts</span>
              </div>
              <div className="feature-item">
                <Shield size={16} className="feature-icon" />
                <span>0% VAT</span>
              </div>
              <div className="feature-item">
                <CreditCard size={16} className="feature-icon" />
                <span>Self topup through card (No Extra Charges)💳</span>
              </div>
              <div className="feature-item">
                <Globe size={16} className="feature-icon" />
                <span>Worldwide Targeting 🌍</span>
              </div>
              <div className="feature-item">
                <Clock size={16} className="feature-icon" />
                <span>Limited Time Offer ⏰</span>
              </div>
            </div>

            {/* Price Section */}
            <div className="price-section">
              <div className="price-label">PRICE</div>
              <div className="price-value">NOW: 9000/- PKR ONLY</div>
            </div>

            {/* Buy Now Button */}
            <button
              className="buy-now-button"
              onClick={() => window.open('https://forms.gle/owBdNWutiDYQBvit7', '_blank')}
            >
              <ShoppingCart size={20} />
              Buy Now
            </button>
          </div>

          {/* Ads Policies Button - add if needed */}
        </div>
      </section>

      {/* Trustpilot Reviews Section */}
      <section className="reviews-section">
        <div className="reviews-container">
          {/* Trustpilot Header */}
          <div className="trustpilot-header">
            <div className="trustpilot-brand-section">
              <div className="trustpilot-logo">
                <Star size={32} fill="#00B67A" className="trustpilot-star" />
                <span className="trustpilot-text">Trustpilot</span>
              </div>
              <div className="trustpilot-stats">
                <div className="overall-rating">
                  <div className="rating-stars-large">{renderStars(5)}</div>
                  <div className="rating-details">
                    <span className="rating-score">4.8</span>
                    <span className="rating-label">Excellent</span>
                  </div>
                </div>
                <div className="reviews-count">Based on 127+ reviews</div>
              </div>
            </div>
          </div>

          {/* Professional Reviews Carousel */}
          <div className="professional-carousel">
            <div className="carousel-wrapper">
              <button
                className="carousel-nav-btn prev-btn"
                onClick={(e) => { createRipple(e); stopAutoScroll(); prevSlide(); setTimeout(startAutoScroll, 10000); }}
                disabled={currentSlide === 0 && !isAnimatingRef.current} // Disable when at first slide
                aria-label="Previous review"
              >
                <ChevronLeft size={20} />
              </button>

              <div
                className="carousel-viewport"
                ref={carouselViewportRef}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onMouseEnter={stopAutoScroll}
                onMouseLeave={startAutoScroll}
              >
                <div className="carousel-track" ref={trackRef}>
                  {trustpilotReviews.map((review) => (
                    <div key={review.id} className="review-slide">
                      <div className="professional-review-card">
                        {/* Card Header */}
                        <div className="card-header">
                          <div className="reviewer-profile">
                            <div className="profile-avatar">
                              <span className="initials">{review.initials}</span>
                            </div>
                            <div className="profile-info">
                              <div className="reviewer-name">
                                {review.name}
                                {review.verified && <CheckCircle size={12} className="verified-icon" />}
                              </div>
                              <div className="reviewer-meta">
                                <span className="location">{review.location}</span>
                                <span className="separator">•</span>
                                <span className="date">{review.date}</span>
                              </div>
                            </div>
                          </div>

                          <div className="trustpilot-badge">
                            <Star size={16} fill="#00B67A" />
                            <span>Trustpilot</span>
                          </div>
                        </div>

                        {/* Rating */}
                        <div className="review-rating-section">
                          <div className="stars-container">{renderStars(review.rating)}</div>
                          <span className="rating-date">{review.date}</span>
                        </div>

                        {/* Review Content */}
                        <div className="review-content">
                          <p className="review-text">"{review.review}"</p>
                        </div>

                        {/* Card Footer */}
                        <div className="card-footer">
                          <div className="verification-badge">
                            <CheckCircle size={14} className="check-icon" />
                            <span>Verified Purchase</span>
                          </div>
                          <div className="helpful-section">
                            <span className="helpful-text">Helpful</span>
                            <button className="helpful-btn">👍</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                className="carousel-nav-btn next-btn"
                onClick={(e) => { createRipple(e); stopAutoScroll(); nextSlide(); setTimeout(startAutoScroll, 10000); }}
                disabled={currentSlide === totalSlides - 1 && !isAnimatingRef.current} // Disable when at last slide
                aria-label="Next review"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Carousel Indicators */}
            <div className="carousel-indicators">
              {trustpilotReviews.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === currentSlide ? "active" : ""}`}
                  onClick={() => { stopAutoScroll(); goToSlide(index); setTimeout(startAutoScroll, 10000); }}
                  aria-label={`Go to slide ${index + 1}`}
                ></button>
              ))}
            </div>

            {/* Carousel Counter */}
            <div className="carousel-counter">
              <span>{currentSlide + 1}</span> / <span>{totalSlides}</span>
            </div>
          </div>

          {/* Trustpilot Footer */}
          <div className="trustpilot-footer">
            <div className="footer-content">
              <p className="footer-text">Reviews are collected and managed by Trustpilot</p>
              <button className="view-all-btn">View All Reviews on Trustpilot</button>
            </div>
          </div>
        </div>
      </section>

      {/* Styles for the component */}
      <style jsx>{`
        .tiktok-ads-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #155271 0%, #1a6b8a 50%, #155271 100%);
          font-family: 'Arial', sans-serif;
          color: white;
          padding: 0;
          margin: 0;
          overflow-x: hidden; /* Prevent horizontal scroll from overflow */
        }

        .hero-section {
          padding: 60px 20px;
          text-align: center;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-content {
          max-width: 800px;
          margin: 0 auto;
          width: 100%;
        }

        .hero-title {
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: bold;
          margin-bottom: 60px;
          line-height: 1.2;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .highlight-text {
          color: #fbbf24;
          text-shadow: 0 0 20px rgba(251, 191, 36, 0.5);
        }

        .main-card {
          background: rgba(255, 255, 255, 0.1);
          border: 2px solid rgba(255, 255, 255, 0.2);
          border-radius: 25px;
          padding: 40px 30px;
          margin-bottom: 40px;
          backdrop-filter: blur(10px);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease;
        }

        .main-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 25px 80px rgba(0, 0, 0, 0.4);
          border-color: rgba(255, 255, 255, 0.3);
        }

        .tiktok-icon {
          margin-bottom: 30px;
        }

        .icon-circle {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #155271, #808080);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          color: white;
          box-shadow: 0 10px 30px rgba(21, 82, 113, 0.4);
          transition: all 0.3s ease;
        }

        .icon-circle:hover {
          transform: scale(1.1);
          box-shadow: 0 15px 40px rgba(21, 82, 113, 0.6);
        }

        .card-title {
          font-size: clamp(1.5rem, 3vw, 2rem);
          font-weight: bold;
          color: #fbbf24;
          margin-bottom: 30px;
          text-shadow: 0 0 15px rgba(251, 191, 36, 0.3);
        }

        .features-list {
          text-align: left;
          margin-bottom: 30px;
          max-width: 500px;
          margin-left: auto;
          margin-right: auto;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 15px;
          font-size: 16px;
          padding: 8px 0;
          transition: all 0.3s ease;
        }

        .feature-item:hover {
          transform: translateX(10px);
          color: #fbbf24;
        }

        .feature-icon {
          color: #808080;
          flex-shrink: 0;
        }

        .price-section {
          margin: 30px 0;
          padding: 20px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 15px;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .price-label {
          font-size: 14px;
          font-weight: 600;
          color: #808080;
          margin-bottom: 8px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .price-value {
          font-size: clamp(1.2rem, 3vw, 1.5rem);
          font-weight: bold;
          color: white;
          text-shadow: 0 0 10px rgba(255, 255, 255, 0.3);
        }

        .buy-now-button {
          background: linear-gradient(135deg, #fbbf24, #f59e0b);
          color: #155271;
          border: none;
          padding: 18px 40px;
          border-radius: 12px;
          font-size: 18px;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 0 auto;
          text-transform: uppercase;
          letter-spacing: 1px;
          box-shadow: 0 10px 30px rgba(251, 191, 36, 0.3);
        }

        .buy-now-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(251, 191, 36, 0.5);
          background: linear-gradient(135deg, #f59e0b, #fbbf24);
        }

        .ads-policies-button {
          background: linear-gradient(135deg, #808080, #6b7280);
          color: white;
          border: none;
          padding: 15px 30px;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          box-shadow: 0 8px 25px rgba(128, 128, 128, 0.3);
        }

        .ads-policies-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 35px rgba(128, 128, 128, 0.4);
          background: linear-gradient(135deg, #6b7280, #808080);
        }

        /* Professional Reviews Section */
        .reviews-section {
          background: #ffffff;
          padding: 80px 20px;
          color: #333;
        }

        .reviews-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        /* Trustpilot Header */
        .trustpilot-header {
          text-align: center;
          margin-bottom: 60px;
          padding: 40px;
          background: #f8fafb;
          border-radius: 20px;
          border: 1px solid #e5e7eb;
        }

        .trustpilot-brand-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 30px;
        }

        .trustpilot-logo {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .trustpilot-star {
          color: #00B67A;
        }

        .trustpilot-text {
          font-size: 32px;
          font-weight: bold;
          color: #00B67A;
          font-family: 'Arial', sans-serif;
        }

        .trustpilot-stats {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 15px;
        }

        .overall-rating {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .rating-stars-large {
          display: flex;
          gap: 3px;
        }

        .rating-details {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .rating-score {
          font-size: 28px;
          font-weight: bold;
          color: #155271;
          line-height: 1;
        }

        .rating-label {
          font-size: 16px;
          color: #00B67A;
          font-weight: 600;
        }

        .reviews-count {
          font-size: 16px;
          color: #6b7280;
          font-weight: 500;
        }

        .star-filled {
          color: #00B67A;
        }

        .star-empty {
          color: #d1d5db;
        }

        /* Professional Carousel */
        .professional-carousel {
          margin-bottom: 60px;
        }

        .carousel-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center; /* Center content horizontally */
          gap: 20px; /* Space between buttons and viewport */
          padding: 0 50px; /* Add padding for buttons to live in */
        }

        .carousel-viewport {
          flex: 1;
          overflow: hidden;
          border-radius: 16px;
          background: #f8fafb;
          padding: 20px;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .carousel-viewport:hover {
            transform: translateY(-2px);
            box-shadow: 0 0 20px rgba(0, 182, 122, 0.1);
        }


        .carousel-track {
          display: flex;
          transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          gap: 30px; /* This creates the gap between slides */
        }

        .review-slide {
          min-width: calc(33.333% - 20px); /* 3 items on large screens (30px gap for 2 items implies 20px for 3 items) */
          flex-shrink: 0;
          display: flex;
          justify-content: center;
          box-sizing: border-box;
          margin-right: 0;
        }

        /* Tablet View: Show 2 items per row */
        @media (max-width: 1024px) {
          .review-slide {
            min-width: calc(50% - 15px); /* 2 items per row, 30px gap (15px each side) */
          }
          .carousel-track {
            gap: 30px;
          }
        }
        
        /* Mobile View: Show ~1.2-1.5 items per row to create slider effect */
        @media (max-width: 768px) {
          .review-slide {
            min-width: calc(85% - 15px); /* Adjusted to show partial next card */
          }
          .carousel-track {
            gap: 20px; /* Slightly smaller gap on mobile */
          }
          .carousel-wrapper {
              padding: 0 40px; /* Reduce padding for smaller buttons on mobile */
          }
        }

        @media (max-width: 480px) {
          .review-slide {
            min-width: calc(90% - 10px); /* Slightly more of the next card visible, or 1 item with less padding */
          }
          .carousel-track {
            gap: 15px; /* Smaller gap for very small mobile screens */
          }
          .carousel-wrapper {
              padding: 0 30px; /* Even smaller padding for very small mobile screens */
          }
        }


        .professional-review-card {
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 16px;
          padding: 30px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
          height: 320px; /* Fixed height for consistency on larger screens */
          width: 100%;
          max-width: 500px; /* Max width to prevent stretching on very large screens */
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .professional-review-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
          border-color: #00B67A;
        }

        /* Card Header */
        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
        }

        .reviewer-profile {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .profile-avatar {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #155271, #1a6b8a);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 16px;
        }

        .initials {
          font-size: 16px;
          font-weight: 600;
        }

        .profile-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .reviewer-name {
          font-size: 16px;
          font-weight: 600;
          color: #111827;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .verified-icon {
          color: white !important;
          background: #1DA1F2 !important;
          border-radius: 50% !important;
          padding: 1px !important;
          box-shadow: 0 0 0 1px white !important;
        }

        .reviewer-meta {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #6b7280;
        }

        .location {
          font-weight: 500;
        }

        .separator {
          color: #d1d5db;
        }

        .date {
          color: #9ca3af;
        }

        .trustpilot-badge {
          display: flex;
          align-items: center;
          gap: 4px;
          background: #f0fdf4;
          padding: 6px 10px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          color: #00B67A;
          border: 1px solid #bbf7d0;
        }

        /* Rating Section */
        .review-rating-section {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .stars-container {
          display: flex;
          gap: 2px;
        }

        .rating-date {
          font-size: 12px;
          color: #9ca3af;
        }

        /* Review Content */
        .review-content {
          flex: 1;
          margin-bottom: 20px;
          overflow: hidden; /* Hide overflow content if text is too long */
        }

        .review-text {
          color: #374151;
          line-height: 1.6;
          font-size: 15px;
          margin: 0;
          font-style: italic;
        }

        /* Card Footer */
        .card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 20px;
          border-top: 1px solid #f3f4f6;
        }

        .verification-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: #1DA1F2 !important;
          font-weight: 600;
          background: rgba(29, 161, 242, 0.1);
          padding: 4px 8px;
          border-radius: 12px;
          border: 1px solid rgba(29, 161, 242, 0.2);
        }

        .check-icon {
          color: white !important;
          background: #1DA1F2 !important;
          border-radius: 50% !important;
          padding: 1px !important;
          box-shadow: 0 0 0 1px white !important;
        }

        .helpful-section {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .helpful-text {
          font-size: 12px;
          color: #6b7280;
        }

        .helpful-btn {
          background: none;
          border: 1px solid #e5e7eb;
          border-radius: 6px;
          padding: 4px 8px;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 12px;
        }

        .helpful-btn:hover {
          background: #f9fafb;
          border-color: #d1d5db;
        }

        /* Carousel Navigation */
        .carousel-nav-btn {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          border: 2px solid #e5e7eb;
          background: #ffffff;
          color: #6b7280;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          position: absolute; /* Position absolutely */
          top: 50%;
          transform: translateY(-50%);
          z-index: 10; /* Ensure buttons are above the carousel */
          overflow: hidden; /* For ripple effect */
        }

        .carousel-nav-btn.prev-btn {
            left: 0;
        }
        .carousel-nav-btn.next-btn {
            right: 0;
        }

        .carousel-nav-btn:hover {
          border-color: #00B67A;
          color: #00B67A;
          transform: translateY(-50%) scale(1.05); /* Maintain vertical position */
          box-shadow: 0 6px 20px rgba(0, 182, 122, 0.2);
        }

        .carousel-nav-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: translateY(-50%) none; /* Maintain vertical position */
        }

        /* Ripple effect */
        .carousel-nav-btn .ripple {
          position: absolute;
          border-radius: 50%;
          background: rgba(0, 182, 122, 0.3);
          transform: scale(0);
          animation: ripple 0.6s linear;
          pointer-events: none;
        }

        /* Carousel Indicators */
        .carousel-indicators {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin: 30px 0 20px;
        }

        .indicator {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: none;
          background: #d1d5db;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .indicator.active,
        .indicator:hover {
          background: #00B67A;
          transform: scale(1.2);
        }

        /* Carousel Counter */
        .carousel-counter {
          text-align: center;
          font-size: 14px;
          color: #6b7280;
          font-weight: 500;
        }

        /* Trustpilot Footer */
        .trustpilot-footer {
          text-align: center;
          padding: 40px;
          background: #f8fafb;
          border-radius: 16px;
          border: 1px solid #e5e7eb;
        }

        .footer-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }

        .footer-text {
          color: #6b7280;
          margin: 0;
          font-size: 14px;
        }

        .view-all-btn {
          background: linear-gradient(135deg, #00B67A, #059669);
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .view-all-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0, 182, 122, 0.3);
        }

        /* Responsive Design */
        /* Common adjustments for smaller screens to reduce overall padding and text size */
        @media (max-width: 1024px) {
            .hero-title {
                margin-bottom: 50px;
            }
            .main-card {
                padding: 35px 25px;
            }
            .reviews-section {
                padding: 70px 15px;
            }
            .trustpilot-header {
                padding: 35px 25px;
                margin-bottom: 50px;
            }
            /* Carousel specific adjustments */
            .carousel-nav-btn {
                width: 45px;
                height: 45px;
            }
            .professional-review-card {
                padding: 25px;
                height: auto; /* Allow height to adjust */
                min-height: 280px; /* Maintain a good minimum */
            }
            .trustpilot-logo .trustpilot-star {
                font-size: 28px;
            }
            .trustpilot-text {
                font-size: 28px;
            }
            .rating-score {
                font-size: 26px;
            }
        }

        @media (max-width: 768px) {
          .hero-section {
            padding: 30px 10px;
          }

          .hero-title {
            margin-bottom: 30px;
            font-size: clamp(1.8rem, 7vw, 2.5rem);
          }

          .main-card {
            padding: 25px 15px;
          }

          .features-list {
            font-size: 15px;
          }

          .price-section {
            padding: 15px;
          }

          .buy-now-button {
            padding: 15px 30px;
            font-size: 16px;
          }

          .reviews-section {
            padding: 50px 10px;
          }

          .trustpilot-header {
            padding: 25px 15px;
            margin-bottom: 40px;
          }

          .trustpilot-text {
            font-size: 24px;
          }
          .rating-stars-large .star {
            font-size: 12px;
          }
          .overall-rating {
            flex-direction: column;
            gap: 8px;
          }
          .rating-score {
            font-size: 22px;
          }
          .rating-label {
            font-size: 13px;
          }
          .reviews-count {
            font-size: 14px;
          }

          /* Important: Remove flex-direction: column here */
          .carousel-wrapper {
            /* flex-direction: column;  */ /* REMOVED THIS LINE */
            gap: 15px; /* Adjust gap if needed, but horizontal layout remains */
          }

          .carousel-nav-btn {
            width: 40px;
            height: 40px;
            /* Adjust positioning slightly if needed for smaller buttons */
          }

          .professional-review-card {
            padding: 20px;
            min-height: 250px;
          }
          
          .card-header {
            flex-direction: column;
            gap: 12px;
            align-items: flex-start;
          }
          .trustpilot-badge {
            align-self: flex-end;
            margin-top: -30px;
            font-size: 11px;
            padding: 5px 8px;
          }
          .reviewer-profile {
              gap: 10px;
          }
          .profile-avatar {
              width: 38px;
              height: 38px;
              border-radius: 8px;
          }
          .reviewer-name {
              font-size: 14px;
          }
          .reviewer-meta {
              font-size: 11px;
              gap: 6px;
          }
          .review-text {
              font-size: 14px;
          }
          .card-footer {
              flex-direction: column;
              align-items: flex-start;
              gap: 10px;
          }
          .verification-badge {
              font-size: 11px;
          }
          .helpful-text {
              font-size: 11px;
          }
          .helpful-btn {
              padding: 3px 6px;
          }
        }

        @media (max-width: 480px) {
          .hero-section {
            padding: 20px 10px;
          }
          .hero-title {
              font-size: clamp(1.5rem, 8vw, 2.2rem);
          }
          .main-card {
              padding: 20px 10px;
          }
          .card-title {
              font-size: clamp(1.3rem, 4vw, 1.7rem);
          }
          .features-list {
              font-size: 14px;
              gap: 10px;
          }
          .price-value {
              font-size: clamp(1rem, 4vw, 1.3rem);
          }
          .buy-now-button {
              padding: 12px 25px;
              font-size: 15px;
          }
          .reviews-section {
              padding: 40px 10px;
          }
          .trustpilot-header {
              padding: 20px 10px;
              margin-bottom: 30px;
          }
          .trustpilot-text {
              font-size: 22px;
          }
          .rating-score {
              font-size: 20px;
          }
          .professional-review-card {
            padding: 15px;
            min-height: 220px;
          }
          .profile-avatar {
              width: 32px;
              height: 32px;
          }
          .initials {
              font-size: 12px;
          }
          .reviewer-name {
              font-size: 13px;
          }
          .review-text {
              font-size: 13px;
          }
          .carousel-indicators {
            gap: 8px;
            margin: 20px 0 15px;
          }
          .indicator {
            width: 10px;
            height: 10px;
          }
          .carousel-counter {
            font-size: 13px;
          }
          .trustpilot-footer {
            padding: 30px 10px;
          }
          .footer-text {
            font-size: 13px;
          }
          .view-all-btn {
            padding: 10px 20px;
            font-size: 13px;
          }
        }


        /* Animation Effects */
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Apply fadeInUp to professional-review-card on initial load */
        .professional-review-card {
          animation: fadeInUp 0.6s ease-out;
        }

        .trustpilot-header {
          animation: fadeInUp 0.8s ease-out;
        }

        /* Ripple effect for buttons */
        @keyframes ripple {
          to {
            transform: scale(4);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}

export default TikTokAds