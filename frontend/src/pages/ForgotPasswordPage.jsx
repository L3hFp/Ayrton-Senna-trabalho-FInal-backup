// pages/ForgotPasswordPage.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../styles/AuthPage.css';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { forgotPassword } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const result = await forgotPassword(email);
    
    if (result.success) {
      setIsSubmitted(true);
    } else {
      setError(result.error);
    }
    
    setIsLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="racing-stripes"></div>
        <div className="speed-lines"></div>
        <div className="glow-orb glow-1"></div>
        <div className="glow-orb glow-2"></div>
      </div>

      <div className="auth-container" style={{ maxWidth: '500px', gridTemplateColumns: '1fr' }}>
        <div className="auth-form-container">
          <div className="form-wrapper">
            <div className="form-header">
              <h2>Recuperar Senha</h2>
              <p>Enviaremos instruções para seu e-mail</p>
            </div>

            {isSubmitted ? (
              <div className="success-message" style={{ flexDirection: 'column', textAlign: 'center' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 48, height: 48 }}>
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                <div>
                  <h3 style={{ color: '#fff', marginBottom: 10 }}>E-mail enviado!</h3>
                  <p style={{ color: 'rgba(255,255,255,0.7)' }}>
                    Verifique sua caixa de entrada e siga as instruções para redefinir sua senha.
                  </p>
                </div>
                <Link to="/auth" className="submit-button" style={{ marginTop: 20, textAlign: 'center', textDecoration: 'none' }}>
                  Voltar para Login
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="auth-form">
                {error && (
                  <div className="error-banner" style={{ 
                    padding: '12px 16px', 
                    background: 'rgba(255, 68, 68, 0.1)', 
                    border: '1px solid #ff4444',
                    borderRadius: '8px',
                    color: '#ff4444',
                    fontSize: '0.9rem'
                  }}>
                    {error}
                  </div>
                )}

                <div className="form-group">
                  <label htmlFor="email">E-mail cadastrado</label>
                  <div className="input-wrapper">
                    <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu@email.com"
                      required
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  className={`submit-button ${isLoading ? 'loading' : ''}`}
                  disabled={isLoading}
                >
                  {isLoading ? <span className="spinner"></span> : 'Enviar instruções'}
                </button>

                <div className="toggle-mode" style={{ marginTop: 20 }}>
                  <p>
                    Lembrou sua senha?
                    <Link to="/auth" className="toggle-button" style={{ display: 'inline', marginLeft: 8 }}>
                      Fazer login
                    </Link>
                  </p>
                </div>
              </form>
            )}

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

export default ForgotPasswordPage;