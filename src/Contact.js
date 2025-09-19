import React from "react";
// Ensure lucide-react is installed: npm install install lucide-react
import { Mail, Phone, MapPin, Send, Facebook, Instagram, Linkedin, Twitter, MessageCircleQuestion } from "lucide-react";

const ContactUs = () => {
  return (
    <div style={{ padding: "25px", background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)", color: "#333", fontFamily: "Arial, sans-serif", overflowX: "hidden" }}>

      {/* Hero Section - More Abstract & Compact */}
      <section style={{
        textAlign: "center",
        marginBottom: "60px", // Reduced margin
        padding: "45px 20px", // Reduced padding
        borderRadius: "20px",
        background: "linear-gradient(135deg, #1e3a5f 0%, #155271 80%, #0d2b4a 100%)", // Deeper, more abstract gradient
        color: "white",
        boxShadow: "0 10px 40px rgba(0,0,0,0.3)", // Slightly softer shadow
        position: "relative",
        overflow: "hidden",
      }}>
        <h1 style={{ fontSize: "48px", fontWeight: "bold", marginBottom: "20px", textShadow: "3px 3px 6px rgba(0,0,0,0.4)" }}>
          Reach <span style={{ background: "linear-gradient(90deg, #fbbf24 0%, #f59e0b 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Out</span>
        </h1>
        <p style={{ fontSize: "18px", maxWidth: "800px", margin: "0 auto 30px", lineHeight: "1.7", color: "#e2e8f0", opacity: 0.9 }}>
          We're here to help you navigate the e-commerce landscape. Connect with us for any inquiries, partnerships, or support.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: "30px", flexWrap: "wrap", marginTop: "25px" }}>
          <a href="#contact-form" style={{ textDecoration: "none", color: "inherit" }}>
            <button
              style={{
                padding: "14px 30px", // Smaller buttons
                backgroundColor: "#fbbf24",
                color: "#155271",
                border: "none",
                borderRadius: "8px", // Less rounded
                fontSize: "17px", // Smaller font
                fontWeight: "bold",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                transition: "all 0.2s ease-in-out",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                textTransform: "uppercase",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#f59e0b";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#fbbf24";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
              }}
            >
              <Send size={18} /> Send a Message
            </button>
          </a>
          <a href="tel:+923001234567" style={{ textDecoration: "none", color: "inherit" }}>
            <button
              style={{
                padding: "14px 30px",
                backgroundColor: "transparent",
                color: "white",
                border: "2px solid #fbbf24", // Thinner border
                borderRadius: "8px",
                fontSize: "17px",
                fontWeight: "bold",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                transition: "all 0.2s ease-in-out",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                textTransform: "uppercase",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#fbbf24";
                e.currentTarget.style.color = "#155271";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "white";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
              }}
            >
              <Phone size={18} /> Call Us
            </button>
          </a>
        </div>
      </section>

      {/* Main Contact Content - Compact & Refined Cards */}
      <section style={{ maxWidth: "1100px", margin: "0 auto 60px", display: "flex", flexWrap: "wrap", gap: "30px", justifyContent: "center" }}>

        {/* Contact Info Card */}
        <div
          style={{
            flex: 1,
            minWidth: "280px",
            maxWidth: "450px",
            background: "white",
            padding: "35px",
            borderRadius: "15px",
            boxShadow: "0 8px 30px rgba(21, 82, 113, 0.1)",
            border: "1px solid #e2e8f0",
            transition: "all 0.3s ease-in-out",
            position: "relative",
            overflow: "hidden",
            zIndex: 1,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-6px)";
            e.currentTarget.style.boxShadow = "0 15px 40px rgba(21, 82, 113, 0.2)";
            e.currentTarget.style.borderColor = "#fbbf24";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 8px 30px rgba(21, 82, 113, 0.1)";
            e.currentTarget.style.borderColor = "#e2e8f0";
          }}
        >
          <h2 style={{ fontSize: "28px", fontWeight: "700", color: "#155271", marginBottom: "25px", textAlign: "center" }}>
            Our Direct Info
          </h2>
          {/* Email Info */}
          <div style={{ display: "flex", alignItems: "flex-start", marginBottom: "20px", gap: "12px" }}>
            <div
              className="icon-circle"
              style={{
                background: "#155271",
                borderRadius: "50%",
                padding: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                width: "44px",
                height: "44px",
                transition: "background 0.2s ease, transform 0.2s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#fbbf24"; e.currentTarget.style.transform = "scale(1.1)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#155271"; e.currentTarget.style.transform = "scale(1)"; }}
            >
              <Mail size={24} style={{ color: "white" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
              <p style={{ fontSize: "15px", fontWeight: "600", color: "#64748b", marginBottom: "3px" }}>Email Us</p>
              <a href="mailto:maxdigiofficial@gmail.com" style={{ fontSize: "16px", color: "#155271", textDecoration: "none", transition: "color 0.2s ease" }} onMouseEnter={(e) => e.currentTarget.style.color = "#f59e0b"} onMouseLeave={(e) => e.currentTarget.style.color = "#155271"}>
                maxdigiofficial@gmail.com
              </a>
            </div>
          </div>
          {/* Phone Info */}
          <div style={{ display: "flex", alignItems: "flex-start", marginBottom: "20px", gap: "12px" }}>
            <div
              className="icon-circle"
              style={{
                background: "#155271",
                borderRadius: "50%",
                padding: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                width: "44px",
                height: "44px",
                transition: "background 0.2s ease, transform 0.2s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#fbbf24"; e.currentTarget.style.transform = "scale(1.1)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#155271"; e.currentTarget.style.transform = "scale(1)"; }}
            >
              <Phone size={24} style={{ color: "white" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
              <p style={{ fontSize: "15px", fontWeight: "600", color: "#64748b", marginBottom: "3px" }}>Call Us</p>
              <a href="tel:03121748347" style={{ fontSize: "16px", color: "#155271", textDecoration: "none", transition: "color 0.2s ease" }} onMouseEnter={(e) => e.currentTarget.style.color = "#f59e0b"} onMouseLeave={(e) => e.currentTarget.style.color = "#155271"}>
                03121748347
              </a>
            </div>
          </div>
          {/* Address Info */}
          <div style={{ display: "flex", alignItems: "flex-start", marginBottom: "20px", gap: "12px" }}>
            <div
              className="icon-circle"
              style={{
                background: "#155271",
                borderRadius: "50%",
                padding: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                width: "44px",
                height: "44px",
                transition: "background 0.2s ease, transform 0.2s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#fbbf24"; e.currentTarget.style.transform = "scale(1.1)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#155271"; e.currentTarget.style.transform = "scale(1)"; }}
            >
              <MapPin size={24} style={{ color: "white" }} />
            </div>
            {/* THIS IS THE KEY CHANGE for the address alignment */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
              <p style={{ fontSize: "15px", fontWeight: "600", color: "#64748b", marginBottom: "3px" }}>Visit Us</p>
              <a href="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.760195727038!2d74.33149509999999!3d31.523956699999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919047bfed17d23%3A0x7fe3f58a362f801!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2sus!4v1717800000000!5m2!1sen!2sus" target="_blank" rel="noopener noreferrer" style={{ fontSize: "16px", color: "#155271", textDecoration: "none", lineHeight: "1.3", transition: "color 0.2s ease" }} onMouseEnter={(e) => e.currentTarget.style.color = "#f59e0b"} onMouseLeave={(e) => e.currentTarget.style.color = "#155271"}>
                123 E-commerce St, Digital City, Lahore, Pakistan
              </a>
            </div>
          </div>
          <h3 style={{ fontSize: "20px", fontWeight: "700", color: "#155271", marginTop: "35px", marginBottom: "20px", textAlign: "center" }}>
            Connect with Us
          </h3>
          <div style={{ display: "flex", justifyContent: "center", gap: "18px" }}>
            <a href="https://facebook.com/yourcompany" target="_blank" rel="noopener noreferrer" style={{ color: "#155271", transition: "transform 0.2s ease, color 0.2s ease" }} onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.2)"; e.currentTarget.style.color = "#fbbf24"; }} onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.color = "#155271"; }}><Facebook size={32} /></a>
            <a href="https://instagram.com/yourcompany" target="_blank" rel="noopener noreferrer" style={{ color: "#155271", transition: "transform 0.2s ease, color 0.2s ease" }} onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.2)"; e.currentTarget.style.color = "#fbbf24"; }} onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.color = "#155271"; }}><Instagram size={32} /></a>
            <a href="https://linkedin.com/company/yourcompany" target="_blank" rel="noopener noreferrer" style={{ color: "#155271", transition: "transform 0.2s ease, color 0.2s ease" }} onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.2)"; e.currentTarget.style.color = "#fbbf24"; }} onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.color = "#155271"; }}><Linkedin size={32} /></a>
            <a href="https://twitter.com/yourcompany" target="_blank" rel="noopener noreferrer" style={{ color: "#155271", transition: "transform 0.2s ease, color 0.2s ease" }} onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.2)"; e.currentTarget.style.color = "#fbbf24"; }} onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.color = "#155271"; }}><Twitter size={32} /></a>
          </div>
        </div>

        {/* Contact Form - Glassmorphism Effect & Compact */}
        <div
          id="contact-form"
          style={{
            flex: 1,
            minWidth: "320px",
            maxWidth: "600px",
            background: "rgba(30, 58, 95, 0.3)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            padding: "35px",
            borderRadius: "15px",
            boxShadow: "0 8px 30px rgba(0,0,0,0.25)",
            transition: "all 0.3s ease-in-out",
            color: "white",
            zIndex: 1,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-6px)";
            e.currentTarget.style.boxShadow = "0 15px 40px rgba(0,0,0,0.35)";
            e.currentTarget.style.borderColor = "#fbbf24";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.25)";
            e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.2)";
          }}
        >
          <h2 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "25px", textAlign: "center", color: "white" }}>
            Send Us a Message
          </h2>
          <form style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <input
              type="text"
              placeholder="Your Name"
              style={{
                padding: "12px 15px",
                borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.3)",
                background: "rgba(255,255,255,0.08)",
                color: "white",
                fontSize: "15px",
                transition: "border-color 0.2s ease, background-color 0.2s ease",
              }}
              onFocus={(e) => { e.currentTarget.style.borderColor = "#fbbf24"; e.currentTarget.style.background = "rgba(255,255,255,0.15)"; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; e.currentTarget.style.background = "rgba(255,255,255,0.08)"; }}
            />
            <input
              type="email"
              placeholder="Your Email"
              style={{
                padding: "12px 15px",
                borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.3)",
                background: "rgba(255,255,255,0.08)",
                color: "white",
                fontSize: "15px",
                transition: "border-color 0.2s ease, background-color 0.2s ease",
              }}
              onFocus={(e) => { e.currentTarget.style.borderColor = "#fbbf24"; e.currentTarget.style.background = "rgba(255,255,255,0.15)"; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; e.currentTarget.style.background = "rgba(255,255,255,0.08)"; }}
            />
            <input
              type="text"
              placeholder="Subject"
              style={{
                padding: "12px 15px",
                borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.3)",
                background: "rgba(255,255,255,0.08)",
                color: "white",
                fontSize: "15px",
                transition: "border-color 0.2s ease, background-color 0.2s ease",
              }}
              onFocus={(e) => { e.currentTarget.style.borderColor = "#fbbf24"; e.currentTarget.style.background = "rgba(255,255,255,0.15)"; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; e.currentTarget.style.background = "rgba(255,255,255,0.08)"; }}
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              style={{
                padding: "12px 15px",
                borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.3)",
                background: "rgba(255,255,255,0.08)",
                color: "white",
                fontSize: "15px",
                resize: "vertical",
                transition: "border-color 0.2s ease, background-color 0.2s ease",
              }}
              onFocus={(e) => { e.currentTarget.style.borderColor = "#fbbf24"; e.currentTarget.style.background = "rgba(255,255,255,0.15)"; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; e.currentTarget.style.background = "rgba(255,255,255,0.08)"; }}
            ></textarea>
            <button
              type="submit"
              style={{
                padding: "14px 25px",
                backgroundColor: "#fbbf24",
                color: "#155271",
                border: "none",
                borderRadius: "8px",
                fontSize: "17px",
                fontWeight: "bold",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                transition: "all 0.2s ease-in-out",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                marginTop: "10px",
                textTransform: "uppercase",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#f59e0b";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#fbbf24";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
              }}
            >
              <Send size={18} /> Submit Inquiry
            </button>
          </form>
        </div>
      </section>

      {/* Embedded Map Section (Placeholder) - Interactive & Compact */}
      <section style={{ marginBottom: "60px", maxWidth: "1100px", margin: "0 auto 60px", textAlign: "center" }}>
        <h2 style={{ fontSize: "32px", fontWeight: "700", color: "#155271", marginBottom: "35px" }}>
          Find <span style={{ color: "#808080" }}>Our Location</span>
        </h2>
        <div
          style={{
            position: "relative",
            width: "100%",
            paddingBottom: "50%",
            height: "0",
            borderRadius: "15px",
            overflow: "hidden",
            boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
            border: "2px solid #fbbf24",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.005)";
            e.currentTarget.style.boxShadow = "0 15px 40px rgba(0,0,0,0.2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.1)";
          }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.782013898687!2d74.34796337508499!3d31.51731174987113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391905b382d61a0d%3A0x6d3c01c77f0c1b7e!2sLiberty%20Market!5e0!3m2!1sen!2spk!4v1721957488975!5m2!1sen!2spk"
            width="100%"
            height="100%"
            style={{ border: 0, position: "absolute", top: 0, left: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Our Location on Map"
          ></iframe>
        </div>
        <p style={{ marginTop: "20px", fontSize: "15px", color: "#666" }}>
          View our office on Google Maps for detailed directions.
        </p>
      </section>

      {/* Quick Questions (FAQ) - Compact & Single Row */}
      <section style={{ padding: "45px 20px", background: "linear-gradient(135deg, #1e3a5f 0%, #155271 100%)", borderRadius: "20px", boxShadow: "0 10px 40px rgba(0,0,0,0.2)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "32px", fontWeight: "700", color: "white", marginBottom: "40px" }}>
            <MessageCircleQuestion size={35} style={{ verticalAlign: "middle", marginRight: "15px", color: "#fbbf24" }} />
            Your <span style={{ background: "linear-gradient(90deg, #fbbf24 0%, #f59e0b 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Questions</span> Answered
          </h2>
          <div
            className="faq-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "20px",
              justifyContent: "center",
            }}
          >
            {[
              {
                question: "Business Hours?",
                answer: "Mon-Fri, 9 AM - 5 PM (PKT).",
              },
              {
                question: "International Support?",
                answer: "Yes, global support available.",
              },
              {
                question: "Get a Quote?",
                answer: "Use the form with project details.",
              },
              {
                question: "Pricing Info?",
                answer: "Contact us for detailed packages.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                style={{
                  background: "rgba(255, 255, 255, 0.12)",
                  backdropFilter: "blur(4px)",
                  padding: "20px",
                  borderRadius: "12px",
                  boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  transition: "all 0.2s ease",
                  transform: "translateY(0)",
                  textAlign: "left",
                  position: "relative",
                  overflow: "hidden",
                  color: "white",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
                  e.currentTarget.style.borderColor = "#fbbf24";
                  e.currentTarget.querySelector('h3').style.color = "#fbbf24";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 5px 20px rgba(0,0,0,0.1)";
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.2)";
                  e.currentTarget.querySelector('h3').style.color = "white";
                }}
              >
                <h3 style={{ fontSize: "17px", fontWeight: "600", color: "white", marginBottom: "8px", transition: "color 0.2s ease" }}>
                  {faq.question}
                </h3>
                <p style={{ color: "#e2e8f0", fontSize: "13px", lineHeight: "1.5" }}>
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Responsive Styles */}
      <style>{`
        @media (max-width: 1024px) {
          div[style*="padding: 25px"] { /* Main container padding */
            padding: 20px !important;
          }
          section[style*="marginBottom: 60px"] { /* Section margins */
            margin-bottom: 40px !important;
          }
          section h1 {
            font-size: 40px !important;
            margin-bottom: 15px !important;
          }
          section p[style*="fontSize: 18px"] {
            font-size: 16px !important;
            margin-bottom: 25px !important;
          }
          section button {
            padding: 12px 25px !important;
            font-size: 16px !important;
          }
          section[style*="maxWidth: 1100px"] { /* Main content section (contact info & form) */
            flex-direction: column;
            align-items: center;
            gap: 25px !important;
          }
          div[style*="minWidth: 280px"], div[style*="minWidth: 320px"] { /* Contact info & form cards */
            max-width: 500px !important;
            width: 95%;
          }
          h2[style*="fontSize: 28px"] {
            font-size: 24px !important;
            margin-bottom: 20px !important;
          }
          div[style*="padding: 35px"] { /* Contact info & form padding */
            padding: 30px !important;
          }
          /* --- Specific adjustments for Contact Info alignment --- */
          .icon-circle {
            width: 40px !important; /* Slightly smaller fixed size */
            height: 40px !important;
            padding: 8px !important;
          }
          .icon-circle svg {
            width: 22px !important;
            height: 22px !important;
          }
          div[style*="display: flex; alignItems: flex-start; margin-bottom: 20px;"] {
            margin-bottom: 15px !important;
          }
          /* This rule already ensures flex-start for column items */
          div[style*="flex-direction: column; alignItems: flex-start;"] {
            justify-content: flex-start !important;
            align-items: flex-start !important; /* Ensure content starts at the top */
          }
          a[style*="lineHeight: 1.3"] { /* Ensure address line height also scales */
            line-height: 1.2 !important;
          }
          /* ----------------------------------------------------- */
          p[style*="fontSize: 15px"], a[style*="fontSize: 16px"] {
            font-size: 14px !important;
          }
          h3[style*="fontSize: 20px"] {
            font-size: 18px !important;
            margin-top: 25px !important;
          }
          div[style*="display: flex; justifyContent: center; gap: 18px;"] svg {
            width: 28px;
            height: 28px;
          }
          input, textarea {
            padding: 10px 12px !important;
            font-size: 14px !important;
          }
          button[type="submit"] {
            padding: 12px 22px !important;
            font-size: 16px !important;
          }
          section h2[style*="fontSize: 32px"] { /* Map section title */
            font-size: 28px !important;
            margin-bottom: 25px !important;
          }
          p[style*="fontSize: 15px"] { /* Map description */
            font-size: 14px !important;
          }
          section[style*="padding: 45px 20px"] { /* FAQ section */
            padding: 35px 15px !important;
          }
          section h2[style*="fontSize: 32px"] svg {
            width: 30px;
            height: 30px;
            margin-right: 10px !important;
          }
          .faq-grid > div {
            padding: 18px !important;
          }
          h3[style*="fontSize: 17px"] {
            font-size: 15px !important;
          }
          p[style*="fontSize: 13px"] {
            font-size: 12px !important;
          }
        }

        @media (max-width: 768px) {
          section h1 {
            font-size: 36px !important;
          }
          section p[style*="fontSize: 16px"] {
            font-size: 14px !important;
          }
          section button {
            width: 85%;
            max-width: 300px;
            padding: 10px 20px !important;
            font-size: 15px !important;
          }
          h2[style*="fontSize: 24px"] {
            font-size: 22px !important;
          }
          div[style*="padding: 30px"] { /* Contact info & form cards */
            padding: 25px !important;
          }
          /* --- Specific adjustments for Contact Info alignment --- */
          .icon-circle {
            width: 38px !important;
            height: 38px !important;
            padding: 7px !important;
          }
          .icon-circle svg {
            width: 20px !important;
            height: 20px !important;
          }
          a[style*="lineHeight: 1.3"] { /* Ensure address line height also scales */
            line-height: 1.2 !important;
          }
          /* ----------------------------------------------------- */
          p[style*="fontSize: 14px"], a[style*="fontSize: 14px"] {
            font-size: 13px !important;
          }
          h3[style*="fontSize: 18px"] {
            font-size: 16px !important;
          }
          div[style*="display: flex; justifyContent: center; gap: 18px;"] svg {
            width: 24px;
            height: 24px;
          }
          input, textarea {
            padding: 8px 10px !important;
            font-size: 13px !important;
          }
          button[type="submit"] {
            padding: 10px 20px !important;
            font-size: 15px !important;
          }
          section h2[style*="fontSize: 28px"] { /* Map section title */
            font-size: 24px !important;
          }
          section h2[style*="fontSize: 32px"] { /* FAQ section title */
            font-size: 26px !important;
          }
          section h2[style*="fontSize: 26px"] svg {
            width: 28px;
            height: 28px;
          }
          .faq-grid > div {
            padding: 15px !important;
          }
          h3[style*="fontSize: 15px"] {
            font-size: 14px !important;
          }
          p[style*="fontSize: 12px"] {
            font-size: 12px !important;
          }
        }

        @media (max-width: 480px) {
          section h1 {
            font-size: 30px !important;
          }
          section p[style*="fontSize: 14px"] {
            font-size: 13px !important;
          }
          section button {
            width: 90%;
            padding: 8px 15px !important;
            font-size: 14px !important;
            gap: 8px !important;
          }
          section button svg {
            width: 16px;
            height: 16px;
          }
          h2[style*="fontSize: 22px"] {
            font-size: 20px !important;
          }
          div[style*="padding: 25px"] { /* Contact info & form cards */
            padding: 18px !important;
          }
          /* --- Specific adjustments for Contact Info alignment --- */
          .icon-circle {
            width: 34px !important;
            height: 34px !important;
            padding: 5px !important;
          }
          .icon-circle svg {
            width: 18px !important;
            height: 18px !important;
          }
          a[style*="lineHeight: 1.3"] { /* Ensure address line height also scales */
            line-height: 1.1 !important;
          }
          /* ----------------------------------------------------- */
          p[style*="fontSize: 13px"], a[style*="fontSize: 13px"] {
            font-size: 12px !important;
          }
          h3[style*="fontSize: 16px"] {
            font-size: 15px !important;
          }
          div[style*="display: flex; justifyContent: center; gap: 18px;"] svg {
            width: 20px;
            height: 20px;
          }
          input, textarea {
            padding: 6px 8px !important;
            font-size: 12px !important;
          }
          button[type="submit"] {
            padding: 8px 15px !important;
            font-size: 14px !important;
            gap: 8px !important;
          }
          button[type="submit"] svg {
            width: 16px;
            height: 16px;
          }
          section h2[style*="fontSize: 24px"] { /* Map section title */
            font-size: 20px !important;
          }
          section h2[style*="fontSize: 26px"] { /* FAQ section title */
            font-size: 22px !important;
          }
          section h2[style*="fontSize: 22px"] svg {
            width: 25px;
            height: 25px;
          }
          .faq-grid > div {
            padding: 12px !important;
          }
          h3[style*="fontSize: 14px"] {
            font-size: 13px !important;
          }
          p[style*="fontSize: 12px"] {
            font-size: 11px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ContactUs;