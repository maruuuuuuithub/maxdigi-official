"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

const Navbar = () => {
  // State for dropdowns and mobile menu
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isFreeOpen, setIsFreeOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Refs for click-outside detection
  const servicesDropdownLiRef = useRef(null);
  const freeDropdownLiRef = useRef(null);
  const mobileMenuWrapperRef = useRef(null);
  const mobileToggleBtnRef = useRef(null);

  // Handle click outside to close menus
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close mobile menu if clicked outside
      if (
        mobileMenuWrapperRef.current &&
        !mobileMenuWrapperRef.current.contains(event.target) &&
        mobileToggleBtnRef.current &&
        !mobileToggleBtnRef.current.contains(event.target)
      ) {
        setIsMobileMenuOpen(false);
      }

      // Close Services dropdown if clicked outside
      if (servicesDropdownLiRef.current && !servicesDropdownLiRef.current.contains(event.target)) {
        setIsServicesOpen(false);
      }

      // Close Free dropdown if clicked outside
      if (freeDropdownLiRef.current && !freeDropdownLiRef.current.contains(event.target)) {
        setIsFreeOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Toggle functions
  const toggleServices = (e) => {
    e.preventDefault();
    setIsServicesOpen(!isServicesOpen);
    setIsFreeOpen(false); // Close other dropdown when one opens
  };

  const toggleFree = (e) => {
    e.preventDefault();
    setIsFreeOpen(!isFreeOpen);
    setIsServicesOpen(false); // Close other dropdown when one opens
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setIsServicesOpen(false); // Close dropdowns when mobile menu toggles
    setIsFreeOpen(false);
  };

  const handleNavLinkClick = () => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
    setIsFreeOpen(false);
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <img src="max Digi Arrow.png" alt="Max Digi Arrow Logo" className="logo" />

      {/* Mobile Menu Toggle */}
      <button
        className="mobile-menu-toggle"
        onClick={toggleMobileMenu}
        aria-label="Toggle Mobile Menu"
        ref={mobileToggleBtnRef}
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>

      {/* Navigation Menu */}
      <div className={`nav-wrapper ${isMobileMenuOpen ? "open" : ""}`} ref={mobileMenuWrapperRef}>
        <ul className="nav-list">
          <li className="nav-item">
            <a href="/" className="nav-link" onClick={handleNavLinkClick}>
              Home
            </a>
          </li>

          <li className="nav-item dropdown" ref={servicesDropdownLiRef}>
            <a href="#services" className="nav-link services-link" onClick={toggleServices}>
              Services
              <ChevronDown size={16} className={`icon ${isServicesOpen ? "rotate" : ""}`} />
            </a>
            <div className={`services-dropdown ${isServicesOpen ? "open" : ""}`}>
              {/* Added a class for targeting specific mobile dropdown box */}
              <div className="dropdown-box services-dropdown-box-mobile">
                <a href="/mentor-ship" className="dropdown-item" onClick={handleNavLinkClick}>
                  Mentor Ship
                </a>
                <a href="/product-hunting" className="dropdown-item" onClick={handleNavLinkClick}>
                  Product Hunting
                </a>
                <a href="/performance-marketing" className="dropdown-item" onClick={handleNavLinkClick}>
                  Performance Marketing
                </a>
                <a href="/store-development" className="dropdown-item" onClick={handleNavLinkClick}>
                  Shopify Store Development
                </a>
                <a href="/automation" className="dropdown-item" onClick={handleNavLinkClick}>
                  Private Label Automation
                </a>
                <a href="/tiktok-ads" className="dropdown-item" onClick={handleNavLinkClick}>
                  Tiktok Agency Ad Account
                </a>
              </div>
            </div>
          </li>

          <li className="nav-item dropdown" ref={freeDropdownLiRef}>
            <a href="#free" className="nav-link free-link" onClick={toggleFree}>
              Free
              <ChevronDown size={16} className={`icon ${isFreeOpen ? "rotate" : ""}`} />
            </a>
            <div className={`free-dropdown ${isFreeOpen ? "open" : ""}`}>
              {/* Added a class for targeting specific mobile dropdown box */}
              <div className="dropdown-box free-dropdown-box-mobile">
                <a href="/audit" className="dropdown-item" onClick={handleNavLinkClick}>
                  Ad Account Audit
                </a>
                <a href="/ebook" className="dropdown-item" onClick={handleNavLinkClick}>Ebooks</a>

              </div>
            </div>
          </li>

          <li className="nav-item">
            <a href="/about" className="nav-link" onClick={handleNavLinkClick}>
              About
            </a>
          </li>

          <li className="nav-item">
            <a href="/contact" className="nav-link" onClick={handleNavLinkClick}>
              Contact Us
            </a>
          </li>
        </ul>
      </div>

      <style jsx>{`
        /* Base Styles (Desktop) */
        .navbar {
          background-color: #ffffff;
          padding: 10px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .logo {
          height: 45px;
          transition: transform 0.3s ease;
        }

        .logo:hover {
          transform: scale(1.05);
        }

        .nav-wrapper {
          display: flex;
          justify-content: center;
          flex-grow: 1;
        }

        .nav-list {
          list-style: none;
          display: flex;
          margin: 0;
          padding: 0;
        }

        .nav-item {
          margin: 0 20px;
          position: relative;
        }

        .nav-link {
          text-decoration: none;
          color: #155271;
          font-weight: 600;
          padding: 8px 0;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: all 0.3s ease;
        }

        .nav-link:hover {
          color: #808080;
        }

        /* Dropdown Styles - Desktop */
        .services-dropdown,
        .free-dropdown {
          position: absolute;
          top: calc(100% + 10px);
          left: 50%;
          transform: translateX(-50%);
          width: 250px;
          background-color: white;
          border-radius: 10px;
          box-shadow: 0 12px 25px rgba(0, 0, 0, 0.15);
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
          z-index: 999;
        }

        .services-dropdown.open,
        .free-dropdown.open {
          opacity: 1;
          visibility: visible;
        }

        .dropdown-box {
          padding: 15px; /* Default padding for desktop */
        }

        .dropdown-item {
          display: block;
          padding: 12px 20px;
          color: #155271;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .dropdown-item:hover {
          background-color: #f5f5f5;
        }

        .icon {
          transition: transform 0.3s ease;
        }

        .icon.rotate {
          transform: rotate(180deg);
        }

        /* Mobile Toggle Button */
        .mobile-menu-toggle {
          display: none; /* Hidden on desktop */
          background: none;
          border: none;
          cursor: pointer;
          padding: 10px;
          z-index: 1001;
        }

        .mobile-menu-toggle .bar {
          display: block;
          width: 25px;
          height: 3px;
          background-color: #155271;
          margin: 5px 0;
          transition: all 0.3s ease;
          border-radius: 2px;
        }

        /* Mobile Styles */
        @media (max-width: 992px) {
          .navbar {
            position: sticky;
            padding: 10px 15px;
          }

          .mobile-menu-toggle {
            display: flex; /* Show on mobile */
            flex-direction: column;
            justify-content: center;
          }

          .nav-wrapper {
            position: fixed;
            top: 60px; /* Adjust based on navbar height */
            left: 0;
            right: 0;
            bottom: 0;
            background: white;
            transform: translateX(100%); /* Hidden by default */
            transition: transform 0.3s ease;
            overflow-y: auto;
            padding: 20px 0; /* Padding for the wrapper itself */
          }

          .nav-wrapper.open {
            transform: translateX(0); /* Show when open */
          }

          .nav-list {
            flex-direction: column;
            align-items: stretch;
          }

          .nav-item {
            margin: 0;
            border-bottom: 1px solid #f0f0f0;
          }

          .nav-link {
            justify-content: center;
            padding: 15px 20px;
          }

          /* Mobile Dropdown Container Styling */
          .services-dropdown,
          .free-dropdown {
            position: static; /* No absolute positioning */
            width: 100%;
            transform: none;
            box-shadow: none;
            max-height: 0; /* Collapsed by default */
            overflow: hidden;
            transition: max-height 0.3s ease;
            /* Default background for mobile dropdowns (can be overridden) */
            background: #f8f9fa; /* Slightly different background for distinction */
            opacity: 1; /* Always visible when open via max-height */
            visibility: visible; /* Always visible when open via max-height */
          }

          /* Specific background for Services dropdown in mobile */
          .services-dropdown.open {
            max-height: 500px; /* Expands when open */
            background: #e0e0e0; /* Light grey background for Services dropdown */
          }

          .free-dropdown.open {
            max-height: 500px; /* Expands when open */
            /* You could also give free-dropdown a different background if desired */
            /* background: #f0f0f0; */
          }

          /* --- Dropdown Content Offset --- */
          .services-dropdown-box-mobile {
            padding-left: 40px; /* Push content 40px to the right */
            padding-right: 15px; /* Keep some right padding */
            padding-top: 15px;
            padding-bottom: 15px;
            text-align: left; /* Align text to the left */
          }

          .free-dropdown-box-mobile {
            padding-right: 40px; /* Push content 40px to the left */
            padding-left: 15px; /* Keep some left padding */
            padding-top: 15px;
            padding-bottom: 15px;
            text-align: right; /* Align text to the right */
          }

          .dropdown-item {
            padding: 12px 0; /* Remove horizontal padding from here for mobile */
            border-bottom: 1px solid #c0c0c0; /* Slightly darker border for contrast on grey */
          }
          .dropdown-item:last-child {
            border-bottom: none; /* No border for the last item */
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;