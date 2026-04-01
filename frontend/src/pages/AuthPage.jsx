// pages/AuthPage.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../styles/AuthPage.css';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  const { register, login, error: authError } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const validateForm = () => {
    const newErrors = {};
    
    if (!isLogin && !formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'E-mail inválido';
    }
    
    if (!formData.password) {
      newErrors.password = 'Senha é obrigatória';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Senha deve ter pelo menos 6 caracteres';
    }
    
    if (!isLogin && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'As senhas não coincidem';
    }
    
    if (!isLogin && !formData.acceptTerms) {
      newErrors.acceptTerms = 'Você deve aceitar os termos';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('🔥 FORM SUBMIT CHAMADO!');
    
    if (!validateForm()) {
      console.log('❌ Validação falhou:', errors);
      return;
    }
    
    setIsLoading(true);
    console.log('📤 Enviando para API:', formData);
    
    try {
      let result;
      
      if (isLogin) {
        console.log('🔑 Fazendo LOGIN...');
        result = await login({
          email: formData.email,
          password: formData.password
        });
      } else {
        console.log('📝 Fazendo REGISTRO...');
        result = await register({
          name: formData.name,
          email: formData.email,
          password: formData.password
        });
      }

      console.log('✅ Resultado da API:', result);
      
      if (result.success) {
        setLoginSuccess(true);
        setTimeout(() => {
          navigate('/');
        }, 1500);
      } else {
        console.log('❌ Erro no result:', result.error);
        setErrors({ submit: result.error || authError || 'Erro ao processar' });
      }
    } catch (err) {
      console.error('💥 ERRO CATCH:', err.message);
      console.error('💥 ERRO FULL:', err);
      setErrors({ submit: 'Erro de conexão com o servidor' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setErrors({});
    setFormData({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false
    });
  };

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="racing-stripes"></div>
        <div className="speed-lines"></div>
        <div className="glow-orb glow-1"></div>
        <div className="glow-orb glow-2"></div>
      </div>

      <div className="auth-container">
        <div className="auth-branding">
          <div className="branding-content">
            <div className="helmet-logo">
              <svg viewBox="0 0 100 85">
                <defs>
                  <linearGradient id="authHelmetGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f8f8f8" />
                    <stop offset="100%" stopColor="#e0e0e0" />
                  </linearGradient>
                </defs>
                <ellipse cx="50" cy="42" rx="48" ry="40" fill="url(#authHelmetGrad)" stroke="#ffd700" strokeWidth="3"/>
                <path d="M15 35 Q50 15 85 35 Q80 55 50 62 Q20 55 15 35" fill="#1a1a2e" stroke="#333" strokeWidth="2"/>
                <path d="M10 25 Q50 8 90 25 L87 32 Q50 18 13 32 Z" fill="#ffd700"/>
                <path d="M8 30 Q50 12 92 30 L89 38 Q50 23 11 38 Z" fill="#009c3b"/>
                <text x="50" y="58" textAnchor="middle" fill="#009c3b" fontSize="22" fontWeight="bold">12</text>
              </svg>
            </div>
            
            <h1 className="branding-title">SENNA</h1>
            <p className="branding-subtitle">AYRTON SENNA DA SILVA</p>
            
            <div className="branding-quote">
              <span className="quote-icon">"</span>
              <p>Ser segundo é ser o primeiro dos que perdem.</p>
              <span className="quote-author">— Ayrton Senna</span>
            </div>

            <div className="championship-badges">
              <div className="champ-badge">
                <span className="champ-year">1988</span>
                <span className="champ-crown">👑</span>
              </div>
              <div className="champ-badge">
                <span className="champ-year">1990</span>
                <span className="champ-crown">👑</span>
              </div>
              <div className="champ-badge">
                <span className="champ-year">1991</span>
                <span className="champ-crown">👑</span>
              </div>
            </div>
          </div>
          
          <div className="branding-years">1960 — 1994</div>
        </div>

        <div className="auth-form-container">
          <div className="form-wrapper">
            <div className="form-header">
              <h2>{isLogin ? 'Bem-vindo de volta' : 'Criar conta'}</h2>
              <p>{isLogin ? 'Entre para acessar sua conta' : 'Junte-se à legião de fãs de Senna'}</p>
            </div>

            {errors.submit && (
              <div className="error-banner" style={{ 
                padding: '12px 16px', 
                background: 'rgba(255, 68, 68, 0.1)', 
                border: '1px solid #ff4444',
                borderRadius: '8px',
                color: '#ff4444',
                marginBottom: '20px',
                fontSize: '0.9rem'
              }}>
                {errors.submit}
              </div>
            )}

            {loginSuccess && (
              <div className="success-message">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                <span>{isLogin ? 'Login realizado!' : 'Conta criada!'} Redirecionando...</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form" noValidate>
              {!isLogin && (
                <div className={`form-group ${errors.name ? 'error' : ''}`}>
                  <label htmlFor="name">Nome completo</label>
                  <div className="input-wrapper">
                    <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Seu nome"
                      autoComplete="name"
                    />
                  </div>
                  {errors.name && <span className="error-message">{errors.name}</span>}
                </div>
              )}

              <div className={`form-group ${errors.email ? 'error' : ''}`}>
                <label htmlFor="email">E-mail</label>
                <div className="input-wrapper">
                  <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="seu@email.com"
                    autoComplete="username"
                  />
                </div>
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className={`form-group ${errors.password ? 'error' : ''}`}>
                <label htmlFor="password">Senha</label>
                <div className="input-wrapper">
                  <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    autoComplete={isLogin ? "current-password" : "new-password"}
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                  >
                    {showPassword ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                        <line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                  </button>
                </div>
                {errors.password && <span className="error-message">{errors.password}</span>}
              </div>

              {!isLogin && (
                <div className={`form-group ${errors.confirmPassword ? 'error' : ''}`}>
                  <label htmlFor="confirmPassword">Confirmar senha</label>
                  <div className="input-wrapper">
                    <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                    <input
                      type={showPassword ? "text" : "password"}
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="••••••••"
                      autoComplete="new-password"
                    />
                  </div>
                  {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
                </div>
              )}

              {!isLogin && (
                <div className={`form-group checkbox-group ${errors.acceptTerms ? 'error' : ''}`}>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="acceptTerms"
                      checked={formData.acceptTerms}
                      onChange={handleChange}
                    />
                    <span className="checkmark"></span>
                    <span className="checkbox-text">
                      Aceito os <Link to="/terms">Termos de Serviço</Link> e <Link to="/privacy">Política de Privacidade</Link>
                    </span>
                  </label>
                  {errors.acceptTerms && <span className="error-message">{errors.acceptTerms}</span>}
                </div>
              )}

              {isLogin && (
                <div className="forgot-password">
                  <Link to="/forgot-password">Esqueceu a senha?</Link>
                </div>
              )}

              <button 
                type="submit" 
                className={`submit-button ${isLoading ? 'loading' : ''}`}
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="spinner"></span>
                ) : (
                  isLogin ? 'Entrar' : 'Criar conta'
                )}
              </button>
            </form>

            <div className="divider">
              <span>ou</span>
            </div>

            <div className="social-login">
              <button type="button" className="social-button google">
                <svg viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span>Google</span>
              </button>
              <button type="button" className="social-button facebook">
                <svg viewBox="0 0 24 24" fill="#1877F2">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span>Facebook</span>
              </button>
            </div>

            <div className="toggle-mode">
              <p>
                {isLogin ? 'Não tem uma conta?' : 'Já tem uma conta?'}
                <button type="button" onClick={toggleMode} className="toggle-button">
                  {isLogin ? 'Cadastre-se' : 'Entre'}
                </button>
              </p>
            </div>

            <Link to="/" className="back-home">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              <span>Voltar para o início</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;