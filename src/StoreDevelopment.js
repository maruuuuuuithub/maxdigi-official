"use client"

import { CheckCircle} from "lucide-react"

const PerformanceMarketing = () => {
  // Define the common form link for all "Get Started" buttons
  // UPDATED LINK AS REQUESTED
  const formLink = "https://forms.gle/oMroGqeR8j7KG1oa9"; 

  const pakistanPlans = [
    {
      title: "BASIC PLAN",
      price: "9000 PKR Only",
      features: [
        "Drop shipping Shopify Store",
        "Domain (.shop & .store)",
        "Premium Theme",
        "7-10 winning products",
        "2-3 time customization",
        "Customer Support 6 Months",
        "Guaranteed sales",
        "Product sourcing",
        "Supplier Integrations",
      ],
    },
    {
      title: "GOLD PLAN",
      price: "16000 PKR Only",
      features: [
        "Drop shipping Shopify Store",
        "Domain (.shop & .store)",
        "Premium Theme",
        "10-12 winning products",
        "5-7 time customization",
        "Customer Support life time",
        "Guaranteed sales",
        "Marketing Guidance",
        "Video Tutorial",
        "Product sourcing",
        "Supplier Integrations",
      ],
    },
    {
      title: "DAIMOND PLAN",
      price: "24000 PKR Only",
      features: [
        "Drop shipping Shopify Store",
        "Domain (.com)",
        "Premium Theme",
        "18-20 winning products",
        "Unlimited time customization",
        "Customer Support life time",
        "Guaranteed sales",
        "Marketing Guidance",
        "Video Tutorial",
        "Product sourcing",
        "Order Management",
        "Weekly class for guidance",
        "Supplier Integrations",
      ],
      includesFacebookAds: true,
    },
  ];

  const uaePlans = [
    {
      title: "BASIC PLAN",
      price: "16000 PKR Only",
      features: [
        "Drop shipping Shopify Store",
        "Domain (.shop & .store)",
        "Premium Theme",
        "7-10 winning products",
        "2-3 time customization",
        "Customer Support 6 Months",
        "Guaranteed sales",
        "Product sourcing",
        "Supplier Integrations",
      ],
    },
    {
      title: "GOLD PLAN",
      price: "21000 PKR Only",
      features: [
        "Drop shipping Shopify Store",
        "Domain (.shop & .store)",
        "Premium Theme",
        "10-12 winning products",
        "5-7 time customization",
        "Customer Support life time",
        "Guaranteed sales",
        "Marketing Guidance",
        "Video Tutorial",
        "Product sourcing",
        "Supplier Integrations",
      ],
    },
    {
      title: "DAIMOND PLAN",
      price: "32000 PKR Only",
      features: [
        "Professional Shopify Store",
        "Domain (.com)",
        "Premium Theme",
        "18-20 winning products",
        "Unlimited time customization",
        "Customer Support life time",
        "Guaranteed sales",
        "Marketing Guidance",
        "Video Tutorial",
        "Product sourcing",
        "Weekly class for guidance",
        "Supplier Integrations",
      ],
      includesFacebookAds: true,
    },
  ];

  const PackageCard = ({ pkg, index }) => {
    return (
      <div
        className="package-card"
        style={{ animationDelay: `${index * 150}ms` }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-10px)"
          e.currentTarget.style.boxShadow = "0 20px 40px rgba(21, 82, 113, 0.3)" // Original shadow color
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)"
          e.currentTarget.style.boxShadow = "0 10px 30px rgba(21, 82, 113, 0.15)" // Original shadow color
        }}
      >
        <div className="card-header">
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

          {pkg.includesFacebookAds && (
            <div className="facebook-ads-account">
              <span className="plus-icon">+</span> FACEBOOK ADS ACCOUNT
            </div>
          )}

          <button
            className="cta-button"
            onClick={() => window.open(formLink, '_blank')}
          >
            Get Started
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="performance-marketing-container">
      {/* Simplified Global Header */}
      <div className="main-header-section">
        <h1 className="main-title">PROFESIONAL SHOPIFY STORE</h1>
      </div>

      {/* Pakistan Stores Section */}
      <section className="section">
        <div className="section-header">
          {/* Subtitle with underline */}
          <h2 className="section-subtitle underline-text">PRICE PLANS FOR PAKISTAN STORES</h2>
        </div>
        <div className="packages-grid">
          {pakistanPlans.map((pkg, index) => (
            <PackageCard key={`pak-${index}`} pkg={pkg} index={index} />
          ))}
        </div>
      </section>

      {/* UAE Stores Section */}
      <section className="section">
        <div className="section-header">
          {/* Subtitle with underline */}
          <h2 className="section-subtitle underline-text">INTERNATIONAL PRICE PLANS FOR UAE STORES</h2>
        </div>
        <div className="packages-grid">
          {uaePlans.map((pkg, index) => (
            <PackageCard key={`uae-${index}`} pkg={pkg} index={index} />
          ))}
        </div>
      </section>

      <style jsx>{`
        .performance-marketing-container {
          min-height: 100vh;
          /* Original background gradient */
          background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
          padding-bottom: 60px;
          font-family: 'Arial', sans-serif;
          color: #333;
        }

        .main-header-section {
          background: white; /* Header background as per image, which is white */
          padding: 20px 20px;
          margin-bottom: 50px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
          text-align: center; /* Center the title */
        }

        .main-title {
          font-size: clamp(2.5rem, 5vw, 3.5rem);
          font-weight: bold;
          color: #155271; /* Original main title color */
          margin: 0; /* Remove default margins */
        }

        .section {
          margin-bottom: 80px;
        }

        .section-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .section-subtitle {
          font-size: clamp(1.8rem, 4vw, 2.5rem);
          font-weight: 700;
          color: #155271; /* Original section title color */
          margin-bottom: 20px;
          letter-spacing: 0.5px;
          display: inline-block; /* To allow underline to fit content */
          padding-bottom: 5px;
        }
        
        .underline-text {
            text-decoration: underline; /* Added underline as requested */
        }

        .packages-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .package-card {
          /* Original background gradient for cards */
          background: linear-gradient(135deg, #155271 0%, #1a6b8a 100%);
          border-radius: 20px;
          padding: 30px;
          min-height: 480px;
          display: flex;
          flex-direction: column;
          transition: all 0.4s ease; /* Original transition */
          cursor: pointer;
          animation: slideUp 0.6s ease-out forwards;
          opacity: 0;
          transform: translateY(30px);
          box-shadow: 0 10px 30px rgba(21, 82, 113, 0.15); /* Original shadow */
          color: #fff; /* Text on cards remains white as per original code */
        }

        .card-header {
          text-align: center;
          margin-bottom: 30px;
        }

        .package-title {
          font-size: 1.3rem;
          font-weight: bold;
          color: white; /* Original color */
          margin-bottom: 15px;
          letter-spacing: 1px;
        }

        .package-price {
          font-size: 1.8rem;
          font-weight: 900;
          color: white; /* Original color */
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
          transition: transform 0.2s ease; /* Original transition */
        }

        .feature-item:hover {
          transform: translateX(5px); /* Original transform */
        }

        .check-icon {
          color: white; /* Original color */
          flex-shrink: 0;
        }

        .feature-text {
          color: rgba(255, 255, 255, 0.9); /* Original color */
          font-size: 14px;
          line-height: 1.5;
        }

        .facebook-ads-account {
          /* Color from image for this specific element */
          background-color: #4CAF50;
          color: white;
          padding: 10px;
          border-radius: 5px;
          text-align: center;
          font-weight: bold;
          margin-top: 15px;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
        }

        .plus-icon {
          font-size: 1.2em;
          font-weight: 900;
        }

        .cta-button {
          width: 100%;
          padding: 15px 30px;
          /* Original button colors and styles */
          background: rgba(255, 255, 255, 0.15);
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 10px;
          color: white;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease; /* Original transition */
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-top: auto;
        }

        .cta-button:hover {
          /* Original button hover colors and styles */
          background: rgba(255, 255, 255, 0.25);
          border-color: rgba(255, 255, 255, 0.5);
          transform: translateY(-2px); /* Original transform */
        }

        /* Animations (kept from original code) */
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
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 25px;
          }
          .main-title {
            font-size: clamp(2rem, 4vw, 3rem);
          }
        }

        @media (max-width: 768px) {
          .performance-marketing-container {
            padding-bottom: 40px;
          }
          .main-header-section {
            padding: 15px 10px;
            margin-bottom: 40px;
          }
          .main-title {
            font-size: clamp(1.8rem, 5vw, 2.5rem);
          }
          .packages-grid {
            grid-template-columns: 1fr;
            gap: 25px;
            padding: 0 10px;
          }
          .package-card {
            padding: 25px 20px;
            min-height: auto;
          }
          .section {
            margin-bottom: 60px;
          }
          .section-subtitle {
            font-size: clamp(1.5rem, 3.5vw, 2.2rem);
          }
        }

        @media (max-width: 480px) {
          .performance-marketing-container {
            padding-bottom: 30px;
          }
          .main-header-section {
            padding: 15px 10px;
          }
          .main-title {
            font-size: clamp(1.8rem, 5vw, 2.5rem);
          }
          .package-card {
            padding: 20px 15px;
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
          .cta-button {
            padding: 10px 20px;
            font-size: 14px;
          }
        }
      `}</style>
    </div>
  );
};

export default PerformanceMarketing;