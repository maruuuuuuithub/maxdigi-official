"use client";

import { CheckCircle, Star, Crown, Zap, TrendingUp } from "lucide-react";

export default function Mentor() {
  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)" }}>
      {/* Hero Section */}
      <section style={{ padding: "80px 20px 60px", textAlign: "center" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h1
            className="hero-title" // Added class for easier targeting in media queries
            style={{
              fontSize: "48px",
              fontWeight: "800",
              marginBottom: "20px",
              background: "linear-gradient(135deg, #155271 0%, #808080 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Master Digital Marketing
          </h1>
          <p style={{ fontSize: "20px", color: "#64748b", maxWidth: "600px", margin: "0 auto" }}>
            Transform your career with our comprehensive training programs designed for success
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section style={{ padding: "40px 20px 80px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <div
            className="pricing-grid" // Class for easier targeting
            style={{
              display: "grid",
              gridTemplateColumns: "0.85fr 1.4fr 0.85fr", // Desktop default
              gap: "30px",
              alignItems: "center",
              padding: "0 20px",
            }}
          >
            {/* Basic Training */}
            <div
              className="pricing-card" // Class for easier targeting
              style={{
                background: "white",
                borderRadius: "24px",
                padding: "40px 30px",
                boxShadow: "0 10px 40px rgba(21, 82, 113, 0.1)",
                border: "2px solid transparent",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                transform: "translateY(0)", // Default for basic
                cursor: "pointer",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-12px)";
                e.currentTarget.style.boxShadow = "0 20px 60px rgba(21, 82, 113, 0.2)";
                e.currentTarget.style.borderColor = "#155271";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 40px rgba(21, 82, 113, 0.1)";
                e.currentTarget.style.borderColor = "transparent";
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "4px",
                  background: "linear-gradient(90deg, #155271, #808080)",
                  borderRadius: "24px 24px 0 0",
                }}
              />

              <div style={{ textAlign: "center", marginBottom: "30px" }}>
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    background: "linear-gradient(135deg, #155271 0%, #808080 100%)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 20px",
                  }}
                >
                  <Zap size={28} style={{ color: "white" }} />
                </div>
                <h3 style={{ fontSize: "28px", fontWeight: "700", color: "#155271", marginBottom: "8px" }}>
                  BASIC TRAINING
                </h3>
                <p style={{ color: "#808080", fontSize: "16px", marginBottom: "20px" }}>10 DAYS</p>
                <div style={{ fontSize: "36px", fontWeight: "800", color: "#155271" }}>
                  RS 16,000<span style={{ fontSize: "18px", fontWeight: "500", color: "#808080" }}>/-</span>
                </div>
              </div>

              <div style={{ marginBottom: "30px" }}>
                {[
                  "SHOPIFY STORE DESIGNING",
                  "LANDING PAGE OPTIMISATION",
                  "WINNING ADS MAKING",
                  "GRAPHIC DESIGNING",
                  "VIDEO EDITING",
                  "META PIXEL SETUP",
                  "BASICS OF META ADS",
                  "CUSTOMER SUPPORT 1 MONTH",
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="feature-item" // Class for easier targeting
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      marginBottom: "12px",
                      padding: "8px 0",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateX(8px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateX(0)";
                    }}
                  >
                    <CheckCircle size={20} style={{ color: "#155271", flexShrink: 0 }} />
                    <span style={{ fontSize: "14px", color: "#64748b", fontWeight: "500" }}>{feature}</span>
                  </div>
                ))}
              </div>

              <button
                style={{
                  width: "100%",
                  padding: "16px 24px",
                  background: "linear-gradient(135deg, #155271 0%, #808080 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "12px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  transform: "translateY(0)",
                }}
                onClick={() => window.open("https://forms.gle/tai7cxgsnQUbTEwM6", "_blank")}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 8px 25px rgba(21, 82, 113, 0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                Get Started
              </button>
            </div>

            {/* Zero to Hero Training - Center & Larger */}
            <div
              className="pricing-card popular" // Classes for easier targeting
              style={{
                background: "linear-gradient(135deg, #155271 0%, #1e3a5f 100%)",
                borderRadius: "32px",
                padding: "50px 40px",
                boxShadow: "0 25px 80px rgba(21, 82, 113, 0.3)",
                border: "3px solid #808080",
                transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                transform: "translateY(-20px) scale(1)", // Default for popular
                cursor: "pointer",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-30px) scale(1.02)";
                e.currentTarget.style.boxShadow = "0 35px 100px rgba(21, 82, 113, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(-20px) scale(1)";
                e.currentTarget.style.boxShadow = "0 25px 80px rgba(21, 82, 113, 0.3)";
              }}
            >
              {/* Popular Badge */}
              <div
                style={{
                  position: "absolute",
                  top: "20px",
                  right: "20px",
                  background: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
                  color: "#155271",
                  padding: "8px 16px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  fontWeight: "700",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <Crown size={14} />
                MOST POPULAR
              </div>

              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "6px",
                  background: "linear-gradient(90deg, #fbbf24, #f59e0b, #fbbf24)",
                  borderRadius: "32px 32px 0 0",
                }}
              />

              <div style={{ textAlign: "center", marginBottom: "40px" }}>
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    background: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 25px",
                    boxShadow: "0 8px 30px rgba(251, 191, 36, 0.4)",
                  }}
                >
                  <Star size={36} style={{ color: "#155271" }} />
                </div>
                <h3 style={{ fontSize: "32px", fontWeight: "800", color: "white", marginBottom: "10px" }}>
                  ZERO TO HERO TRAINING
                </h3>
                <p style={{ color: "#cbd5e1", fontSize: "18px", marginBottom: "25px" }}>22 DAYS</p>
                <div style={{ fontSize: "48px", fontWeight: "900", color: "#fbbf24" }}>
                  Rs 32,000<span style={{ fontSize: "20px", fontWeight: "500", color: "#cbd5e1" }}>/-</span>
                </div>
              </div>

              <div style={{ marginBottom: "40px" }}>
                {[
                  "SHOPIFY STORE DESIGNING",
                  "LANDING PAGE OPTIMISATION",
                  "PRODUCT HUNTING",
                  "SUPPLIER HUNTING",
                  "WINNING ADS MAKING",
                  "GRAPHIC DESIGNING",
                  "VIDEO EDITING",
                  "META PIXEL SETUP",
                  "TIKTOK PIXEL SETUP",
                  "ADVANCE META ADS",
                  "ADVANCE TIKTOK ADS",
                  "CURRIERS MANAGEMENT",
                  "3 MONTH CUSTOMER SUPPORT",
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="feature-item" // Class for easier targeting
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "15px",
                      marginBottom: "15px",
                      padding: "10px 0",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateX(10px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateX(0)";
                    }}
                  >
                    <CheckCircle size={22} style={{ color: "#fbbf24", flexShrink: 0 }} />
                    <span style={{ fontSize: "15px", color: "white", fontWeight: "500" }}>{feature}</span>
                  </div>
                ))}
              </div>

              <button
                style={{
                  width: "100%",
                  padding: "20px 32px",
                  background: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
                  color: "#155271",
                  border: "none",
                  borderRadius: "16px",
                  fontSize: "18px",
                  fontWeight: "700",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  transform: "translateY(0)",
                  boxShadow: "0 4px 20px rgba(251, 191, 36, 0.3)",
                }}
                onClick={() => window.open("https://forms.gle/tai7cxgsnQUbTEwM6", "_blank")}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow = "0 8px 30px rgba(251, 191, 36, 0.5)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 20px rgba(251, 191, 36, 0.3)";
                }}
              >
                Start Your Journey
              </button>
            </div>

            {/* Advanced Training */}
            <div
              className="pricing-card" // Class for easier targeting
              style={{
                background: "white",
                borderRadius: "24px",
                padding: "40px 30px",
                boxShadow: "0 10px 40px rgba(21, 82, 113, 0.1)",
                border: "2px solid transparent",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                transform: "translateY(0)", // Default for basic
                cursor: "pointer",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-12px)";
                e.currentTarget.style.boxShadow = "0 20px 60px rgba(21, 82, 113, 0.2)";
                e.currentTarget.style.borderColor = "#155271";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 40px rgba(21, 82, 113, 0.1)";
                e.currentTarget.style.borderColor = "transparent";
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "4px",
                  background: "linear-gradient(90deg, #808080, #155271)",
                  borderRadius: "24px 24px 0 0",
                }}
              />

              <div style={{ textAlign: "center", marginBottom: "30px" }}>
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    background: "linear-gradient(135deg, #808080 0%, #155271 100%)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 20px",
                  }}
                >
                  <TrendingUp size={28} style={{ color: "white" }} />
                </div>
                <h3 style={{ fontSize: "28px", fontWeight: "700", color: "#155271", marginBottom: "8px" }}>
                  ADVANCE TRAINING
                </h3>
                <p style={{ color: "#808080", fontSize: "16px", marginBottom: "20px" }}>15 DAYS</p>
                <div style={{ fontSize: "36px", fontWeight: "800", color: "#155271" }}>
                  Rs 25,000<span style={{ fontSize: "18px", fontWeight: "500", color: "#808080" }}>/-</span>
                </div>
              </div>

              <div style={{ marginBottom: "30px" }}>
                {[
                  "SHOPIFY STORE DESIGNING",
                  "LANDING PAGE OPTIMISATION",
                  "PRODUCT HUNTING",
                  "WINNING ADS MAKING",
                  "GRAPHIC DESIGNING",
                  "VIDEO EDITING",
                  "META PIXEL SETUP",
                  "TIKTOK PIXEL SETUP",
                  "BASICS OF META ADS",
                  "BASICS OF TIKTOK ADS",
                  "1 MONTH CUSTOMER SUPPORT",
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="feature-item" // Class for easier targeting
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      marginBottom: "12px",
                      padding: "8px 0",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateX(8px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateX(0)";
                    }}
                  >
                    <CheckCircle size={20} style={{ color: "#155271", flexShrink: 0 }} />
                    <span style={{ fontSize: "14px", color: "#64748b", fontWeight: "500" }}>{feature}</span>
                  </div>
                ))}
              </div>

              <button
                style={{
                  width: "100%",
                  padding: "16px 24px",
                  background: "linear-gradient(135deg, #808080 0%, #155271 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "12px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  transform: "translateY(0)",
                }}
                onClick={() => window.open("https://forms.gle/tai7cxgsnQUbTEwM6", "_blank")}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 8px 25px rgba(21, 82, 113, 0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Features Section */}
      <section style={{ padding: "60px 20px", background: "linear-gradient(135deg, #155271 0%, #1e3a5f 100%)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "36px", fontWeight: "700", color: "white", marginBottom: "50px" }}>
            Why Choose Our Training Programs?
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "30px" }}>
            {[
              { icon: "🎯", title: "Expert Mentorship", desc: "Learn from industry professionals" },
              { icon: "💼", title: "Practical Projects", desc: "Real-world hands-on experience" },
              { icon: "🚀", title: "Career Support", desc: "Job placement assistance" },
              { icon: "📈", title: "Proven Results", desc: "95% success rate for graduates" },
            ].map((item, index) => (
              <div
                key={index}
                className="feature-card" // Class for easier targeting
                style={{
                  background: "rgba(255, 255, 255, 0.1)",
                  padding: "30px 20px",
                  borderRadius: "16px",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  transition: "all 0.3s ease",
                  transform: "translateY(0)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                }}
              >
                <div style={{ fontSize: "48px", marginBottom: "15px" }}>{item.icon}</div>
                <h3 style={{ fontSize: "20px", fontWeight: "600", color: "white", marginBottom: "10px" }}>
                  {item.title}
                </h3>
                <p style={{ color: "#cbd5e1", fontSize: "14px" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        /* Base styles for the pricing cards and grid (already present) */
        .pricing-grid {
          grid-template-columns: 0.85fr 1.4fr 0.85fr; /* Desktop default */
          gap: 30px;
          padding: 0 20px;
        }

        .pricing-card {
          transform: translateY(0); /* Default for basic and advanced */
          padding: 40px 30px;
        }

        .pricing-card.popular {
          transform: translateY(-20px) scale(1); /* Default for popular */
          padding: 50px 40px;
        }

        /* Hero Section Font Size */
        .hero-title {
          font-size: 48px;
        }

        /* Feature item spacing */
        .pricing-card .feature-item {
            margin-bottom: 12px;
            padding: 8px 0;
        }
        .pricing-card.popular .feature-item {
            margin-bottom: 15px;
            padding: 10px 0;
        }

        /* Media Queries for Responsiveness */

        /* Tablets and larger phones (e.g., landscape orientation) */
        @media (max-width: 1024px) {
          /* Hero Section */
          section[style*="padding: 80px"] {
            padding: 60px 20px 40px !important;
          }
          .hero-title {
            font-size: 42px !important;
          }
          section p[style*="font-size: 20px"] {
            font-size: 18px !important;
          }

          /* Pricing Grid - Stack vertically */
          .pricing-grid {
            grid-template-columns: 1fr !important; /* Stack cards vertically */
            gap: 40px !important; /* Increase gap between stacked cards */
            padding: 0 15px !important; /* Adjust overall grid padding */
          }

          /* Pricing Cards - Remove desktop specific transforms and adjust hover */
          .pricing-card,
          .pricing-card.popular {
            transform: translateY(0) scale(1) !important; /* Remove translateY and scale for all cards */
            box-shadow: 0 15px 50px rgba(21, 82, 113, 0.15) !important; /* Adjust shadow */
            border: 2px solid transparent !important; /* Reset border for non-popular */
          }

          .pricing-card:hover,
          .pricing-card.popular:hover {
            transform: translateY(-8px) !important; /* Add a subtle hover effect */
            box-shadow: 0 25px 70px rgba(21, 82, 113, 0.25) !important;
            border-color: #155271 !important; /* Apply border on hover */
          }

          .pricing-card.popular {
            border: 3px solid #808080 !important; /* Keep the specific border for the popular card */
          }
          .pricing-card.popular:hover {
            border-color: #fbbf24 !important; /* Change popular card border on hover */
          }

          /* Card Content Adjustments */
          .pricing-card {
            padding: 35px 25px !important; /* Adjust card padding */
          }
          .pricing-card.popular {
            padding: 45px 35px !important; /* Adjust popular card padding */
          }

          .pricing-card h3 {
            font-size: 26px !important; /* Adjust card title font size */
          }
          .pricing-card.popular h3 {
            font-size: 30px !important; /* Adjust popular card title font size */
          }

          /* Icon Circles */
          .pricing-card > div:nth-child(2) > div {
            width: 55px !important;
            height: 55px !important;
            margin-bottom: 18px !important;
          }
          .pricing-card.popular > div:nth-child(2) > div {
            width: 75px !important;
            height: 75px !important;
            margin-bottom: 22px !important;
          }

          /* Icons inside circles */
          .pricing-card div:nth-child(2) div svg {
            width: 26px;
            height: 26px;
          }
          .pricing-card.popular div:nth-child(2) div svg {
            width: 34px;
            height: 34px;
          }

          /* Price font size */
          .pricing-card div:nth-child(2) div:last-of-type {
            font-size: 34px !important;
          }
          .pricing-card.popular div:nth-child(2) div:last-of-type {
            font-size: 44px !important;
          }

          /* Feature Items */
          .pricing-card .feature-item {
              margin-bottom: 10px !important;
              padding: 6px 0 !important;
          }
          .pricing-card.popular .feature-item {
              margin-bottom: 12px !important;
              padding: 8px 0 !important;
          }
          .feature-item span {
            font-size: 13px !important; /* Adjust feature text size */
          }
          .pricing-card.popular .feature-item span {
            font-size: 14px !important;
          }

          /* Buttons */
          .pricing-card button {
            padding: 15px 22px !important;
            font-size: 15px !important;
          }
          .pricing-card.popular button {
            padding: 18px 28px !important;
            font-size: 17px !important;
          }

          /* Additional Features Section */
          section[style*="padding: 60px 20px"], section[style*="padding: 40px 20px 80px"] {
            padding: 50px 15px !important; /* Adjust section padding */
          }
          h2[style*="font-size: 36px"] {
            font-size: 32px !important; /* Adjust section title font size */
            margin-bottom: 40px !important;
          }
          .feature-card {
            padding: 25px 18px !important;
          }
          .feature-card div[style*="font-size: 48px"] {
            font-size: 42px !important;
          }
          .feature-card h3 {
            font-size: 18px !important;
          }
          .feature-card p {
            font-size: 13px !important;
          }
        }

        /* Smaller tablets and larger phones (portrait) */
        @media (max-width: 768px) {
          /* Hero Section */
          section[style*="padding: 60px"] {
            padding: 50px 15px 30px !important;
          }
          .hero-title {
            font-size: 36px !important; /* Adjust hero title font size */
          }
          section p[style*="font-size: 18px"] {
            font-size: 16px !important;
          }

          /* Pricing Grid */
          .pricing-grid {
            gap: 30px !important; /* Further reduce gap between cards */
            padding: 0 10px !important;
          }

          /* Pricing Cards */
          .pricing-card {
            padding: 30px 20px !important; /* Adjust card padding */
          }
          .pricing-card.popular {
            padding: 40px 25px !important; /* Adjust popular card padding */
          }

          .pricing-card h3 {
            font-size: 24px !important; /* Adjust card title font size */
          }
          .pricing-card.popular h3 {
            font-size: 28px !important; /* Adjust popular card title font size */
          }

          /* Icon Circles */
          .pricing-card > div:nth-child(2) > div {
            width: 50px !important;
            height: 50px !important;
            margin-bottom: 15px !important;
          }
          .pricing-card.popular > div:nth-child(2) > div {
            width: 70px !important;
            height: 70px !important;
            margin-bottom: 20px !important;
          }

          /* Icons inside circles */
          .pricing-card div:nth-child(2) div svg {
            width: 24px;
            height: 24px;
          }
          .pricing-card.popular div:nth-child(2) div svg {
            width: 32px;
            height: 32px;
          }

          /* Price font size */
          .pricing-card div:nth-child(2) div:last-of-type {
            font-size: 32px !important;
          }
          .pricing-card.popular div:nth-child(2) div:last-of-type {
            font-size: 40px !important;
          }

          /* Feature Items */
          .pricing-card .feature-item {
              margin-bottom: 8px !important;
              padding: 5px 0 !important;
          }
          .pricing-card.popular .feature-item {
              margin-bottom: 10px !important;
              padding: 7px 0 !important;
          }
          .feature-item span {
            font-size: 12px !important;
          }
          .pricing-card.popular .feature-item span {
            font-size: 13px !important;
          }

          /* Buttons */
          .pricing-card button {
            padding: 14px 20px !important;
            font-size: 14px !important;
          }
          .pricing-card.popular button {
            padding: 16px 24px !important;
            font-size: 16px !important;
          }

          /* Additional Features Section */
          h2[style*="font-size: 32px"] {
            font-size: 28px !important; /* Adjust section title font size */
            margin-bottom: 35px !important;
          }
          .feature-card {
            padding: 20px 15px !important;
          }
          .feature-card div[style*="font-size: 42px"] {
            font-size: 38px !important;
          }
          .feature-card h3 {
            font-size: 17px !important;
          }
          .feature-card p {
            font-size: 12px !important;
          }
        }

        /* Even smaller phones (e.g., iPhone SE, older Androids) */
        @media (max-width: 480px) {
          /* Hero Section */
          section[style*="padding: 50px"] {
            padding: 40px 10px 25px !important;
          }
          .hero-title {
            font-size: 30px !important; /* Further reduce hero title */
          }
          section p[style*="font-size: 16px"] {
            font-size: 14px !important;
          }

          /* Pricing Grid */
          .pricing-grid {
            gap: 25px !important;
            padding: 0 5px !important;
          }

          /* Pricing Cards */
          .pricing-card, .pricing-card.popular {
            padding: 25px 15px !important; /* More aggressive padding reduction */
          }

          .pricing-card h3 {
            font-size: 20px !important;
          }
          .pricing-card.popular h3 {
            font-size: 24px !important;
          }

          /* Icon Circles */
          .pricing-card > div:nth-child(2) > div {
            width: 45px !important;
            height: 45px !important;
            margin-bottom: 12px !important;
          }
          .pricing-card.popular > div:nth-child(2) > div {
            width: 60px !important;
            height: 60px !important;
            margin-bottom: 15px !important;
          }

          /* Icons inside circles */
          .pricing-card div:nth-child(2) div svg {
            width: 20px;
            height: 20px;
          }
          .pricing-card.popular div:nth-child(2) div svg {
            width: 28px;
            height: 28px;
          }

          /* Price font size */
          .pricing-card div:nth-child(2) div:last-of-type {
            font-size: 28px !important;
          }
          .pricing-card.popular div:nth-child(2) div:last-of-type {
            font-size: 36px !important;
          }

          /* Feature Items */
          .pricing-card .feature-item {
              margin-bottom: 6px !important;
              padding: 4px 0 !important;
              gap: 10px !important; /* Reduce gap for checkmark */
          }
          .pricing-card.popular .feature-item {
              margin-bottom: 8px !important;
              padding: 5px 0 !important;
              gap: 12px !important;
          }
          .feature-item span {
            font-size: 11px !important;
          }
          .pricing-card.popular .feature-item span {
            font-size: 12px !important;
          }
          .feature-item svg {
            width: 16px !important;
            height: 16px !important;
          }
          .pricing-card.popular .feature-item svg {
            width: 18px !important;
            height: 18px !important;
          }

          /* Buttons */
          .pricing-card button {
            padding: 12px 18px !important;
            font-size: 13px !important;
          }
          .pricing-card.popular button {
            padding: 14px 20px !important;
            font-size: 15px !important;
          }

          /* Additional Features Section */
          h2[style*="font-size: 28px"] {
            font-size: 24px !important;
            margin-bottom: 30px !important;
          }
          .feature-card {
            padding: 18px 12px !important;
          }
          .feature-card div[style*="font-size: 38px"] {
            font-size: 34px !important;
          }
          .feature-card h3 {
            font-size: 16px !important;
          }
          .feature-card p {
            font-size: 11px !important;
          }
        }
      `}</style>
    </div>
  );
}