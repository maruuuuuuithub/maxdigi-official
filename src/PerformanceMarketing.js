"use client"

import { CheckCircle, Store, TrendingUp, Target, BarChart3 } from "lucide-react"

const PerformanceMarketing = () => {
  // Define the common form link for all "Get Started" buttons
  const formLink = "https://forms.gle/7aSaSsPKPEWHEW8X6";

  const whiteLabelPackages = [
    {
      title: "SINGLE PRODUCT STORE",
      price: "18000/- PKR",
      icon: <Store size={40} />,
      features: [
        "Store Customization",
        "Landing page optimization",
        "META pixel integration",
        "Facebook & Instagram ads",
        "Ads strategy designing",
        "Ads Analysis and Scaling",
        "Maintaining ROAS 4X -7X",
      ],
    },
    {
      title: "MULTI PRODUCTS STORE",
      price: "30000/- PKR",
      icon: <TrendingUp size={40} />,
      features: [
        "Store Customization",
        "Product Photography",
        "Landing page optimization",
        "META pixel integration",
        "Facebook & Instagram ads",
        "Ads strategy designing",
        "Ads Analysis and Scaling",
        "Maintaining ROAS 4X -7X",
      ],
    },
  ]

  const privateLabelPackages = [
    {
      title: "SINGLE PRODUCT STORE",
      price: "25000/- PKR",
      icon: <Target size={40} />,
      features: [
        "Store Customization",
        "Landing page optimization",
        "META pixel integration",
        "Facebook & Instagram ads",
        "Ads strategy designing",
        "Ads Analysis and Scaling",
        "Maintaining ROAS 4X -7X",
      ],
    },
    {
      title: "MULTI PRODUCTS STORE",
      price: "40000/- PKR",
      icon: <BarChart3 size={40} />,
      features: [
        "Branding Awareness",
        "Store Customization",
        "Product Photography",
        "Landing page optimization",
        "Social Media Management",
        "META pixel integration",
        "Facebook & Instagram ads",
        "Ads strategy designing",
        "Best courier Guidance",
        "Profit-Loss Calculation",
        "Ads Analysis and Scaling",
        "Maintaining ROAS 4X -7X",
      ],
    },
  ]

  const PackageCard = ({ pkg, index }) => {
    return (
      <div
        className="package-card"
        style={{ animationDelay: `${index * 150}ms` }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-10px)"
          e.currentTarget.style.boxShadow = "0 20px 40px rgba(21, 82, 113, 0.3)"
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)"
          e.currentTarget.style.boxShadow = "0 10px 30px rgba(21, 82, 113, 0.15)"
        }}
      >
        <div className="card-header">
          <div className="icon-container">{pkg.icon}</div>
          <h3 className="package-title">{pkg.title}</h3>
          <div className="package-price">{pkg.price}</div>
        </div>

        <div className="card-content">
          <ul className="features-list">
            {pkg.features.map((feature, idx) => (
              <li key={idx} className="feature-item" style={{ animationDelay: `${index * 150 + idx * 80}ms` }}>
                <CheckCircle size={16} className="check-icon" />
                <span className="feature-text">{feature}</span>
              </li>
            ))}
          </ul>

          <button
            className="cta-button"
            onClick={() => window.open(formLink, '_blank')} // Use the common formLink here
          >
            Get Started
          </button>

        </div>
      </div>
    )
  }

  return (
    <div className="performance-marketing-container">
      {/* White Label Section */}
      <section className="section">
        <div className="section-header">
          <h1 className="main-title">PERFORMANCE MARKETING</h1>
          <h2 className="section-title">FOR WHITE LABEL STORE</h2>
          <div className="title-divider"></div>
        </div>

        <div className="packages-grid">
          {whiteLabelPackages.map((pkg, index) => (
            <PackageCard key={index} pkg={pkg} index={index} />
          ))}
        </div>
      </section>

      {/* Private Label Section */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">FOR PRIVATE LABEL STORE</h2>
          <div className="title-divider"></div>
        </div>

        <div className="packages-grid">
          {privateLabelPackages.map((pkg, index) => (
            <PackageCard key={index} pkg={pkg} index={index + 2} />
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      
      <style jsx>{`
        .performance-marketing-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
          padding: 60px 20px;
          font-family: 'Arial', sans-serif;
        }

        .section {
          margin-bottom: 80px;
        }

        .section-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .main-title {
          font-size: clamp(2.5rem, 5vw, 3.5rem);
          font-weight: bold;
          color: #155271;
          margin-bottom: 20px;
          letter-spacing: 1px;
        }

        .section-title {
          font-size: clamp(1.8rem, 4vw, 2.5rem);
          font-weight: 700;
          color: #155271;
          margin-bottom: 20px;
          letter-spacing: 0.5px;
        }

        .title-divider {
          width: 100px;
          height: 4px;
          background: linear-gradient(90deg, #155271, #808080);
          margin: 0 auto;
          border-radius: 2px;
        }

        .packages-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 40px;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .package-card {
          background: linear-gradient(135deg, #155271 0%, #1a6b8a 100%);
          border-radius: 20px;
          padding: 30px;
          min-height: 480px;
          display: flex;
          flex-direction: column;
          transition: all 0.4s ease;
          cursor: pointer;
          animation: slideUp 0.6s ease-out forwards;
          opacity: 0;
          transform: translateY(30px);
          box-shadow: 0 10px 30px rgba(21, 82, 113, 0.15);
        }

        .card-header {
          text-align: center;
          margin-bottom: 30px;
        }

        .icon-container {
          width: 80px;
          height: 80px;
          background: rgba(255, 255, 255, 0.15);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          color: white;
          transition: all 0.3s ease;
        }

        .package-card:hover .icon-container {
          transform: scale(1.1);
          background: rgba(255, 255, 255, 0.2);
        }

        .package-title {
          font-size: 1.3rem;
          font-weight: bold;
          color: white;
          margin-bottom: 15px;
          letter-spacing: 1px;
        }

        .package-price {
          font-size: 1.8rem;
          font-weight: 900;
          color: white;
          margin-bottom: 10px;
        }

        .card-content {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .features-list {
          list-style: none;
          padding: 0;
          margin: 0 0 30px 0;
          flex: 1;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
          animation: slideInLeft 0.6s ease-out forwards;
          opacity: 0;
          transform: translateX(-20px);
          transition: transform 0.2s ease;
        }

        .feature-item:hover {
          transform: translateX(5px);
        }

        .check-icon {
          color: white;
          flex-shrink: 0;
        }

        .feature-text {
          color: rgba(255, 255, 255, 0.9);
          font-size: 14px;
          line-height: 1.5;
        }

        .cta-button {
          width: 100%;
          padding: 15px 30px;
          background: rgba(255, 255, 255, 0.15);
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 10px;
          color: white;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .cta-button:hover {
          background: rgba(255, 255, 255, 0.25);
          border-color: rgba(255, 255, 255, 0.5);
          transform: translateY(-2px);
        }

        /* FAQ Section */
        .faq-section {
          background: linear-gradient(135deg, #155271 0%, #1a6b8a 100%);
          padding: 60px 40px;
          border-radius: 20px;
          margin-top: 60px;
        }

        .faq-section .section-title {
          color: white;
        }

        .faq-section .title-divider {
          background: linear-gradient(90deg, white, rgba(255,255,255,0.5));
        }

        .faq-container {
          max-width: 900px;
          margin: 0 auto;
          display: grid;
          gap: 20px;
        }

        .faq-item {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 15px;
          padding: 25px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
          animation: slideUp 0.6s ease-out forwards;
          opacity: 0;
          transform: translateY(20px);
        }

        .faq-item:hover {
          background: rgba(255, 255, 255, 0.15);
          transform: translateY(-3px);
        }

        .faq-question h3 {
          color: white;
          font-size: 1.1rem;
          font-weight: 600;
          margin: 0 0 15px 0;
          line-height: 1.4;
        }

        .faq-answer p {
          color: rgba(255, 255, 255, 0.9);
          font-size: 14px;
          line-height: 1.6;
          margin: 0;
        }

        /* Animations */
        @keyframes slideUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .packages-grid {
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 30px;
          }
        }

        @media (max-width: 768px) {
          .performance-marketing-container {
            padding: 40px 15px;
          }

          .packages-grid {
            grid-template-columns: 1fr;
            gap: 30px;
            padding: 0 10px;
          }

          .package-card {
            padding: 25px 20px;
            min-height: 450px;
          }

          .section {
            margin-bottom: 60px;
          }

          .faq-section {
            padding: 40px 20px;
            margin-top: 40px;
          }
          
          .faq-item {
            padding: 20px;
          }
        }

        @media (max-width: 480px) {
          .performance-marketing-container {
            padding: 30px 10px;
          }

          .package-card {
            padding: 20px 15px;
            min-height: 400px;
          }

          .icon-container {
            width: 60px;
            height: 60px;
          }

          .package-title {
            font-size: 1.1rem;
          }

          .package-price {
            font-size: 1.5rem;
          }

          .feature-text {
            font-size: 13px;
          }
        }
      `}</style>    </div>
  )
}

export default PerformanceMarketing