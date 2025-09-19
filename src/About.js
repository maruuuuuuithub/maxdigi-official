import React, { useState, useEffect } from "react";
import { Award, Target, Lightbulb, Users, HeartHandshake, Rocket, Sparkles, ChevronLeft, ChevronRight } from "lucide-react"; // Added Chevron icons for slider

const teamMembers = [
  { id: 1, name: "John Doe", title: "Chief Strategist", image: "https://via.placeholder.com/150/155271/FFFFFF?text=John" },
  { id: 2, name: "Jane Smith", title: "Lead Data Analyst", image: "https://via.placeholder.com/150/155271/FFFFFF?text=Jane" },
  { id: 3, name: "Peter Jones", title: "Marketing Specialist", image: "https://via.placeholder.com/150/155271/FFFFFF?text=Peter" },
  { id: 4, name: "Alice Brown", title: "E-commerce Consultant", image: "https://via.placeholder.com/150/155271/FFFFFF?text=Alice" },
];

const AboutUs = () => {
  const [currentMemberIndex, setCurrentMemberIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth <= 768); // Define mobile breakpoint
    };

    checkIsMobile();
    window.addEventListener("resize", checkIsMobile);

    return () => {
      window.removeEventListener("resize", checkIsMobile);
    };
  }, []);

  const goToNextMember = () => {
    setCurrentMemberIndex((prevIndex) => (prevIndex + 1) % teamMembers.length);
  };

  const goToPreviousMember = () => {
    setCurrentMemberIndex((prevIndex) =>
      prevIndex === 0 ? teamMembers.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="about-us-container">
      {/* Hero Section */}
      <section className="hero-section">
        <h1 className="hero-title">
          About <span className="hero-title-highlight">Our Company</span>
        </h1>
        <p className="hero-description">
          We are dedicated to empowering businesses and individuals in the dynamic world of e-commerce. With a passion for innovation and a commitment to excellence, we provide cutting-edge solutions for product hunting, market entry, and digital success across various global markets.
        </p>
        <div className="hero-features">
          <div className="hero-feature-item">
            <Award size={24} /> Expertise
          </div>
          <div className="hero-feature-item">
            <HeartHandshake size={24} /> Trust
          </div>
          <div className="hero-feature-item">
            <Rocket size={24} /> Growth
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* Our Mission & Vision */}
      <section className="mission-vision-section">
        <h2 className="section-title">
          Our <span className="section-title-highlight">Mission & Vision</span>
        </h2>
        <div className="mission-vision-cards-wrapper">
          {/* Mission Card */}
          <div
            className="mission-vision-card"
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-10px) scale(1.03)";
              e.currentTarget.style.boxShadow = "0 20px 60px rgba(21, 82, 113, 0.2)";
              e.currentTarget.style.borderColor = "#fbbf24";
              e.currentTarget.querySelector('.mission-vision-inner-content').style.background = "linear-gradient(135deg, #1e3a5f 0%, #155271 100%)";
              e.currentTarget.querySelector('.mission-vision-inner-content h3').style.color = "white";
              e.currentTarget.querySelector('.mission-vision-inner-content p').style.color = "#e2e8f0";
              e.currentTarget.querySelector('.mission-vision-icon').style.color = "#fbbf24";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0) scale(1)";
              e.currentTarget.style.boxShadow = "0 10px 40px rgba(21, 82, 113, 0.1)";
              e.currentTarget.style.borderColor = "#e2e8f0";
              e.currentTarget.querySelector('.mission-vision-inner-content').style.background = "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)";
              e.currentTarget.querySelector('.mission-vision-inner-content h3').style.color = "#155271";
              e.currentTarget.querySelector('.mission-vision-inner-content p').style.color = "#555";
              e.currentTarget.querySelector('.mission-vision-icon').style.color = "#155271";
            }}
          >
            <div className="mission-vision-inner-content">
              <div className="mission-vision-header">
                <Target size={45} className="mission-vision-icon" />
                <h3>Our Mission</h3>
              </div>
              <p>
                To empower entrepreneurs and businesses with unparalleled product insights and strategic guidance, enabling them to thrive in competitive e-commerce landscapes. We are committed to delivering actionable intelligence that drives sustainable growth and profitability.
              </p>
            </div>
          </div>

          {/* Vision Card */}
          <div
            className="mission-vision-card"
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-10px) scale(1.03)";
              e.currentTarget.style.boxShadow = "0 20px 60px rgba(21, 82, 113, 0.2)";
              e.currentTarget.style.borderColor = "#fbbf24";
              e.currentTarget.querySelector('.mission-vision-inner-content').style.background = "linear-gradient(135deg, #1e3a5f 0%, #155271 100%)";
              e.currentTarget.querySelector('.mission-vision-inner-content h3').style.color = "white";
              e.currentTarget.querySelector('.mission-vision-inner-content p').style.color = "#e2e8f0";
              e.currentTarget.querySelector('.mission-vision-icon').style.color = "#fbbf24";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0) scale(1)";
              e.currentTarget.style.boxShadow = "0 10px 40px rgba(21, 82, 113, 0.1)";
              e.currentTarget.style.borderColor = "#e2e8f0";
              e.currentTarget.querySelector('.mission-vision-inner-content').style.background = "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)";
              e.currentTarget.querySelector('.mission-vision-inner-content h3').style.color = "#155271";
              e.currentTarget.querySelector('.mission-vision-inner-content p').style.color = "#555";
              e.currentTarget.querySelector('.mission-vision-icon').style.color = "#155271";
            }}
          >
            <div className="mission-vision-inner-content">
              <div className="mission-vision-header">
                <Sparkles size={45} className="mission-vision-icon" />
                <h3>Our Vision</h3>
              </div>
              <p>
                To be the leading global partner for e-commerce success, recognized for our innovative product hunting methodologies, data-driven insights, and unwavering dedication to our clients' prosperity. We envision a future where every aspiring online business can achieve its full potential.
              </p>
            </div>
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* What Drives Us (Core Values) */}
      <section className="core-values-section">
        <h2 className="section-title">
          What <span className="section-title-highlight">Drives Us</span>
        </h2>
        <div className="core-values-grid">
          {[
            { icon: <Award size={45} style={{ color: "#fbbf24" }} />, title: "Excellence", description: "Consistently delivering high-quality, data-backed product insights and strategies." },
            { icon: <Lightbulb size={45} style={{ color: "#fbbf24" }} />, title: "Innovation", description: "Continuously exploring new tools and methods to identify market opportunities." },
            { icon: <HeartHandshake size={45} style={{ color: "#fbbf24" }} />, title: "Integrity", description: "Operating with transparency, honesty, and ethical practices in all our dealings." },
            { icon: <Users size={45} style={{ color: "#fbbf24" }} />, title: "Client Focus", description: "Prioritizing our clients' success and building lasting, beneficial relationships." },
          ].map((item, index) => (
            <div
              key={index}
              className="core-value-card"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
                e.currentTarget.style.boxShadow = "0 15px 40px rgba(21, 82, 113, 0.1)";
                e.currentTarget.style.borderColor = "#fbbf24";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.boxShadow = "0 8px 25px rgba(21, 82, 113, 0.05)";
                e.currentTarget.style.borderColor = "#e2e8f0";
              }}
            >
              <div className="core-value-icon-wrapper">
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <hr className="divider" />

      {/* Meet Our Team (Mobile Slider / Desktop Grid) */}
      <section className="team-section">
        <h2 className="section-title">
          Meet <span className="section-title-highlight">Our Team</span>
        </h2>
        <p className="team-description">
          Our strength lies in our diverse team of e-commerce strategists, data analysts, and marketing experts. We are united by a common goal: to help your business succeed.
        </p>

        {isMobile ? (
          <div className="team-slider-container">
            <button onClick={goToPreviousMember} className="slider-button left">
              <ChevronLeft size={30} />
            </button>
            <div className="team-member-card team-slider-card-active"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 5px 20px rgba(0,0,0,0.05)";
              }}
            >
              <img src={teamMembers[currentMemberIndex].image} alt={teamMembers[currentMemberIndex].name} className="team-member-image" />
              <h3>{teamMembers[currentMemberIndex].name}</h3>
              <p>{teamMembers[currentMemberIndex].title}</p>
            </div>
            <button onClick={goToNextMember} className="slider-button right">
              <ChevronRight size={30} />
            </button>
          </div>
        ) : (
          <div className="team-grid">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="team-member-card"
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 5px 20px rgba(0,0,0,0.05)";
                }}
              >
                <img src={member.image} alt={member.name} className="team-member-image" />
                <h3>{member.name}</h3>
                <p>{member.title}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <hr className="divider" />

      {/* Why Choose Us Section */}
      <section className="why-choose-us-section">
        <div className="why-choose-us-content">
          <h2 className="section-title-light">
            Why <span className="section-title-highlight-light">Choose Us?</span>
          </h2>
          <div className="why-choose-us-grid">
            {[
              {
                title: "Data-Driven Insights",
                description: "Our strategies are backed by thorough market research and real-time data analysis.",
              },
              {
                title: "Expert Team",
                description: "Benefit from the knowledge and experience of our seasoned e-commerce professionals.",
              },
              {
                title: "Tailored Solutions",
                description: "We offer customized services to meet the unique needs of your business.",
              },
              {
                title: "Proven Track Record",
                description: "Our successful clients are a testament to our effective product hunting methods.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="why-choose-us-card"
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)";
                  e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        .about-us-container {
          padding: 30px;
          background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
          color: #333;
          font-family: Arial, sans-serif;
          overflow-x: hidden;
        }

        .hero-section {
          text-align: center;
          margin-bottom: 80px;
          padding: 40px 20px;
          border-radius: 20px;
          background: linear-gradient(135deg, #155271 0%, #1e3a5f 100%);
          color: white;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        }

        .hero-title {
          font-size: 42px;
          font-weight: bold;
          margin-bottom: 20px;
          text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.3);
        }

        .hero-title-highlight {
          background: linear-gradient(90deg, #fbbf24 0%, #f59e0b 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-description {
          font-size: 18px;
          max-width: 800px;
          margin: 0 auto 30px;
          line-height: 1.8;
          color: #e2e8f0;
        }

        .hero-features {
          display: flex;
          justify-content: center;
          gap: 25px;
          flex-wrap: wrap;
        }

        .hero-feature-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 17px;
          font-weight: 600;
          color: #fbbf24;
        }

        .divider {
          border: 0;
          height: 1px;
          background: #ccc;
          margin: 60px auto;
          max-width: 800px;
        }

        .section-title {
          font-size: 36px;
          font-weight: 700;
          color: #155271;
          margin-bottom: 50px;
          text-align: center;
        }

        .section-title-highlight {
          color: #808080;
        }

        .section-title-light {
          font-size: 36px;
          font-weight: 700;
          color: white;
          margin-bottom: 50px;
          text-align: center;
        }

        .section-title-highlight-light {
          background: linear-gradient(90deg, #fbbf24 0%, #f59e0b 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .mission-vision-section {
          margin-bottom: 80px;
          max-width: 1000px;
          margin-left: auto;
          margin-right: auto;
          text-align: center;
        }

        .mission-vision-cards-wrapper {
          display: flex;
          gap: 40px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .mission-vision-card {
          flex: 1;
          min-width: 320px;
          max-width: 480px;
          background-color: white;
          padding: 20px;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(21, 82, 113, 0.1);
          border: 2px solid #e2e8f0;
          transition: all 0.4s ease-in-out;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }

        .mission-vision-inner-content {
          background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
          padding: 30px 25px;
          border-radius: 15px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          height: 100%;
          transition: background 0.4s ease-in-out, color 0.4s ease-in-out;
        }

        .mission-vision-header {
          display: flex;
          align-items: center;
          margin-bottom: 20px;
          width: 100%;
        }

        .mission-vision-icon {
          color: #155271;
          margin-right: 15px;
          flex-shrink: 0;
          transition: color 0.4s ease-in-out;
        }

        .mission-vision-inner-content h3 {
          font-size: 26px;
          font-weight: 700;
          color: #155271;
          margin: 0;
          transition: color 0.4s ease-in-out;
        }

        .mission-vision-inner-content p {
          font-size: 16px;
          line-height: 1.7;
          color: #555;
          transition: color 0.4s ease-in-out;
        }

        .core-values-section {
          margin-bottom: 80px;
          max-width: 1200px;
          margin-left: auto;
          margin-right: auto;
        }

        .core-values-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
          justify-content: center;
        }

        .core-value-card {
          background-color: white;
          padding: 30px;
          border-radius: 16px;
          box-shadow: 0 8px 25px rgba(21, 82, 113, 0.05);
          border: 1px solid #e2e8f0;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          text-align: center;
          position: relative;
          overflow: hidden;
          cursor: pointer;
        }

        .core-value-icon-wrapper {
          margin-bottom: 20px;
        }

        .core-value-card h3 {
          font-size: 22px;
          font-weight: 700;
          color: #155271;
          margin-bottom: 10px;
        }

        .core-value-card p {
          font-size: 15px;
          color: #666;
          line-height: 1.6;
        }

        .team-section {
          margin-bottom: 80px;
          max-width: 1200px;
          margin-left: auto;
          margin-right: auto;
          text-align: center;
        }

        .team-description {
          font-size: 18px;
          max-width: 800px;
          margin: 0 auto 40px;
          line-height: 1.7;
          color: #555;
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 30px;
          justify-content: center;
        }

        .team-slider-container {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          max-width: 300px; /* Constrain slider width */
          margin: 0 auto;
        }

        .slider-button {
          background: none;
          border: none;
          cursor: pointer;
          padding: 10px;
          color: #155271;
          transition: color 0.3s ease;
        }

        .slider-button:hover {
          color: #fbbf24;
        }

        .team-member-card {
          background-color: white;
          padding: 25px;
          border-radius: 16px;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
          flex-shrink: 0; /* Important for slider items */
          text-align: center; /* Ensure content is centered */
          width: 250px; /* Fixed width for slider card */
        }

        .team-slider-card-active {
          display: block; /* Ensure it's visible in slider */
        }

        .team-member-image {
          width: 100%;
          max-width: 150px;
          height: 150px;
          border-radius: 50%;
          object-fit: cover;
          margin-bottom: 15px;
          border: 4px solid #fbbf24;
          display: block; /* Center image */
          margin-left: auto;
          margin-right: auto;
        }

        .team-member-card h3 {
          font-size: 20px;
          font-weight: 700;
          color: #155271;
          margin-bottom: 5px;
        }

        .team-member-card p {
          font-size: 14px;
          color: #808080;
        }

        .why-choose-us-section {
          padding: 60px 20px;
          background: linear-gradient(135deg, #155271 0%, #1e3a5f 100%);
          border-radius: 20px;
          box-shadow: 0 15px 60px rgba(0, 0, 0, 0.2);
        }

        .why-choose-us-content {
          max-width: 1000px;
          margin: 0 auto;
          text-align: center;
        }

        .why-choose-us-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 25px;
        }

        .why-choose-us-card {
          background: rgba(255, 255, 255, 0.1);
          padding: 25px;
          border-radius: 16px;
          backdrop-filter: blur(5px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
          transform: translateY(0);
          text-align: left;
        }

        /* Responsive Styles */
        @media (max-width: 1024px) {
          .hero-title {
            font-size: 38px;
          }
          .hero-description {
            font-size: 17px;
          }
          .section-title {
            font-size: 32px;
          }
          .section-title-light {
            font-size: 32px;
          }

          .mission-vision-cards-wrapper {
            flex-direction: column;
            align-items: center;
            gap: 30px;
          }
          .mission-vision-card {
            min-width: unset;
            max-width: 480px;
            width: 100%;
          }
          .mission-vision-inner-content {
            padding: 25px 20px;
          }
          .mission-vision-inner-content h3 {
            font-size: 24px;
          }
          .mission-vision-inner-content p {
            font-size: 15px;
          }

          .core-values-grid {
            grid-template-columns: repeat(2, 1fr);
            max-width: 800px;
            margin: 0 auto;
          }

          .why-choose-us-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          /* Team grid remains as is on medium screens (not mobile) */
          .team-grid {
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          }
        }

        @media (max-width: 768px) {
          .about-us-container {
            padding: 20px;
          }
          section {
            margin-bottom: 60px;
          }
          .hero-section {
            padding: 30px 15px;
          }
          .hero-title {
            font-size: 32px;
          }
          .hero-description {
            font-size: 16px;
            margin-bottom: 25px;
          }
          .hero-feature-item {
            font-size: 15px;
          }
          .section-title {
            font-size: 28px;
            margin-bottom: 40px;
          }
          .section-title-light {
            font-size: 28px;
            margin-bottom: 40px;
          }

          .mission-vision-card {
            padding: 15px;
          }
          .mission-vision-inner-content {
            padding: 20px 15px;
          }
          .mission-vision-inner-content h3 {
            font-size: 22px;
          }
          .mission-vision-inner-content p {
            font-size: 14px;
          }
          .mission-vision-icon {
            font-size: 40px;
            margin-right: 10px;
          }

          .core-values-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .team-description {
            font-size: 16px;
          }
          /* On mobile, team-grid will be hidden and team-slider-container will be shown */
          .team-grid {
            display: none; /* Hide grid on mobile */
          }
          .team-slider-container {
            display: flex; /* Show slider on mobile */
          }
          .team-member-card {
            width: 200px; /* Adjust width for smaller mobile screens */
            padding: 20px;
          }

          .why-choose-us-section {
            padding: 40px 15px;
          }
          .why-choose-us-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          .why-choose-us-card h3 {
            font-size: 18px;
          }
          .why-choose-us-card p {
            font-size: 14px;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 28px;
          }
          .hero-description {
            font-size: 14px;
          }
          .section-title {
            font-size: 24px;
          }
          .section-title-light {
            font-size: 24px;
          }

          .mission-vision-card {
            padding: 10px;
          }
          .mission-vision-inner-content {
            padding: 15px 10px;
          }
          .mission-vision-inner-content h3 {
            font-size: 20px;
          }
          .mission-vision-inner-content p {
            font-size: 13px;
          }
          .mission-vision-icon {
            font-size: 35px;
            margin-right: 8px;
          }

          .team-member-image {
            width: 120px;
            height: 120px;
          }
          .team-member-card {
            width: 180px; /* Further adjust width for very small screens */
            padding: 15px;
          }
        }
      `}</style>
    </div>
  );
};

export default AboutUs;