"use client"

import { CheckCircle, Rocket, Phone, Target, TrendingUp, Users } from "lucide-react"

const Automation = () => {
  const services = [
    {
      icon: <Target size={30} />,
      title: "Brand Development",
      description: "Complete brand identity creation including logo and packaging design.",
    },
    {
      icon: <Rocket size={30} />,
      title: "Product Sourcing",
      description: "Find reliable manufacturers for your private label products.",
    },
    {
      icon: <TrendingUp size={30} />,
      title: "Market Research",
      description: "Identify profitable niches and validate your product ideas.",
    },
    {
      icon: <Users size={30} />,
      title: "Complete Management",
      description: "We handle everything from manufacturing to delivery.",
    },
  ]

  const benefits = [
    "Complete hands-off approach",
    "Professional brand development",
    "Quality control and testing",
    "Inventory management",
    "Marketing strategy support",
    "Ongoing business consultation",
  ]

  return (
    <div className="automation-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Launch Your Own <span className="accent-text">Private Label Brand</span>
          </h1>

          <div className="hero-statement">
            <p className="statement-text">
              If your budget is between <strong>6 lakh to 1 million</strong> and you want to launch your own brand, then
              book a <strong>free 5-minute call</strong>.
            </p>
          </div>

          <div className="hero-buttons">
           <button
  className="cta-button primary"
  onClick={() => window.open('https://wa.me/92308741044', '_blank')}
>
  <Phone size={18} />
  Book Free Call
</button>

            <button className="cta-button secondary">Learn More</button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="section-header">
          <h2 className="section-title">What We Do For You</h2>
          <div className="title-divider"></div>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="section-header">
          <h2 className="section-title">Why Choose Our Service</h2>
          <div className="title-divider"></div>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="benefit-item">
              <CheckCircle size={20} className="benefit-icon" />
              <span className="benefit-text">{benefit}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="contact-content">
          <h2 className="contact-title">Ready to Start Your Brand?</h2>
          <p className="contact-subtitle">Get started with a free consultation</p>

          <button className="final-cta-button">
            <Phone size={24} />
            Book Your Free 5-Minute Call Now
          </button>
        </div>
      </section>

      <style jsx>{`
        .automation-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
          font-family: 'Arial', sans-serif;
        }

        /* Hero Section */
        .hero-section {
          padding: 40px 20px;
          text-align: center;
        }

        .hero-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .hero-title {
          font-size: clamp(2rem, 4vw, 2.8rem);
          font-weight: bold;
          color: #155271;
          margin-bottom: 20px;
          line-height: 1.2;
        }

        .accent-text {
          color: #808080;
        }

        .hero-statement {
          background: linear-gradient(135deg, #155271, #1a6b8a);
          color: white;
          padding: 25px;
          border-radius: 15px;
          margin-bottom: 30px;
          box-shadow: 0 10px 30px rgba(21, 82, 113, 0.2);
        }

        .statement-text {
          font-size: 1.2rem;
          line-height: 1.6;
          margin: 0;
        }

        .hero-buttons {
          display: flex;
          gap: 20px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .cta-button {
          padding: 15px 30px;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 8px;
          border: none;
        }

        .cta-button.primary {
          background: linear-gradient(135deg, #155271, #1a6b8a);
          color: white;
          box-shadow: 0 5px 15px rgba(21, 82, 113, 0.3);
        }

        .cta-button.primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(21, 82, 113, 0.4);
        }

        .cta-button.secondary {
          background: transparent;
          color: #155271;
          border: 2px solid #155271;
        }

        .cta-button.secondary:hover {
          background: #155271;
          color: white;
        }

        .cta-button.large {
          padding: 18px 35px;
          font-size: 18px;
        }

        /* Section Styles */
        .services-section,
        .benefits-section {
          padding: 60px 20px;
        }

        .section-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .section-title {
          font-size: clamp(2rem, 4vw, 2.5rem);
          font-weight: bold;
          color: #155271;
          margin-bottom: 20px;
        }

        .title-divider {
          width: 80px;
          height: 4px;
          background: linear-gradient(90deg, #155271, #808080);
          margin: 0 auto;
          border-radius: 2px;
        }

        /* Services Grid - 4 in one line */
        .services-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .service-card {
          background: white;
          padding: 30px;
          border-radius: 15px;
          text-align: center;
          transition: all 0.3s ease;
          cursor: pointer;
          box-shadow: 0 5px 15px rgba(21, 82, 113, 0.1);
          border: 1px solid rgba(21, 82, 113, 0.1);
        }

        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(21, 82, 113, 0.2);
        }

        .service-icon {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #155271, #1a6b8a);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          color: white;
        }

        .service-title {
          font-size: 1.2rem;
          font-weight: 600;
          color: #155271;
          margin-bottom: 15px;
        }

        .service-description {
          color: #808080;
          line-height: 1.5;
          font-size: 14px;
        }

        /* Benefits Section */
        .benefits-section {
          background: white;
        }

        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
          max-width: 800px;
          margin: 0 auto;
        }

        .benefit-item {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 20px;
          background: #f8fafc;
          border-radius: 10px;
          transition: all 0.3s ease;
        }

        .benefit-item:hover {
          background: #e2e8f0;
          transform: translateX(5px);
        }

        .benefit-icon {
          color: #155271;
          flex-shrink: 0;
        }

        .benefit-text {
          color: #155271;
          font-weight: 500;
        }

        /* Contact Section - Simplified */
        .contact-section {
          padding: 60px 20px;
          background: linear-gradient(135deg, #155271, #1a6b8a);
          color: white;
          text-align: center;
        }

        .contact-content {
          max-width: 600px;
          margin: 0 auto;
        }

        .contact-title {
          font-size: 2.5rem;
          font-weight: bold;
          margin-bottom: 15px;
        }

        .contact-subtitle {
          font-size: 1.1rem;
          margin-bottom: 40px;
          opacity: 0.9;
        }

        .final-cta-button {
          background: rgba(255, 255, 255, 0.15);
          border: 2px solid rgba(255, 255, 255, 0.3);
          color: white;
          padding: 20px 40px;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 700;
          font-size: 18px;
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 0 auto;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .final-cta-button:hover {
          background: rgba(255, 255, 255, 0.25);
          border-color: rgba(255, 255, 255, 0.5);
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .hero-section,
          .services-section,
          .benefits-section,
          .contact-section {
            padding: 40px 15px;
          }

          .hero-buttons {
            flex-direction: column;
            align-items: center;
          }

          .cta-button {
            width: 100%;
            max-width: 250px;
            justify-content: center;
          }

          .services-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .benefits-grid {
            grid-template-columns: 1fr;
          }

          .final-cta-button {
            width: 100%;
            max-width: 350px;
            justify-content: center;
          }
        }

        @media (max-width: 480px) {
          .hero-statement {
            padding: 20px;
          }

          .statement-text {
            font-size: 1rem;
          }

          .service-card {
            padding: 20px;
          }

          .final-cta-button {
            padding: 18px 30px;
            font-size: 16px;
          }
        }
      `}</style>
    </div>
  )
}

export default Automation
