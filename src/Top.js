"use client"

import { useState, useEffect } from "react"

const Top = () => {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768)
    }

    checkScreenSize()
    window.addEventListener("resize", checkScreenSize)
    return () => window.removeEventListener("resize", checkScreenSize)
  }, [])

  const headerStyle = {
    backgroundColor: "#155271",
    background: "linear-gradient(135deg, #155271 0%, #1a5f7a 50%, #155271 100%)",
    color: "white",
    padding: isMobile ? "8px 15px" : "12px 25px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    fontSize: isMobile ? "12px" : "14px",
    position: "relative",
    overflow: "hidden",
    boxShadow: "0 2px 10px rgba(21, 82, 113, 0.3)",
    borderBottom: "2px solid rgba(251, 191, 36, 0.2)",
  }

  const overlayStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background:
      "linear-gradient(90deg, transparent 0%, rgba(251, 191, 36, 0.1) 50%, transparent 100%)",
    animation: "shimmer 3s ease-in-out infinite",
    zIndex: 1,
  }

  const contentStyle = {
    position: "relative",
    zIndex: 2,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "nowrap",
    width: "100%",
  }

  const contactStyle = {
    display: "flex",
    alignItems: "center",
    gap: isMobile ? "10px" : "25px",
    flexWrap: "wrap",
  }

  const socialStyle = {
    display: "flex",
    gap: isMobile ? "8px" : "15px",
    alignItems: "center",
  }

  const iconStyle = {
    width: isMobile ? "14px" : "18px",
    height: isMobile ? "14px" : "18px",
    marginRight: "6px",
    verticalAlign: "middle",
    transition: "all 0.3s ease",
  }

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
    padding: isMobile ? "4px 8px" : "6px 12px",
    borderRadius: "8px",
    transition: "all 0.3s ease",
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid rgba(251, 191, 36, 0.2)",
    backdropFilter: "blur(5px)",
    fontSize: isMobile ? "11px" : "13px",
    fontWeight: "500",
    whiteSpace: "nowrap",
  }

  const socialLinkStyle = {
    color: "white",
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: isMobile ? "32px" : "38px",
    height: isMobile ? "32px" : "38px",
    borderRadius: "50%",
    transition: "all 0.3s ease",
    background: "rgba(128, 128, 128, 0.2)",
    border: "2px solid rgba(251, 191, 36, 0.3)",
    backdropFilter: "blur(5px)",
  }

  const badgeStyle = {
    background: "linear-gradient(135deg, #fbbf24, #f59e0b)",
    color: "#155271",
    padding: isMobile ? "2px 6px" : "3px 8px",
    borderRadius: "12px",
    fontSize: isMobile ? "9px" : "10px",
    fontWeight: "bold",
    marginLeft: "8px",
    boxShadow: "0 2px 8px rgba(251, 191, 36, 0.3)",
    animation: "pulse 2s ease-in-out infinite",
  }

  return (
    <>
      <style>{`
        @keyframes shimmer {
          0%, 100% { transform: translateX(-100%); opacity: 0; }
          50% { transform: translateX(100%); opacity: 1; }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .contact-link:hover {
          background: rgba(251, 191, 36, 0.2) !important;
          border-color: rgba(251, 191, 36, 0.6) !important;
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(251, 191, 36, 0.3);
        }

        .contact-link:hover svg {
          color: #fbbf24;
          transform: scale(1.1);
        }

        .social-link:hover {
          background: linear-gradient(135deg, #fbbf24, #f59e0b) !important;
          color: #155271 !important;
          transform: translateY(-3px) scale(1.1);
          box-shadow: 0 6px 20px rgba(251, 191, 36, 0.4);
          border-color: #fbbf24 !important;
        }

        .social-link:hover svg {
          color: #155271 !important;
          transform: scale(1.2);
        }
      `}</style>

      <header style={headerStyle}>
        <div style={overlayStyle}></div>
        <div style={contentStyle}>
          <div style={contactStyle}>
            <a href="mailto:maxdigiofficial@gmail.com" style={linkStyle} className="contact-link">
              <svg style={iconStyle} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              {isMobile ? "Email" : "maxdigiofficial@gmail.com"}
              <span style={badgeStyle}>24/7</span>
            </a>

            <a href="tel:03121748347" style={linkStyle} className="contact-link">
              <svg style={iconStyle} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              {isMobile ? "Call" : "0312 1748347"}
            </a>
          </div>

          <div style={socialStyle}>
            <a href="https://wa.me/923121748347" target="_blank" rel="noopener noreferrer" style={socialLinkStyle} className="social-link" title="WhatsApp">
              <svg style={{ ...iconStyle, margin: 0 }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
            </a>

            <a href="https://www.facebook.com/share/1ZqmgdcSpn/" target="_blank" rel="noopener noreferrer" style={socialLinkStyle} className="social-link" title="Facebook">
              <svg style={{ ...iconStyle, margin: 0 }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>

            <a href="https://www.instagram.com/max_digi_?igsh=aDloNWpkMDh1dWQ2" target="_blank" rel="noopener noreferrer" style={socialLinkStyle} className="social-link" title="Instagram">
              <svg style={{ ...iconStyle, margin: 0 }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>

            <a href="https://www.linkedin.com/in/muhammadshakeeel" target="_blank" rel="noopener noreferrer" style={socialLinkStyle} className="social-link" title="LinkedIn">
              <svg style={{ ...iconStyle, margin: 0 }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
          </div>
        </div>
      </header>
    </>
  )
}

export default Top
