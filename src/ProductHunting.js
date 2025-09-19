"use client"
import { CheckCircle, ShoppingBag, DollarSign, HelpCircle } from "lucide-react"

const ProductHunting = () => {
  // Define your specific form links
  const pakistanFormLink = "https://forms.gle/cku7xMf4wRE8qPEZ9";
  const otherMarketsFormLink = "https://forms.gle/r5fuUbGma4HMhBwh6";

  const BuyNowButton = ({ formLink }) => (
    <a href={formLink} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', marginTop: 'auto' }}>
      <button
        style={{
          width: "100%",
          padding: "12px 20px",
          backgroundColor: "#fbbf24",
          color: "#155271",
          border: "none",
          borderRadius: "8px",
          fontSize: "18px",
          fontWeight: "bold",
          cursor: "pointer",
          transition: "background-color 0.3s ease, transform 0.2s ease",
          marginTop: "25px", // Spacing from list
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#f59e0b";
          e.currentTarget.style.transform = "translateY(-2px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "#fbbf24";
          e.currentTarget.style.transform = "translateY(0)";
        }}
      >
        Buy Now
      </button>
    </a>
  );

  return (
    <div
      style={{
        padding: "30px",
        background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
        color: "#333",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#155271",
          fontSize: "38px",
          fontWeight: "bold",
          marginBottom: "50px",
          textShadow: "2px 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        Our{" "}
        <span
          style={{
            background: "linear-gradient(90deg, #155271 0%, #808080 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Product Hunting
        </span>{" "}
        Packages
      </h1>

      {/* Pakistan Market Section */}
      <div style={{ marginBottom: "60px" }}>
        <h2
          style={{ color: "#155271", fontSize: "28px", fontWeight: "700", marginBottom: "30px", textAlign: "center" }}
        >
          1. Winning Product for <span style={{ color: "#808080" }}>Pakistan</span>
        </h2>
        <div style={{ display: "flex", gap: "25px", flexWrap: "wrap", justifyContent: "center" }}>
          {/* Basic Package - Pakistan */}
          <div
            style={{
              flex: 1,
              minWidth: "280px",
              maxWidth: "380px",
              background: "linear-gradient(135deg, #155271 0%, #1e3a5f 100%)",
              color: "white",
              padding: "30px 25px",
              borderRadius: "16px",
              boxShadow: "0 12px 40px rgba(21, 82, 113, 0.2)",
              border: "2px solid #808080",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              cursor: "pointer",
              position: "relative",
              overflow: "hidden",
              display: "flex", // Added for flex column layout
              flexDirection: "column", // Added for flex column layout
              justifyContent: "space-between", // Added to push button to bottom
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)"
              e.currentTarget.style.boxShadow = "0 20px 55px rgba(21, 82, 113, 0.3)"
              e.currentTarget.style.borderColor = "#fbbf24"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)"
              e.currentTarget.style.boxShadow = "0 12px 40px rgba(21, 82, 113, 0.2)"
              e.currentTarget.style.borderColor = "#808080"
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "4px",
                background: "linear-gradient(90deg, #fbbf24, #f59e0b)",
                borderRadius: "16px 16px 0 0",
              }}
            />
            <div> {/* Content Wrapper */}
              <div style={{ textAlign: "center", marginBottom: "25px" }}>
                <ShoppingBag size={40} style={{ color: "#fbbf24", marginBottom: "15px" }} />
                <h3 style={{ fontSize: "22px", fontWeight: "700", color: "white", marginBottom: "8px" }}>
                  Basic Product Hunting
                </h3>
                <p style={{ fontSize: "16px", fontWeight: "600", color: "#cbd5e1" }}>5000/- PKR</p>
              </div>
              <ul style={{ paddingLeft: "0", listStyle: "none" }}>
                {[
                  "Winning Product",
                  "Product Picture",
                  "Product Description",
                  "1 Local Supplier",
                  "1 Winning Ad Creative",
                ].map((item, index) => (
                  <li
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginBottom: "10px",
                      fontSize: "15px",
                      color: "#e2e8f0",
                      transition: "transform 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "translateX(5px)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "translateX(0)")}
                  >
                    <CheckCircle size={18} style={{ color: "#fbbf24", flexShrink: 0 }} /> {item}
                  </li>
                ))}
              </ul>
            </div>
            {/* Buy Now Button */}
            <BuyNowButton formLink={pakistanFormLink} />
          </div>

          {/* Advance Package - Pakistan */}
          <div
            style={{
              flex: 1,
              minWidth: "280px",
              maxWidth: "380px",
              background: "linear-gradient(135deg, #155271 0%, #1e3a5f 100%)",
              color: "white",
              padding: "30px 25px",
              borderRadius: "16px",
              boxShadow: "0 12px 40px rgba(21, 82, 113, 0.2)",
              border: "2px solid #808080",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              cursor: "pointer",
              position: "relative",
              overflow: "hidden",
              display: "flex", // Added for flex column layout
              flexDirection: "column", // Added for flex column layout
              justifyContent: "space-between", // Added to push button to bottom
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)"
              e.currentTarget.style.boxShadow = "0 20px 55px rgba(21, 82, 113, 0.3)"
              e.currentTarget.style.borderColor = "#fbbf24"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)"
              e.currentTarget.style.boxShadow = "0 12px 40px rgba(21, 82, 113, 0.2)"
              e.currentTarget.style.borderColor = "#808080"
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "4px",
                background: "linear-gradient(90deg, #fbbf24, #f59e0b)",
                borderRadius: "16px 16px 0 0",
              }}
            />
            <div> {/* Content Wrapper */}
              <div style={{ textAlign: "center", marginBottom: "25px" }}>
                <DollarSign size={40} style={{ color: "#fbbf24", marginBottom: "15px" }} />
                <h3 style={{ fontSize: "22px", fontWeight: "700", color: "white", marginBottom: "8px" }}>
                  Advance Product Hunting
                </h3>
                <p style={{ fontSize: "16px", fontWeight: "600", color: "#cbd5e1" }}>10000/- PKR</p>
              </div>
              <ul style={{ paddingLeft: "0", listStyle: "none" }}>
                {[
                  "Winning Product",
                  "Product Picture",
                  "Product Description",
                  "2 Local Suppliers",
                  "2 Winning Ad Creatives",
                  "1st Ads Strategy & Setup",
                  "Landing Page Optimization",
                ].map((item, index) => (
                  <li
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginBottom: "10px",
                      fontSize: "15px",
                      color: "#e2e8f0",
                      transition: "transform 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "translateX(5px)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "translateX(0)")}
                  >
                    <CheckCircle size={18} style={{ color: "#fbbf24", flexShrink: 0 }} /> {item}
                  </li>
                ))}
              </ul>
            </div>
            {/* Buy Now Button */}
            <BuyNowButton formLink={pakistanFormLink} />
          </div>
        </div>
      </div>

      {/* UAE/Saudi Market Section */}
      <div style={{ marginBottom: "60px" }}>
        <h2
          style={{ color: "#155271", fontSize: "28px", fontWeight: "700", marginBottom: "30px", textAlign: "center" }}
        >
          2. Winning Product for <span style={{ color: "#808080" }}>UAE/Saudi</span>
        </h2>
        <div style={{ display: "flex", gap: "25px", flexWrap: "wrap", justifyContent: "center" }}>
          {/* Basic Package - UAE/Saudi */}
          <div
            style={{
              flex: 1,
              minWidth: "280px",
              maxWidth: "380px",
              background: "linear-gradient(135deg, #155271 0%, #1e3a5f 100%)",
              color: "white",
              padding: "30px 25px",
              borderRadius: "16px",
              boxShadow: "0 12px 40px rgba(21, 82, 113, 0.2)",
              border: "2px solid #808080",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              cursor: "pointer",
              position: "relative",
              overflow: "hidden",
              display: "flex", // Added for flex column layout
              flexDirection: "column", // Added for flex column layout
              justifyContent: "space-between", // Added to push button to bottom
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)"
              e.currentTarget.style.boxShadow = "0 20px 55px rgba(21, 82, 113, 0.3)"
              e.currentTarget.style.borderColor = "#fbbf24"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)"
              e.currentTarget.style.boxShadow = "0 12px 40px rgba(21, 82, 113, 0.2)"
              e.currentTarget.style.borderColor = "#808080"
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "4px",
                background: "linear-gradient(90deg, #fbbf24, #f59e0b)",
                borderRadius: "16px 16px 0 0",
              }}
            />
            <div> {/* Content Wrapper */}
              <div style={{ textAlign: "center", marginBottom: "25px" }}>
                <ShoppingBag size={40} style={{ color: "#fbbf24", marginBottom: "15px" }} />
                <h3 style={{ fontSize: "22px", fontWeight: "700", color: "white", marginBottom: "8px" }}>
                  Basic Product Hunting
                </h3>
                <p style={{ fontSize: "16px", fontWeight: "600", color: "#cbd5e1" }}>10000/- PKR</p>
              </div>
              <ul style={{ paddingLeft: "0", listStyle: "none" }}>
                {[
                  "Winning Product",
                  "Product Picture",
                  "Product Description",
                  "1 Local Supplier",
                  "1 Winning Ad Creative",
                ].map((item, index) => (
                  <li
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginBottom: "10px",
                      fontSize: "15px",
                      color: "#e2e8f0",
                      transition: "transform 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "translateX(5px)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "translateX(0)")}
                  >
                    <CheckCircle size={18} style={{ color: "#fbbf24", flexShrink: 0 }} /> {item}
                  </li>
                ))}
              </ul>
            </div>
            {/* Buy Now Button */}
            <BuyNowButton formLink={otherMarketsFormLink} />
          </div>

          {/* Advance Package - UAE/Saudi */}
          <div
            style={{
              flex: 1,
              minWidth: "280px",
              maxWidth: "380px",
              background: "linear-gradient(135deg, #155271 0%, #1e3a5f 100%)",
              color: "white",
              padding: "30px 25px",
              borderRadius: "16px",
              boxShadow: "0 12px 40px rgba(21, 82, 113, 0.2)",
              border: "2px solid #808080",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              cursor: "pointer",
              position: "relative",
              overflow: "hidden",
              display: "flex", // Added for flex column layout
              flexDirection: "column", // Added for flex column layout
              justifyContent: "space-between", // Added to push button to bottom
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)"
              e.currentTarget.style.boxShadow = "0 20px 55px rgba(21, 82, 113, 0.3)"
              e.currentTarget.style.borderColor = "#fbbf24"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)"
              e.currentTarget.style.boxShadow = "0 12px 40px rgba(21, 82, 113, 0.2)"
              e.currentTarget.style.borderColor = "#808080"
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "4px",
                background: "linear-gradient(90deg, #fbbf24, #f59e0b)",
                borderRadius: "16px 16px 0 0",
              }}
            />
            <div> {/* Content Wrapper */}
              <div style={{ textAlign: "center", marginBottom: "25px" }}>
                <DollarSign size={40} style={{ color: "#fbbf24", marginBottom: "15px" }} />
                <h3 style={{ fontSize: "22px", fontWeight: "700", color: "white", marginBottom: "8px" }}>
                  Advance Product Hunting
                </h3>
                <p style={{ fontSize: "16px", fontWeight: "600", color: "#cbd5e1" }}>18000/- PKR</p>
              </div>
              <ul style={{ paddingLeft: "0", listStyle: "none" }}>
                {[
                  "Winning Product",
                  "Product Picture",
                  "Product Description",
                  "2 Local Suppliers",
                  "2 Winning Ad Creatives",
                  "1st Ads Strategy & Setup",
                  "Landing Page Optimization",
                ].map((item, index) => (
                  <li
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginBottom: "10px",
                      fontSize: "15px",
                      color: "#e2e8f0",
                      transition: "transform 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "translateX(5px)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "translateX(0)")}
                  >
                    <CheckCircle size={18} style={{ color: "#fbbf24", flexShrink: 0 }} /> {item}
                  </li>
                ))}
              </ul>
            </div>
            {/* Buy Now Button */}
            <BuyNowButton formLink={otherMarketsFormLink} />
          </div>
        </div>
      </div>

      {/* UK/USA Market Section */}
      <div style={{ marginBottom: "60px" }}>
        <h2
          style={{ color: "#155271", fontSize: "28px", fontWeight: "700", marginBottom: "30px", textAlign: "center" }}
        >
          3. Winning Product for <span style={{ color: "#808080" }}>UK/USA</span>
        </h2>
        <div style={{ display: "flex", gap: "25px", flexWrap: "wrap", justifyContent: "center" }}>
          {/* Basic Package - UK/USA */}
          <div
            style={{
              flex: 1,
              minWidth: "280px",
              maxWidth: "380px",
              background: "linear-gradient(135deg, #155271 0%, #1e3a5f 100%)",
              color: "white",
              padding: "30px 25px",
              borderRadius: "16px",
              boxShadow: "0 12px 40px rgba(21, 82, 113, 0.2)",
              border: "2px solid #808080",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              cursor: "pointer",
              position: "relative",
              overflow: "hidden",
              display: "flex", // Added for flex column layout
              flexDirection: "column", // Added for flex column layout
              justifyContent: "space-between", // Added to push button to bottom
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)"
              e.currentTarget.style.boxShadow = "0 20px 55px rgba(21, 82, 113, 0.3)"
              e.currentTarget.style.borderColor = "#fbbf24"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)"
              e.currentTarget.style.boxShadow = "0 12px 40px rgba(21, 82, 113, 0.2)"
              e.currentTarget.style.borderColor = "#808080"
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "4px",
                background: "linear-gradient(90deg, #fbbf24, #f59e0b)",
                borderRadius: "16px 16px 0 0",
              }}
            />
            <div> {/* Content Wrapper */}
              <div style={{ textAlign: "center", marginBottom: "25px" }}>
                <ShoppingBag size={40} style={{ color: "#fbbf24", marginBottom: "15px" }} />
                <h3 style={{ fontSize: "22px", fontWeight: "700", color: "white", marginBottom: "8px" }}>
                  Basic Product Hunting
                </h3>
                <p style={{ fontSize: "16px", fontWeight: "600", color: "#cbd5e1" }}>20000/- PKR</p>
              </div>
              <ul style={{ paddingLeft: "0", listStyle: "none" }}>
                {[
                  "Winning Product",
                  "Product Picture",
                  "Product Description",
                  "1 Local Supplier",
                  "1 Winning Ad Creative",
                ].map((item, index) => (
                  <li
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginBottom: "10px",
                      fontSize: "15px",
                      color: "#e2e8f0",
                      transition: "transform 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "translateX(5px)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "translateX(0)")}
                  >
                    <CheckCircle size={18} style={{ color: "#fbbf24", flexShrink: 0 }} /> {item}
                  </li>
                ))}
              </ul>
            </div>
            {/* Buy Now Button */}
            <BuyNowButton formLink={otherMarketsFormLink} />
          </div>

          {/* Advance Package - UK/USA */}
          <div
            style={{
              flex: 1,
              minWidth: "280px",
              maxWidth: "380px",
              background: "linear-gradient(135deg, #155271 0%, #1e3a5f 100%)",
              color: "white",
              padding: "30px 25px",
              borderRadius: "16px",
              boxShadow: "0 12px 40px rgba(21, 82, 113, 0.2)",
              border: "2px solid #808080",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              cursor: "pointer",
              position: "relative",
              overflow: "hidden",
              display: "flex", // Added for flex column layout
              flexDirection: "column", // Added for flex column layout
              justifyContent: "space-between", // Added to push button to bottom
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)"
              e.currentTarget.style.boxShadow = "0 20px 55px rgba(21, 82, 113, 0.3)"
              e.currentTarget.style.borderColor = "#fbbf24"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)"
              e.currentTarget.style.boxShadow = "0 12px 40px rgba(21, 82, 113, 0.2)"
              e.currentTarget.style.borderColor = "#808080"
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "4px",
                background: "linear-gradient(90deg, #fbbf24, #f59e0b)",
                borderRadius: "16px 16px 0 0",
              }}
            />
            <div> {/* Content Wrapper */}
              <div style={{ textAlign: "center", marginBottom: "25px" }}>
                <DollarSign size={40} style={{ color: "#fbbf24", marginBottom: "15px" }} />
                <h3 style={{ fontSize: "22px", fontWeight: "700", color: "white", marginBottom: "8px" }}>
                  Advance Product Hunting
                </h3>
                <p style={{ fontSize: "16px", fontWeight: "600", color: "#cbd5e1" }}>30000/- PKR</p>
              </div>
              <ul style={{ paddingLeft: "0", listStyle: "none" }}>
                {[
                  "Winning Product",
                  "Product Picture",
                  "Product Description",
                  "2 Local Suppliers",
                  "2 Winning Ad Creatives",
                  "1st Ads Strategy & Setup",
                  "Landing Page Optimization",
                ].map((item, index) => (
                  <li
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginBottom: "10px",
                      fontSize: "15px",
                      color: "#e2e8f0",
                      transition: "transform 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "translateX(5px)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "translateX(0)")}
                  >
                    <CheckCircle size={18} style={{ color: "#fbbf24", flexShrink: 0 }} /> {item}
                  </li>
                ))}
              </ul>
            </div>
            {/* Buy Now Button */}
            <BuyNowButton formLink={otherMarketsFormLink} />
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions Section */}
      <section
        style={{
          padding: "60px 20px",
          background: "linear-gradient(135deg, #155271 0%, #1e3a5f 100%)",
          borderRadius: "20px",
          marginTop: "80px",
          boxShadow: "0 15px 60px rgba(0,0,0,0.2)",
        }}
      >
        <div style={{ maxWidth: "1000px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "36px", fontWeight: "700", color: "white", marginBottom: "50px" }}>
            <HelpCircle size={36} style={{ verticalAlign: "middle", marginRight: "15px", color: "#fbbf24" }} />
            Frequently Asked Questions
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "25px" }}>
            {[
              {
                question: "What is 'Product Hunting'?",
                answer:
                  "Product hunting is the process of identifying high-demand, low-competition products with good profit margins that are suitable for online selling, typically through e-commerce platforms.",
              },
              {
                question: "How long does the product hunting process take?",
                answer:
                  "The duration can vary depending on the package and market chosen, but we aim for efficient delivery, typically within a few business days for basic packages.",
              },
              {
                question: "Can I request specific product categories?",
                answer:
                  "Yes, you can provide your preferences or target niches, and we will do our best to align our hunting efforts with your requirements.",
              },
              {
                question: "What support do you offer after product delivery?",
                answer:
                "Our advance packages include initial ads strategy and landing page optimization tips to help you get started with your new product.",
              },
              {
                question: "Do you guarantee sales with your products?",
                answer:
                  "While we provide winning products and strategies, sales depend on many factors including your marketing execution, customer service, and market conditions. We offer the best possible foundation.",
              },
              {
                question: "What if I'm not satisfied with the product?",
                answer:
                  "We strive for client satisfaction. Please discuss any concerns with our team, and we'll work to find a suitable solution or alternative.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                style={{
                  background: "rgba(255, 255, 255, 0.1)",
                  padding: "25px",
                  borderRadius: "16px",
                  backdropFilter: "blur(5px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  transition: "all 0.3s ease",
                  transform: "translateY(0)",
                  textAlign: "left",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)"
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)"
                  e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)"
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)"
                  e.currentTarget.style.boxShadow = "none"
                }}
              >
                <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#fbbf24", marginBottom: "10px" }}>
                  {faq.question}
                </h3>
                <p style={{ color: "#e2e8f0", fontSize: "14px", lineHeight: "1.6" }}>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Responsive Styles */}
      <style>{`
        @media (max-width: 1024px) {
          div[style*="justifyContent: center"] {
            gap: 20px !important;
          }
        }
          
        @media (max-width: 768px) {
          h1 {
            font-size: 32px !important;
            margin-bottom: 40px !important;
          }
          h2 {
            font-size: 24px !important;
            margin-bottom: 25px !important;
          }
          div[style*="padding: 30px 25px"] {
            padding: 25px 20px !important;
            min-width: unset;
            flex-basis: 100%;
            max-width: 400px;
            margin: 0 auto;
          }
          h3 {
            font-size: 20px !important;
          }
          p[style*="fontSize: 16px"] {
            font-size: 15px !important;
          }
          ul li {
            font-size: 14px !important;
          }
          section[style*="background: linear-gradient(135deg, #155271"] {
            padding: 40px 15px !important;
            margin-top: 60px !important;
          }
          section h2 {
            font-size: 28px !important;
            margin-bottom: 40px !important;
          }
          section h2 svg {
            margin-right: 10px !important;
            width: 30px;
            height: 30px;
          }
          section div[style*="gridTemplateColumns: repeat(auto-fit, minmax(300px, 1fr))"] {
            grid-template-columns: 1fr !important;
          }
          section div[style*="padding: 25px"] {
            padding: 20px !important;
          }
          section h3 {
            font-size: 16px !important;
          }
          section p {
            font-size: 13px !important;
          }
        }

        @media (max-width: 480px) {
          h1 {
            font-size: 28px !important;
          }
          h2 {
            font-size: 22px !important;
          }
          div[style*="padding: 30px"] {
            padding: 20px !important;
          }
          div[style*="padding: 25px 20px"] {
            padding: 20px 15px !important;
          }
          h3 {
            font-size: 18px !important;
          }
          p[style*="fontSize: 15px"] {
            font-size: 14px !important;
          }
          ul li {
            font-size: 13px !important;
          }
          section h2 {
            font-size: 24px !important;
          }
          section h2 svg {
            width: 25px;
            height: 25px;
          }
        }
      `}</style>
    </div>
  )
}

export default ProductHunting