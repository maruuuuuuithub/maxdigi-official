"use client"

import "./App.css"
import Top from "./Top"
import Navbar from "./Navbar"
import About from "./About"
import Service from "./Service"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./Home"
import Mentor from "./Mentor"
import Contact from "./Contact"
import PerformanceMarketing from "./PerformanceMarketing"
import ProductHunting from "./ProductHunting"
import StoreDevelopment from "./StoreDevelopment"
import Automation from "./Automation"
import TikTokAds from "./TikTokAds"
import Ebook from "./Ebook";         // ✅ New Import
import Audit from "./Audit"; // 👈 Import Audit
import { useEffect, useState } from "react"

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [loadingProgress, setLoadingProgress] = useState(0)

  useEffect(() => {
    
    const progressInterval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 2
      })
    }, 36) 

    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1800)

    return () => {
      clearTimeout(timer)
      clearInterval(progressInterval)
    }
  }, [])

  return (
    <BrowserRouter>
      {isLoading ? (
        <div className="magical-loader-wrapper">
          {/* Floating Cartoon Elements */}
          <div className="floating-elements">
            <div className="cartoon-rocket">🚀</div>
            <div className="cartoon-star">⭐</div>
            <div className="cartoon-diamond">💎</div>
            <div className="cartoon-lightning">⚡</div>
            <div className="cartoon-crown">👑</div>
            <div className="cartoon-magic">✨</div>
          </div>

          {/* Main Loading Animation */}
          <div className="loader-container">
            <div className="cartoon-character">
              <div className="character-body">
                <div className="character-face">
                  <div className="eye left-eye"></div>
                  <div className="eye right-eye"></div>
                  <div className="mouth"></div>
                </div>
                <div className="character-arms">
                  <div className="arm left-arm"></div>
                  <div className="arm right-arm"></div>
                </div>
              </div>
            </div>

            <div className="loading-text">
              <span className="letter">M</span>
              <span className="letter">A</span>
              <span className="letter">X</span>
              <span className="letter">D</span>
              <span className="letter">I</span>
              <span className="letter">G</span>
              <span className="letter">I</span>
            </div>

            <div className="progress-container">
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${loadingProgress}%` }}></div>
              </div>
              <div className="progress-text">{loadingProgress}%</div>
            </div>

            <div className="loading-message">Creating Magic for You...</div>
          </div>

          {/* Particle System */}
          <div className="particles">
            {[...Array(20)].map((_, i) => (
              <div key={i} className={`particle particle-${i + 1}`}></div>
            ))}
          </div>

          {/* CSS Styles */}
          <style jsx>{`
            .magical-loader-wrapper {
              position: fixed;
              top: 0;
              left: 0;
              width: 100vw;
              height: 100vh;
              background: linear-gradient(135deg, #155271 0%, #1a6b8a 50%, #808080 100%);
              display: flex;
              justify-content: center;
              align-items: center;
              z-index: 9999;
              overflow: hidden;
            }

            .floating-elements {
              position: absolute;
              width: 100%;
              height: 100%;
              pointer-events: none;
            }

            .floating-elements > div {
              position: absolute;
              font-size: 2rem;
              animation: float 3s ease-in-out infinite;
              filter: drop-shadow(0 0 10px rgba(21, 82, 113, 0.5));
            }

            .cartoon-rocket {
              top: 10%;
              left: 10%;
              animation: float 2s ease-in-out infinite, rotate 4s linear infinite;
            }

            .cartoon-star {
              top: 20%;
              right: 15%;
              animation: float 2.5s ease-in-out infinite, twinkle 1s ease-in-out infinite alternate;
            }

            .cartoon-diamond {
              bottom: 20%;
              left: 20%;
              animation: float 3s ease-in-out infinite, sparkle 2s ease-in-out infinite;
            }

            .cartoon-lightning {
              top: 30%;
              right: 25%;
              animation: float 2.2s ease-in-out infinite, zap 0.5s ease-in-out infinite alternate;
            }

            .cartoon-crown {
              bottom: 30%;
              right: 20%;
              animation: float 2.8s ease-in-out infinite, royal 3s ease-in-out infinite;
            }

            .cartoon-magic {
              top: 50%;
              left: 5%;
              animation: float 2.3s ease-in-out infinite, magic 1.5s ease-in-out infinite;
            }

            .loader-container {
              text-align: center;
              z-index: 10;
            }

            .cartoon-character {
              margin-bottom: 30px;
              animation: bounce 1s ease-in-out infinite alternate;
            }

            .character-body {
              width: 80px;
              height: 80px;
              background: linear-gradient(135deg, #155271 0%, #1a6b8a 100%);
              border-radius: 50%;
              position: relative;
              margin: 0 auto;
              box-shadow: 0 10px 30px rgba(21, 82, 113, 0.4), 
                          0 0 20px rgba(128, 128, 128, 0.3);
              border: 3px solid rgba(128, 128, 128, 0.5);
            }

            .character-face {
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
            }

            .eye {
              width: 8px;
              height: 8px;
              background: white;
              border-radius: 50%;
              position: absolute;
              animation: blink 3s ease-in-out infinite;
              box-shadow: 0 0 5px rgba(128, 128, 128, 0.5);
            }

            .left-eye {
              left: -12px;
              top: -5px;
            }

            .right-eye {
              right: -12px;
              top: -5px;
            }

            .mouth {
              width: 12px;
              height: 6px;
              border: 2px solid white;
              border-top: none;
              border-radius: 0 0 12px 12px;
              position: absolute;
              left: -6px;
              top: 5px;
              animation: smile 2s ease-in-out infinite alternate;
              box-shadow: 0 2px 4px rgba(128, 128, 128, 0.3);
            }

            .character-arms {
              position: absolute;
              top: 50%;
              width: 100%;
            }

            .arm {
              width: 20px;
              height: 4px;
              background: linear-gradient(90deg, #155271, #808080);
              border-radius: 2px;
              position: absolute;
              top: -2px;
              box-shadow: 0 2px 4px rgba(0,0,0,0.2);
            }

            .left-arm {
              left: -15px;
              animation: wave-left 1.5s ease-in-out infinite alternate;
            }

            .right-arm {
              right: -15px;
              animation: wave-right 1.5s ease-in-out infinite alternate;
            }

            .loading-text {
              margin: 20px 0;
              font-size: 2.5rem;
              font-weight: bold;
              color: white;
              text-shadow: 2px 2px 4px rgba(21, 82, 113, 0.8),
                           0 0 10px rgba(128, 128, 128, 0.5);
            }

            .letter {
              display: inline-block;
              animation: letterBounce 1.5s ease-in-out infinite;
              background: linear-gradient(45deg, #155271, #808080, #155271);
              background-size: 200% 200%;
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
              animation: letterBounce 1.5s ease-in-out infinite, 
                         gradientShift 3s ease-in-out infinite;
            }

            .letter:nth-child(1) { animation-delay: 0s; }
            .letter:nth-child(2) { animation-delay: 0.1s; }
            .letter:nth-child(3) { animation-delay: 0.2s; }
            .letter:nth-child(4) { animation-delay: 0.3s; }
            .letter:nth-child(5) { animation-delay: 0.4s; }
            .letter:nth-child(6) { animation-delay: 0.5s; }
            .letter:nth-child(7) { animation-delay: 0.6s; }

            .progress-container {
              margin: 30px 0;
            }

            .progress-bar {
              width: 200px;
              height: 8px;
              background: rgba(128, 128, 128, 0.3);
              border-radius: 4px;
              margin: 0 auto 10px;
              overflow: hidden;
              box-shadow: inset 0 2px 4px rgba(21, 82, 113, 0.3);
              border: 1px solid rgba(128, 128, 128, 0.4);
            }

            .progress-fill {
              height: 100%;
              background: linear-gradient(90deg, #155271, #808080, #155271);
              background-size: 200% 100%;
              border-radius: 4px;
              transition: width 0.3s ease;
              animation: shimmer 2s ease-in-out infinite;
              box-shadow: 0 0 10px rgba(21, 82, 113, 0.5);
            }

            .progress-text {
              color: white;
              font-size: 1.2rem;
              font-weight: bold;
              text-shadow: 1px 1px 2px rgba(21, 82, 113, 0.8),
                           0 0 5px rgba(128, 128, 128, 0.5);
            }

            .loading-message {
              color: white;
              font-size: 1.1rem;
              margin-top: 20px;
              opacity: 0.9;
              animation: pulse 2s ease-in-out infinite;
              text-shadow: 1px 1px 2px rgba(21, 82, 113, 0.6);
            }

            .particles {
              position: absolute;
              width: 100%;
              height: 100%;
              pointer-events: none;
            }

            .particle {
              position: absolute;
              width: 4px;
              height: 4px;
              background: linear-gradient(45deg, #155271, #808080);
              border-radius: 50%;
              opacity: 0.7;
              box-shadow: 0 0 6px rgba(21, 82, 113, 0.6);
            }

            ${[...Array(20)]
              .map(
                (_, i) => `
              .particle-${i + 1} {
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: particleFloat ${2 + Math.random() * 3}s ease-in-out infinite,
                          particleFade ${1 + Math.random() * 2}s ease-in-out infinite alternate;
                animation-delay: ${Math.random() * 2}s;
              }
            `,
              )
              .join("")}

            /* Animations */
            @keyframes float {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-20px); }
            }

            @keyframes rotate {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }

            @keyframes twinkle {
              0% { transform: scale(1); filter: brightness(1); }
              100% { transform: scale(1.2); filter: brightness(1.3); }
            }

            @keyframes sparkle {
              0%, 100% { transform: scale(1) rotate(0deg); }
              50% { transform: scale(1.1) rotate(180deg); }
            }

            @keyframes zap {
              0% { transform: scale(1); filter: brightness(1); }
              100% { transform: scale(1.1); filter: brightness(1.2); }
            }

            @keyframes royal {
              0%, 100% { transform: scale(1); }
              50% { transform: scale(1.05); }
            }

            @keyframes magic {
              0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.7; }
              50% { transform: scale(1.2) rotate(180deg); opacity: 1; }
            }

            @keyframes bounce {
              0% { transform: translateY(0px); }
              100% { transform: translateY(-10px); }
            }

            @keyframes blink {
              0%, 90%, 100% { transform: scaleY(1); }
              95% { transform: scaleY(0.1); }
            }

            @keyframes smile {
              0% { transform: scaleX(1); }
              100% { transform: scaleX(1.2); }
            }

            @keyframes wave-left {
              0% { transform: rotate(-20deg); }
              100% { transform: rotate(-40deg); }
            }

            @keyframes wave-right {
              0% { transform: rotate(20deg); }
              100% { transform: rotate(40deg); }
            }

            @keyframes letterBounce {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-10px); }
            }

            @keyframes gradientShift {
              0%, 100% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
            }

            @keyframes shimmer {
              0% { background-position: -200% 0; }
              100% { background-position: 200% 0; }
            }

            @keyframes pulse {
              0%, 100% { opacity: 0.7; }
              50% { opacity: 1; }
            }

            @keyframes particleFloat {
              0%, 100% { transform: translateY(0px) translateX(0px); }
              25% { transform: translateY(-10px) translateX(5px); }
              50% { transform: translateY(-5px) translateX(-5px); }
              75% { transform: translateY(-15px) translateX(3px); }
            }

            @keyframes particleFade {
              0% { opacity: 0.3; }
              100% { opacity: 0.8; }
            }

            /* Responsive */
            @media (max-width: 768px) {
              .floating-elements > div {
                font-size: 1.5rem;
              }
              
              .loading-text {
                font-size: 2rem;
              }
              
              .character-body {
                width: 60px;
                height: 60px;
              }
              
              .progress-bar {
                width: 150px;
              }
            }
          `}</style>
        </div>
      ) : (
        <div className="App page-fade-in">
          <Top />
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/service" element={<Service />} />
            <Route path="/mentor-ship" element={<Mentor />} />
            <Route path="/product-hunting" element={<ProductHunting />} />
            <Route path="/performance-marketing" element={<PerformanceMarketing />} />
            <Route path="/store-development" element={<StoreDevelopment />} />
            <Route path="/automation" element={<Automation />} />
            <Route path="/tiktok-ads" element={<TikTokAds />} />
             <Route path="/ebook" element={<Ebook />} />       {/* ✅ New Route */}
        <Route path="/audit" element={<Audit />} />       {/* ✅ New Route */}
          </Routes>
        </div>
      )}
    </BrowserRouter>
  )
}

export default App
