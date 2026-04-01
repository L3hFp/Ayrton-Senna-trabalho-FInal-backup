// footer.jsx
import React from 'react';
import "../styles/footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="senna-footer">
      {/* Faixa superior com listras de corrida */}
      <div className="racing-stripes">
        <div className="stripe stripe-green"></div>
        <div className="stripe stripe-yellow"></div>
        <div className="stripe stripe-green-dark"></div>
      </div>

      <div className="footer-container">
        {/* Seção do Capacete */}
        <div className="footer-section helmet-section">
          <div className="helmet-icon">
            <svg viewBox="0 0 100 100" className="senna-helmet">
              {/* Base do capacete */}
              <ellipse cx="50" cy="50" rx="45" ry="40" fill="#f8f8f8" stroke="#333" strokeWidth="2"/>
              {/* Viseira */}
              <path d="M 20 45 Q 50 25 80 45 Q 75 60 50 65 Q 25 60 20 45" fill="#1a1a2e"/>
              {/* Faixa amarela */}
              <path d="M 15 35 Q 50 20 85 35 L 82 45 Q 50 30 18 45 Z" fill="#000000"/>
              {/* Faixa verde */}
              <path d="M 12 40 Q 50 25 88 40 L 85 50 Q 50 35 15 50 Z" fill="#009c3b"/>
              {/* Detalhes */}
              <circle cx="35" cy="55" r="3" fill="#009c3b"/>
              <circle cx="65" cy="55" r="3" fill="#ffd700"/>
            </svg>
          </div>
          <h3 className="footer-title">Senna</h3>
          <p className="footer-subtitle">"Being second is to be the first of the ones who lose"</p>
        </div>

        {/* Seção das 3 Coroas */}
        <div className="footer-section crowns-section">
          <div className="crowns-container">
            <div className="crown">
              <span className="crown-year">1988</span>
              <svg viewBox="0 0 40 30" className="crown-icon">
                <path d="M5 25 L10 10 L15 20 L20 5 L25 20 L30 10 L35 25 Z" fill="#ffd700" stroke="#b8860b" strokeWidth="1"/>
                <circle cx="20" cy="8" r="2" fill="#009c3b"/>
              </svg>
              <span className="crown-text">McLaren</span>
            </div>
            <div className="crown">
              <span className="crown-year">1990</span>
              <svg viewBox="0 0 40 30" className="crown-icon">
                <path d="M5 25 L10 10 L15 20 L20 5 L25 20 L30 10 L35 25 Z" fill="#ffd700" stroke="#b8860b" strokeWidth="1"/>
                <circle cx="20" cy="8" r="2" fill="#009c3b"/>
              </svg>
              <span className="crown-text">McLaren</span>
            </div>
            <div className="crown">
              <span className="crown-year">1991</span>
              <svg viewBox="0 0 40 30" className="crown-icon">
                <path d="M5 25 L10 10 L15 20 L20 5 L25 20 L30 10 L35 25 Z" fill="#ffd700" stroke="#b8860b" strokeWidth="1"/>
                <circle cx="20" cy="8" r="2" fill="#009c3b"/>
              </svg>
              <span className="crown-text">McLaren</span>
            </div>
          </div>
          <p className="world-champion-text">3x World Champion</p>
        </div>

        {/* Seção de Links */}
        <div className="footer-section links-section">
          <h4>Legacy</h4>
          <ul className="footer-links">
            <li><a href="biografia">Biografia</a></li>
            <li><a href="career">Carreira</a></li>
            <li><a href="foundation">Senna Foundation</a></li>
            <li><a href="#tribute">Tribute</a></li>
          </ul>
        </div>

        {/* Seção Social */}
        <div className="footer-section social-section">
          <h4>Follow</h4>
          <div className="social-icons">
            <a href="#" className="social-link" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="#" className="social-link" aria-label="Twitter">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="#" className="social-link" aria-label="YouTube">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Faixa inferior com número 12 */}
      <div className="bottom-bar">
        <div className="racing-number">
          <span className="number">12</span>
          <span className="number-label">Senna</span>
        </div>
        <div className="copyright">
          <p>© {currentYear} Ayrton Senna Tribute. All rights reserved.</p>
          <p className="brazil-proud">🇧🇷 Proudly Brazilian</p>
        </div>
        <div className="teammate-tribute">
          <span>"And suddenly I realized that I was no longer driving the car consciously..."</span>
        </div>
      </div>

      {/* Efeito de borracha queimada */}
      <div className="tire-marks"></div>
    </footer>
  );
};

export default Footer;