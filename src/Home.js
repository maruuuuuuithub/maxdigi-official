"use client"

import { useEffect, useState } from "react"

import {
  FaCode,
  FaRobot,
  FaChartLine,
  FaTiktok,
  FaStar,
  FaQuoteLeft,
  FaUsers,
  FaProjectDiagram,
  FaAward,
  FaPhone,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaChevronLeft,
  FaChevronRight,
  FaRocket,
  FaChartBar,
  FaTrophy,
} from "react-icons/fa"

const Home = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [currentReview, setCurrentReview] = useState(0)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  // Auto-slide carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % Math.ceil(reviews.length / 3))
    }, 5000)
    return () => clearInterval(interval)
  },)

  // Rearranged services - 2 on top, 2 on bottom
  const services = [
    {
      icon: <FaCode size={40} />,
      title: "Web Development",
      description:
        "Custom e-commerce solutions built with cutting-edge technologies for optimal performance and user experience.",
      row: 1,
    },
    {
      icon: <FaChartLine size={40} />,
      title: "Performance Marketing",
      description: "Data-driven marketing strategies to boost your ROI and achieve sustainable growth.",
      row: 1,
    },
    {
      icon: <FaRobot size={40} />,
      title: "Private Label Automation",
      description:
        "Streamline your private label business with our automated solutions for inventory, ordering, and fulfillment.",
      row: 2,
    },
    {
      icon: <FaTiktok size={40} />,
      title: "TikTok Agency Ad Account",
      description: "Professional TikTok advertising management to reach and engage your target audience effectively.",
      row: 2,
    },
  ]

  const reviews = [
    {
      name: "Sarah Johnson",
      company: "TechStart Solutions",
      role: "CEO",
      review:
        "Maxdigi transformed our e-commerce platform completely. Their web development team delivered beyond our expectations with a modern, fast, and user-friendly website that increased our conversion rates by 150%.",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60&text=SJ&bg=ff6b6b&color=white",
    },
    {
      name: "Michael Chen",
      company: "Global Retail Inc",
      role: "Marketing Director",
      review:
        "The performance marketing strategies implemented by Maxdigi resulted in a 300% increase in our ROI. Their data-driven approach and attention to detail is exceptional. Highly recommended!",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60&text=MC&bg=4ecdc4&color=white",
    },
    {
      name: "Emily Rodriguez",
      company: "Fashion Forward",
      role: "Founder",
      review:
        "Their private label automation system saved us countless hours and significantly reduced operational costs. The team is professional, responsive, and truly understands e-commerce challenges.",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60&text=ER&bg=45b7d1&color=white",
    },
    {
      name: "David Thompson",
      company: "Urban Lifestyle",
      role: "Brand Manager",
      review:
        "Maxdigi's TikTok advertising expertise helped us reach millions of potential customers. Our brand awareness increased by 400% and sales skyrocketed. Outstanding results!",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60&text=DT&bg=f39c12&color=white",
    },
    {
      name: "Lisa Wang",
      company: "Beauty Essentials",
      role: "Co-Founder",
      review:
        "Working with Maxdigi was a game-changer for our business. Their comprehensive approach to e-commerce solutions helped us scale from startup to 7-figure revenue in just 18 months.",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60&text=LW&bg=e74c3c&color=white",
    },
    {
      name: "James Miller",
      company: "Sports Gear Pro",
      role: "Operations Manager",
      review:
        "The automation solutions provided by Maxdigi streamlined our entire supply chain. We now process 10x more orders with the same team size. Incredible efficiency gains!",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60&text=JM&bg=9b59b6&color=white",
    },
    {
      name: "Amanda Foster",
      company: "Home Decor Hub",
      role: "Marketing Lead",
      review:
        "Maxdigi's performance marketing team delivered exceptional results. Our customer acquisition cost decreased by 60% while our lifetime value increased by 200%. True professionals!",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60&text=AF&bg=1abc9c&color=white",
    },
    {
      name: "Robert Kim",
      company: "Tech Gadgets Plus",
      role: "CEO",
      review:
        "The web development team at Maxdigi created a stunning, high-performance website that perfectly represents our brand. The site loads lightning-fast and converts visitors into customers.",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60&text=RK&bg=34495e&color=white",
    },
    {
      name: "Jennifer Adams",
      company: "Wellness World",
      role: "Digital Marketing Manager",
      review:
        "Maxdigi's TikTok advertising campaigns generated over 50 million views for our products. The creative strategies and targeting precision are unmatched in the industry.",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60&text=JA&bg=e67e22&color=white",
    },
    {
      name: "Alex Parker",
      company: "Eco Products Co",
      role: "Founder & CEO",
      review:
        "From strategy to execution, Maxdigi delivered excellence at every step. Their 360° approach to e-commerce solutions helped us achieve sustainable growth and market leadership.",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60&text=AP&bg=27ae60&color=white",
    },
    {
      name: "Alex Parker",
      company: "Eco Products Co",
      role: "Founder & CEO",
      review:
        "From strategy to execution, Maxdigi delivered excellence at every step. Their 360° approach to e-commerce solutions helped us achieve sustainable growth and market leadership.",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60&text=AP&bg=27ae60&color=white",
    },
    {
      name: "Alex Parker",
      company: "Eco Products Co",
      role: "Founder & CEO",
      review:
        "From strategy to execution, Maxdigi delivered excellence at every step. Their 360° approach to e-commerce solutions helped us achieve sustainable growth and market leadership.",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60&text=AP&bg=27ae60&color=white",
    },
    {
      name: "Alex Parker",
      company: "Eco Products Co",
      role: "Founder & CEO",
      review:
        "From strategy to execution, Maxdigi delivered excellence at every step. Their 360° approach to e-commerce solutions helped us achieve sustainable growth and market leadership.",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60&text=AP&bg=27ae60&color=white",
    },
    {
      name: "Alex Parker",
      company: "Eco Products Co",
      role: "Founder & CEO",
      review:
        "From strategy to execution, Maxdigi delivered excellence at every step. Their 360° approach to e-commerce solutions helped us achieve sustainable growth and market leadership.",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60&text=AP&bg=27ae60&color=white",
    },
    {
      name: "Alex Parker",
      company: "Eco Products Co",
      role: "Founder & CEO",
      review:
        "From strategy to execution, Maxdigi delivered excellence at every step. Their 360° approach to e-commerce solutions helped us achieve sustainable growth and market leadership.",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60&text=AP&bg=27ae60&color=white",
    },
  ]

  const stats = [
    { number: "500+", label: "Projects Completed", icon: <FaRocket /> },
    { number: "98%", label: "Client Satisfaction", icon: <FaTrophy /> },
    { number: "250+", label: "Happy Clients", icon: <FaUsers /> },
    { number: "24/7", label: "Support Available", icon: <FaChartBar /> },
  ]

  const StarRating = ({ rating }) => {
    return (
      <div style={{ display: "flex", gap: "4px" }}>
        {[...Array(5)].map((_, i) => (
          <FaStar
            key={i}
            style={{
              color: i < rating ? "#fbbf24" : "#666",
              fontSize: "14px",
            }}
          />
        ))}
      </div>
    )
  }

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % Math.ceil(reviews.length / 3))
  }

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + Math.ceil(reviews.length / 3)) % Math.ceil(reviews.length / 3))
  }

  // Inline Styles
  const styles = {
    homeContainer: {
      backgroundColor: "#155271",
      color: "white",
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif",
    },
    heroSection: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "80px 20px",
    },
    heroContent: {
      display: "flex",
      alignItems: "center",
      gap: "3rem",
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? "translateY(0)" : "translateY(20px)",
      transition: "all 0.8s ease-out",
      flexDirection: window.innerWidth <= 768 ? "column" : "row",
    },
    heroText: {
      flex: 1,
      textAlign: window.innerWidth <= 768 ? "center" : "left",
    },
    heroBadge: {
      color: "#fbbf24",
      marginBottom: "1rem",
      fontSize: "1.1rem",
      fontWeight: "600",
      background: "rgba(251, 191, 36, 0.1)",
      padding: "8px 16px",
      borderRadius: "25px",
      display: "inline-block",
      border: "1px solid rgba(251, 191, 36, 0.3)",
    },
    heroTitle: {
      fontSize: window.innerWidth <= 768 ? "2.5rem" : "4rem",
      marginBottom: "1.5rem",
      fontWeight: "bold",
      lineHeight: "1.2",
      background: "linear-gradient(135deg, #fbbf24, #808080)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
    },
    heroDescription: {
      fontSize: "1.3rem",
      lineHeight: "1.6",
      marginBottom: "2.5rem",
      color: "#ccc",
      maxWidth: "600px",
    },
    heroButtons: {
      display: "flex",
      gap: "1rem",
      justifyContent: window.innerWidth <= 768 ? "center" : "flex-start",
      flexWrap: "wrap",
    },
    btn: {
      padding: "14px 28px",
      border: "none",
      borderRadius: "10px",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.3s ease",
      display: "flex",
      alignItems: "center",
      gap: "10px",
      fontSize: "1rem",
      textDecoration: "none",
      boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
    },
    btnOrange: {
      backgroundColor: "#808080",
      color: "white",
    },
    btnGreen: {
      backgroundColor: "#fbbf24",
      color: "#155271",
    },
    heroImage: {
      flex: 1,
      display: "flex",
      justifyContent: "center",
      position: "relative",
    },
    heroImg: {
      maxWidth: "100%",
      height: "auto",
      borderRadius: "20px",
      boxShadow: "0 25px 50px rgba(0, 0, 0, 0.4)",
      animation: "float 3s ease-in-out infinite",
      border: "3px solid rgba(251, 191, 36, 0.3)",
    },
    statsSection: {
      background: "linear-gradient(135deg, #808080 0%, #155271 50%, #1a5f7a 100%)",
      padding: "5rem 0",
      position: "relative",
      overflow: "hidden",
    },
    statsContainer: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "0 20px",
      position: "relative",
      zIndex: 2,
    },
    statsGrid: {
      display: "grid",
      gridTemplateColumns: window.innerWidth <= 768 ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
      gap: "2rem",
    },
    statItem: {
      textAlign: "center",
      background: "rgba(255, 255, 255, 0.05)",
      padding: "2rem 1rem",
      borderRadius: "15px",
      backdropFilter: "blur(10px)",
      border: "1px solid rgba(251, 191, 36, 0.1)",
      transition: "all 0.3s ease",
    },
    statIcon: {
      color: "#fbbf24",
      fontSize: "2rem",
      marginBottom: "1rem",
    },
    statNumber: {
      fontSize: "2.5rem",
      fontWeight: "bold",
      color: "#fbbf24",
      marginBottom: "0.5rem",
    },
    statLabel: {
      color: "#ccc",
      fontSize: "1rem",
      fontWeight: "500",
    },
    servicesSection: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "80px 20px",
    },
    servicesContent: {
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? "translateY(0)" : "translateY(20px)",
      transition: "all 0.8s ease-out 0.2s",
    },
    sectionTitle: {
      fontSize: window.innerWidth <= 768 ? "2.5rem" : "3rem",
      textAlign: "center",
      marginBottom: "1rem",
      fontWeight: "bold",
    },
    highlight: {
      color: "#fbbf24",
    },
    sectionDescription: {
      color: "#ccc",
      textAlign: "center",
      marginBottom: "4rem",
      fontSize: "1.2rem",
      maxWidth: "800px",
      marginLeft: "auto",
      marginRight: "auto",
      lineHeight: "1.6",
    },
    servicesContainer: {
      display: "flex",
      flexDirection: "column",
      gap: "3rem",
    },
    servicesRow: {
      display: "grid",
      gridTemplateColumns: window.innerWidth <= 768 ? "1fr" : "repeat(2, 1fr)",
      gap: "2rem",
      justifyContent: "center",
    },
    serviceCard: {
      background: "rgba(255, 255, 255, 0.05)",
      backdropFilter: "blur(10px)",
      borderRadius: "20px",
      padding: "2.5rem",
      textAlign: "center",
      transition: "all 0.3s ease",
      position: "relative",
      overflow: "hidden",
      cursor: "pointer",
      border: "1px solid rgba(251, 191, 36, 0.1)",
    },
    serviceIcon: {
      color: "#fbbf24",
      marginBottom: "1.5rem",
      display: "flex",
      justifyContent: "center",
      transition: "transform 0.3s ease",
    },
    serviceTitle: {
      fontSize: "1.6rem",
      fontWeight: "bold",
      marginBottom: "1rem",
      color: "white",
    },
    serviceDescription: {
      color: "#ccc",
      lineHeight: "1.6",
      fontSize: "1rem",
    },
    reviewsSection: {
      background:
        "linear-gradient(180deg, rgba(128, 128, 128, 0.8) 0%, rgba(21, 82, 113, 0.6) 50%, rgba(26, 95, 122, 0.8) 100%)",
      padding: "80px 0",
      position: "relative",
    },
    reviewsContainer: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "0 20px",
    },
    reviewsHeader: {
      textAlign: "center",
      marginBottom: "4rem",
    },
    carouselContainer: {
      position: "relative",
      display: "flex",
      alignItems: "center",
      gap: "2rem",
    },
    carouselBtn: {
      background: "rgba(251, 191, 36, 0.2)",
      border: "2px solid #fbbf24",
      color: "#fbbf24",
      width: "55px",
      height: "55px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition: "all 0.3s ease",
      fontSize: "1.3rem",
      zIndex: 10,
      boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
    },
    carouselWrapper: {
      flex: 1,
      overflow: "hidden",
      borderRadius: "15px",
    },
    carouselTrack: {
      display: "flex",
      transition: "transform 0.5s ease-in-out",
      transform: `translateX(-${currentReview * 100}%)`,
    },
    carouselSlide: {
      minWidth: "100%",
      display: "grid",
      gridTemplateColumns:
        window.innerWidth <= 768 ? "1fr" : window.innerWidth <= 1024 ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
      gap: "2rem",
      padding: "0 1rem",
    },
    reviewCard: {
      background: "rgba(255, 255, 255, 0.08)",
      backdropFilter: "blur(15px)",
      borderRadius: "20px",
      padding: "2.5rem",
      transition: "all 0.3s ease",
      position: "relative",
      border: "1px solid rgba(251, 191, 36, 0.15)",
      boxShadow: "0 8px 25px rgba(0, 0, 0, 0.2)",
    },
    quoteIcon: {
      position: "absolute",
      top: "1.5rem",
      right: "1.5rem",
      color: "rgba(251, 191, 36, 0.3)",
      fontSize: "1.8rem",
    },
    reviewHeader: {
      display: "flex",
      alignItems: "center",
      marginBottom: "1.5rem",
    },
    reviewAvatar: {
      width: "60px",
      height: "60px",
      borderRadius: "50%",
      marginRight: "1rem",
      border: "3px solid rgba(251, 191, 36, 0.4)",
      boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
    },
    reviewInfo: {
      flex: 1,
    },
    reviewName: {
      fontWeight: "bold",
      color: "white",
      marginBottom: "0.25rem",
      fontSize: "1.1rem",
    },
    reviewRole: {
      color: "#fbbf24",
      fontSize: "0.95rem",
      marginBottom: "0.25rem",
      fontWeight: "500",
    },
    reviewCompany: {
      color: "#ccc",
      fontSize: "0.85rem",
    },
    reviewRating: {
      marginBottom: "1.5rem",
    },
    reviewText: {
      color: "#ddd",
      lineHeight: "1.7",
      fontSize: "0.95rem",
      fontStyle: "italic",
    },
    carouselDots: {
      display: "flex",
      justifyContent: "center",
      gap: "0.8rem",
      marginTop: "3rem",
    },
    carouselDot: {
      width: "14px",
      height: "14px",
      borderRadius: "50%",
      border: "none",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    aboutSection: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "80px 20px",
    },
    aboutContent: {
      display: "grid",
      gridTemplateColumns: window.innerWidth <= 1024 ? "1fr" : "1fr 1fr",
      gap: "4rem",
      alignItems: "center",
    },
    aboutDescription: {
      color: "#ccc",
      fontSize: "1.2rem",
      marginBottom: "2.5rem",
      lineHeight: "1.7",
    },
    aboutFeatures: {
      display: "flex",
      flexDirection: "column",
      gap: "1.5rem",
    },
    featureItem: {
      display: "flex",
      alignItems: "center",
      gap: "1.5rem",
      background: "rgba(255, 255, 255, 0.05)",
      padding: "1.5rem",
      borderRadius: "15px",
      transition: "all 0.3s ease",
    },
    featureIcon: {
      background: "#fbbf24",
      color: "#155271",
      padding: "0.8rem",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "50px",
      height: "50px",
      fontSize: "1.2rem",
    },
    aboutImage: {
      display: "flex",
      justifyContent: "center",
    },
    aboutImg: {
      maxWidth: "100%",
      height: "auto",
      borderRadius: "20px",
      boxShadow: "0 25px 50px rgba(0, 0, 0, 0.3)",
      border: "3px solid rgba(251, 191, 36, 0.2)",
    },
    contactSection: {
      background: "linear-gradient(135deg, #808080 0%, #155271 50%, #1a5f7a 100%)",
      padding: "80px 0",
      position: "relative",
    },
    contactContainer: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "0 20px",
    },
    contactHeader: {
      textAlign: "center",
      marginBottom: "4rem",
    },
    contactGrid: {
      display: "grid",
      gridTemplateColumns: window.innerWidth <= 768 ? "1fr" : "repeat(3, 1fr)",
      gap: "2rem",
      marginBottom: "3rem",
    },
    contactItem: {
      textAlign: "center",
      background: "rgba(255, 255, 255, 0.05)",
      padding: "2.5rem 1.5rem",
      borderRadius: "20px",
      backdropFilter: "blur(10px)",
      border: "1px solid rgba(251, 191, 36, 0.1)",
      transition: "all 0.3s ease",
    },
    contactIcon: {
      background: "#fbbf24",
      color: "#155271",
      width: "70px",
      height: "70px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto 1.5rem",
      fontSize: "1.8rem",
      boxShadow: "0 8px 20px rgba(251, 191, 36, 0.3)",
    },
    contactCta: {
      textAlign: "center",
    },
    btnCta: {
      background: "linear-gradient(135deg, #fbbf24, #f59e0b)",
      color: "#155271",
      padding: "18px 36px",
      fontSize: "1.2rem",
      fontWeight: "bold",
      border: "none",
      borderRadius: "12px",
      cursor: "pointer",
      transition: "all 0.3s ease",
      boxShadow: "0 8px 25px rgba(251, 191, 36, 0.3)",
    },
    footer: {
      background: "rgba(0, 0, 0, 0.7)",
      padding: "4rem 0 2rem",
      backdropFilter: "blur(10px)",
    },
    footerContainer: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "0 20px",
    },
    footerGrid: {
      display: "grid",
      gridTemplateColumns: window.innerWidth <= 768 ? "1fr" : "repeat(4, 1fr)",
      gap: "3rem",
      marginBottom: "3rem",
      textAlign: window.innerWidth <= 768 ? "center" : "left",
    },
    footerTitle: {
      color: "#fbbf24",
      fontSize: "1.8rem",
      marginBottom: "1rem",
      fontWeight: "bold",
    },
    footerDescription: {
      color: "#ccc",
      lineHeight: "1.6",
      fontSize: "1rem",
    },
    footerHeading: {
      fontSize: "1.2rem",
      marginBottom: "1.5rem",
      fontWeight: "600",
      color: "white",
    },
    footerList: {
      listStyle: "none",
      padding: 0,
    },
    footerListItem: {
      color: "#ccc",
      marginBottom: "0.8rem",
      cursor: "pointer",
      transition: "color 0.3s ease",
      fontSize: "0.95rem",
    },
    footerSocial: {
      display: "flex",
      gap: "1rem",
      justifyContent: window.innerWidth <= 768 ? "center" : "flex-start",
    },
    socialBtn: {
      background: "#fbbf24",
      color: "#155271",
      width: "45px",
      height: "45px",
      borderRadius: "50%",
      border: "none",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition: "all 0.3s ease",
      fontSize: "1.1rem",
    },
    footerBottom: {
      borderTop: "1px solid #444",
      paddingTop: "2rem",
      textAlign: "center",
      color: "#ccc",
    },
  }

  return (
    <>
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
          }
          
          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
          }
          
          .hero-img {
            animation: float 4s ease-in-out infinite;
          }
          
          .service-card:hover {
            transform: translateY(-15px) scale(1.02);
            background: rgba(255, 255, 255, 0.12);
            border-color: rgba(251, 191, 36, 0.3);
            box-shadow: 0 15px 35px rgba(251, 191, 36, 0.2);
          }
          
          .service-card:hover .service-icon {
            transform: scale(1.2);
            color: #f59e0b;
          }
          
          .review-card:hover {
            transform: translateY(-8px);
            background: rgba(255, 255, 255, 0.12);
            border-color: rgba(251, 191, 36, 0.4);
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
          }
          
          .carousel-btn:hover {
            background: #fbbf24;
            color: #155271;
            transform: scale(1.15);
            box-shadow: 0 8px 25px rgba(251, 191, 36, 0.4);
          }
          
          .btn:hover {
            transform: scale(1.08);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
          }
          
          .btn-orange:hover {
            background-color: #666666;
          }
          
          .btn-green:hover {
            background-color: #f59e0b;
          }
          
          .btn-cta:hover {
            background: linear-gradient(135deg, #f59e0b, #fbbf24);
            transform: scale(1.08);
            box-shadow: 0 12px 30px rgba(251, 191, 36, 0.4);
          }
          
          .social-btn:hover {
            background: #f59e0b;
            transform: scale(1.15);
          }
          
          .footer-list-item:hover {
            color: #fbbf24;
          }
          
          .stat-item:hover {
            transform: translateY(-5px);
            background: rgba(255, 255, 255, 0.1);
            border-color: rgba(251, 191, 36, 0.3);
          }
          
          .feature-item:hover {
            background: rgba(255, 255, 255, 0.1);
            transform: translateX(10px);
          }
          
          .contact-item:hover {
            transform: translateY(-5px);
            background: rgba(255, 255, 255, 0.1);
            border-color: rgba(251, 191, 36, 0.3);
          }
          
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body {
            overflow-x: hidden;
          }
        `}
      </style>
      <div style={styles.homeContainer}>
        {/* Hero Section */}
        <div style={styles.heroSection}>
          <div style={styles.heroContent}>
            <div style={styles.heroText}>
              <div style={styles.heroBadge}>🚀 #1 E-Commerce Solutions Agency</div>
              <h1 style={styles.heroTitle}>Maxdigi Official</h1>
              <p style={styles.heroDescription}>
                Maxdigi is a 360° E-Commerce solutions agency. We offer Performance Marketing, Product Hunting, Web
                development, TikTok agency ad advertising & many more...
              </p>
              <div style={styles.heroButtons}>
                <button
                  style={{ ...styles.btn, ...styles.btnOrange }}
                  className="btn btn-orange"
                  onMouseOver={(e) => (e.target.style.transform = "scale(1.08)")}
                  onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
                >
                  <FaPhone /> CALL US
                </button>
                <button
                  style={{ ...styles.btn, ...styles.btnGreen }}
                  className="btn btn-green"
                  onMouseOver={(e) => (e.target.style.transform = "scale(1.08)")}
                  onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
                >
                  <FaWhatsapp /> Chat On WhatsApp
                </button>
              </div>
            </div>
            <div style={styles.heroImage}>
              <img src="home.jpeg" alt="E" style={styles.heroImg} className="hero-img" />
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div style={styles.statsSection}>
          <div style={styles.statsContainer}>
            <div style={styles.statsGrid}>
              {stats.map((stat, index) => (
                <div
                  key={index}
                  style={styles.statItem}
                  className="stat-item"
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "translateY(-5px)"
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)"
                    e.currentTarget.style.borderColor = "rgba(251, 191, 36, 0.3)"
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = "translateY(0)"
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)"
                    e.currentTarget.style.borderColor = "rgba(251, 191, 36, 0.1)"
                  }}
                >
                  <div style={styles.statIcon}>{stat.icon}</div>
                  <div style={styles.statNumber}>{stat.number}</div>
                  <div style={styles.statLabel}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Services Section */}
        <div style={styles.servicesSection}>
          <div style={styles.servicesContent}>
            <h2 style={styles.sectionTitle}>
              Our <span style={styles.highlight}>Services</span>
            </h2>
            <p style={styles.sectionDescription}>
              We provide comprehensive e-commerce solutions to help your business thrive in the digital marketplace
            </p>
            <div style={styles.servicesContainer}>
              {/* First Row - 2 Services */}
              <div style={styles.servicesRow}>
                {services
                  .filter((service) => service.row === 1)
                  .map((service, index) => (
                    <div
                      key={index}
                      style={styles.serviceCard}
                      className="service-card"
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = "translateY(-15px) scale(1.02)"
                        e.currentTarget.style.background = "rgba(255, 255, 255, 0.12)"
                        e.currentTarget.style.borderColor = "rgba(251, 191, 36, 0.3)"
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = "translateY(0) scale(1)"
                        e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)"
                        e.currentTarget.style.borderColor = "rgba(251, 191, 36, 0.1)"
                      }}
                    >
                      <div style={styles.serviceIcon} className="service-icon">
                        {service.icon}
                      </div>
                      <h3 style={styles.serviceTitle}>{service.title}</h3>
                      <p style={styles.serviceDescription}>{service.description}</p>
                    </div>
                  ))}
              </div>
              {/* Second Row - 2 Services */}
              <div style={styles.servicesRow}>
                {services
                  .filter((service) => service.row === 2)
                  .map((service, index) => (
                    <div
                      key={index}
                      style={styles.serviceCard}
                      className="service-card"
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = "translateY(-15px) scale(1.02)"
                        e.currentTarget.style.background = "rgba(255, 255, 255, 0.12)"
                        e.currentTarget.style.borderColor = "rgba(251, 191, 36, 0.3)"
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = "translateY(0) scale(1)"
                        e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)"
                        e.currentTarget.style.borderColor = "rgba(251, 191, 36, 0.1)"
                      }}
                    >
                      <div style={styles.serviceIcon} className="service-icon">
                        {service.icon}
                      </div>
                      <h3 style={styles.serviceTitle}>{service.title}</h3>
                      <p style={styles.serviceDescription}>{service.description}</p>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Carousel Section */}
        <div style={styles.reviewsSection}>
          <div style={styles.reviewsContainer}>
            <div style={styles.reviewsHeader}>
              <h2 style={styles.sectionTitle}>
                What Our <span style={styles.highlight}>Clients Say</span>
              </h2>
              <p style={styles.sectionDescription}>
                Don't just take our word for it. Here's what our satisfied clients have to say about our services.
              </p>
            </div>
            <div style={styles.carouselContainer}>
              <button
                style={styles.carouselBtn}
                className="carousel-btn"
                onClick={prevReview}
                onMouseOver={(e) => {
                  e.target.style.background = "#fbbf24"
                  e.target.style.color = "#155271"
                  e.target.style.transform = "scale(1.15)"
                }}
                onMouseOut={(e) => {
                  e.target.style.background = "rgba(251, 191, 36, 0.2)"
                  e.target.style.color = "#fbbf24"
                  e.target.style.transform = "scale(1)"
                }}
              >
                <FaChevronLeft />
              </button>
              <div style={styles.carouselWrapper}>
                <div style={styles.carouselTrack}>
                  {Array.from({ length: Math.ceil(reviews.length / 3) }).map((_, slideIndex) => (
                    <div key={slideIndex} style={styles.carouselSlide}>
                      {reviews.slice(slideIndex * 3, slideIndex * 3 + 3).map((review, index) => (
                        <div
                          key={index}
                          style={styles.reviewCard}
                          className="review-card"
                          onMouseOver={(e) => {
                            e.currentTarget.style.transform = "translateY(-8px)"
                            e.currentTarget.style.background = "rgba(255, 255, 255, 0.12)"
                            e.currentTarget.style.borderColor = "rgba(251, 191, 36, 0.4)"
                          }}
                          onMouseOut={(e) => {
                            e.currentTarget.style.transform = "translateY(0)"
                            e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)"
                            e.currentTarget.style.borderColor = "rgba(251, 191, 36, 0.15)"
                          }}
                        >
                          <div style={styles.quoteIcon}>
                            <FaQuoteLeft />
                          </div>
                          <div style={styles.reviewHeader}>
                            <img
                              src={review.avatar || "/placeholder.svg"}
                              alt={review.name}
                              style={styles.reviewAvatar}
                            />
                            <div style={styles.reviewInfo}>
                              <h4 style={styles.reviewName}>{review.name}</h4>
                              <p style={styles.reviewRole}>{review.role}</p>
                              <p style={styles.reviewCompany}>{review.company}</p>
                            </div>
                          </div>
                          <div style={styles.reviewRating}>
                            <StarRating rating={review.rating} />
                          </div>
                          <p style={styles.reviewText}>"{review.review}"</p>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <button
                style={styles.carouselBtn}
                className="carousel-btn"
                onClick={nextReview}
                onMouseOver={(e) => {
                  e.target.style.background = "#fbbf24"
                  e.target.style.color = "#155271"
                  e.target.style.transform = "scale(1.15)"
                }}
                onMouseOut={(e) => {
                  e.target.style.background = "rgba(251, 191, 36, 0.2)"
                  e.target.style.color = "#fbbf24"
                  e.target.style.transform = "scale(1)"
                }}
              >
                <FaChevronRight />
              </button>
            </div>
            <div style={styles.carouselDots}>
              {Array.from({ length: Math.ceil(reviews.length / 3) }).map((_, index) => (
                <button
                  key={index}
                  style={{
                    ...styles.carouselDot,
                    background: index === currentReview ? "#fbbf24" : "rgba(251, 191, 36, 0.3)",
                    transform: index === currentReview ? "scale(1.3)" : "scale(1)",
                  }}
                  onClick={() => setCurrentReview(index)}
                  onMouseOver={(e) => (e.target.style.background = "#fbbf24")}
                  onMouseOut={(e) =>
                    (e.target.style.background = index === currentReview ? "#fbbf24" : "rgba(251, 191, 36, 0.3)")
                  }
                />
              ))}
            </div>
          </div>
        </div>

        {/* About Section */}
        <div style={styles.aboutSection}>
          <div style={styles.aboutContent}>
            <div>
              <h2 style={styles.sectionTitle}>
                Why Choose <span style={styles.highlight}>Maxdigi?</span>
              </h2>
              <p style={styles.aboutDescription}>
                With years of experience in the e-commerce industry, we understand what it takes to build successful
                online businesses. Our team of experts combines creativity with data-driven strategies to deliver
                exceptional results.
              </p>
              <div style={styles.aboutFeatures}>
                <div
                  style={styles.featureItem}
                  className="feature-item"
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)"
                    e.currentTarget.style.transform = "translateX(10px)"
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)"
                    e.currentTarget.style.transform = "translateX(0)"
                  }}
                >
                  <div style={styles.featureIcon}>
                    <FaAward />
                  </div>
                  <span>Award-winning team of experts</span>
                </div>
                <div
                  style={styles.featureItem}
                  className="feature-item"
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)"
                    e.currentTarget.style.transform = "translateX(10px)"
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)"
                    e.currentTarget.style.transform = "translateX(0)"
                  }}
                >
                  <div style={styles.featureIcon}>
                    <FaUsers />
                  </div>
                  <span>500+ successful projects delivered</span>
                </div>
                <div
                  style={styles.featureItem}
                  className="feature-item"
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)"
                    e.currentTarget.style.transform = "translateX(10px)"
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)"
                    e.currentTarget.style.transform = "translateX(0)"
                  }}
                >
                  <div style={styles.featureIcon}>
                    <FaProjectDiagram />
                  </div>
                  <span>End-to-end e-commerce solutions</span>
                </div>
              </div>
            </div>
            <div style={styles.aboutImage}>
              <img src="com.jpeg" alt="Professional team working on e-commerce solutions" style={styles.aboutImg} />
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div style={styles.contactSection}>
          <div style={styles.contactContainer}>
            <div style={styles.contactHeader}>
              <h2 style={styles.sectionTitle}>
                Ready to <span style={styles.highlight}>Get Started?</span>
              </h2>
              <p style={styles.sectionDescription}>
                Let's discuss how we can help transform your e-commerce business and achieve your goals.
              </p>
            </div>
            <div style={styles.contactGrid}>
              <div
                style={styles.contactItem}
                className="contact-item"
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)"
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)"
                  e.currentTarget.style.borderColor = "rgba(251, 191, 36, 0.3)"
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "translateY(0)"
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)"
                  e.currentTarget.style.borderColor = "rgba(251, 191, 36, 0.1)"
                }}
              >
                <div style={styles.contactIcon}>
                  <FaPhone />
                </div>
                <h3>Call Us</h3>
                <p>0312 1748347</p>
              </div>
              <div
                style={styles.contactItem}
                className="contact-item"
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)"
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)"
                  e.currentTarget.style.borderColor = "rgba(251, 191, 36, 0.3)"
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "translateY(0)"
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)"
                  e.currentTarget.style.borderColor = "rgba(251, 191, 36, 0.1)"
                }}
              >
                <div style={styles.contactIcon}>
                  <FaEnvelope />
                </div>
                <h3>Email Us</h3>
                <p>maxdigiofficial@gmail.com</p>
              </div>
              <div
                style={styles.contactItem}
                className="contact-item"
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)"
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)"
                  e.currentTarget.style.borderColor = "rgba(251, 191, 36, 0.3)"
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "translateY(0)"
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)"
                  e.currentTarget.style.borderColor = "rgba(251, 191, 36, 0.1)"
                }}
              >
                <div style={styles.contactIcon}>
                  <FaMapMarkerAlt />
                </div>
                <h3>Visit Us</h3>
                <p>123 Business Ave, Suite 100</p>
              </div>
            </div>
            <div style={styles.contactCta}>
              <button
                style={styles.btnCta}
                className="btn-cta"
                onMouseOver={(e) => {
                  e.target.style.background = "linear-gradient(135deg, #f59e0b, #fbbf24)"
                  e.target.style.transform = "scale(1.08)"
                }}
                onMouseOut={(e) => {
                  e.target.style.background = "linear-gradient(135deg, #fbbf24, #f59e0b)"
                  e.target.style.transform = "scale(1)"
                }}
              >
                Start Your Project Today
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer style={styles.footer}>
          <div style={styles.footerContainer}>
            <div style={styles.footerGrid}>
              <div>
                <h3 style={styles.footerTitle}>Maxdigi Official</h3>
                <p style={styles.footerDescription}>
                  Your trusted partner for comprehensive e-commerce solutions and digital growth.
                </p>
              </div>
              <div>
                <h4 style={styles.footerHeading}>Services</h4>
                <ul style={styles.footerList}>
                  <li
                    style={styles.footerListItem}
                    className="footer-list-item"
                    onMouseOver={(e) => (e.target.style.color = "#fbbf24")}
                    onMouseOut={(e) => (e.target.style.color = "#ccc")}
                  >
                    Web Development
                  </li>
                  <li
                    style={styles.footerListItem}
                    className="footer-list-item"
                    onMouseOver={(e) => (e.target.style.color = "#fbbf24")}
                    onMouseOut={(e) => (e.target.style.color = "#ccc")}
                  >
                    Performance Marketing
                  </li>
                  <li
                    style={styles.footerListItem}
                    className="footer-list-item"
                    onMouseOver={(e) => (e.target.style.color = "#fbbf24")}
                    onMouseOut={(e) => (e.target.style.color = "#ccc")}
                  >
                    Private Label Automation
                  </li>
                  <li
                    style={styles.footerListItem}
                    className="footer-list-item"
                    onMouseOver={(e) => (e.target.style.color = "#fbbf24")}
                    onMouseOut={(e) => (e.target.style.color = "#ccc")}
                  >
                    TikTok Advertising
                  </li>
                </ul>
              </div>
              <div>
                <h4 style={styles.footerHeading}>Company</h4>
                <ul style={styles.footerList}>
                  <li
                    style={styles.footerListItem}
                    className="footer-list-item"
                    onMouseOver={(e) => (e.target.style.color = "#fbbf24")}
                    onMouseOut={(e) => (e.target.style.color = "#ccc")}
                  >
                    About Us
                  </li>
                  <li
                    style={styles.footerListItem}
                    className="footer-list-item"
                    onMouseOver={(e) => (e.target.style.color = "#fbbf24")}
                    onMouseOut={(e) => (e.target.style.color = "#ccc")}
                  >
                    Our Team
                  </li>
                  <li
                    style={styles.footerListItem}
                    className="footer-list-item"
                    onMouseOver={(e) => (e.target.style.color = "#fbbf24")}
                    onMouseOut={(e) => (e.target.style.color = "#ccc")}
                  >
                    Case Studies
                  </li>
                  <li
                    style={styles.footerListItem}
                    className="footer-list-item"
                    onMouseOver={(e) => (e.target.style.color = "#fbbf24")}
                    onMouseOut={(e) => (e.target.style.color = "#ccc")}
                  >
                    Contact
                  </li>
                </ul>
              </div>
              <div>
                <h4 style={styles.footerHeading}>Connect</h4>
                <div style={styles.footerSocial}>
                  <button
                    style={styles.socialBtn}
                    className="social-btn"
                    onMouseOver={(e) => {
                      e.target.style.background = "#f59e0b"
                      e.target.style.transform = "scale(1.15)"
                    }}
                    onMouseOut={(e) => {
                      e.target.style.background = "#fbbf24"
                      e.target.style.transform = "scale(1)"
                    }}
                  >
                    <FaWhatsapp />
                  </button>
                  <button
                    style={styles.socialBtn}
                    className="social-btn"
                    onMouseOver={(e) => {
                      e.target.style.background = "#f59e0b"
                      e.target.style.transform = "scale(1.15)"
                    }}
                    onMouseOut={(e) => {
                      e.target.style.background = "#fbbf24"
                      e.target.style.transform = "scale(1)"
                    }}
                  >
                    <FaPhone />
                  </button>
                  <button
                    style={styles.socialBtn}
                    className="social-btn"
                    onMouseOver={(e) => {
                      e.target.style.background = "#f59e0b"
                      e.target.style.transform = "scale(1.15)"
                    }}
                    onMouseOut={(e) => {
                      e.target.style.background = "#fbbf24"
                      e.target.style.transform = "scale(1)"
                    }}
                  >
                    <FaEnvelope />
                  </button>
                </div>
              </div>
            </div>
            <div style={styles.footerBottom}>
              <p>&copy; 2024 Maxdigi Official. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}

export default Home
