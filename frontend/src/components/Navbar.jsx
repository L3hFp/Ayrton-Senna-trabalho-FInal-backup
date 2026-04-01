// components/Navbar.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeDropdown, setActiveDropdown] = useState(null);
  
  const location = useLocation();
  const navigate = useNavigate();
  const profileRef = useRef(null);
  const navRef = useRef(null);
  
  const { cartCount, setIsCartOpen } = useCart();
  const { user, isAuthenticated, logout } = useAuth();

  // Fecha dropdowns quando clicar fora
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Scroll handler com throttle para performance
  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 50;
          setIsScrolled(scrolled);
          
          const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
          const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
          const scrolled_percent = height > 0 ? (winScroll / height) * 100 : 0;
          setScrollProgress(scrolled_percent);
          
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fecha menus ao mudar de rota
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProfileOpen(false);
    setActiveDropdown(null);
  }, [location]);

  // Estrutura de navegação com dropdowns
  const navStructure = [
    { 
      name: 'Início', 
      path: '/',
      number: '01'
    },
    { 
      name: 'Carreira', 
      path: '/career',
      number: '02',
      dropdown: [
        { name: 'Biografia', path: '/biografia' },
        { name: 'Timeline', path: '/timeline' },
        { name: 'Contexto Histórico', path: '/contexto' }
      ]
    },
    { 
      name: 'Títulos', 
      path: '/championships',
      number: '03',
      dropdown: [
        { name: '1988', path: '/championships/1988' },
        { name: '1990', path: '/championships/1990' },
        { name: '1991', path: '/championships/1991' }
      ]
    },
    { 
      name: 'Legado', 
      path: '/legacy',
      number: '04'
    },
    { 
      name: 'Fundação', 
      path: '/foundation',
      number: '05'
    },
    { 
      name: 'Estatísticas', 
      path: '/estatisticas',
      number: '06',
      dropdown: [
        { name: 'Corridas', path: '/estatisticas/corridas' },
        { name: 'Vitórias', path: '/estatisticas/vitorias' },
        { name: 'Poles', path: '/estatisticas/poles' }
      ]
    }
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const handleCartClick = () => {
    setIsCartOpen(true);
  };

  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
    setIsMobileMenuOpen(false);
    navigate('/');
  };

  const getInitials = (name) => {
    if (!name) return 'US';
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const handleDropdownEnter = (index) => {
    setActiveDropdown(index);
  };

  const handleDropdownLeave = () => {
    setActiveDropdown(null);
  };

  return (
    <>
      {/* Progress Bar Global */}
      <div className={`progress-bar-container ${isScrolled ? 'visible' : ''}`}>
        <div 
          className="progress-bar-fill" 
          style={{ width: `${scrollProgress}%` }}
        ></div>
      </div>

      <nav 
        ref={navRef}
        className={`senna-navbar ${isScrolled ? 'scrolled' : ''} ${isMobileMenuOpen ? 'mobile-open' : ''}`}
      >
        {/* Faixa Xadrez Superior */}
        <div className={`checkered-strip ${isScrolled ? 'visible' : ''}`}>
          <div className="checkered-pattern"></div>
        </div>

        <div className="navbar-inner">
          <div className="navbar-container">
            
            {/* ==================== LOGO OFICIAL SENNA ==================== */}
            <Link to="/" className="navbar-logo">
              <div className="logo-container">
                <span className="logo-senna">SENNA</span>
                <div className="logo-underline">
                  <div className="underline-bar"></div>
                  <div className="underline-arrow"></div>
                </div>
                <span className="logo-brand">BRAND</span>
              </div>
              
              {/* Efeito de brilho no hover */}
              <div className="logo-shine"></div>
            </Link>

            {/* ==================== MENU DESKTOP ==================== */}
            <ul className="navbar-menu-desktop">
              {navStructure.map((item, index) => (
                <li 
                  key={item.path}
                  className={`menu-item ${isActive(item.path) ? 'active' : ''} ${item.dropdown ? 'has-dropdown' : ''}`}
                  onMouseEnter={() => item.dropdown && handleDropdownEnter(index)}
                  onMouseLeave={handleDropdownLeave}
                >
                  <Link to={item.path} className="menu-link">
                    <span className="link-number">{item.number}</span>
                    <span className="link-text">{item.name}</span>
                    {item.dropdown && (
                      <svg className="dropdown-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="6 9 12 15 18 9"/>
                      </svg>
                    )}
                    <span className="link-indicator"></span>
                  </Link>

                  {/* Dropdown Menu */}
                  {item.dropdown && activeDropdown === index && (
                    <div className="dropdown-menu">
                      <div className="dropdown-arrow-up"></div>
                      <ul className="dropdown-list">
                        {item.dropdown.map((subItem) => (
                          <li key={subItem.path}>
                            <Link 
                              to={subItem.path} 
                              className={`dropdown-link ${location.pathname === subItem.path ? 'active' : ''}`}
                            >
                              {subItem.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            {/* ==================== AÇÕES DIREITA ==================== */}
            <div className="navbar-actions">
              
              {/* Busca */}
              <button className="action-button search-button" aria-label="Buscar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="M21 21l-4.35-4.35"/>
                </svg>
              </button>

              {/* Perfil / Login */}
              {isAuthenticated && user ? (
                <div className="profile-container" ref={profileRef}>
                  <button 
                    className={`profile-trigger ${isProfileOpen ? 'active' : ''}`}
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    aria-label="Menu do perfil"
                  >
                    <div className="profile-avatar">
                      {user.avatar ? (
                        <img src={user.avatar} alt={user.name} />
                      ) : (
                        <span className="avatar-initials">{getInitials(user.name)}</span>
                      )}
                    </div>
                    <span className="profile-name">{user.name.split(' ')[0]}</span>
                    <svg className="profile-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="6 9 12 15 18 9"/>
                    </svg>
                  </button>

                  {/* Profile Dropdown */}
                  {isProfileOpen && (
                    <div className="profile-dropdown">
                      <div className="dropdown-header">
                        <div className="dropdown-user-avatar">
                          {user.avatar ? (
                            <img src={user.avatar} alt={user.name} />
                          ) : (
                            <span>{getInitials(user.name)}</span>
                          )}
                        </div>
                        <div className="dropdown-user-info">
                          <span className="user-name">{user.name}</span>
                          <span className="user-email">{user.email}</span>
                        </div>
                      </div>
                      
                      <div className="dropdown-divider"></div>
                      
                      <nav className="dropdown-nav">
                        <Link to="/perfil" className="nav-item" onClick={() => setIsProfileOpen(false)}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                            <circle cx="12" cy="7" r="4"/>
                          </svg>
                          Meu Perfil
                        </Link>
                        <Link to="/pedidos" className="nav-item" onClick={() => setIsProfileOpen(false)}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                            <line x1="3" y1="6" x2="21" y2="6"/>
                          </svg>
                          Meus Pedidos
                        </Link>
                        <Link to="/favoritos" className="nav-item" onClick={() => setIsProfileOpen(false)}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                          </svg>
                          Favoritos
                        </Link>
                      </nav>
                      
                      <div className="dropdown-divider"></div>
                      
                      <button onClick={handleLogout} className="logout-button">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                          <polyline points="16 17 21 12 16 7"/>
                          <line x1="21" y1="12" x2="9" y2="12"/>
                        </svg>
                        Sair
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/auth" className="action-button login-button">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                  <span>Entrar</span>
                </Link>
              )}

              {/* Loja */}
              <Link to="/store" className="action-button store-button">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                <span>Loja</span>
              </Link>

              {/* Carrinho */}
              <button 
                className="action-button cart-button"
                onClick={handleCartClick}
                aria-label="Carrinho"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
                  <path d="M20 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
                {cartCount > 0 && (
                  <span className="cart-badge">{cartCount}</span>
                )}
              </button>

              {/* Menu Mobile Toggle */}
              <button 
                className={`mobile-toggle ${isMobileMenuOpen ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Menu"
              >
                <span className="toggle-line"></span>
                <span className="toggle-line"></span>
                <span className="toggle-line"></span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ==================== MENU MOBILE FULL SCREEN ==================== */}
      <div className={`mobile-menu-overlay ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-backdrop" onClick={() => setIsMobileMenuOpen(false)}></div>
        
        <div className="mobile-menu-panel">
          {/* Header Mobile */}
          <div className="mobile-menu-header">
            <div className="mobile-logo">
              <span className="mobile-logo-text">SENNA</span>
              <div className="mobile-logo-line">
                <div className="line-bar"></div>
                <div className="line-arrow"></div>
              </div>
            </div>
            <button 
              className="mobile-close"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Fechar menu"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          {/* User Info Mobile (se logado) */}
          {isAuthenticated && user && (
            <div className="mobile-user-section">
              <div className="mobile-user-card">
                <div className="mobile-user-avatar">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} />
                  ) : (
                    <span>{getInitials(user.name)}</span>
                  )}
                </div>
                <div className="mobile-user-details">
                  <span className="mobile-user-name">{user.name}</span>
                  <span className="mobile-user-email">{user.email}</span>
                </div>
              </div>
              <div className="mobile-quick-actions">
                <Link to="/perfil" onClick={() => setIsMobileMenuOpen(false)}>Perfil</Link>
                <Link to="/pedidos" onClick={() => setIsMobileMenuOpen(false)}>Pedidos</Link>
                <Link to="/favoritos" onClick={() => setIsMobileMenuOpen(false)}>Favoritos</Link>
              </div>
            </div>
          )}

          {/* Navigation Mobile */}
          <nav className="mobile-navigation">
            {!isAuthenticated && (
              <Link 
                to="/auth" 
                className={`mobile-nav-item mobile-auth ${location.pathname === '/auth' ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="nav-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </span>
                <span className="nav-text">Entrar / Cadastrar</span>
                <span className="nav-arrow">→</span>
              </Link>
            )}

            {navStructure.map((item, index) => (
              <div key={item.path} className="mobile-nav-group">
                <Link 
                  to={item.path}
                  className={`mobile-nav-item ${isActive(item.path) ? 'active' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <span className="nav-number">{item.number}</span>
                  <span className="nav-text">{item.name}</span>
                  <span className="nav-arrow">→</span>
                </Link>
                
                {item.dropdown && (
                  <div className="mobile-submenu">
                    {item.dropdown.map((subItem) => (
                      <Link
                        key={subItem.path}
                        to={subItem.path}
                        className={`mobile-sub-item ${location.pathname === subItem.path ? 'active' : ''}`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <Link 
              to="/store"
              className={`mobile-nav-item mobile-store ${location.pathname === '/store' ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="nav-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                </svg>
              </span>
              <span className="nav-text">Loja Oficial</span>
              <span className="nav-arrow">→</span>
            </Link>
          </nav>

          {/* Footer Mobile */}
          <div className="mobile-menu-footer">
            <div className="mobile-championships">
              <div className="champ-item">
                <span className="champ-year">1988</span>
                <div className="champ-trophy">🏆</div>
              </div>
              <div className="champ-item">
                <span className="champ-year">1990</span>
                <div className="champ-trophy">🏆</div>
              </div>
              <div className="champ-item">
                <span className="champ-year">1991</span>
                <div className="champ-trophy">🏆</div>
              </div>
            </div>
            <div className="mobile-copyright">
              <span>1960 — 1994</span>
              <span className="eternal">Sempre</span>
            </div>
          </div>
        </div>
      </div>

      {/* Spacer para compensar navbar fixed */}
      <div className="navbar-spacer"></div>
    </>
  );
};

export default Navbar;
